// Interfaz: cada vista es una función que devuelve HTML; los clics llegan a `acciones` por data-a.
const $ = (s, raiz) => (raiz || document).querySelector(s);
const LETRAS = 'ABCDEF';
const CLAVE_IOS = 'quizy_ios_banner_cerrado';

let vista = 'inicio';
let proyectoId = null;      // proyecto abierto
let ampliando = null;       // proyecto al que se añaden preguntas
let fuentes = [];
let sesion = null;          // test, repaso o tarjetas en curso
let busqueda = '';
let relojId = null;
let promptInstalar = null;

// ---------- Utilidades de interfaz ----------
function boton(accion, contenido, clase, extra) {
    return `<button type="button" data-a="${accion}" class="${clase || 'btn-sec'}" ${extra || ''}>${contenido}</button>`;
}
function opcionesHtml(pares, elegido) {
    return pares.map(([v, txt]) => `<option value="${esc(v)}" ${String(v) === String(elegido) ? 'selected' : ''}>${esc(txt)}</option>`).join('');
}
function campo(etiqueta, control, ayuda) {
    return `<label class="campo"><span>${etiqueta}</span>${control}${ayuda ? `<small>${ayuda}</small>` : ''}</label>`;
}
function barra(pct, etiqueta) {
    return `<span class="barra" role="img" aria-label="${esc(etiqueta)}: ${pct}%"><i style="width:${pct}%"></i></span>`;
}

let avisoId;
function avisar(msg) {
    const a = $('#aviso');
    a.textContent = msg;
    a.classList.add('visible');
    clearTimeout(avisoId);
    avisoId = setTimeout(() => a.classList.remove('visible'), 3500);
}

// Abre el diálogo y resuelve con los campos del formulario, o null si se cancela
function dialogo(html, botonOk, opciones) {
    const o = opciones || {};
    const d = $('#dialogo');
    d.innerHTML = `<form method="dialog">${html}<p class="error" role="alert" hidden></p>
        <div class="fila fin">${o.sinCancelar ? '' : `<button type="button" class="btn-sec" data-cerrar>${o.cancelar || t('cancelar')}</button>`}
        <button class="${o.peligro ? 'btn peligro' : 'btn'}">${botonOk}</button></div></form>`;
    return new Promise(resolver => {
        let valor = null;
        const f = $('form', d);
        f.onsubmit = ev => {
            const v = Object.fromEntries(new FormData(f));
            const error = o.validar && o.validar(v);
            if (error) { ev.preventDefault(); const e = $('.error', f); e.textContent = error; e.hidden = false; return; }
            valor = v;
        };
        const cerrar = $('[data-cerrar]', d);
        if (cerrar) cerrar.onclick = () => d.close();
        d.onclose = () => resolver(valor);
        if (!d.open) d.showModal();
    });
}
const confirmar = (msg, ok, o) => dialogo(`<p>${msg}</p>`, ok, o);
const alertar = msg => dialogo(`<p>${esc(msg)}</p>`, t('cerrar'), { sinCancelar: true });

function descargar(nombre, objeto) {
    const url = URL.createObjectURL(new Blob([JSON.stringify(objeto)], { type: 'application/json' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = nombre.replace(/[^\p{L}\p{N} ._-]/gu, '_').slice(0, 60) + '.json';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
}
function paraFichero(p) {
    return { nombre: p.nombre, version: 2, preguntas: p.preguntas, fragmentos: p.fragmentos, resumen: p.resumen };
}
async function avisarLleno(test) {
    if (await dialogo(`<p>${t('errLleno')}</p>`, t('descargar'))) descargar(test.nombre + '.test', paraFichero(test));
}

// Los fragmentos pueden venir de terceros: solo se conservan el texto y las marcas <mark>
function pintarFragmento(destino, html) {
    const copiar = (de, a) => de.childNodes.forEach(n => {
        if (n.nodeType === 3) a.append(n.data);
        else if (n.nodeName === 'MARK') a.appendChild(document.createElement('mark')).textContent = n.textContent;
        else if (n.nodeType === 1) copiar(n, a);
    });
    copiar(new DOMParser().parseFromString(html, 'text/html').body, destino);
}

// ---------- Navegación ----------
function ir(nueva, conservarScroll, sinHistorial) {
    vista = nueva;
    pintar();
    if (!conservarScroll) {
        if (!sinHistorial) history.pushState({ vista, proyectoId, unidadId, juegoId }, '');
        $('#aviso').classList.remove('visible');
        window.scrollTo(0, 0);
        const h = $('#vista h1');
        if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
    }
}
function pintar() {
    const v = { inicio: vInicio, crear: vCrear, proyecto: vProyecto, editor: vEditor, test: vTest, tarjetas: vTarjetas, resultado: vResultado,
        juegos: vJuegos, juego: vJuego, explorar: vExplorar, unidad: vUnidad, plan: vPlan, pau: vPau, tutor: vTutor, perfil: vPerfil }[vista];
    const racha = datos.racha();
    pararJuego();
    document.documentElement.lang = idiomaUI;
    document.title = 'Quizy — ' + t('lema');
    $('#vista').innerHTML = v();
    $('#vista').className = 'v-' + vista;
    $('#racha').hidden = !racha;
    $('#racha').textContent = t('racha', { n: racha });
    $('#instalar').hidden = !promptInstalar;
    $('#instalar').textContent = t('instalar');
    $('#marca').setAttribute('aria-label', 'Quizy, ' + t('inicio'));
    pintarNav();
    controlarReloj();
    relojPau();
    if (vista === 'juego') montarJuego();
}

// ---------- Vista: inicio ----------
function pendientesDeHoy() {
    const lista = [];
    datos.proyectos().concat(HISTORIA).forEach(p => estadoProyecto(p, datos.srs(p.id), hoy()).pendientes.forEach(q => lista.push({ pid: p.id, p: q })));
    return lista;
}
function textoExamen(p) {
    if (!esFecha(p.examen) || p.examen < hoy()) return '';
    const n = diasEntre(hoy(), p.examen);
    return n === 0 ? t('examenHoy') : t('examenEn', { n });
}
function vInicio() {
    const proyectos = datos.proyectos();
    const empezado = cursoEmpezado();
    if (!proyectos.length && !empezado) {
        return `<section class="hoja marcas bienvenida">
            <div class="robot">${owlSVG('feliz', 176)}</div>
            <div><h1>${t('vacioTitulo')}</h1><p>${t('vacioInfo')}</p>
            <div class="fila">${boton('nuevo', t('nuevo'), 'btn')}${boton('ejemplo', t('probarEjemplo'))}</div></div>
        </section>${juegoDelDia()}${promoCurso()}
        <div class="pie">${botonImportar()}</div>`;
    }
    const pend = pendientesDeHoy().length;
    const hechas = datos.hechasHoy();
    const abierta = sesion && !sesion.fin
        ? `<section class="hoja aviso-sesion"><p>${t('aMedias', { a: sesion.items.filter(x => x.resp !== null).length, b: sesion.items.length })}</p>
           <div class="fila">${boton('reanudar', t('continuar'), 'btn')}${boton('descartar', t('descartar'), 'btn-texto')}</div></section>` : '';
    const curso = datos.curso();
    return `${abierta}
    ${curso.plan ? planHoyHtml() : `<section class="hoja marcas bienvenida">
        <div class="robot">${owlSVG(pend ? 'animar' : 'feliz', 148)}</div>
        <div><h1>${pend ? t('repasoHoy', { n: pend }) : t('alDia')}</h1>
        <p>${pend ? t('repasoPor') : t('alDiaInfo')} ${hechas ? t('hechasHoy', { n: hechas }) : ''}</p>
        <div class="fila">${pend ? boton('repasarTodo', t('repasarAhora'), 'btn') : ''}${empezado ? boton('plan', t('planCrear'), pend ? 'btn-sec' : 'btn') : ''}</div></div>
    </section>`}
    ${juegoDelDia()}
    ${empezado ? '' : promoCurso()}
    ${proyectos.length ? '' : `<section class="hoja"><h2>${t('vacioTitulo')}</h2><div class="fila">${boton('nuevo', t('nuevo'))}</div></section>`}
    <div class="cabecera" ${proyectos.length ? '' : 'hidden'}><h2>${t('misProyectos')}</h2>${boton('nuevo', t('nuevo'), pend ? 'btn-sec' : 'btn')}</div>
    <ul class="proyectos">${proyectos.map(p => {
        const e = estadoProyecto(p, datos.srs(p.id), hoy());
        const examen = textoExamen(p);
        return `<li><button type="button" class="hoja proyecto" data-a="abrir" data-id="${esc(p.id)}">
            <strong>${esc(p.nombre)}</strong>
            <span class="meta">${t('nPreg', { n: p.preguntas.length })}${examen ? ' · ' + examen : ''}</span>
            ${e.pendientes.length ? `<span class="sello">${t('nRepaso', { n: e.pendientes.length })}</span>` : ''}
            <span class="dominio">${barra(e.dominio, t('dominio'))}<b>${e.dominio}%</b></span>
        </button></li>`;
    }).join('')}</ul>`;
}
function botonImportar() {
    return `<label class="btn-sec">${t('importar')}<input type="file" class="oculto" accept=".json,application/json" data-c="importar"></label>`;
}

// ---------- Vista: crear ----------
const NIVELES = [['Primaria', 'nivPrimaria'], ['1º-2º ESO', 'nivEso1'], ['3º-4º ESO', 'nivEso2'], ['Bachillerato', 'nivBach'], ['Universidad', 'nivUni'], ['Adultos / general', 'nivAdultos']];
const DIFICULTADES = [['Fácil', 'facil'], ['Medio', 'medio'], ['Difícil', 'dificil']];

function vCrear() {
    const pr = datos.prefs();
    const destino = ampliando && datos.proyecto(ampliando);
    const hueco = destino ? MAX_PREGUNTAS - destino.preguntas.length : MAX_PREGUNTAS;
    const idiomas = IDIOMAS_IA.map((v, i) => [v, NOMBRES_IDIOMA[i]]);
    return `<h1>${destino ? t('ampliarTitulo', { x: esc(destino.nombre) }) : t('crearTitulo')}</h1>
    ${destino ? `<p class="meta">${t('huecoInfo', { n: hueco })}</p>` : ''}
    <section class="hoja">
        <label class="soltar" id="soltar"><strong>${t('soltar')}</strong><small>${t('formatos')}</small>
            <input type="file" class="oculto" multiple data-c="archivos" accept=".pdf,.docx,.pptx,.txt,.md,.doc,.ppt,image/*"></label>
        <form data-f="texto" class="pegar"><label for="entrada">${t('pegar')}</label>
            <textarea id="entrada" name="entrada" rows="3"></textarea><button class="btn-sec">${t('anadir')}</button></form>
        <ul class="fuentes" id="fuentes">${fuentesHtml()}</ul>
    </section>
    <form class="hoja rejilla" id="opciones">
        ${campo(t('cuantas'), `<input type="number" name="num" min="1" max="${hueco}" value="${Math.min(pr.num || 25, hueco)}" required>`)}
        ${campo(t('nivel'), `<select name="nivel">${opcionesHtml(NIVELES.map(([v, k]) => [v, t(k)]), pr.nivel || '3º-4º ESO')}</select>`)}
        ${campo(t('dificultad'), `<select name="dificultad">${opcionesHtml(DIFICULTADES.map(([v, k]) => [v, t(k)]), pr.dificultad || 'Medio')}</select>`)}
        ${campo(t('idiomaPreg'), `<select name="idioma">${opcionesHtml(idiomas, pr.idioma || IDIOMAS_IA[IDIOMAS.indexOf(idiomaUI)])}</select>`)}
        ${campo(t('segundoIdioma'), `<select name="idiomaSecundario">${opcionesHtml([['', t('ninguno')]].concat(idiomas), pr.idiomaSecundario || '')}</select>`)}
    </form>
    <p class="error" id="errorCrear" role="alert" hidden></p>
    <div class="fila">${boton('generar', t('generar'), 'btn', `id="generar" ${fuentes.length ? '' : 'disabled'}`)}${destino ? '' : boton('ejemplo', t('probarEjemplo'))}</div>
    <p class="meta">${t('avisoIA')}</p>`;
}
function fuentesHtml() {
    return fuentes.map((f, i) => `<li>${f.tipo === 'imagen' ? `<img src="${f.contenido}" alt="">` : ''}<span>${esc(f.nombre)}</span>
        <button type="button" data-a="quitar" data-i="${i}" aria-label="${esc(t('quitar', { x: f.nombre }))}">✕</button></li>`).join('');
}
function repintarFuentes() {
    if (vista !== 'crear') return;
    $('#fuentes').innerHTML = fuentesHtml();
    $('#generar').disabled = !fuentes.length;
}
function errorCrear(msg) {
    const e = $('#errorCrear');
    if (!e) return;
    e.textContent = msg || '';
    e.hidden = !msg;
    if (msg) e.scrollIntoView({ block: 'center' });
}
async function anadirArchivos(lista) {
    errorCrear('');
    const fallos = [];
    for (const f of lista) {
        ocupado(t('leyendo', { x: f.name }));
        try { fuentes.push(await leerArchivo(f)); }
        catch (e) { console.error(e); fallos.push(f.name + ': ' + e.message); }
    }
    libre();
    repintarFuentes();
    if (fallos.length) errorCrear(fallos.join('\n'));
}
function ocupado(msg, alCancelar) {
    const d = $('#carga');
    d.innerHTML = `<div class="robot">${owlSVG('pensar', 140)}</div><p role="status">${esc(msg)}</p>
        <div class="burbujas" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
        ${alCancelar ? `<button type="button" class="btn-sec">${t('cancelar')}</button>` : ''}`;
    if (alCancelar) $('button', d).onclick = alCancelar;
    d.oncancel = ev => { ev.preventDefault(); if (alCancelar) alCancelar(); };
    if (!d.open) d.showModal();
}
function libre() { $('#carga').close(); }

async function generar() {
    const form = $('#opciones');
    if (!form.reportValidity()) return;
    const o = Object.fromEntries(new FormData(form));
    const pedidas = +o.num;
    datos.preferir({ num: pedidas, nivel: o.nivel, dificultad: o.dificultad, idioma: o.idioma, idiomaSecundario: o.idiomaSecundario });
    const cuerpo = { num: Math.max(5, pedidas), nivel: o.nivel, idioma: o.idioma, dificultad: o.dificultad };
    if (o.idiomaSecundario) cuerpo.idiomaSecundario = o.idiomaSecundario;

    errorCrear('');
    const control = new AbortController();
    let cancelado = false;
    const limite = setTimeout(() => control.abort(), 180000);
    ocupado(t('generando'), () => { cancelado = true; control.abort(); });
    let r;
    try { r = await generarPreguntas(fuentes, cuerpo, control.signal); }
    catch (e) {
        if (!cancelado) errorCrear(e.name === 'AbortError' ? t('errServicio') : e.message);
        return;
    } finally { clearTimeout(limite); libre(); }

    const destino = ampliando && datos.proyecto(ampliando);
    if (destino) {
        const antes = destino.preguntas.length;
        destino.preguntas = fusionarPreguntas(destino.preguntas, r.preguntas).slice(0, antes + pedidas);
        const n = destino.preguntas.length - antes;
        if (!n) { errorCrear(t('sinNuevas')); return; }
        destino.fragmentos = Object.assign({}, destino.fragmentos, r.fragmentos);
        if (!(destino.resumen || []).length) destino.resumen = r.resumen;
        if (!datos.guardar(destino)) { avisarLleno(Object.assign({ nombre: destino.nombre }, r)); return; }
        terminarCreacion(destino, n);
    } else {
        r.preguntas = r.preguntas.slice(0, pedidas);
        const test = Object.assign({ nombre: fuentes[0].nombre.replace(/\.(pdf|docx|pptx|txt|md|jpe?g|png|webp|gif)$/i, '').slice(0, 80) }, r);
        const creado = datos.crear(test);
        if (!creado) { avisarLleno(test); return; }
        terminarCreacion(creado, creado.preguntas.length);
    }
}
function terminarCreacion(p, n) {
    fuentes = [];
    ampliando = null;
    proyectoId = p.id;
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist();
    ir('proyecto');
    avisar(t('generadas', { n }));
}

// ---------- Vista: proyecto ----------
const PENALIZACIONES = [['0', 'penNada'], ['0.25', '0,25'], ['tercio', '1/3'], ['0.5', '0,5'], ['1', '1']];

function vProyecto() {
    const p = datos.proyecto(proyectoId);
    if (!p || p.id === HISTORIA.id) { vista = p ? 'explorar' : 'inicio'; return p ? vExplorar() : vInicio(); }
    const e = estadoProyecto(p, datos.srs(p.id), hoy());
    const pr = datos.prefs();
    const total = p.preguntas.length;
    const tipos = TIPOS.filter(x => p.preguntas.some(q => q.tipo === x));
    const hist = datos.historial(p.id);
    const examen = textoExamen(p);
    return `<div class="cabecera"><h1>${esc(p.nombre)}</h1>${boton('renombrar', t('renombrar'), 'btn-texto')}</div>
    <div class="ficha"><span class="dominio">${t('dominio')} ${barra(e.dominio, t('dominio'))}<b>${e.dominio}%</b></span>
        <span class="meta">${t('nPreg', { n: total })}${examen ? ' · ' + examen : ''}</span></div>
    ${e.pendientes.length ? `<div class="fila">${boton('repasar', t('repasar', { n: e.pendientes.length }), 'btn')}
        ${e.falladas.length && e.falladas.length !== e.pendientes.length ? boton('falladas', t('falladas', { n: e.falladas.length })) : ''}</div>` : ''}
    <form class="hoja marcas" data-f="empezar"><h2>${t('hacerTest')}</h2><div class="rejilla">
        ${campo(`${t('cuantas')} <em>${t('dePreg', { n: total })}</em>`, `<input type="number" name="n" min="1" max="${total}" value="${Math.min(pr.n || 10, total)}" required>`)}
        ${campo(t('correccion'), `<select name="correccion">${opcionesHtml([['ya', t('alMomento')], ['final', t('alFinal')]], pr.correccion)}</select>`)}
        ${campo(t('tipo'), `<select name="tipo">${opcionesHtml([['', t('mixto')]].concat(tipos.map(x => [x, t(x)])), '')}</select>`)}
        ${campo(t('orden'), `<select name="orden">${opcionesHtml([['azar', t('aleatorio')], ['temas', t('secuencial')]], pr.orden)}</select>`)}
        ${campo(t('penaliza'), `<select name="pen">${opcionesHtml(PENALIZACIONES.map(([v, k]) => [v, TXT[k] ? t(k) : k]), pr.pen || '0')}</select>`)}
        ${campo(t('tiempo'), `<input type="number" name="min" min="1" max="300" placeholder="${t('sinLimite')}" value="${esc(pr.min || '')}">`)}
    </div><div class="fila"><button class="btn">${t('empezar')}</button>${boton('tarjetas', t('tarjetas'))}${boton('jugarCon', t('juegos'), 'btn-sec', `data-f="${esc(p.id)}"`)}</div></form>
    ${(p.resumen || []).length ? `<details class="hoja"><summary>${t('resumen')}</summary><ul class="resumen">${p.resumen.map(x => `<li>${esc(x)}</li>`).join('')}</ul></details>` : ''}
    ${e.temas.length > 1 ? `<section class="hoja"><h2>${t('temas')}</h2><p class="meta">${t('temasInfo')}</p><ul class="temas">${e.temas.map(x =>
        `<li><button type="button" data-a="tema" data-tema="${esc(x.tema)}" aria-label="${esc(t('practicarTema', { x: x.tema }))}, ${x.dominio}%">
        <span>${esc(x.tema)}</span>${barra(x.dominio, t('dominio'))}<b>${x.dominio}%</b></button></li>`).join('')}</ul></section>` : ''}
    ${hist.length ? `<section class="hoja"><h2>${t('historial')}</h2>${historialHtml(hist)}</section>` : ''}
    <section class="hoja"><h2>${t('herramientas')}</h2>
        ${campo(t('fechaExamen'), `<input type="date" data-c="examen" min="${hoy()}" value="${esFecha(p.examen) ? p.examen : ''}">`, t('fechaExamenInfo'))}
        <div class="fila">${boton('editor', t('editarPreg'))}${total < MAX_PREGUNTAS ? boton('ampliar', t('masPreg')) : ''}${boton('imprimir', t('imprimir'))}
        ${boton('compartir', t('compartir'))}${boton('fichero', t('descargar'))}${boton('borrar', t('eliminar'), 'btn-texto peligro')}</div></section>`;
}
function historialHtml(hist) {
    return `<ol class="historial">${hist.map(h => `<li title="${esc(h.fecha)}: ${+h.porcentaje || 0}%">
        <i style="height:${Math.max(3, +h.porcentaje || 0) * 0.7}px"></i><span>${+h.porcentaje || 0}</span></li>`).join('')}</ol>`;
}

// ---------- Vista: editor ----------
function vEditor() {
    const p = datos.proyecto(proyectoId);
    if (!p) { vista = 'inicio'; return vInicio(); }
    return `<div class="cabecera"><h1>${t('editarPreg')}</h1>${boton('volver', t('volverProy'), 'btn-texto')}</div>
    <div class="fila buscador"><input type="search" id="buscar" value="${esc(busqueda)}" placeholder="${t('buscar')}" aria-label="${t('buscar')}">
        ${p.preguntas.length < MAX_PREGUNTAS ? boton('nuevaPreg', t('nuevaPreg')) : ''}</div>
    <ul class="editor" id="listaEditor">${editorHtml(p)}</ul>`;
}
function editorHtml(p) {
    const b = normalizar(busqueda);
    return p.preguntas.filter(q => !b || normalizar(q.enunciado + ' ' + q.tema + ' ' + textoCorrecta(q)).includes(b)).map(q =>
        `<li class="hoja"><span class="meta">${esc(q.tema)} · ${t(q.tipo)}</span><p>${esc(q.enunciado)}</p>
        <p class="solucion">${esc(textoCorrecta(q))}</p><div class="fila">
        ${boton('editarPreg', t('editar'), 'btn-texto', `data-id="${q.id}"`)}${boton('borrarPreg', t('eliminar'), 'btn-texto peligro', `data-id="${q.id}"`)}</div></li>`).join('');
}
async function editarPregunta(q) {
    let tipo = q && q.tipo;
    if (!tipo) {
        const r = await dialogo(`<h2>${t('nuevaPreg')}</h2>${campo(t('tipo'), `<select name="tipo">${opcionesHtml(TIPOS.map(x => [x, t(x)]))}</select>`)}`, t('siguiente'));
        if (!r) return;
        tipo = r.tipo;
    }
    const base = q || { tipo, tema: '', enunciado: '', explicacion: '' };
    const area = (n, v, filas) => `<textarea name="${n}" rows="${filas || 3}">${esc(v)}</textarea>`;
    const lineas = v => (v || []).join('\n');
    const propios = {
        'opcion-multiple': () => campo(t('opcionesL'), area('opciones', lineas(base.opciones), 4)) + campo(t('numCorrecta'), `<input type="number" name="correcta" min="1" max="6" value="${(base.correcta || 0) + 1}">`),
        'verdadero-falso': () => campo(t('laCorrecta'), `<select name="correcta">${opcionesHtml([['true', t('v')], ['false', t('f')]], base.correcta)}</select>`),
        'completar': () => campo(t('validas'), area('validas', lineas(base.respuestasValidas))),
        'respuesta-corta': () => campo(t('validas'), area('validas', lineas(base.respuestasValidas))) + campo(t('claves'), area('claves', lineas(base.palabrasClave)))
            + campo(t('minClaves'), `<input type="number" name="minimo" min="1" max="20" value="${base.minimoClaves || 1}">`)
    }[tipo]();
    const montar = v => {
        const sep = s => (s || '').split('\n').map(x => x.trim()).filter(Boolean);
        return validarPregunta(Object.assign({}, base, {
            enunciado: v.enunciado, tema: v.tema, explicacion: v.explicacion,
            opciones: sep(v.opciones), correcta: tipo === 'opcion-multiple' ? v.correcta - 1 : v.correcta, correctaBool: undefined,
            respuestasValidas: sep(v.validas), palabrasClave: sep(v.claves), minimoClaves: v.minimo
        }));
    };
    const v = await dialogo(`<h2>${t(tipo)}</h2>${campo(t('enunciado'), area('enunciado', base.enunciado), tipo === 'completar' ? t('huecoAyuda') : '')}
        ${propios}${campo(t('explicacion'), area('explicacion', base.explicacion))}${campo(t('tema'), `<input name="tema" maxlength="120" value="${esc(base.tema)}">`)}`,
    t('guardar'), { validar: x => (montar(x) ? '' : t('pregInvalida')) });
    if (!v) return;
    const p = datos.proyecto(proyectoId);
    const nueva = montar(v);
    p.preguntas = q ? p.preguntas.map(x => x.id === q.id ? nueva : x) : [nueva].concat(p.preguntas);
    if (!datos.guardar(p)) { avisarLleno(p); return; }
    ir('editor', true);
    avisar(t('guardado'));
}

// ---------- Sesiones ----------
function nuevaSesion(modo, lista, opciones) {
    if (!lista.length) return;
    detenerReloj();
    sesion = Object.assign({ modo, final: false, pen: '0', i: 0, limite: null, fin: false }, opciones, {
        items: lista.map(({ pid, p }) => ({
            pid, p, resp: null, ok: null, pista: false, segundo: false, nueva: '',
            orden: p.tipo === 'opcion-multiple' ? barajar(p.opciones.map((_, i) => i)) : null
        }))
    });
    guardarSesion();
    ir(modo === 'tarjetas' ? 'tarjetas' : 'test');
}
function guardarSesion() {
    if (sesion && !sesion.fin) escribir(CLAVES.sesion, sesion);
    else { try { localStorage.removeItem(CLAVES.sesion); } catch (e) { /* bloqueado */ } }
}
function deProyecto(preguntas) { return preguntas.map(p => ({ pid: proyectoId, p })); }

function textoCorrecta(p) {
    if (p.tipo === 'opcion-multiple') return p.opciones[p.correcta];
    if (p.tipo === 'verdadero-falso') return t(p.correcta ? 'v' : 'f');
    return p.respuestasValidas[0] || t('conceptos') + ': ' + p.palabrasClave.join(', ');
}
function textoRespuesta(x) {
    if (x.resp === null) return t('blancos');
    if (x.p.tipo === 'opcion-multiple') return x.p.opciones[x.resp];
    if (x.p.tipo === 'verdadero-falso') return t(x.resp ? 'v' : 'f');
    return x.resp;
}

function hojaHtml(revelar, navegable) {
    return `<ol class="omr" aria-label="${t('hoja')}">${sesion.items.map((x, i) => {
        const estado = x.resp === null ? 'enBlanco' : revelar && x.ok !== null ? (x.ok ? 'correcto' : 'incorrecto') : 'respondida';
        const clase = { enBlanco: '', correcto: 'bien', incorrecto: 'mal', respondida: 'llena' }[estado];
        return `<li><button type="button" data-a="saltarA" data-i="${i}" class="${clase}" ${navegable && i === sesion.i ? 'aria-current="step"' : ''}
            aria-label="${i + 1}, ${t(estado)}">${i + 1}</button></li>`;
    }).join('')}</ol>`;
}

function vTest() {
    const x = sesion.items[sesion.i];
    const p = x.p;
    const n = sesion.items.length;
    const cerrada = !sesion.final && x.ok !== null;
    const ultima = sesion.i === n - 1;
    const enunciado = esc(x.segundo && p.enunciadoSecundario ? p.enunciadoSecundario : p.enunciado).replace(/____/g, '<span class="hueco"></span>');

    let zona;
    if (p.tipo === 'opcion-multiple' || p.tipo === 'verdadero-falso') {
        const ops = p.tipo === 'opcion-multiple' ? x.orden.map((o, k) => [o, LETRAS[k], p.opciones[o]]) : [[true, t('v')[0], t('v')], [false, t('f')[0], t('f')]];
        zona = `<div class="opciones" role="group">${ops.map(([valor, letra, txt], k) => {
            const elegida = x.resp === valor;
            const marca = cerrada && valor === p.correcta ? 'bien' : cerrada && elegida ? 'mal' : elegida ? 'elegida' : '';
            return `<button type="button" class="opcion ${marca}" data-a="responder" data-k="${k}" aria-pressed="${elegida}" ${cerrada ? 'disabled' : ''}>
                <span class="burbuja">${marca === 'bien' ? '✓' : marca === 'mal' ? '✕' : letra}</span><span>${esc(txt)}</span></button>`;
        }).join('')}</div>`;
    } else {
        zona = `<form data-f="escrita" class="escrita"><input id="escrita" name="r" autocomplete="off" autocapitalize="off" maxlength="500"
            aria-label="${t('tuRespuesta')}" placeholder="${t('tuRespuesta')}" value="${esc(x.resp)}" ${cerrada ? 'disabled' : ''}>
            ${sesion.final || cerrada ? '' : `<button class="btn">${t('comprobar')}</button>`}</form>`;
    }
    return `<div class="cabecera"><h1 class="contador">${t('pregDe', { a: sesion.i + 1, b: n })}</h1>
        <span id="reloj" role="timer" ${sesion.limite ? '' : 'hidden'}></span>${boton('salir', t('salir'), 'btn-texto')}</div>
    <article class="hoja marcas pregunta">
        <p class="meta">${esc(p.tema)} · ${t(p.tipo)}</p>
        <p class="enunciado">${enunciado}</p>
        ${p.enunciadoSecundario ? boton('segundo', t('otroIdioma'), 'btn-texto') : ''}
        ${zona}
        ${p.pista && !cerrada ? (x.pista ? `<p class="pista">${esc(p.pista)}</p>` : boton('pista', t('pista'), 'btn-texto')) : ''}
        <div aria-live="polite">${cerrada ? correccionHtml(x) : ''}</div>
    </article>
    <div class="fila entre">${boton('anterior', t('anterior'), 'btn-sec', sesion.i ? '' : 'disabled')}
        ${ultima ? boton('entregar', t('entregar'), 'btn') : boton('siguiente', !sesion.final && !cerrada ? t('saltar') : t('siguiente'), cerrada || sesion.final ? 'btn' : 'btn-sec')}</div>
    ${hojaHtml(!sesion.final, true)}
    <p class="meta teclas">${t('teclas')}</p>`;
}
function correccionHtml(x) {
    const p = x.p;
    const escrita = p.tipo === 'completar' || p.tipo === 'respuesta-corta';
    const pr = datos.proyecto(x.pid);
    const hayTexto = p.referencia && pr && (pr.fragmentos || {})[p.referencia];
    return `<div class="correccion ${x.ok ? 'bien' : 'mal'}"><strong>${t(x.ok ? 'correcto' : 'incorrecto')}</strong>
        ${!x.ok && escrita ? `<p>${p.respuestasValidas.length ? t('laCorrecta') + ': ' : ''}<b>${esc(textoCorrecta(p))}</b></p>` : ''}
        ${p.explicacion ? `<p>${esc(p.explicacion)}</p>` : ''}
        ${x.nueva ? `<p class="reformulada">${esc(x.nueva)}</p>` : ''}
        <div class="fila">${hayTexto ? boton('fragmento', t('verTexto'), 'btn-texto') : ''}
        ${!x.ok ? boton('reformular', t('deOtraForma'), 'btn-texto') : ''}
        ${!x.ok && escrita ? boton('eraBuena', t('eraBuena'), 'btn-texto') : ''}</div></div>`;
}

function responder(valor) {
    const x = sesion.items[sesion.i];
    if (sesion.final) {
        x.resp = x.resp === valor ? null : valor; // pulsar otra vez borra la marca
    } else {
        if (x.ok !== null) return;
        x.resp = valor;
        x.ok = corregir(x.p, valor);
        x.previa = datos.registrar(x.pid, x.p.id, x.ok);
    }
    guardarSesion();
    ir('test', true);
    if (!sesion.final) { const b = $('[data-a="siguiente"],[data-a="entregar"]'); if (b) b.focus({ preventScroll: true }); }
}
function mover(i) {
    if (i < 0 || i >= sesion.items.length) return;
    sesion.i = i;
    guardarSesion();
    ir(sesion.modo === 'tarjetas' ? 'tarjetas' : 'test', false, true);
    const c = $('#escrita');
    if (c && !c.disabled) c.focus({ preventScroll: true });
}
async function entregar() {
    const blancos = sesion.items.filter(x => x.resp === null).length;
    const actual = sesion;
    if (blancos && !(await confirmar(t('entregarBlancos', { n: blancos }), t('entregar'), { cancelar: t('seguir') }))) return;
    if (sesion === actual && !sesion.fin) terminar();
}
function terminar() {
    detenerReloj();
    if (sesion.final) {
        sesion.items.filter(x => x.resp !== null).forEach(x => {
            x.ok = corregir(x.p, x.resp);
            x.previa = datos.registrar(x.pid, x.p.id, x.ok);
        });
    }
    sesion.fin = true;
    sesion.r = puntuar(sesion.items, sesion.pen);
    if (sesion.unidad && sesion.modo !== 'tarjetas') datos.marcarTema(sesion.unidad, true);
    if (sesion.modo === 'test') datos.anotar(sesion.items[0].pid, sesion.r);
    guardarSesion();
    const d = $('#dialogo');
    if (d.open) d.close();
    ir('resultado');
}

function detenerReloj() { clearInterval(relojId); relojId = null; }
function controlarReloj() {
    detenerReloj();
    if (!sesion || sesion.fin || !sesion.limite) return;
    // Se mide contra la hora de fin: sigue siendo exacto si el móvil suspende la pestaña
    const tic = () => {
        const s = Math.max(0, Math.ceil((sesion.limite - Date.now()) / 1000));
        const r = $('#reloj');
        if (r) {
            r.textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
            r.classList.toggle('urgente', s <= 30);
        }
        if (!s && vista === 'test') { terminar(); avisar(t('tiempoFin')); }
    };
    tic();
    if (sesion && !sesion.fin) relojId = setInterval(tic, 500);
}

// ---------- Vista: tarjetas ----------
function vTarjetas() {
    const x = sesion.items[sesion.i];
    const p = x.p;
    return `<div class="cabecera"><h1 class="contador">${t('tarjetas')}: ${sesion.i + 1}/${sesion.items.length}</h1>${boton('salir', t('salir'), 'btn-texto')}</div>
    <article class="hoja marcas pregunta tarjeta">
        <p class="meta">${esc(p.tema)}</p><p class="enunciado">${esc(p.enunciado).replace(/____/g, '<span class="hueco"></span>')}</p>
        <div aria-live="polite">${x.vuelta ? `<div class="reverso"><p class="respuesta"><mark>${esc(textoCorrecta(p))}</mark></p><p>${esc(p.explicacion)}</p></div>` : ''}</div>
    </article>
    <div class="fila centro">${x.vuelta
        ? boton('noSabia', t('noSabia')) + boton('laSabia', t('laSabia'), 'btn')
        : boton('voltear', t('voltear'), 'btn')}</div>`;
}
function calificarTarjeta(sabia) {
    const x = sesion.items[sesion.i];
    x.ok = sabia;
    x.resp = '';
    if (sesion.libre) datos.contarHoy();
    else datos.registrar(x.pid, x.p.id, sabia);
    if (sesion.i < sesion.items.length - 1) mover(sesion.i + 1);
    else terminar();
}

// ---------- Vista: resultado ----------
function vResultado() {
    const r = sesion.r;
    const tarjetas = sesion.modo === 'tarjetas';
    const clave = r.porcentaje >= 90 ? 'nivExcelente' : r.porcentaje >= 70 ? 'nivBien' : r.porcentaje >= 50 ? 'nivRegular' : 'nivSuspenso';
    const nf = new Intl.NumberFormat(idiomaUI, { maximumFractionDigits: 2 });
    const falladas = sesion.items.filter(x => x.ok === false).length;
    const unico = sesion.items.every(x => x.pid === sesion.items[0].pid);
    return `<section class="hoja marcas resultado">
        <div class="robot">${owlSVG(r.porcentaje >= 70 ? 'celebrar' : r.porcentaje >= 50 ? 'animar' : 'triste', 156)}</div>
        <div><h1>${t(clave)}</h1>
        <p class="nota"><b>${nf.format(r.nota)}</b><span>/ 10</span></p>
        <p>${t('aciertos')}: <b>${r.aciertos}</b> · ${t('fallos')}: <b>${r.fallos}</b> · ${t('blancos')}: <b>${r.blancos}</b></p>
        ${r.descuento ? `<p class="meta">${t('descuento', { x: nf.format(r.descuento) })}</p>` : ''}
        ${falladas && !sesion.libre ? `<p class="meta">${t('volveran')}</p>` : ''}</div>
        ${hojaHtml(true, false)}
    </section>
    <div class="fila">${falladas ? boton('repetirFalladas', t('falladas', { n: falladas }), 'btn') : ''}
        ${sesion.modo === 'test' ? boton('otroTest', t('otroTest')) : ''}
        ${unico ? boton('volver', t(sesion.unidad ? 'volverTema' : sesion.items[0].pid === HISTORIA.id ? 'verCurso' : 'volverProy')) : boton('inicio', t('inicio'))}</div>
    <h2>${t('revision')}</h2>
    <ol class="revision">${sesion.items.map((x, i) => `<li class="hoja ${x.ok === null ? '' : x.ok ? 'bien' : 'mal'}" id="rev${i}" tabindex="-1">
        <p class="enunciado">${i + 1}. ${esc(x.p.enunciado)}</p>
        ${tarjetas ? '' : `<p>${t('tuRespuesta')}: <b>${esc(textoRespuesta(x))}</b> ${x.ok === null ? '' : `<span class="veredicto">${t(x.ok ? 'correcto' : 'incorrecto')}</span>`}</p>`}
        ${x.ok && !tarjetas ? '' : `<p class="solucion">${t('laCorrecta')}: <b>${esc(textoCorrecta(x.p))}</b></p>`}
        ${x.p.explicacion ? `<p class="meta">${esc(x.p.explicacion)}</p>` : ''}</li>`).join('')}</ol>`;
}

// ---------- Importar ----------
async function recibirTest(d) {
    if (d && d.quizy === 'copia') {
        const n = datos.restaurar(d);
        if (n < 0) { alertar(t('errLleno')); return; }
        ir('inicio');
        avisar(t('restaurados', { n }));
        return;
    }
    const test = validarTest(d);
    if (!test) { alertar(t('errImportar')); return; }
    // Identificadores nuevos: el mismo test puede importarse dos veces sin mezclar progreso
    test.preguntas.forEach(p => { p.id = nuevoId('q'); });
    const r = await dialogo(`<p>${t('importarQ', { n: test.preguntas.length })}</p>${campo(t('nombre'), `<input name="nombre" maxlength="80" required value="${esc(test.nombre || 'Quizy')}">`)}`, t('guardar'));
    if (!r) return;
    test.nombre = r.nombre.trim() || 'Quizy';
    const p = datos.crear(test);
    if (!p) { avisarLleno(test); return; }
    proyectoId = p.id;
    ir('proyecto');
}
async function recibirEnlace() {
    if (!/^#(t|test)=/.test(location.hash)) return;
    const hash = location.hash;
    history.replaceState(history.state, '', location.pathname + location.search);
    let d = null;
    try { d = await desdeEnlace(hash); } catch (e) { console.error(e); }
    recibirTest(d);
}

function imprimir(p) {
    const ls = p.preguntas.map(q => {
        const cuerpo = q.tipo === 'opcion-multiple' ? `<ol type="A">${q.opciones.map(o => `<li>${esc(o)}</li>`).join('')}</ol>`
            : q.tipo === 'verdadero-falso' ? `<p>○ ${t('v')} &nbsp; ○ ${t('f')}</p>`
            : q.tipo === 'respuesta-corta' ? '<p class="linea"></p><p class="linea"></p>' : '';
        return `<li><p>${esc(q.enunciado).replace(/____/g, '______________')}</p>${cuerpo}</li>`;
    }).join('');
    const sol = p.preguntas.map(q => `<li>${q.tipo === 'opcion-multiple' ? LETRAS[q.correcta] + '. ' : ''}${esc(textoCorrecta(q))}</li>`).join('');
    $('#impresion').innerHTML = `<h1>${esc(p.nombre)}</h1><p class="datos"><span>${t('nombre')}:</span><span>${t('impFecha')}:</span><span>${t('impNota')}:</span></p>
        <ol class="examen">${ls}</ol><section><h2>${t('impSoluciones')}</h2><ol>${sol}</ol></section>`;
    window.print();
}

// ---------- Acciones ----------
const acciones = {
    inicio() { ir('inicio'); },
    nuevo() { ampliando = null; fuentes = []; ir('crear'); },
    ampliar() { ampliando = proyectoId; fuentes = []; ir('crear'); },
    quitar(el) { fuentes.splice(+el.dataset.i, 1); repintarFuentes(); },
    generar,
    ejemplo() {
        const p = datos.crear(validarTest({ nombre: 'Flexibilidad – 3º ESO', preguntas: EJEMPLO_PREGUNTAS, fragmentos: EJEMPLO_FRAGMENTOS }));
        if (!p) { alertar(t('errLleno')); return; }
        proyectoId = p.id;
        ir('proyecto');
    },
    copia() { descargar('quizy-' + hoy(), datos.copia()); },
    abrir(el) { proyectoId = el.dataset.id; ir('proyecto'); },
    volver() {
        if (vista === 'resultado') {
            if (sesion.unidad) { unidadId = sesion.unidad; ir('unidad'); return; }
            proyectoId = sesion.items[0].pid;
        }
        ir('proyecto');
    },
    repasarTodo() { nuevaSesion('repaso', barajar(pendientesDeHoy()).slice(0, 30)); },
    repasar() { nuevaSesion('repaso', deProyecto(barajar(estadoProyecto(datos.proyecto(proyectoId), datos.srs(proyectoId), hoy()).pendientes))); },
    falladas() { nuevaSesion('repaso', deProyecto(barajar(estadoProyecto(datos.proyecto(proyectoId), datos.srs(proyectoId), hoy()).falladas))); },
    repetirFalladas() { nuevaSesion(sesion.libre ? 'tarjetas' : 'repaso', barajar(sesion.items.filter(x => x.ok === false).map(x => ({ pid: x.pid, p: x.p }))), { libre: sesion.libre, unidad: sesion.unidad }); },
    tema(el) { nuevaSesion('repaso', deProyecto(barajar(datos.proyecto(proyectoId).preguntas.filter(p => p.tema === el.dataset.tema)))); },
    tarjetas() { nuevaSesion('tarjetas', deProyecto(elegirPreguntas(datos.proyecto(proyectoId).preguntas, +$('[name=n]').value || 10, 'azar'))); },
    otroTest() { proyectoId = sesion.items[0].pid; empezarTest(datos.prefs()); },
    reanudar() { ir(sesion.modo === 'tarjetas' ? 'tarjetas' : 'test'); },
    descartar() { sesion = null; guardarSesion(); ir('inicio'); },

    async renombrar() {
        const p = datos.proyecto(proyectoId);
        const r = await dialogo(campo(t('nombre'), `<input name="nombre" maxlength="80" required value="${esc(p.nombre)}">`), t('guardar'));
        if (!r || !r.nombre.trim()) return;
        p.nombre = r.nombre.trim();
        if (!datos.guardar(p)) alertar(t('errLleno'));
        ir('proyecto', true);
    },
    editor() { busqueda = ''; ir('editor'); },
    nuevaPreg() { return editarPregunta(null); },
    editarPreg(el) { return editarPregunta(datos.proyecto(proyectoId).preguntas.find(q => q.id === el.dataset.id)); },
    async borrarPreg(el) {
        const p = datos.proyecto(proyectoId);
        if (p.preguntas.length === 1) { alertar(t('ultimaPreg')); return; }
        if (!(await confirmar(t('borrarPreg'), t('eliminar'), { peligro: true }))) return;
        p.preguntas = p.preguntas.filter(q => q.id !== el.dataset.id);
        datos.guardar(p);
        ir('editor', true);
    },
    imprimir() { imprimir(datos.proyecto(proyectoId)); },
    fichero() { const p = datos.proyecto(proyectoId); descargar(p.nombre + '.test', paraFichero(p)); },
    async compartir() {
        const p = datos.proyecto(proyectoId);
        let url = '';
        try { url = await aEnlace(p); } catch (e) { console.error(e); }
        if (!url || url.length > 16000) { acciones.fichero(); avisar(t('enlaceLargo')); return; }
        if (navigator.share && matchMedia('(pointer: coarse)').matches) {
            try { await navigator.share({ title: p.nombre, url }); return; }
            catch (e) { if (e.name === 'AbortError') return; }
        }
        try { await navigator.clipboard.writeText(url); avisar(t('enlaceCopiado')); }
        catch (e) { dialogo(campo(t('compartir'), `<input readonly value="${esc(url)}">`), t('cerrar'), { sinCancelar: true }); }
    },
    async borrar() {
        const p = datos.proyecto(proyectoId);
        if (!(await confirmar(t('borrarProy', { x: esc(p.nombre) }), t('eliminar'), { peligro: true }))) return;
        datos.borrar(p.id);
        if (sesion && sesion.items.some(x => x.pid === p.id)) { sesion = null; guardarSesion(); }
        ir('inicio');
    },

    responder(el) {
        const x = sesion.items[sesion.i];
        responder(x.p.tipo === 'opcion-multiple' ? x.orden[+el.dataset.k] : el.dataset.k === '0');
    },
    pista() { sesion.items[sesion.i].pista = true; ir('test', true); },
    segundo() { const x = sesion.items[sesion.i]; x.segundo = !x.segundo; ir('test', true); },
    anterior() { mover(sesion.i - 1); },
    siguiente() { mover(sesion.i + 1); },
    saltarA(el) {
        if (vista === 'resultado') { const r = $('#rev' + el.dataset.i); r.scrollIntoView({ block: 'center' }); r.focus({ preventScroll: true }); }
        else mover(+el.dataset.i);
    },
    entregar,
    // El test queda guardado y se puede continuar desde el inicio
    salir() { ir('inicio'); },
    fragmento() {
        const x = sesion.items[sesion.i];
        const f = datos.proyecto(x.pid).fragmentos[x.p.referencia];
        dialogo(`<h2>${esc(f.titulo)}</h2><div class="fragmento"></div>`, t('cerrar'), { sinCancelar: true });
        pintarFragmento($('#dialogo .fragmento'), f.texto);
    },
    async reformular(el) {
        const x = sesion.items[sesion.i];
        el.disabled = true;
        el.textContent = t('pensando');
        try { x.nueva = String(await reformular(x.p, textoRespuesta(x), textoCorrecta(x.p), datos.prefs().idioma || IDIOMAS_IA[IDIOMAS.indexOf(idiomaUI)])); }
        catch (e) { avisar(e.message); }
        // Puede haber cambiado de pregunta mientras respondía la IA
        if (vista === 'test' && sesion && sesion.items[sesion.i] === x) ir('test', true);
    },
    eraBuena() {
        const x = sesion.items[sesion.i];
        x.ok = true;
        datos.registrar(x.pid, x.p.id, true, x.previa);
        guardarSesion();
        ir('test', true);
    },
    voltear() { sesion.items[sesion.i].vuelta = true; ir('tarjetas', true); $('[data-a=laSabia]').focus({ preventScroll: true }); },
    noSabia() { calificarTarjeta(false); },
    laSabia() { calificarTarjeta(true); },
    async instalar() {
        if (!promptInstalar) return;
        promptInstalar.prompt();
        await promptInstalar.userChoice;
        promptInstalar = null;
        $('#instalar').hidden = true;
    },
    cerrarIos() { $('#ios').hidden = true; try { localStorage.setItem(CLAVE_IOS, '1'); } catch (e) { /* bloqueado */ } }
};

function elegirPreguntas(pool, n, orden) {
    const elegidas = barajar(pool).slice(0, n);
    if (orden !== 'temas') return elegidas;
    const temas = [...new Set(pool.map(p => p.tema))];
    return elegidas.sort((a, b) => temas.indexOf(a.tema) - temas.indexOf(b.tema));
}
function empezarTest(o) {
    let pool = datos.proyecto(proyectoId).preguntas;
    if (o.tipo) pool = pool.filter(p => p.tipo === o.tipo);
    if (!pool.length) { avisar(t('sinTipo')); return; }
    nuevaSesion('test', deProyecto(elegirPreguntas(pool, +o.n || 10, o.orden)), {
        final: o.correccion === 'final', pen: o.pen || '0', limite: +o.min > 0 ? Date.now() + o.min * 60000 : null
    });
}

const formularios = {
    texto(f) {
        const nueva = leerEntradaTexto(f.entrada.value);
        if (!nueva) { f.entrada.focus(); return; }
        fuentes.push(nueva);
        f.entrada.value = '';
        repintarFuentes();
    },
    empezar(f) {
        const o = Object.fromEntries(new FormData(f));
        datos.preferir({ n: +o.n, correccion: o.correccion, orden: o.orden, pen: o.pen, min: o.min, tipo: o.tipo });
        empezarTest(o);
    },
    escrita(f) {
        const v = f.r.value.trim();
        if (sesion.final) mover(sesion.i + 1);
        else if (v) responder(v);
    }
};

const cambios = {
    archivos(el) { const l = [...el.files]; el.value = ''; if (l.length) anadirArchivos(l); },
    async importar(el) {
        const f = el.files[0];
        el.value = '';
        if (!f) return;
        let d = null;
        try { d = JSON.parse(await f.text()); } catch (e) { /* recibirTest avisa */ }
        recibirTest(d);
    },
    examen(el) {
        const p = datos.proyecto(proyectoId);
        p.examen = el.value || undefined;
        if (!datos.guardar(p)) { alertar(t('errLleno')); return; }
        ir('proyecto', true);
        avisar(t('guardado'));
    }
};

Object.assign(acciones, accionesEstudio);
Object.assign(formularios, formulariosEstudio);
Object.assign(cambios, cambiosEstudio);

// ---------- Eventos ----------
document.addEventListener('click', ev => {
    const el = ev.target.closest('[data-a]');
    if (el && !el.disabled) acciones[el.dataset.a](el);
});
document.addEventListener('submit', ev => {
    const f = ev.target;
    if (f.getAttribute('method') === 'dialog') return;
    ev.preventDefault();
    if (f.dataset.f) formularios[f.dataset.f](f, ev);
});
document.addEventListener('change', ev => {
    const c = ev.target.dataset.c;
    if (c) cambios[c](ev.target);
    if (ev.target.id === 'idioma') {
        idiomaUI = ev.target.value;
        try { localStorage.setItem(CLAVES.idioma, idiomaUI); } catch (e) { /* bloqueado */ }
        ir(vista, true);
    }
});
document.addEventListener('input', ev => {
    if (ev.target.id === 'buscar') {
        busqueda = ev.target.value;
        $('#listaEditor').innerHTML = editorHtml(datos.proyecto(proyectoId));
    }
    if (ev.target.id === 'escrita' && sesion.final) {
        sesion.items[sesion.i].resp = ev.target.value.trim() || null;
        guardarSesion();
    }
});
document.addEventListener('keydown', ev => {
    if (vista !== 'test' || ev.ctrlKey || ev.metaKey || ev.altKey || $('dialog[open]') || /INPUT|SELECT|TEXTAREA/.test(ev.target.tagName)) return;
    const b = /^[1-6]$/.test(ev.key) && document.querySelectorAll('.opcion')[ev.key - 1];
    if (b && !b.disabled) b.click();
    else if (ev.key === 'ArrowLeft') mover(sesion.i - 1);
    else if (ev.key === 'ArrowRight') mover(sesion.i + 1);
    else if (ev.key === 'Enter' && ev.target.tagName !== 'BUTTON') {
        const s = $('[data-a="siguiente"],[data-a="entregar"]');
        if (s) { ev.preventDefault(); s.click(); }
    }
});
['dragover', 'dragleave', 'drop'].forEach(tipo => document.addEventListener(tipo, ev => {
    if (!ev.dataTransfer || ![...ev.dataTransfer.types].includes('Files')) return;
    ev.preventDefault();
    const z = $('#soltar');
    if (!z) return;
    z.classList.toggle('encima', tipo === 'dragover');
    if (tipo === 'drop' && ev.dataTransfer.files.length) anadirArchivos([...ev.dataTransfer.files]);
}));
// Atrás y adelante del navegador o del móvil
window.addEventListener('popstate', ev => {
    const e = ev.state;
    if (!e) return;
    if ($('#dialogo').open) $('#dialogo').close();
    proyectoId = e.proyectoId;
    unidadId = e.unidadId;
    juegoId = e.juegoId;
    const perdida = /^(test|tarjetas|resultado)$/.test(e.vista) && (!sesion || !!sesion.fin !== (e.vista === 'resultado') || (sesion.modo === 'tarjetas') !== (e.vista === 'tarjetas') && !sesion.fin);
    ir(perdida ? 'inicio' : e.vista, false, true);
});
window.addEventListener('hashchange', recibirEnlace);
window.addEventListener('beforeinstallprompt', ev => { ev.preventDefault(); promptInstalar = ev; $('#instalar').hidden = false; });
window.addEventListener('appinstalled', () => { promptInstalar = null; $('#instalar').hidden = true; });

// ---------- Arranque ----------
datos.migrar();
sesion = leer(CLAVES.sesion, {});
if (!Array.isArray(sesion.items) || !sesion.items.length || sesion.items.some(x => !datos.proyecto(x.pid))) sesion = null;
history.replaceState({ vista, proyectoId, unidadId }, '');
pintar();
recibirEnlace();

if (/iPad|iPhone|iPod/.test(navigator.userAgent) && !navigator.standalone) {
    let cerrado = null;
    try { cerrado = localStorage.getItem(CLAVE_IOS); } catch (e) { /* bloqueado */ }
    $('#ios p').textContent = t('iosInstalar');
    $('#ios button').setAttribute('aria-label', t('cerrar'));
    $('#ios').hidden = !!cerrado;
}
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(e => console.error(e));

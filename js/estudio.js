// Curso, plan diario, práctica de la PAU, tutor y perfil. Usa las utilidades de app.js.
// El temario y la PAU están solo en español, igual que el examen; el resto pasa por t().

// Dirección del Worker del tutor (carpeta worker/). Vacía: el tutor busca en los apuntes sin usar IA.
const TUTOR_URL = '';

let unidadId = null;
let tapado = false;         // palabras clave ocultas para repasar de memoria
let busquedaCurso = '';
let relojPauId = null;
let pensandoTutor = false;

const unidad = id => HISTORIA.unidades.find(u => u.id === id);
const bloqueDe = u => HISTORIA.bloques.find(b => b.n === u.bloque);
const preguntasDe = id => HISTORIA.preguntas.filter(p => p.id.startsWith('he' + id + '-'));
const deCurso = preguntas => preguntas.map(p => ({ pid: HISTORIA.id, p }));
const cursoEmpezado = () => { const c = datos.curso(); return !!(c.plan || Object.keys(c.hechas || {}).length || Object.keys(datos.srs(HISTORIA.id)).length); };
const decimal = n => new Intl.NumberFormat(idiomaUI, { maximumFractionDigits: 2 }).format(n);
function fechaLarga(f, opciones) {
    const [a, m, d] = f.split('-').map(Number);
    return new Intl.DateTimeFormat(idiomaUI, opciones || { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date(a, m - 1, d));
}

// Apuntes: párrafos separados por línea en blanco, listas con "- " y *palabra clave*
function apuntesHtml(txt, ocultar) {
    const linea = s => esc(s).replace(/\*([^*]+)\*/g, ocultar
        ? '<button type="button" class="tapada" data-a="destapar" aria-label="Palabra oculta, pulsa para verla">$1</button>' : '<mark>$1</mark>');
    return txt.split('\n\n').map(par => {
        const partes = [];
        par.split('\n').forEach(l => {
            const punto = l.startsWith('- ');
            const ultima = partes[partes.length - 1];
            if (punto && ultima && ultima.lista) ultima.lista.push(l.slice(2));
            else partes.push(punto ? { lista: [l.slice(2)] } : { p: l });
        });
        return partes.map(x => (x.lista ? `<ul class="resumen">${x.lista.map(l => `<li>${linea(l)}</li>`).join('')}</ul>` : `<p>${linea(x.p)}</p>`)).join('');
    }).join('');
}

// ---------- Navegación inferior ----------
const PESTANAS = [
    ['inicio', '<path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/>'],
    ['explorar', '<path d="M12 6c-2-1.5-5-2-8-1.5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5v-13c-3-.5-6 0-8 1.5zM12 6v13"/>'],
    ['juegos', '<path d="M7.500 7h9a5 5 0 0 1 4.900 4l.6 3.500a2.700 2.700 0 0 1-4.700 2.200L15.500 15h-7l-1.800 1.700A2.700 2.700 0 0 1 2 14.500L2.600 11a5 5 0 0 1 4.900-4zM8 9.500v3M6.500 11h3M15 11h.01M17.500 11h.01"/>'],
    ['crear', '<path d="M12 5v14M5 12h14"/>'],
    ['tutor', '<path d="M4 5h16v11h-8l-4 4v-4H4zM8.5 10.5h.01M12 10.5h.01M15.5 10.5h.01"/>'],
    ['perfil', '<circle cx="12" cy="8" r="4"/><path d="M4.5 20c.8-4 3.7-6 7.5-6s6.7 2 7.5 6"/>']
];
const PESTANA_DE = { proyecto: 'inicio', editor: 'inicio', resultado: 'inicio', plan: 'inicio', unidad: 'explorar', pau: 'explorar', juego: 'juegos' };
function pintarNav() {
    const nav = $('#nav');
    const examen = vista === 'pau' && leer(CLAVES.pau, {}).fase === 'hacer';
    nav.hidden = vista === 'test' || vista === 'tarjetas' || vista === 'juego' || examen;
    document.body.classList.toggle('sin-nav', nav.hidden);
    nav.setAttribute('aria-label', t('navegacion'));
    const activa = PESTANA_DE[vista] || vista;
    nav.innerHTML = PESTANAS.map(([v, d]) => `<button type="button" data-a="pestana" data-v="${v}" ${v === activa ? 'aria-current="page"' : ''}>
        <span class="icono"><svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg></span>${t(v)}</button>`).join('');
}

// ---------- Inicio: plan de hoy ----------
function tarea(hecha, accion, extra, titulo, nota) {
    return `<li><button type="button" class="opcion tarea ${hecha ? 'elegida' : ''}" data-a="${accion}" ${extra}>
        <span class="burbuja" aria-hidden="true">${hecha ? '✓' : ''}</span>
        <span>${titulo}${nota || hecha ? `<small>${nota || t('hecho')}</small>` : ''}</span></button></li>`;
}
function planHoyHtml() {
    const c = datos.curso();
    const h = planDeHoy(c, hoy());
    const pend = pendientesDeHoy().length;
    const simulacroHecho = (c.practicas || []).some(p => p.f === hoy() && p.m === 10);
    const filas = h.temas.map(id => tarea(!!c.hechas && !!c.hechas[id], 'unidad', `data-id="${id}"`, t('tareaTema', { x: esc(unidad(id).titulo) }),
        h.atrasadas.includes(id) ? t('atrasado') : ''));
    if (h.simulacro) filas.push(tarea(simulacroHecho, 'simulacro', '', t('tareaSimulacro')));
    if (pend) filas.push(tarea(false, 'repasarTodo', '', t('tareaRepaso', { n: pend })));
    else if (datos.hechasHoy()) filas.push(tarea(true, 'inicio', '', t('tareaRepasoHecha')));
    const falta = h.temas.some(id => !(c.hechas || {})[id]) || pend || (h.simulacro && !simulacroHecho);
    const dias = c.examen >= hoy() ? diasEntre(hoy(), c.examen) : null;
    return `<section class="hoja marcas hoy">
        <div class="hoy-cabeza"><div><p class="meta">${esc(fechaLarga(hoy()))}</p><h1>${t(falta ? 'hoyToca' : filas.length ? 'hoyHecho' : 'hoyLibre')}</h1></div>
            <div class="robot">${owlSVG(falta ? 'animar' : 'feliz', 104)}</div></div>
        ${filas.length ? `<ul class="opciones">${filas.join('')}</ul>` : ''}
        ${h.siguiente ? `<p class="meta">${t('siguienteTema', { x: esc(unidad(h.siguiente.id).titulo), f: esc(fechaLarga(h.siguiente.fecha)) })}</p>` : ''}
        <div class="fila">${dias === null ? '' : `<span class="sello">${dias ? t('examenEn', { n: dias }) : t('examenHoy')}</span>`}
        ${h.atrasadas.length > 1 ? boton('reajustar', t('reajustar'), 'btn-texto') : ''}${boton('plan', t('planCambiar'), 'btn-texto')}</div>
    </section>`;
}
function promoCurso() {
    return `<section class="hoja promo"><h2>${HISTORIA.nombre}</h2><p>${t('cursoPromo')}</p><div class="fila">${boton('pestana', t('verCurso'), 'btn-sec', 'data-v="explorar"')}</div></section>`;
}

// ---------- Plan ----------
function crearPlan(examen, semana) {
    const hechas = datos.curso().hechas || {};
    const faltan = HISTORIA.unidades.map(u => u.id).filter(id => !hechas[id]);
    const r = repartir(faltan, hoy(), examen, semana);
    // Lo ya estudiado conserva su fecha para que el calendario quede completo
    Object.keys(hechas).forEach(id => { r.plan[id] = hechas[id]; });
    return datos.guardarCurso({ examen, semana, plan: r.plan, simulacros: r.simulacros });
}
function vPlan() {
    const c = datos.curso();
    const semana = c.semana || [1, 2, 3, 4, 5];
    const inicial = d => new Intl.DateTimeFormat(idiomaUI, { weekday: 'narrow' }).format(new Date(2024, 0, 7 + d));
    const nombre = d => new Intl.DateTimeFormat(idiomaUI, { weekday: 'long' }).format(new Date(2024, 0, 7 + d));
    return `<h1>${t('planTitulo')}</h1><p>${t('planInfo')}</p>
    <form class="hoja marcas" data-f="plan">
        ${campo(t('fechaExamen'), `<input type="date" name="examen" required min="${sumarDias(hoy(), 1)}" max="${sumarDias(hoy(), 730)}" value="${c.examen > hoy() ? c.examen : ''}">`, t('fechaOficial'))}
        <fieldset class="semana"><legend>${t('planSemana')}</legend>${[1, 2, 3, 4, 5, 6, 0].map(d =>
        `<label class="marcable"><input type="checkbox" class="oculto" name="dia" value="${d}" aria-label="${esc(nombre(d))}" ${semana.includes(d) ? 'checked' : ''}><span class="burbuja" aria-hidden="true">${esc(inicial(d).toUpperCase())}</span></label>`).join('')}</fieldset>
        <p class="error" role="alert" hidden></p>
        <div class="fila"><button class="btn">${t(c.plan ? 'planCambiar' : 'planCrear')}</button></div>
    </form>${c.plan ? calendarioHtml(c) : ''}`;
}
function calendarioHtml(c) {
    const dias = {};
    const anotar = (f, x) => { (dias[f] = dias[f] || []).push(x); };
    Object.keys(c.plan).filter(unidad).forEach(id => {
        const hecha = (c.hechas || {})[id];
        anotar(hecha || c.plan[id], `<button type="button" data-a="unidad" data-id="${id}" class="${hecha ? 'hecha' : ''}">${hecha ? '✓ ' : ''}${esc(unidad(id).titulo)}</button>`);
    });
    (c.simulacros || []).forEach(f => anotar(f, `<button type="button" data-a="simulacro"><mark>${t('simulacro')}</mark></button>`));
    return `<section class="hoja"><h2>${t('planCalendario')}</h2><ol class="calendario">${Object.keys(dias).sort().map(f =>
        `<li><time datetime="${f}">${esc(fechaLarga(f, { weekday: 'short', day: 'numeric', month: 'short' }))}</time><div>${dias[f].join('')}</div></li>`).join('')}</ol></section>`;
}

// ---------- Explorar: el temario ----------
const PAPEL = { 1: ['Agrupación I', 'Sale en las cuestiones: 3 puntos'], 2: ['Agrupación II', 'Documento en el itinerario A, tema en el B'], 3: ['Agrupación III', 'Tema en el itinerario A, documento en el B'] };
const REVISION = 'Apuntes y preguntas originales de Quizy, basados en el índice oficial de la PAU de Andalucía 2026-27. Aún no los ha revisado un docente: si algo no cuadra con tu clase, pregunta a tu profesor o profesora.';

function vExplorar() {
    const c = datos.curso();
    const hechas = c.hechas || {};
    const e = estadoProyecto(HISTORIA, datos.srs(HISTORIA.id), hoy());
    const n = HISTORIA.unidades.filter(u => hechas[u.id]).length;
    return `<div class="es" lang="es"><div class="cabecera"><h1>${HISTORIA.nombre}</h1></div>
    <p class="meta">${HISTORIA.curso} · PAU de Andalucía · ${HISTORIA.unidades.length} temas · ${HISTORIA.preguntas.length} preguntas</p>
    <div class="ficha"><span class="dominio">${n} de ${HISTORIA.unidades.length} estudiados ${barra(Math.round(n / HISTORIA.unidades.length * 100), 'Temas estudiados')}</span>
        <span class="dominio">Dominio ${barra(e.dominio, 'Dominio')}<b>${e.dominio}%</b></span></div>
    <section class="hoja marcas examen-pau"><h2>El examen, punto a punto</h2>${puntosPau()}
        <div class="fila">${boton('simulacro', leer(CLAVES.pau, {}).fase === 'hacer' ? 'Continuar la práctica' : 'Hacer un simulacro', 'btn')}${c.plan ? '' : boton('plan', 'Crear mi plan de estudio')}</div></section>
    <input type="search" id="buscarCurso" value="${esc(busquedaCurso)}" placeholder="Busca: Cánovas, 1812, desamortización…" aria-label="Buscar en el temario">
    <div id="temario">${temarioHtml()}</div>
    <p class="meta">${REVISION}</p></div>`;
}
function puntosPau() {
    const grupo = (n, titulo, detalle) => `<li><span class="puntos" aria-hidden="true">${'<i class="burbuja"></i>'.repeat(n)}</span><b>${titulo}: ${n} puntos</b><small>${detalle}</small></li>`;
    return `<ul class="reparto">${grupo(3, 'Cuestiones', 'Respondes 2 de 4, sobre los bloques 1 a 4')}${grupo(4, 'Documento', 'Eliges 1 de 2 en tu itinerario')}${grupo(3, 'Tema', 'Desarrollas 1 de 2 del mismo itinerario')}</ul>`;
}
function temarioHtml() {
    if (busquedaCurso.trim()) {
        const r = buscarPasajes(busquedaCurso, pasajesCurso(), 8);
        return r.length ? `<ul class="hoja resultados">${r.map(p => `<li><button type="button" data-a="unidad" data-id="${p.u}" data-s="${p.s}"><b>${esc(p.apartado)}</b><small>${esc(unidad(p.u).titulo)}</small></button></li>`).join('')}</ul>`
            : '<p class="hoja">No aparece en el temario. Prueba con un nombre, una fecha o una ley.</p>';
    }
    const hechas = datos.curso().hechas || {};
    const srs = datos.srs(HISTORIA.id);
    let numero = 0;
    return [1, 2, 3].map(ag => `<h2 class="agrupacion">${PAPEL[ag][0]}<small>${PAPEL[ag][1]}</small></h2>${HISTORIA.bloques.filter(b => b.ag === ag).map(b =>
        `<section class="hoja bloque"><h3>Bloque ${b.n}. ${b.titulo} <small>${b.periodo}</small></h3><ul class="opciones">${HISTORIA.unidades.filter(u => u.bloque === b.n).map(u => {
            numero++;
            const pend = preguntasDe(u.id).filter(p => srs[p.id] && srs[p.id].v <= hoy()).length;
            return `<li><button type="button" class="opcion ${hechas[u.id] ? 'elegida' : ''}" data-a="unidad" data-id="${u.id}"><span class="burbuja" aria-hidden="true">${hechas[u.id] ? '✓' : numero}</span>
                <span>${u.titulo}<small>${u.periodo}${hechas[u.id] ? ' · estudiado' : ''}${pend ? ` · ${pend} por repasar` : ''}</small></span></button></li>`;
        }).join('')}</ul></section>`).join('')}`).join('');
}

// ---------- Tema ----------
function vUnidad() {
    const u = unidad(unidadId);
    if (!u) { vista = 'explorar'; return vExplorar(); }
    const i = HISTORIA.unidades.indexOf(u);
    const b = bloqueDe(u);
    const hecha = !!(datos.curso().hechas || {})[u.id];
    const docs = HISTORIA.documentos.filter(d => d.unidad === u.id);
    const lado = (x, clase, txt) => (x ? `<button type="button" class="btn-sec ${clase}" data-a="unidad" data-id="${x.id}"><small>${txt}</small>${x.titulo}</button>` : '<span></span>');
    return `<div class="es" lang="es"><p class="meta migas">${boton('pestana', 'Temario', 'btn-texto', 'data-v="explorar"')} Bloque ${b.n}. ${b.titulo}</p>
    <h1>${u.titulo}</h1>
    <div class="fila entre"><span class="meta">${u.periodo} · ${PAPEL[b.ag][1]}</span>
        <button type="button" class="btn-sec tapar" data-a="tapar" aria-pressed="${tapado}">${tapado ? 'Mostrar palabras clave' : 'Tapar palabras clave'}</button></div>
    <article class="hoja marcas apuntes">${u.notas.map(([h, txt], s) => `<section id="ap${s}" tabindex="-1"><h2>${h}</h2>${apuntesHtml(txt, tapado)}</section>`).join('')}</article>
    <section class="hoja"><h2>Fechas clave</h2><ol class="cronologia">${u.fechas.map(([f, x]) => `<li><b>${f}</b><span>${x}</span></li>`).join('')}</ol></section>
    <section class="hoja"><h2>Conceptos</h2><dl class="conceptos">${u.conceptos.map(([c, d]) => `<dt>${c}</dt><dd>${d}</dd>`).join('')}</dl></section>
    <section class="hoja marcas"><h2>Ponte a prueba</h2><div class="fila">
        ${boton('testTema', `Test de ${u.preguntas.length} preguntas`, 'btn')}${boton('tarjetasTema', 'Tarjetas de fechas y conceptos')}${boton('jugarCon', 'Jugar con este tema', 'btn-sec', `data-f="${HISTORIA.id}:u${u.id}"`)}${boton('preguntarTema', 'Preguntar a Quizy')}</div></section>
    <section class="hoja"><h2>Así cae en la PAU</h2><ul class="pau-lista">
        ${(u.cuestiones || []).map(([q], k) => `<li><p>${q}</p>${boton('practicar', 'Responder', 'btn-sec', `data-clase="c" data-ref="${u.id}:${k}"`)}</li>`).join('')}
        ${u.guion ? `<li><p>Desarrolle el tema: ${u.titulo}.</p>${boton('practicar', 'Desarrollar', 'btn-sec', `data-clase="t" data-ref="${u.id}"`)}</li>` : ''}
        ${docs.map(d => `<li><p>Comente el documento: ${d.titulo}.</p>${boton('practicar', 'Comentar', 'btn-sec', `data-clase="d" data-ref="${d.id}"`)}</li>`).join('')}</ul></section>
    <div class="fila centro">${boton('marcarTema', hecha ? 'Quitar de estudiados' : 'Marcar como estudiado', hecha ? 'btn-texto' : 'btn')}</div>
    <nav class="lados" aria-label="Otros temas">${lado(HISTORIA.unidades[i - 1], 'antes', 'Anterior')}${lado(HISTORIA.unidades[i + 1], 'despues', 'Siguiente')}</nav>
    <p class="meta">${REVISION}</p></div>`;
}
function tarjetasDe(u) {
    const ficha = (k, enunciado, respuesta) => ({ id: 'he' + u.id + '-t' + k, tipo: 'respuesta-corta', tema: u.titulo, enunciado, respuestasValidas: [respuesta], palabrasClave: [], explicacion: '' });
    return u.conceptos.map(([c, d], k) => ficha('c' + k, c, d)).concat(u.fechas.map(([f, x], k) => ficha('f' + k, '¿Cuándo? ' + x, f)));
}

// ---------- Práctica de la PAU ----------
const MINUTOS_PAU = 90;
const cargarPau = () => leer(CLAVES.pau, {});
const guardarPau = p => escribir(CLAVES.pau, p);

// Una parte es { clase: c|d|t, ref, texto, marcas }. Devuelve su enunciado y los criterios con que se corrige.
function detalleParte(p) {
    if (p.clase === 'c') {
        const [id, k] = p.ref.split(':');
        const [q, puntos] = unidad(id).cuestiones[+k];
        return { titulo: 'Cuestión', enunciado: `<p>${q}</p>`, unidad: id, grupos: [['Contenido', 1.5, puntos]] };
    }
    if (p.clase === 'd') {
        const d = HISTORIA.documentos.find(x => x.id === p.ref);
        return {
            titulo: 'Documento: ' + d.titulo, unidad: d.unidad,
            enunciado: `<blockquote class="documento"><p>${esc(d.texto)}</p><footer>${esc(d.fuente)}</footer></blockquote>
                <p>a) Analice el hecho histórico a que hace referencia el documento.</p><p>b) Explique el contexto histórico y las consecuencias de este acontecimiento.</p>`,
            grupos: [['a) Análisis del documento', 2, d.a], ['b) Contexto y consecuencias', 2, d.b]]
        };
    }
    const u = unidad(p.ref);
    return { titulo: 'Tema', enunciado: `<p><b>${u.titulo}</b> (${u.periodo}).</p>`, unidad: u.id, grupos: [['Proceso, protagonistas y etapas', 1.5, u.guion.a], ['Causas, consecuencias, cambios y permanencias', 1.5, u.guion.b]] };
}
const nuevaParte = (clase, ref) => ({ clase, ref, texto: '', marcas: {} });
const gruposDe = p => detalleParte(p).grupos.map(([, max, items], g) => ({ max, total: items.length, marcados: items.filter((_, k) => p.marcas[g + '-' + k]).length }));

async function empezarPractica(practica) {
    const abierta = cargarPau();
    if (abierta.fase === 'hacer' && abierta.partes.some(p => p.texto.trim())
        && !(await confirmar('Tienes una práctica a medias. Si empiezas otra, se borra lo que has escrito.', 'Empezar otra', { peligro: true }))) return;
    if (!guardarPau(practica)) { alertar(t('errLleno')); return; }
    ir('pau');
}

function vPau() {
    const p = cargarPau();
    const fase = { elegir: vPauElegir, hacer: vPauHacer, corregir: vPauCorregir, fin: vPauFin }[p.fase];
    if (!fase) { vista = 'explorar'; return vExplorar(); }
    return `<div class="es" lang="es">${fase(p)}</div>`;
}
function vPauElegir(p) {
    const s = p.modelo;
    const opcion = (tipo, nombre, valor, marca, txt) => `<label class="opcion marcable"><input type="${tipo}" class="oculto" name="${nombre}" value="${valor}"><span class="burbuja" aria-hidden="true">${marca}</span><span>${txt}</span></label>`;
    const itinerario = L => `<section class="hoja marcas"><h2>Itinerario ${L}</h2>
        <fieldset><legend>Documento (elige 1, 4 puntos)</legend>${s[L].documentos.map((id, i) => {
        const d = HISTORIA.documentos.find(x => x.id === id);
        return opcion('radio', 'doc', L + ':' + id, i + 1, `${d.titulo}<small>${esc(d.texto.replace(/\s+/g, ' ').slice(0, 130))}…</small>`);
    }).join('')}</fieldset>
        <fieldset><legend>Tema (elige 1, 3 puntos)</legend>${s[L].temas.map((id, i) => opcion('radio', 'tema', L + ':' + id, i + 1, unidad(id).titulo)).join('')}</fieldset></section>`;
    return `<h1>Simulacro de la PAU</h1><p>Lee todo antes de elegir, como en el examen. El documento y el tema tienen que ser del mismo itinerario.</p>
    <form data-f="pauElegir" class="es"><section class="hoja marcas"><fieldset><legend class="h2">Cuestiones (elige 2, 1,5 puntos cada una)</legend>
        ${s.cuestiones.map(([id, k], i) => opcion('checkbox', 'cuestion', id + ':' + k, i + 1, unidad(id).cuestiones[k][0])).join('')}</fieldset></section>
        ${itinerario('A')}${itinerario('B')}
        <p class="error" role="alert" hidden></p>
        <div class="fila"><button class="btn" name="modo" value="crono">Empezar, ${MINUTOS_PAU} minutos</button><button class="btn-sec" name="modo" value="libre">Sin límite de tiempo</button></div></form>`;
}
function vPauHacer(p) {
    return `<div class="cabecera"><h1 class="contador">${p.simulacro ? 'Simulacro' : 'Práctica de examen'}</h1><span id="relojPau" class="reloj" role="timer" ${p.limite ? '' : 'hidden'}></span>${boton('pestana', 'Salir', 'btn-texto', 'data-v="explorar"')}</div>
    <p class="meta">Escribe aquí o hazlo en papel: al corregir verás los puntos que se esperan. Lo escrito se guarda solo.</p>
    ${p.partes.map((x, i) => {
        const d = detalleParte(x);
        return `<section class="hoja marcas parte"><h2>${d.titulo}</h2>${d.enunciado}
            <textarea rows="${x.clase === 'c' ? 7 : 14}" data-parte="${i}" aria-label="Tu respuesta: ${esc(d.titulo)}">${esc(x.texto)}</textarea></section>`;
    }).join('')}
    <div class="fila">${boton('pauCorregir', 'Terminar y corregir', 'btn')}</div>`;
}
function vPauCorregir(p) {
    return `<h1>Corrige tu examen</h1><p>Marca solo lo que de verdad aparece en tu respuesta, explicado y no solo nombrado.</p>
    ${p.partes.map((x, i) => {
        const d = detalleParte(x);
        return `<section class="hoja marcas parte"><h2>${d.titulo}</h2>${d.enunciado}
            ${x.texto.trim() ? `<details open><summary>Tu respuesta</summary><p class="fragmento">${esc(x.texto)}</p></details>` : '<p class="meta">Respondida en papel o en blanco.</p>'}
            ${d.grupos.map(([nombre, max, items], g) => `<fieldset><legend>${nombre} (hasta ${decimal(max)} puntos)</legend>${items.map((it, k) =>
        `<label class="opcion marcable"><input type="checkbox" class="oculto" data-c="criterio" data-parte="${i}" data-k="${g}-${k}" ${x.marcas[g + '-' + k] ? 'checked' : ''}><span class="burbuja" aria-hidden="true">✓</span><span>${it}</span></label>`).join('')}</fieldset>`).join('')}</section>`;
    }).join('')}
    <section class="hoja">${campo('Faltas de ortografía distintas', `<input type="number" min="0" max="99" data-c="faltas" value="${p.faltas || 0}">`, 'Las dos primeras no restan. Desde la tercera, 0,10 cada una, hasta 1 punto. La redacción puede restar hasta 0,5 dentro de ese mismo límite.')}</section>
    <section class="hoja nota-fija" aria-live="polite"><p class="nota" id="notaPau">${notaPauHtml(p)}</p>${boton('pauGuardar', 'Guardar nota', 'btn')}</section>`;
}
function calcularPau(p) { return notaPau(p.partes.flatMap(gruposDe), p.faltas); }
function notaPauHtml(p) {
    const r = calcularPau(p);
    return `<b>${decimal(r.nota)}</b><span>/ ${decimal(r.maximo)}${r.descuento ? ` (−${decimal(r.descuento)} por faltas)` : ''}</span>`;
}
function vPauFin(p) {
    const r = calcularPau(p);
    const pct = r.nota / r.maximo;
    const flojos = [...new Set(p.partes.filter(x => {
        const g = notaPau(gruposDe(x), 0);
        return g.puntos / g.maximo < 0.6;
    }).map(x => detalleParte(x).unidad))];
    return `<section class="hoja marcas resultado"><div class="robot">${owlSVG(pct >= 0.7 ? 'celebrar' : pct >= 0.5 ? 'animar' : 'triste', 156)}</div>
        <div><h1>${pct >= 0.9 ? 'Examen redondo' : pct >= 0.7 ? 'Muy bien encaminado' : pct >= 0.5 ? 'Aprobado, con margen' : 'Ya sabes qué reforzar'}</h1><p class="nota">${notaPauHtml(p)}</p>
        <p class="meta">Es una nota orientativa: la has puesto tú con el guion de Quizy. Los criterios de reparto de puntos son los oficiales.</p></div></section>
    ${flojos.length ? `<section class="hoja"><h2>Para subir nota</h2><ul class="resultados">${flojos.map(id => `<li><button type="button" data-a="unidad" data-id="${id}"><b>${unidad(id).titulo}</b><small>Volver a los apuntes</small></button></li>`).join('')}</ul></section>` : ''}
    <div class="fila">${boton('nuevoSimulacro', 'Otro simulacro', 'btn')}${boton('pestana', 'Ver el temario', 'btn-sec', 'data-v="explorar"')}</div>`;
}
function relojPau() {
    clearInterval(relojPauId);
    const p = cargarPau();
    if (vista !== 'pau' || p.fase !== 'hacer' || !p.limite) return;
    const tic = () => {
        const s = Math.max(0, Math.ceil((p.limite - Date.now()) / 1000));
        const r = $('#relojPau');
        if (r) { r.textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); r.classList.toggle('urgente', s <= 300); }
        if (!s) { clearInterval(relojPauId); accionesEstudio.pauCorregir(); avisar(t('tiempoFin')); }
    };
    relojPauId = setInterval(tic, 500);
    tic();
}

// ---------- Tutor ----------
let cachePasajes = null;
function pasajesCurso() {
    cachePasajes = cachePasajes || HISTORIA.unidades.flatMap(u => u.notas.map(([h, txt], s) => ({ titulo: u.titulo + '. ' + h, apartado: h, texto: txt, u: u.id, s }))
        .concat(u.conceptos.map(([c, d]) => ({ titulo: c, apartado: c, texto: c + ': ' + d, u: u.id, s: 0 }))));
    return cachePasajes;
}
function pasajesProyecto(p) {
    const plano = html => new DOMParser().parseFromString(html, 'text/html').body.textContent;
    const usados = new Set();
    return p.preguntas.map(q => {
        const f = q.referencia && (p.fragmentos || {})[q.referencia];
        if (f && usados.has(q.referencia)) return null;
        if (f) usados.add(q.referencia);
        return { titulo: (f && f.titulo) || q.tema, apartado: (f && f.titulo) || q.tema, texto: f ? plano(f.texto) : `${q.enunciado.replace(/____/g, textoCorrecta(q))} ${textoCorrecta(q)}. ${q.explicacion}` };
    }).filter(Boolean);
}
const fuenteTutor = () => { const id = datos.prefs().tutor; return id && datos.proyecto(id) ? id : HISTORIA.id; };
const pasajesDe = id => (id === HISTORIA.id ? pasajesCurso() : pasajesProyecto(datos.proyecto(id)));

function vTutor() {
    const chat = leer(CLAVES.chat, []);
    const fuente = fuenteTutor();
    return `<div class="cabecera"><h1>${t('tutorTitulo')}</h1>${chat.length ? boton('borrarChat', t('tutorBorrar'), 'btn-texto') : ''}</div>
    <p class="meta">${t('tutorInfo')} ${t(TUTOR_URL ? 'tutorPrivado' : 'tutorLocal')}</p>
    ${campo(t('tutorFuente'), `<select data-c="fuenteTutor">${opcionesHtml([[HISTORIA.id, HISTORIA.nombre]].concat(datos.proyectos().map(p => [p.id, p.nombre])), fuente)}</select>`)}
    <div class="chat" aria-live="polite">${chat.length ? chat.map(mensajeHtml).join('') : `<div class="saludo"><div class="robot">${owlSVG('feliz', 132)}</div>
        ${fuente === HISTORIA.id ? `<div class="fila" lang="es">${['¿Qué fue el encasillado?', '¿Por qué se perdió Cuba en 1898?', '¿Qué decía la Constitución de 1931 sobre la religión?'].map(q => boton('sugerencia', q)).join('')}</div>` : ''}</div>`}
        ${pensandoTutor ? `<div class="mensaje quizy-dice" role="status"><div class="burbujas" aria-hidden="true"><i></i><i></i><i></i><i></i></div><p>${t('pensando')}</p></div>` : ''}</div>
    <form data-f="tutor" class="escrita preguntar"><input name="q" maxlength="400" autocomplete="off" aria-label="${t('tutorPregunta')}" placeholder="${t('tutorPregunta')}" ${pensandoTutor ? 'disabled' : ''}><button class="btn" ${pensandoTutor ? 'disabled' : ''}>${t('enviar')}</button></form>`;
}
function mensajeHtml(m, i) {
    if (m.r === 'u') return `<div class="mensaje mio"><p>${esc(m.t)}</p></div>`;
    const citas = m.c || [];
    const enlace = c => (c.u && unidad(c.u) ? boton('unidad', t('abrirTema'), 'btn-texto', `data-id="${esc(c.u)}" data-s="${+c.s || 0}"`) : '');
    if (m.ia) {
        // Las citas [n] pasan a botones; el resto del texto de la IA va escapado
        const cuerpo = apuntesHtml(m.t.replace(/\*\*/g, '*')).replace(/\[(\d)\]/g, (x, n) => (citas[n - 1]
            ? `<button type="button" class="cita" data-a="cita" data-m="${i}" data-i="${n - 1}" aria-label="${esc(citas[n - 1].a)}">${n}</button>` : ''));
        return `<div class="mensaje quizy-dice">${cuerpo}</div>`;
    }
    return `<div class="mensaje quizy-dice"><p>${t(citas.length ? 'tutorEsto' : 'tutorNada')}</p>${citas.slice(0, 2).map(c =>
        `<blockquote><b>${esc(c.a)}</b>${apuntesHtml(c.x)}${enlace(c)}</blockquote>`).join('')}</div>`;
}
async function pedirTutor(historial, pasajes) {
    if (!navigator.onLine) throw new Error(t('errSinRed'));
    const control = new AbortController();
    const limite = setTimeout(() => control.abort(), 45000);
    try {
        const r = await fetch(TUTOR_URL, {
            method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: control.signal,
            body: JSON.stringify({ mensajes: historial, pasajes: pasajes.map(p => ({ titulo: p.titulo, texto: p.texto.slice(0, 2500) })), idioma: IDIOMAS_IA[IDIOMAS.indexOf(idiomaUI)] })
        });
        if (!r.ok) throw new Error(t(r.status === 429 ? 'errLimite' : 'errServicio'));
        const texto = (await r.json()).texto;
        if (typeof texto !== 'string' || !texto.trim()) throw new Error(t('errServicio'));
        return texto.trim();
    } catch (e) {
        throw e.name === 'AbortError' || e instanceof TypeError ? new Error(t('errServicio')) : e;
    } finally { clearTimeout(limite); }
}
async function preguntarTutor(q) {
    if (pensandoTutor) return;
    const pasajes = pasajesDe(fuenteTutor());
    const anteriores = leer(CLAVES.chat, []);
    let hallados = buscarPasajes(q, pasajes, 5);
    // "¿Y por qué?" no dice nada por sí sola: se busca junto a la pregunta anterior
    const previa = anteriores.filter(m => m.r === 'u').pop();
    if (!hallados.length && TUTOR_URL && previa) hallados = buscarPasajes(previa.t + ' ' + q, pasajes, 5);
    const chat = anteriores.concat({ r: 'u', t: q });
    const guardar = m => escribir(CLAVES.chat, chat.concat(m).slice(-40));
    const respuesta = { r: 'q', c: hallados.map(p => ({ a: p.apartado, x: p.texto.slice(0, 2500), u: p.u, s: p.s })) };
    if (TUTOR_URL && hallados.length) {
        escribir(CLAVES.chat, chat);
        pensandoTutor = true;
        if (vista === 'tutor') ir('tutor', true);
        try { respuesta.t = await pedirTutor(chat.slice(-7).map(m => ({ rol: m.r === 'u' ? 'usuario' : 'tutor', texto: (m.t || '').slice(0, 1500) })).filter(m => m.texto), hallados); respuesta.ia = true; }
        catch (e) { avisar(e.message); }
        pensandoTutor = false;
    }
    guardar(respuesta);
    datos.contarHoy();
    if (vista !== 'tutor') return;
    ir('tutor', true);
    const ultimo = document.querySelectorAll('.mensaje.mio');
    if (ultimo.length) ultimo[ultimo.length - 1].scrollIntoView({ block: 'start' });
    $('.preguntar input').focus({ preventScroll: true });
}

// ---------- Perfil ----------
function vPerfil() {
    const c = datos.curso();
    const racha = datos.racha();
    const hechas = HISTORIA.unidades.filter(u => (c.hechas || {})[u.id]).length;
    const practicas = (c.practicas || []).slice(-8).reverse();
    return `<h1>${t('perfil')}</h1>
    <section class="hoja marcas"><h2>${t('progreso')}</h2><p>${racha ? `<b>${t('racha', { n: racha })}</b>` : t('sinRacha')}</p>${datos.hechasHoy() ? `<p class="meta">${t('hechasHoy', { n: datos.hechasHoy() })}</p>` : ''}
        <span class="dominio">${t('temasHechos', { a: hechas, b: HISTORIA.unidades.length })} ${barra(Math.round(hechas / HISTORIA.unidades.length * 100), HISTORIA.nombre)}</span>
        <div class="fila">${boton('plan', t(c.plan ? 'planCambiar' : 'planCrear'))}</div></section>
    ${practicas.length ? `<section class="hoja"><h2>${t('practicasPau')}</h2><ul class="practicas">${practicas.map(p => `<li><span>${esc(p.t)}<small>${esc(fechaLarga(p.f, { day: 'numeric', month: 'long' }))}</small></span><b>${decimal(p.n)}/${decimal(p.m)}</b></li>`).join('')}</ul></section>` : ''}
    <section class="hoja"><h2>${t('ajustes')}</h2>${campo(t('idioma'), `<select id="idioma">${opcionesHtml(IDIOMAS.map((v, i) => [v, NOMBRES_IDIOMA[i]]), idiomaUI)}</select>`)}</section>
    <section class="hoja"><h2>${t('tusDatos')}</h2><p>${t('copiaInfo')}</p><div class="fila">${boton('copia', t('copia'))}${botonImportar()}</div></section>`;
}

// ---------- Acciones ----------
const accionesEstudio = {
    pestana(el) { if (el.dataset.v === 'crear') { acciones.nuevo(); return; } busquedaCurso = ''; ir(el.dataset.v); },
    plan() { ir('plan'); },
    reajustar() { const c = datos.curso(); if (c.examen > hoy()) { crearPlan(c.examen, c.semana || []); ir('inicio', true); avisar(t('planListo')); } else ir('plan'); },
    unidad(el) {
        unidadId = el.dataset.id;
        tapado = false;
        const s = el.dataset.s;
        ir('unidad');
        if (+s) { const a = $('#ap' + (+s)); a.scrollIntoView(); a.focus({ preventScroll: true }); }
    },
    tapar() { tapado = !tapado; ir('unidad', true); $('[data-a=tapar]').focus({ preventScroll: true }); },
    destapar(el) { const m = document.createElement('mark'); m.textContent = el.textContent; m.tabIndex = -1; el.replaceWith(m); m.focus({ preventScroll: true }); },
    testTema() { nuevaSesion('repaso', deCurso(barajar(preguntasDe(unidadId))), { unidad: unidadId }); },
    tarjetasTema() { nuevaSesion('tarjetas', deCurso(barajar(tarjetasDe(unidad(unidadId)))), { unidad: unidadId, libre: true }); },
    preguntarTema() { datos.preferir({ tutor: HISTORIA.id }); ir('tutor'); const i = $('.preguntar input'); i.value = unidad(unidadId).titulo + ': '; i.focus(); },
    marcarTema() {
        const hecho = !(datos.curso().hechas || {})[unidadId];
        datos.marcarTema(unidadId, hecho);
        ir('unidad', true);
        if (hecho) avisar('Tema estudiado. Haz el test para que Quizy te recuerde cuándo repasarlo.');
    },
    simulacro() {
        if (cargarPau().fase === 'hacer') { ir('pau'); return; }
        accionesEstudio.nuevoSimulacro();
    },
    nuevoSimulacro() { return empezarPractica({ fase: 'elegir', simulacro: true, modelo: armarSimulacro(HISTORIA) }); },
    practicar(el) { return empezarPractica({ fase: 'hacer', partes: [nuevaParte(el.dataset.clase, el.dataset.ref)], faltas: 0, limite: null }); },
    pauCorregir() { const p = cargarPau(); p.fase = 'corregir'; guardarPau(p); ir('pau'); },
    pauGuardar() {
        const p = cargarPau();
        const r = calcularPau(p);
        const nombre = p.simulacro ? 'Simulacro completo' : detalleParte(p.partes[0]).titulo + (p.partes[0].clase === 'd' ? '' : ': ' + unidad(detalleParte(p.partes[0]).unidad).titulo);
        datos.guardarCurso({ practicas: (datos.curso().practicas || []).concat({ f: hoy(), t: nombre, n: r.nota, m: r.maximo }).slice(-50) });
        datos.contarHoy();
        p.fase = 'fin';
        guardarPau(p);
        ir('pau');
    },
    sugerencia(el) { return preguntarTutor(el.textContent); },
    cita(el) {
        const c = leer(CLAVES.chat, [])[+el.dataset.m].c[+el.dataset.i];
        dialogo(`<h2>${esc(c.a)}</h2>${apuntesHtml(c.x)}`, t('cerrar'), { sinCancelar: true });
    },
    borrarChat() { escribir(CLAVES.chat, []); ir('tutor'); }
};
const formulariosEstudio = {
    plan(f) {
        const semana = new FormData(f).getAll('dia').map(Number);
        if (!semana.length) { const e = $('.error', f); e.textContent = t('planSinDias'); e.hidden = false; return; }
        if (!crearPlan(f.examen.value, semana)) { alertar(t('errLleno')); return; }
        ir('inicio');
        avisar(t('planListo'));
    },
    pauElegir(f, ev) {
        const v = new FormData(f);
        const c = v.getAll('cuestion');
        const [iD, doc] = (v.get('doc') || '').split(':'), [iT, tema] = (v.get('tema') || '').split(':');
        const error = c.length !== 2 ? 'Elige dos cuestiones, ni más ni menos.' : !doc ? 'Elige un documento.' : !tema ? 'Elige un tema.'
            : iD !== iT ? 'El documento y el tema deben ser del mismo itinerario. En la PAU, un tema de otro itinerario no se corrige.' : '';
        if (error) { const e = $('.error', f); e.textContent = error; e.hidden = false; return; }
        const p = cargarPau();
        guardarPau({
            fase: 'hacer', simulacro: true, faltas: 0,
            limite: ev.submitter && ev.submitter.value === 'libre' ? null : Date.now() + MINUTOS_PAU * 60000,
            partes: c.map(ref => nuevaParte('c', ref)).concat(nuevaParte('d', doc), nuevaParte('t', tema)), modelo: p.modelo
        });
        ir('pau');
    },
    tutor(f) { const q = f.q.value.trim(); if (q) preguntarTutor(q); }
};
const cambiosEstudio = {
    criterio(el) {
        const p = cargarPau();
        p.partes[+el.dataset.parte].marcas[el.dataset.k] = el.checked;
        guardarPau(p);
        $('#notaPau').innerHTML = notaPauHtml(p);
    },
    faltas(el) { const p = cargarPau(); p.faltas = Math.max(0, parseInt(el.value) || 0); guardarPau(p); $('#notaPau').innerHTML = notaPauHtml(p); },
    fuenteTutor(el) { datos.preferir({ tutor: el.value }); ir('tutor', true); }
};
document.addEventListener('input', ev => {
    if (ev.target.id === 'buscarCurso') { busquedaCurso = ev.target.value; $('#temario').innerHTML = temarioHtml(); }
    if (ev.target.tagName === 'TEXTAREA' && ev.target.dataset.parte) {
        const p = cargarPau();
        p.partes[+ev.target.dataset.parte].texto = ev.target.value.slice(0, 20000);
        if (!guardarPau(p)) avisar(t('errLleno'));
    }
});

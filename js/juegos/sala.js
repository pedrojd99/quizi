// La sala de juegos: con qué se juega, elección de juego y puente con el repaso de Quizy.
let juegoId = null;
let partida = null;

const VOZ = { es: 'es-ES', en: 'en-GB', fr: 'fr-FR', de: 'de-DE', it: 'it-IT', pt: 'pt-PT' };

// Clave de una fuente: el id de un proyecto, o el del curso con una parte (c_historia:b5, c_historia:u1a, c_historia:hechas)
function fuenteDe(clave) {
    const [pid, parte] = String(clave || '').split(':');
    if (pid === HISTORIA.id) {
        const hechas = datos.curso().hechas || {};
        const temas = HISTORIA.unidades.filter(u => !parte || parte === 'b' + u.bloque || parte === 'u' + u.id || (parte === 'hechas' && hechas[u.id]));
        if (!temas.length) return null;
        const detalle = !parte ? '' : parte === 'hechas' ? t('jEstudiados') : parte[0] === 'b' ? HISTORIA.bloques.find(b => 'b' + b.n === parte).titulo : temas[0].titulo;
        return {
            clave, pid, voz: 'es-ES', examen: datos.curso().examen,
            nombre: HISTORIA.nombre + (detalle ? '. ' + detalle : ''),
            preguntas: temas.flatMap(u => preguntasDe(u.id)),
            conceptos: temas.flatMap(u => u.conceptos.map(([termino, def], k) => ({ id: 'he' + u.id + '-tc' + k, termino, def, tema: u.titulo })))
        };
    }
    const p = datos.proyecto(pid);
    if (!p || !p.preguntas.length) return null;
    const plano = html => new DOMParser().parseFromString(html, 'text/html').body.textContent;
    const conceptos = Object.values(p.fragmentos || {}).flatMap(f => Core.extraerTerminos(plano(f.texto)).map(([termino, def]) => ({ termino, def, tema: f.titulo })));
    return {
        clave: p.id, pid: p.id, voz: VOZ[idiomaUI], nombre: p.nombre, preguntas: p.preguntas,
        conceptos: conceptos.map((c, i) => Object.assign(c, { id: 'frag-' + i }))
    };
}
function fuenteActual() {
    const reciente = datos.proyectos()[0];
    return fuenteDe(datos.prefs().jFuente) || (reciente && fuenteDe(reciente.id)) || fuenteDe(HISTORIA.id);
}

function selectorFuente(actual) {
    const hechas = Object.keys(datos.curso().hechas || {}).length;
    const curso = [[HISTORIA.id, t('jTodo')]];
    if (hechas) curso.push([HISTORIA.id + ':hechas', t('jEstudiados')]);
    if (actual.clave.includes(':u')) curso.push([actual.clave, actual.nombre.replace(HISTORIA.nombre + '. ', '')]);
    HISTORIA.bloques.forEach(b => curso.push([HISTORIA.id + ':b' + b.n, b.n + '. ' + b.titulo]));
    const proyectos = datos.proyectos().map(p => [p.id, p.nombre]);
    return `<select data-c="jFuente">${proyectos.length ? `<optgroup label="${esc(t('jMisProyectos'))}">${opcionesHtml(proyectos, actual.clave)}</optgroup>` : ''}
        <optgroup label="${HISTORIA.nombre}">${opcionesHtml(curso, actual.clave)}</optgroup></select>`;
}

function vJuegos() {
    const f = fuenteActual();
    const material = Core.pools(f.preguntas, f.conceptos);
    const ritmo = datos.prefs().jRitmo || 'normal';
    let cerrados = 0;
    const cartas = GAMES.map(g => {
        const falta = g.need(material);
        const mejor = datos.record(f.clave, g.id, ritmo);
        if (falta) cerrados++;
        return `<li class="${g.id === 'rosco' ? 'grande' : ''}"><button type="button" class="carta-juego j-${g.color}" data-a="jugar" data-id="${g.id}" ${falta ? 'disabled' : ''}>
            ${Art.escena(g.id)}<span class="carta-texto"><strong>${t('j' + g.id + 'Nombre')}</strong>
            <span>${falta || t('j' + g.id + 'Lema')}</span>${mejor === undefined ? '' : `<small>${t('jTuRecord', { x: g.format(mejor) })}</small>`}</span></button></li>`;
    }).join('');
    return `<h1>${t('juegos')}</h1><p>${t('jInfo')}</p>
    <div class="rejilla">${campo(t('jCon'), selectorFuente(f))}
        ${campo(t('jRitmo'), `<select data-c="jRitmo">${opcionesHtml([['normal', t('jNormal')], ['relajado', t('jRelajado')], ['libre', t('jLibre')]], ritmo)}</select>`)}</div>
    <ul class="juegos">${cartas}</ul>
    ${cerrados ? `<p class="meta">${t('jFaltaAyuda')}</p>` : ''}`;
}

// Una propuesta al día en el inicio, siempre un juego que se pueda abrir con la fuente actual
function juegoDelDia() {
    const f = fuenteActual();
    const material = Core.pools(f.preguntas, f.conceptos);
    const abiertos = GAMES.filter(g => !g.need(material));
    if (!abiertos.length) return '';
    const g = abiertos[diasEntre('2026-01-01', hoy()) % abiertos.length];
    return `<section class="hoja juego-dia j-${g.color}"><div class="lamina">${Art.escena(g.id)}</div>
        <div><p class="meta">${t('jDelDia')} · ${esc(f.nombre)}</p><h2>${t('j' + g.id + 'Nombre')}</h2><p>${t('j' + g.id + 'Lema')}</p>
        <div class="fila">${boton('jugar', t('jJugar'), 'btn', `data-id="${g.id}"`)}${boton('pestana', t('jVerTodos'), 'btn-texto', 'data-v="juegos"')}</div></div></section>`;
}

function vJuego() {
    const g = GAMES.find(x => x.id === juegoId);
    const f = fuenteActual();
    if (!g || g.need(Core.pools(f.preguntas, f.conceptos))) { vista = 'juegos'; return vJuegos(); }
    const pr = datos.prefs();
    const interruptor = (accion, clave, activo, d) => `<button type="button" class="interruptor" data-a="${accion}" aria-pressed="${activo}" aria-label="${esc(t(clave))}" title="${esc(t(clave))}"><svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg></button>`;
    return `<div class="cabecera"><h1 class="contador">${t('j' + g.id + 'Nombre')}</h1>
        ${interruptor('jSonido', 'jSonido', pr.jSonido !== false, '<path d="M4 9.500v5h3.500L12 19V5L7.500 9.500z"/><path class="ondas" d="M15.500 9a4.500 4.500 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/><path class="tacha" d="M16 9.500l5 5M21 9.500l-5 5"/>')}
        ${Voice.available ? interruptor('jVoz', 'jVoz', !!pr.jVoz, '<path d="M4 5h16v11h-9l-5 4v-4H4z"/><path class="ondas" d="M8 9h8M8 12h5"/><path class="tacha" d="M9.500 8l5 5M14.500 8l-5 5"/>') : ''}
        ${boton('pestana', t('salir'), 'btn-texto', 'data-v="juegos"')}</div>
    <p class="meta">${esc(f.nombre)}</p>
    <section class="hoja j-${g.color}" id="escenario" ${f.pid === HISTORIA.id ? 'lang="es"' : ''}></section>`;
}
function pararJuego() { if (partida) { partida.destroy(); partida = null; } }
function montarJuego(directo) {
    pararJuego();
    const g = GAMES.find(x => x.id === juegoId);
    const f = fuenteActual();
    Voice.idioma = f.voz;
    partida = new Stage($('#escenario'), g, f, {
        otraVez: () => montarJuego(true),
        otros: () => ir('juegos'),
        repasar: ids => nuevaSesion('repaso', barajar(f.preguntas.filter(p => ids.includes(p.id))).map(p => ({ pid: f.pid, p })))
    });
    if (directo && !g.modes) { Sound.start(); g.play(partida); } else partida.intro();
}

Object.assign(accionesEstudio, {
    jugar(el) { juegoId = el.dataset.id; ir('juego'); },
    jugarCon(el) { datos.preferir({ jFuente: el.dataset.f }); ir('juegos'); },
    jSonido(el) { const v = datos.prefs().jSonido === false; datos.preferir({ jSonido: v }); el.setAttribute('aria-pressed', v); if (v) Sound.ok(); },
    jVoz(el) { const v = !datos.prefs().jVoz; datos.preferir({ jVoz: v }); el.setAttribute('aria-pressed', v); if (!v) Voice.stop(); }
});
Object.assign(cambiosEstudio, {
    jFuente(el) { datos.preferir({ jFuente: el.value }); ir('juegos', true); $('[data-c=jFuente]').focus({ preventScroll: true }); },
    jRitmo(el) { datos.preferir({ jRitmo: el.value }); ir('juegos', true); $('[data-c=jRitmo]').focus({ preventScroll: true }); }
});

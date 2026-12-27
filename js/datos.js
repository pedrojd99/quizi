// Persistencia en localStorage. Las claves "generador_*" son las de la versión anterior.
const CLAVES = {
    proyectos: 'generador_tests_proyectos',
    stats: 'generador_stats',
    erroresAntiguos: 'generador_errores',
    idioma: 'generador_idioma_ui',
    srs: 'quizy_srs',
    dias: 'quizy_dias',
    prefs: 'quizy_prefs',
    sesion: 'quizy_sesion',
    curso: 'quizy_curso',
    pau: 'quizy_pau',
    chat: 'quizy_chat',
    juegos: 'quizy_juegos'
};

function leer(clave, porDefecto) {
    let crudo = null;
    try {
        crudo = localStorage.getItem(clave);
        if (crudo === null) return porDefecto;
        const v = JSON.parse(crudo);
        if (v && typeof v === 'object' && Array.isArray(v) === Array.isArray(porDefecto)) return v;
        return porDefecto;
    } catch (e) {
        // Conserva los datos ilegibles en vez de sobrescribirlos en el siguiente guardado
        try { if (crudo) localStorage.setItem(clave + '_ilegible', crudo); } catch (e2) { /* sin espacio */ }
        return porDefecto;
    }
}

// false si no hay espacio o el navegador bloquea el almacenamiento
function escribir(clave, valor) {
    try { localStorage.setItem(clave, JSON.stringify(valor)); return true; }
    catch (e) { return false; }
}

const datos = {
    proyectos: () => leer(CLAVES.proyectos, []),
    // El curso se comporta como un proyecto de solo lectura
    proyecto: id => (id === HISTORIA.id ? Object.assign({ resumen: [], examen: datos.curso().examen }, HISTORIA)
        : datos.proyectos().find(p => p.id === id) || null),

    // { examen, semana, plan: {tema: fecha}, simulacros, hechas: {tema: fecha}, practicas: [{f, t, n, m}] }
    curso: () => leer(CLAVES.curso, {}),
    guardarCurso(cambios) { return escribir(CLAVES.curso, Object.assign(datos.curso(), cambios)); },
    marcarTema(id, hecho) {
        const hechas = Object.assign({}, datos.curso().hechas);
        if (hecho && !hechas[id]) hechas[id] = hoy();
        if (!hecho) delete hechas[id];
        datos.guardarCurso({ hechas });
    },

    crear(test) {
        const proyecto = {
            id: nuevoId('p_'),
            nombre: test.nombre,
            fecha: new Date().toLocaleDateString('es-ES'),
            numPreguntas: test.preguntas.length,
            preguntas: test.preguntas,
            fragmentos: test.fragmentos,
            resumen: test.resumen
        };
        return escribir(CLAVES.proyectos, [proyecto].concat(datos.proyectos())) ? proyecto : null;
    },

    guardar(proyecto) {
        proyecto.numPreguntas = proyecto.preguntas.length;
        const usadas = new Set(proyecto.preguntas.map(p => p.referencia));
        Object.keys(proyecto.fragmentos || {}).forEach(k => { if (!usadas.has(k)) delete proyecto.fragmentos[k]; });
        return escribir(CLAVES.proyectos, datos.proyectos().map(p => p.id === proyecto.id ? proyecto : p));
    },

    borrar(id) {
        escribir(CLAVES.proyectos, datos.proyectos().filter(p => p.id !== id));
        [CLAVES.srs, CLAVES.stats, CLAVES.erroresAntiguos, CLAVES.juegos].forEach(k => {
            const o = leer(k, {});
            if (o[id]) { delete o[id]; escribir(k, o); }
        });
    },

    srs: id => leer(CLAVES.srs, {})[id] || {},

    // Devuelve la entrada anterior, para poder deshacer una corrección automática
    registrar(pid, qid, acierto, anterior) {
        const todo = leer(CLAVES.srs, {});
        const deProyecto = todo[pid] = todo[pid] || {};
        const previa = anterior === undefined ? (deProyecto[qid] || null) : anterior;
        const proyecto = datos.proyecto(pid);
        deProyecto[qid] = repasar(previa, acierto, hoy(), proyecto && proyecto.examen);
        escribir(CLAVES.srs, todo);
        if (anterior === undefined) datos.contarHoy();
        return previa;
    },
    contarHoy() {
        const dias = leer(CLAVES.dias, {});
        dias[hoy()] = (dias[hoy()] || 0) + 1;
        escribir(CLAVES.dias, dias);
    },

    historial: id => (Array.isArray(leer(CLAVES.stats, {})[id]) ? leer(CLAVES.stats, {})[id] : []),
    anotar(id, r) {
        const stats = leer(CLAVES.stats, {});
        stats[id] = (stats[id] || []).concat({
            fecha: new Date().toLocaleDateString('es-ES'), porcentaje: r.porcentaje, aciertos: r.aciertos, total: r.total
        }).slice(-20);
        escribir(CLAVES.stats, stats);
    },

    racha: () => calcularRacha(leer(CLAVES.dias, {}), hoy()),
    hechasHoy: () => leer(CLAVES.dias, {})[hoy()] || 0,

    // Récords: { fuente: { juego: puntos } }. Cada ritmo tiene el suyo, porque sin reloj es otro juego.
    record: (fuente, juego, ritmo) => (leer(CLAVES.juegos, {})[fuente] || {})[ritmo === 'normal' ? juego : juego + '-' + ritmo],
    anotarRecord(fuente, juego, ritmo, puntos) {
        const previo = datos.record(fuente, juego, ritmo);
        if (!(puntos > 0) || previo >= puntos) return false;
        const todo = leer(CLAVES.juegos, {});
        todo[fuente] = Object.assign({}, todo[fuente], { [ritmo === 'normal' ? juego : juego + '-' + ritmo]: puntos });
        return escribir(CLAVES.juegos, todo);
    },

    prefs: () => leer(CLAVES.prefs, {}),
    preferir(cambios) { escribir(CLAVES.prefs, Object.assign(datos.prefs(), cambios)); },

    copia() {
        return {
            quizy: 'copia', version: 2, creada: new Date().toISOString(),
            proyectos: datos.proyectos(), srs: leer(CLAVES.srs, {}), stats: leer(CLAVES.stats, {}), dias: leer(CLAVES.dias, {}),
            curso: datos.curso(), juegos: leer(CLAVES.juegos, {})
        };
    },

    // Añade lo que falte sin tocar los proyectos que ya existen. Devuelve cuántos añade, o -1 si no cabe.
    restaurar(copia) {
        const actuales = datos.proyectos();
        const ids = new Set(actuales.map(p => p.id));
        const srs = leer(CLAVES.srs, {}), stats = leer(CLAVES.stats, {}), dias = leer(CLAVES.dias, {});
        const nuevos = [];
        const limpiarSrs = (s, preguntas) => {
            const r = {};
            preguntas.forEach(p => {
                const e = s[p.id];
                if (e && esFecha(e.v)) r[p.id] = { c: Math.min(Math.max(0, parseInt(e.c) || 0), 5), v: e.v, n: parseInt(e.n) || 0 };
            });
            return r;
        };
        (Array.isArray(copia.proyectos) ? copia.proyectos : []).forEach(c => {
            const test = validarTest(c);
            if (!test || typeof c.id !== 'string' || !/^[\w-]{1,60}$/.test(c.id) || ids.has(c.id)) return;
            ids.add(c.id);
            nuevos.push({
                id: c.id, nombre: test.nombre || 'Quizy', fecha: texto(c.fecha, 20), numPreguntas: test.preguntas.length,
                preguntas: test.preguntas, fragmentos: test.fragmentos, resumen: test.resumen,
                examen: esFecha(c.examen) ? c.examen : undefined
            });
            const s = copia.srs && copia.srs[c.id];
            if (s && typeof s === 'object') {
                srs[c.id] = limpiarSrs(s, test.preguntas);
            }
            const h = copia.stats && copia.stats[c.id];
            if (Array.isArray(h)) {
                stats[c.id] = h.slice(-20).map(x => ({
                    fecha: texto(x && x.fecha, 20), porcentaje: Math.min(100, Math.max(0, parseInt(x && x.porcentaje) || 0)),
                    aciertos: parseInt(x && x.aciertos) || 0, total: parseInt(x && x.total) || 0
                }));
            }
        });
        if (nuevos.length && !escribir(CLAVES.proyectos, actuales.concat(nuevos))) return -1;
        const sc = copia.srs && copia.srs[HISTORIA.id];
        if (sc && typeof sc === 'object') srs[HISTORIA.id] = Object.assign(limpiarSrs(sc, HISTORIA.preguntas), srs[HISTORIA.id]);
        const c = copia.curso;
        if (c && typeof c === 'object') {
            const aqui = datos.curso();
            const fechas = o => Object.fromEntries(HISTORIA.unidades.filter(u => o && esFecha(o[u.id])).map(u => [u.id, o[u.id]]));
            const numero = (x, tope) => Math.min(tope, Math.max(0, +x || 0));
            const cambios = { hechas: Object.assign(fechas(c.hechas), aqui.hechas) };
            if (!aqui.plan && esFecha(c.examen) && c.plan) {
                Object.assign(cambios, {
                    examen: c.examen, plan: fechas(c.plan),
                    semana: (Array.isArray(c.semana) ? c.semana : []).filter(d => Number.isInteger(d) && d >= 0 && d < 7),
                    simulacros: (Array.isArray(c.simulacros) ? c.simulacros : []).filter(esFecha)
                });
            }
            if (!(aqui.practicas || []).length && Array.isArray(c.practicas)) {
                cambios.practicas = c.practicas.slice(-50).filter(x => x && esFecha(x.f)).map(x => ({ f: x.f, t: texto(x.t, 200), n: numero(x.n, 10), m: numero(x.m, 10) }));
            }
            datos.guardarCurso(cambios);
        }
        const juegos = leer(CLAVES.juegos, {});
        Object.entries(copia.juegos || {}).forEach(([fuente, marcas]) => {
            if (!ids.has(fuente) && fuente.split(':')[0] !== HISTORIA.id) return;
            Object.entries(marcas || {}).forEach(([juego, n]) => {
                if (!/^[a-z]+(-[a-z]+)?$/.test(juego) || !Number.isFinite(n) || n <= ((juegos[fuente] || {})[juego] || 0)) return;
                (juegos[fuente] = juegos[fuente] || {})[juego] = n;
            });
        });
        escribir(CLAVES.juegos, juegos);
        Object.keys(copia.dias || {}).filter(esFecha).forEach(d => { dias[d] = Math.max(dias[d] || 0, parseInt(copia.dias[d]) || 0); });
        escribir(CLAVES.srs, srs); escribir(CLAVES.stats, stats); escribir(CLAVES.dias, dias);
        return nuevos.length;
    },

    // Proyectos de la versión anterior: da id a cada pregunta y convierte los errores en repasos pendientes
    migrar() {
        const proyectos = datos.proyectos();
        const errores = leer(CLAVES.erroresAntiguos, {});
        const srs = leer(CLAVES.srs, {});
        let cambios = false;
        proyectos.forEach(p => {
            p.preguntas = Array.isArray(p.preguntas) ? p.preguntas : [];
            if (p.preguntas.every(q => q && q.id)) return;
            cambios = true;
            p.preguntas = p.preguntas.map(validarPregunta).filter(Boolean);
            p.numPreguntas = p.preguntas.length;
            p.fragmentos = p.fragmentos || {};
            const fallados = new Set(Array.isArray(errores[p.id]) ? errores[p.id] : []);
            p.preguntas.filter(q => fallados.has(q.enunciado)).forEach(q => {
                (srs[p.id] = srs[p.id] || {})[q.id] = { c: 0, v: hoy(), n: 1 };
            });
        });
        if (cambios && escribir(CLAVES.proyectos, proyectos)) escribir(CLAVES.srs, srs);
    }
};

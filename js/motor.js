// Lógica pura (sin DOM ni almacenamiento). Se prueba con: node --test
const TIPOS = ['opcion-multiple', 'verdadero-falso', 'completar', 'respuesta-corta'];
const MAX_PREGUNTAS = 100;
// Días hasta el siguiente repaso según la caja Leitner (0 = fallada, toca hoy)
const INTERVALOS = [0, 1, 3, 7, 16, 35];
const CAJA_DOMINADA = 3;

function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => (
        { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
    ));
}

function nuevoId(prefijo) {
    return prefijo + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

function barajar(array) {
    const a = array.slice();
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

// ---------- Fechas (cadenas locales AAAA-MM-DD, comparables como texto) ----------
function aFecha(d) {
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}
function hoy() { return aFecha(new Date()); }
function sumarDias(fecha, n) {
    const [a, m, d] = fecha.split('-').map(Number);
    return aFecha(new Date(a, m - 1, d + n));
}
function diasEntre(desde, hasta) {
    const ms = f => { const [a, m, d] = f.split('-').map(Number); return Date.UTC(a, m - 1, d); };
    return Math.round((ms(hasta) - ms(desde)) / 86400000);
}
function esFecha(f) { return typeof f === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(f); }

function calcularRacha(dias, fecha) {
    let cursor = dias[fecha] ? fecha : sumarDias(fecha, -1);
    let n = 0;
    while (dias[cursor]) { n++; cursor = sumarDias(cursor, -1); }
    return n;
}

// ---------- Validación de preguntas (IA, ficheros, enlaces y copias) ----------
function texto(v, max) {
    return (typeof v === 'string' || typeof v === 'number') ? String(v).trim().slice(0, max || 4000) : '';
}
function listaTextos(v, max) {
    return Array.isArray(v) ? v.map(x => texto(x, 1000)).filter(Boolean).slice(0, max) : [];
}
function aBooleano(v) {
    if (typeof v === 'boolean') return v;
    if (/^(true|verdadero)$/i.test(v)) return true;
    if (/^(false|falso)$/i.test(v)) return false;
    return null;
}

// Devuelve la pregunta saneada, o null si no se puede corregir de forma fiable
function validarPregunta(p) {
    if (!p || !TIPOS.includes(p.tipo)) return null;
    const q = {
        id: typeof p.id === 'string' && /^[\w-]{1,40}$/.test(p.id) ? p.id : nuevoId('q'),
        tipo: p.tipo,
        tema: texto(p.tema, 120) || 'General',
        enunciado: texto(p.enunciado),
        explicacion: texto(p.explicacion)
    };
    if (!q.enunciado) return null;
    if (texto(p.referencia, 80)) q.referencia = texto(p.referencia, 80);
    if (texto(p.pista)) q.pista = texto(p.pista);
    if (texto(p.enunciadoSecundario)) q.enunciadoSecundario = texto(p.enunciadoSecundario);

    if (p.tipo === 'opcion-multiple') {
        if (!Array.isArray(p.opciones)) return null;
        q.opciones = p.opciones.map(o => texto(o, 1000));
        if (q.opciones.length < 2 || q.opciones.length > 6 || q.opciones.some(o => !o)) return null;
        const letra = typeof p.correcta === 'string' ? 'ABCDEF'.indexOf(p.correcta.trim().toUpperCase()) : -1;
        const n = p.correcta === '' || p.correcta == null ? NaN : Number(p.correcta);
        q.correcta = p.correcta && letra >= 0 ? letra : n;
        if (!Number.isInteger(q.correcta) || q.correcta < 0 || q.correcta >= q.opciones.length) return null;
    } else if (p.tipo === 'verdadero-falso') {
        q.correcta = aBooleano(p.correctaBool !== undefined ? p.correctaBool : p.correcta);
        if (q.correcta === null) return null;
    } else {
        q.respuestasValidas = listaTextos(p.respuestasValidas, 20);
        if (p.tipo === 'completar') {
            if (!q.respuestasValidas.length) return null;
            q.enunciado = q.enunciado.replace(/_{2,}/g, '____');
        } else {
            q.palabrasClave = listaTextos(p.palabrasClave, 20);
            if (!q.respuestasValidas.length && !q.palabrasClave.length) return null;
            q.minimoClaves = Math.min(Math.max(1, parseInt(p.minimoClaves) || 1), q.palabrasClave.length || 1);
        }
    }
    return q;
}

function validarFragmentos(f) {
    const limpio = {};
    if (!f || typeof f !== 'object') return limpio;
    Object.keys(f).slice(0, 500).forEach(k => {
        const v = f[k];
        if (k === '__proto__' || !v || typeof v !== 'object') return;
        limpio[k] = { titulo: texto(v.titulo, 300), subtitulo: texto(v.subtitulo, 300), texto: texto(v.texto, 20000) };
    });
    return limpio;
}

// Valida un test completo; las preguntas inservibles se descartan
function validarTest(d) {
    if (!d || !Array.isArray(d.preguntas)) return null;
    const vistos = new Set();
    const preguntas = d.preguntas.slice(0, MAX_PREGUNTAS).map(validarPregunta).filter(Boolean);
    preguntas.forEach(p => { if (vistos.has(p.id)) p.id = nuevoId('q'); vistos.add(p.id); });
    if (!preguntas.length) return null;
    return {
        nombre: texto(d.nombre, 80),
        preguntas,
        fragmentos: validarFragmentos(d.fragmentos),
        resumen: listaTextos(d.resumen, 20)
    };
}

// Convierte la respuesta de la IA. Cada tanda usa referencias únicas para que
// ampliar un proyecto nunca pise los fragmentos anteriores.
function adaptarRespuestaIA(respuesta) {
    const lote = nuevoId('_q_');
    const fragmentos = {};
    const preguntas = [];
    (respuesta && Array.isArray(respuesta.preguntas) ? respuesta.preguntas : []).forEach((cruda, i) => {
        const p = validarPregunta(Object.assign({}, cruda, { id: undefined, referencia: undefined }));
        if (!p) return;
        const frag = texto(cruda.fragmento, 20000);
        if (frag) {
            p.referencia = lote + '_' + i;
            fragmentos[p.referencia] = { titulo: p.tema, subtitulo: '', texto: esc(frag) };
        }
        preguntas.push(p);
    });
    return { preguntas, fragmentos, resumen: listaTextos(respuesta && respuesta.resumen, 20) };
}

function fusionarPreguntas(actuales, nuevas) {
    const vistas = new Set(actuales.map(p => normalizar(p.enunciado)));
    const unicas = nuevas.filter(p => {
        const k = normalizar(p.enunciado);
        if (vistas.has(k)) return false;
        vistas.add(k);
        return true;
    });
    return actuales.concat(unicas).slice(0, MAX_PREGUNTAS);
}

// ---------- Corrección ----------
function normalizar(s) {
    return String(s == null ? '' : s).toLowerCase()
        .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
        .replace(/[.,;:!?¡¿"«»“”()]+/g, ' ')
        .replace(/\s+/g, ' ').trim();
}

// «la CNT», «C.N.T.» y «CNT» valen lo mismo
function compactar(s) { return normalizar(s).replace(/^(el|la|los|las) /, '').replace(/[ -]/g, ''); }

function corregir(p, respuesta) {
    if (p.tipo === 'opcion-multiple' || p.tipo === 'verdadero-falso') return respuesta === p.correcta;
    const r = normalizar(respuesta);
    if (!r) return false;
    if ((p.respuestasValidas || []).some(v => normalizar(v) === r || compactar(v) === compactar(respuesta))) return true;
    if (p.tipo !== 'respuesta-corta' || !(p.palabrasClave || []).length) return false;
    const halladas = p.palabrasClave.filter(c => { const k = normalizar(c); return k && r.includes(k); });
    return halladas.length >= (p.minimoClaves || 1);
}

function puntuar(items, penalizacion) {
    const aciertos = items.filter(x => x.ok === true).length;
    const fallos = items.filter(x => x.ok === false).length;
    const porFallo = { tercio: 1 / 3, cuarto: 1 / 4 }[penalizacion] || parseFloat(penalizacion) || 0;
    const descuento = fallos * porFallo;
    const puntos = Math.max(0, aciertos - descuento);
    return {
        aciertos, fallos, blancos: items.length - aciertos - fallos, total: items.length, descuento,
        porcentaje: items.length ? Math.round(puntos / items.length * 100) : 0,
        nota: items.length ? Math.round(puntos / items.length * 100) / 10 : 0
    };
}

// ---------- Repaso espaciado ----------
// Entrada: { c: caja, v: fecha en que vence, n: veces respondida }
function repasar(entrada, acierto, fecha, examen) {
    const e = entrada || { c: 0, v: fecha, n: 0 };
    const n = (e.n || 0) + 1;
    if (!acierto) return { c: 0, v: fecha, n };
    // Acertar antes de tiempo no demuestra memoria a largo plazo: no sube de caja
    if (e.v > fecha) return { c: e.c, v: e.v, n };
    const c = Math.min(e.c + 1, INTERVALOS.length - 1);
    let v = sumarDias(fecha, INTERVALOS[c]);
    if (esFecha(examen) && examen > fecha) {
        const vispera = sumarDias(examen, -1);
        if (v > vispera) v = vispera > fecha ? vispera : examen;
    }
    return { c, v, n };
}

function estadoProyecto(proyecto, srs, fecha) {
    const s = srs || {};
    let suma = 0;
    const pendientes = [], falladas = [], nuevas = [], temas = {};
    proyecto.preguntas.forEach(p => {
        const e = s[p.id];
        const valor = e ? Math.min(e.c, CAJA_DOMINADA) / CAJA_DOMINADA : 0;
        suma += valor;
        if (!e) nuevas.push(p);
        else {
            if (e.v <= fecha) pendientes.push(p);
            if (e.c === 0) falladas.push(p);
        }
        const tema = temas[p.tema] = temas[p.tema] || { tema: p.tema, total: 0, suma: 0, vistas: 0 };
        tema.total++; tema.suma += valor; if (e) tema.vistas++;
    });
    return {
        dominio: proyecto.preguntas.length ? Math.round(suma / proyecto.preguntas.length * 100) : 0,
        pendientes, falladas, nuevas,
        temas: Object.values(temas)
            .map(x => ({ tema: x.tema, total: x.total, vistas: x.vistas, dominio: Math.round(x.suma / x.total * 100) }))
            .sort((a, b) => a.dominio - b.dominio)
    };
}

// ---------- Plan de estudio ----------
// Reparte los temas entre los días de estudio y reserva el tramo final para simulacros.
// `semana`: días de la semana disponibles (0 = domingo). La víspera del examen es el último día útil.
function repartir(ids, desde, examen, semana) {
    const fechas = [];
    for (let f = desde; f < examen; f = sumarDias(f, 1)) {
        const [a, m, d] = f.split('-').map(Number);
        if (!semana.length || semana.includes(new Date(a, m - 1, d).getDay())) fechas.push(f);
    }
    if (!fechas.length) fechas.push(desde);
    const reserva = fechas.length < 5 ? 0 : Math.min(12, Math.max(1, Math.round(fechas.length * 0.2)));
    const estudio = fechas.slice(0, fechas.length - reserva);
    const finales = fechas.slice(fechas.length - reserva);
    const plan = {};
    ids.forEach((id, i) => { plan[id] = estudio[Math.floor(i * estudio.length / ids.length)]; });
    const cuantos = Math.min(3, finales.length);
    const simulacros = Array.from({ length: cuantos }, (_, i) => finales[Math.floor(i * finales.length / cuantos)]);
    return { plan, simulacros };
}

function planDeHoy(curso, fecha) {
    const hechas = curso.hechas || {}, plan = curso.plan || {};
    const ids = Object.keys(plan).sort((a, b) => (plan[a] < plan[b] ? -1 : plan[a] > plan[b] ? 1 : 0));
    const futuras = ids.filter(id => !hechas[id] && plan[id] > fecha);
    return {
        temas: ids.filter(id => (hechas[id] ? hechas[id] === fecha : plan[id] <= fecha)),
        atrasadas: ids.filter(id => !hechas[id] && plan[id] < fecha),
        siguiente: futuras.length ? { id: futuras[0], fecha: plan[futuras[0]] } : null,
        simulacro: (curso.simulacros || []).includes(fecha)
    };
}

// ---------- PAU ----------
// Modelo oficial de Andalucía: cuatro cuestiones de bloques distintos y dos itinerarios cruzados,
// cada uno con dos documentos y dos temas de bloques distintos.
function armarSimulacro(curso) {
    const ag = n => curso.bloques.filter(b => b.ag === n).map(b => b.n);
    const unaDe = lista => barajar(lista)[0];
    const dos = (bloques, lista) => barajar(bloques.filter(b => lista.some(x => x.bloque === b))).slice(0, 2)
        .map(b => unaDe(lista.filter(x => x.bloque === b)).id);
    return {
        cuestiones: ag(1).map(b => {
            const u = unaDe(curso.unidades.filter(x => x.bloque === b));
            return [u.id, Math.floor(Math.random() * u.cuestiones.length)];
        }),
        A: { documentos: dos(ag(2), curso.documentos), temas: dos(ag(3), curso.unidades) },
        B: { documentos: dos(ag(3), curso.documentos), temas: dos(ag(2), curso.unidades) }
    };
}

// grupos: [{ max, total, marcados }]. Las dos primeras faltas no restan; desde la tercera, 0,10 hasta 1 punto.
function notaPau(grupos, faltas) {
    const puntos = grupos.reduce((s, g) => s + (g.total ? g.max * g.marcados / g.total : 0), 0);
    const maximo = grupos.reduce((s, g) => s + g.max, 0);
    const descuento = Math.min(1, Math.max(0, (parseInt(faltas) || 0) - 2) * 0.1);
    const dosDecimales = x => Math.round(x * 100) / 100;
    return { puntos: dosDecimales(puntos), descuento: dosDecimales(descuento), maximo, nota: dosDecimales(Math.max(0, puntos - descuento)) };
}

// ---------- Búsqueda en apuntes ----------
const VACIAS = new Set(('a al algo ante como con contra cual cuales cuando de del desde donde dos e el ella en entre era eran es esa ese eso esta este esto fue '
    + 'fueron ha hay hizo la las le les lo los me mas mi muy ni no o para pero por porque que quien quienes se ser si sin sobre son su sus te tu un una uno y ya '
    + 'explica explicame dime habla hablame cuentame puedes quiero saber significa resume resumen resumeme sirvio paso ocurrio the of and what is').split(' '));
function raices(s) {
    return normalizar(s).split(/[^a-z0-9ñ]+/).filter(w => w && !VACIAS.has(w) && (w.length > 2 || /\d/.test(w)))
        .map(w => (/^\d+$/.test(w) ? w : w.replace(/(es|s)$/, '').slice(0, 7)));
}
// pasajes: [{ titulo, texto, ... }]. Devuelve los más relacionados, o ninguno si apenas coinciden.
function buscarPasajes(consulta, pasajes, n) {
    const buscadas = [...new Set(raices(consulta))];
    if (!buscadas.length) return [];
    const fichas = pasajes.map(p => {
        const cuenta = {};
        raices(p.texto).forEach(r => { cuenta[r] = (cuenta[r] || 0) + 1; });
        raices(p.titulo).forEach(r => { cuenta[r] = (cuenta[r] || 0) + 3; });
        return cuenta;
    });
    const peso = {};
    buscadas.forEach(r => {
        const df = fichas.filter(f => f[r]).length;
        peso[r] = Math.log(1 + (pasajes.length + 1) / (df + 0.5));
    });
    const total = buscadas.reduce((s, r) => s + peso[r], 0);
    return pasajes.map((p, i) => {
        const vistas = buscadas.filter(r => fichas[i][r]);
        return {
            p, cobertura: vistas.reduce((s, r) => s + peso[r], 0) / total,
            puntos: vistas.reduce((s, r) => s + peso[r] * fichas[i][r] / (fichas[i][r] + 1.2), 0)
        };
    }).filter(x => x.cobertura >= 0.34).sort((a, b) => b.puntos - a.puntos).slice(0, n).map(x => x.p);
}

if (typeof module !== 'undefined') {
    module.exports = {
        esc, sumarDias, diasEntre, calcularRacha, validarPregunta, validarTest, adaptarRespuestaIA,
        fusionarPreguntas, corregir, puntuar, repasar, estadoProyecto,
        repartir, planDeHoy, armarSimulacro, notaPau, buscarPasajes
    };
}

// Lógica pura de los juegos (sin DOM): saca términos y preguntas del material y corrige lo escrito.
const Core = (() => {
    const ABC = [...'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ'];
    // Minúsculas sin tildes, pero la ñ sigue siendo una letra propia
    const fold = s => String(s == null ? '' : s).normalize('NFC').toLowerCase().replace(/ñ/g, '\u0001')
        .normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\u0001/g, 'ñ');
    const norm = s => fold(s).replace(/ñ/g, 'n').replace(/[^a-z0-9]+/g, ' ').trim();
    const letters = s => fold(s).replace(/[^a-zñ]/g, '');
    const words = s => String(s || '').split(/\s+/).filter(Boolean).length;

    function shuffle(a, azar) {
        const rnd = azar || Math.random, r = a.slice();
        for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; }
        return r;
    }

    // ---------- Corrección de lo escrito ----------
    function distance(a, b) {
        let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
        for (let i = 1; i <= a.length; i++) {
            const fila = [i];
            for (let j = 1; j <= b.length; j++) fila[j] = Math.min(prev[j] + 1, fila[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
            prev = fila;
        }
        return prev[b.length];
    }
    const ARTICULO = /^(el|la|los|las|un|una|unos|unas|the) (?=\S)/;
    const compact = s => norm(s).replace(ARTICULO, '').replace(/ /g, '');
    function accepted(item) {
        return [item.termino].concat(item.validas || []).flatMap(x => {
            const p = String(x).match(/^(.*?)\s*\(([^)]+)\)\s*$/);
            return p ? [x, p[1], p[2]] : [x];
        }).map(compact).filter(Boolean);
    }
    // 'exacta', 'casi' (errata) o ''. No es errata lo que coincide con otro término ni cambiar el
    // ordinal: Fernando VI no es Fernando VII.
    function check(entrada, item, otros) {
        const a = compact(entrada);
        if (!a) return '';
        const validas = accepted(item);
        if (validas.includes(a)) return 'exacta';
        if ((otros || []).some(o => accepted({ termino: o }).includes(a))) return '';
        const escritas = norm(entrada).split(' ');
        if ((item.termino.match(/\b[IVXLCDM]+\b/g) || []).some(r => !escritas.includes(r.toLowerCase()))) return '';
        return validas.some(b => {
            const tol = /\d/.test(b) ? 0 : b.length >= 10 ? 2 : b.length >= 5 ? 1 : 0;
            return tol && Math.abs(a.length - b.length) <= tol && distance(a, b) <= tol;
        }) ? 'casi' : '';
    }

    // ---------- Términos ----------
    const FUNCION = new Set('en a al ante bajo con contra de del desde durante entre hacia hasta para por porque que segun si sin sobre tras y e o u no se lo su sus cuando como the of in to by for with'.split(' '));
    // Se tiene que poder escribir en un rosco: corto, sin cifras y que no empiece a media frase
    const apto = s => letters(s).length >= 3 && !/\d/.test(s) && s.length <= 30 && words(s) <= 4 && !FUNCION.has(norm(s).split(' ')[0]);
    const mayuscula = s => s.charAt(0).toUpperCase() + s.slice(1);
    // Una opción de test solo sirve como término si es una o dos palabras, o un nombre propio
    const nombrePropio = s => /^\p{Lu}/u.test(s) && s.split(/\s+/).every(w => w.length < 4 || /^\p{Lu}/u.test(w));

    function mask(def, termino) {
        if (words(termino) > 1) {
            const i = fold(def).indexOf(fold(termino));
            if (i >= 0) return def.slice(0, i) + '____' + def.slice(i + termino.length);
        }
        const clave = letters(termino);
        if (words(termino) > 1 || clave.length < 4) return def;
        const raiz = clave.length > 6 ? clave.slice(0, -1) : clave;
        return def.replace(/\p{L}+/gu, w => (letters(w).startsWith(raiz) ? '____' : w));
    }

    // Enunciados que solo se entienden viendo las opciones
    const NECESITA_OPCIONES = /\b(siguientes?|cual de|cuales de|no es|no son|incorrect[ao]s?|correct[ao]s?|falsa|verdader[ao]|senala|segun el|afirmacion|following|which of)\b/;
    function terminoDe(q) {
        const opciones = q.tipo === 'opcion-multiple';
        const resp = opciones ? q.opciones[q.correcta] : (q.respuestasValidas || [])[0];
        if (!resp || NECESITA_OPCIONES.test(norm(q.enunciado))) return null;
        const termino = mayuscula(resp.trim().replace(/[.;]$/, '').replace(/^(el|la|los|las|un|una|unos|unas) (?=\S)/i, ''));
        if (!apto(termino) || (opciones && words(termino) > 2 && !nombrePropio(resp.trim().replace(/^(El|La|Los|Las) (?=\p{Lu})/u, '')))) return null;
        return { id: q.id, termino, validas: opciones ? [] : q.respuestasValidas, def: mask(q.enunciado, termino), tema: q.tema, exp: q.explicacion };
    }

    const NO_TERMINO = new Set(('nota ejemplo ejemplos importante tema temas objetivo objetivos respuesta respuestas indice definicion definiciones caracteristicas '
        + 'resumen introduccion conclusion pregunta preguntas esto este esta estos estas eso ese esa quien ello ahora aqui tambien ademas fuente autor pagina '
        + 'capitulo unidad correcta solucion ella otro otra uno').split(' '));
    const parece = s => apto(s) && !NO_TERMINO.has(norm(s).split(' ')[0]) && !/[?¿!¡.;,]/.test(s);
    // Definiciones que ya están escritas en los apuntes: «Término: definición» y «X es un…»
    function extraerTerminos(texto) {
        const r = [];
        String(texto || '').split(/\r?\n/).forEach(l => {
            const limpia = l.trim().replace(/^(?:[-*•·▪]|\d+[.)])\s+/, '').replace(/\*/g, '');
            const par = limpia.match(/^(.{3,45}?)\s*(?::|=|\s[-–—])\s+(.{12,240})/);
            if (par && parece(par[1])) { r.push([par[1], par[2]]); return; }
            limpia.split(/(?<=\.)\s+/).forEach(f => {
                const m = f.match(/^(?:(?:el|la|los|las|un|una)\s+)?(.{3,45}?)\s+(?:(?:es|son)\s+(?=(?:el|la|los|las|un|una|unos|unas)\s)|se define como\s+|consiste en\s+)(.{14,240})$/i);
                if (m && words(m[1]) <= 3 && parece(m[1])) r.push([m[1], m[2]]);
            });
        });
        return r.map(([t, d]) => [mayuscula(t), mayuscula(d)]);
    }

    // ---------- Lo que usa cada juego ----------
    // conceptos: [{ id, termino, def, tema }]. `libre`: no corresponde a una pregunta con repaso programado.
    function pools(preguntas, conceptos, azar) {
        const rnd = azar || Math.random;
        const vistos = new Set();
        const nuevo = x => { const k = compact(x.termino); if (vistos.has(k)) return false; vistos.add(k); return true; };
        const propios = conceptos.filter(c => apto(c.termino)).filter(nuevo).map(c => Object.assign({}, c, { def: mask(c.def, c.termino), libre: true }));
        const terms = propios.concat(preguntas.map(q => (q.tipo === 'verdadero-falso' ? null : terminoDe(q))).filter(x => x && nuevo(x)));

        const mc = preguntas.filter(q => q.tipo === 'opcion-multiple').map(q => {
            const malas = shuffle(q.opciones.filter((_, i) => i !== q.correcta), rnd).slice(0, 3);
            return { id: q.id, tema: q.tema, texto: q.enunciado, ops: [q.opciones[q.correcta]].concat(malas), ok: 0, exp: q.explicacion, nivel: 2 };
        });
        if (terms.length >= 4) {
            propios.forEach(t => {
                const resto = shuffle(terms.filter(o => o !== t), rnd);
                const cerca = resto.filter(o => o.tema === t.tema).concat(resto.filter(o => o.tema !== t.tema)).slice(0, 3);
                mc.push({ id: t.id, tema: t.tema, texto: t.def, ops: [t.termino].concat(cerca.map(o => o.termino)), ok: 0, exp: '', nivel: 1, libre: true });
            });
        }
        const vf = preguntas.filter(q => q.tipo === 'verdadero-falso').map(q => ({ id: q.id, tema: q.tema, texto: q.enunciado, resp: '', ok: q.correcta, exp: q.explicacion }));
        mc.forEach(q => {
            const cierta = rnd() < 0.5;
            const i = cierta ? 0 : 1 + Math.floor(rnd() * (q.ops.length - 1));
            vf.push({ id: q.id, tema: q.tema, texto: q.texto, resp: q.ops[i], buena: q.ops[0], ok: cierta, exp: q.exp, libre: q.libre });
        });
        return { terms, mc, vf };
    }

    // Sale antes lo fallado y lo que toca repasar. srs: { id: { c, v } } como en motor.js
    function pick(lista, srs, n, fecha, azar) {
        const rnd = azar || Math.random;
        const peso = e => (!e ? 2 : e.c === 0 ? 6 : e.v <= fecha ? 4 : 0.6 / e.c);
        return lista.map(x => ({ x, k: Math.pow(rnd() || 1e-9, 1 / peso(srs[x.id])) })).sort((a, b) => b.k - a.k).slice(0, n).map(o => o.x);
    }

    // ---------- Rosco ----------
    function buildRing(lista) {
        const usados = new Set(), hay = {};
        const tomar = (L, mode, vale) => {
            const t = lista.find(x => !usados.has(x.id) && vale(letters(x.termino), L.toLowerCase()));
            if (t) { usados.add(t.id); hay[L] = { L, mode, t, state: '' }; }
        };
        ABC.forEach(L => tomar(L, 'empieza', (w, l) => w[0] === l));
        ABC.filter(L => !hay[L]).forEach(L => tomar(L, 'contiene', (w, l) => w.includes(l)));
        return ABC.map(L => hay[L]).filter(Boolean);
    }
    // Dos roscos sin términos repetidos y con el mismo número de letras
    function buildDuel(lista) {
        const orden = lista.slice().sort((a, b) => letters(a.termino)[0].localeCompare(letters(b.termino)[0], 'es'));
        const roscos = [0, 1].map(r => buildRing(orden.filter((_, i) => i % 2 === r)));
        const n = Math.min(roscos[0].length, roscos[1].length);
        return roscos.map(r => {
            while (r.length > n) { const i = r.map(x => x.mode).lastIndexOf('contiene'); r.splice(i < 0 ? r.length - 1 : i, 1); }
            return r;
        });
    }
    const unique = lista => { const v = new Set(); return lista.filter(x => !v.has(x.id) && v.add(x.id)); };

    return { ABC, fold, norm, letters, words, shuffle, check, mask, extraerTerminos, pools, pick, buildRing, buildDuel, unique };
})();

if (typeof module !== 'undefined') module.exports = Core;

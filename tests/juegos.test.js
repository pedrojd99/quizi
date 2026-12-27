const test = require('node:test');
const assert = require('node:assert/strict');
const J = require('../js/juegos/nucleo.js');
const TXT = require('../js/juegos/textos.js');
const m = require('../js/motor.js');
require('../js/historia/base.js');
['agrupacion1', 'agrupacion2', 'agrupacion3a', 'agrupacion3b', 'documentos'].forEach(f => require('../js/historia/' + f + '.js'));
const H = globalThis.HISTORIA;
const conceptos = H.unidades.flatMap(u => u.conceptos.map(([termino, def], k) => ({ id: 'he' + u.id + '-tc' + k, termino, def, tema: u.titulo })));
const om = x => Object.assign({ id: 'a', tipo: 'opcion-multiple', tema: 'T', enunciado: '¿Quién fue?', opciones: ['Sagasta', 'Cánovas', 'Prim', 'Maura', 'Dato'], correcta: 1, explicacion: '' }, x);

test('los textos de los juegos están en los seis idiomas y con las mismas variables', () => {
    const vars = s => [...new Set(s.match(/\{\w+\}/g) || [])].sort().join();
    Object.entries(TXT).forEach(([k, fila]) => {
        assert.equal(fila.length, 6, k);
        fila.forEach(s => { assert.ok(s, k); assert.equal(vars(s), vars(fila[0]), k); assert.equal(s.includes('|'), fila[0].includes('|'), k); });
    });
});

test('admite erratas, pero no confunde reyes ni otros términos', () => {
    const v = (x, termino, otros, validas) => J.check(x, { termino, validas }, otros);
    assert.equal(v('la desamortizacion', 'Desamortización'), 'exacta');
    assert.equal(v('desamortisacion', 'Desamortización'), 'casi');
    assert.equal(v('Fernando VI', 'Fernando VII'), '');
    assert.equal(v('fernando vii', 'Fernando VII'), 'exacta');
    assert.equal(v('Fernado VII', 'Fernando VII'), 'casi');
    assert.equal(v('carlista', 'Carlismo', ['Carlista']), '');
    assert.equal(v('tartesos', 'Tartessos', [], ['Tartesos']), 'exacta');
    assert.equal(v('', 'GAL'), '');
    assert.equal(v('gol', 'GAL'), '');
});

test('la respuesta correcta sobrevive a la conversión, también con más de cuatro opciones', () => {
    for (let i = 0; i < 100; i++) {
        const p = J.pools([om()], []);
        assert.equal(p.mc[0].ops.length, 4);
        assert.equal(p.mc[0].ops[p.mc[0].ok], 'Cánovas');
        assert.equal(new Set(p.mc[0].ops).size, 4);
        assert.equal(p.vf[0].resp === 'Cánovas', p.vf[0].ok);
    }
});

test('los términos se pueden escribir: ni medias frases, ni cifras, ni «cuál de las siguientes»', () => {
    const t = (enunciado, resp) => J.pools([om({ enunciado, opciones: [resp, 'x'], correcta: 0 })], []).terms.map(x => x.termino);
    assert.deepEqual(t('¿Quién fundó Gadir?', 'Los fenicios'), ['Fenicios']);
    assert.deepEqual(t('¿Dónde?', 'En la nación'), []);
    assert.deepEqual(t('¿Cuál?', 'El de Sagasta'), []);
    assert.deepEqual(t('¿Cuándo?', 'En 1812'), []);
    assert.deepEqual(t('¿Cuál de las siguientes?', 'Prim'), []);
    assert.deepEqual(t('¿Quién?', 'Francisco Pi y Margall'), ['Francisco Pi y Margall']);
    assert.deepEqual(t('¿Qué pidió?', 'Derribar el trono pronto'), []);
});

test('la definición no regala la respuesta', () => {
    assert.equal(J.mask('El carlismo fue un movimiento', 'Carlismo'), 'El ____ fue un movimiento');
    J.pools(H.preguntas, conceptos).terms.forEach(x => assert.ok(!J.fold(x.def).includes(J.fold(x.termino)) || J.letters(x.termino).length < 4, x.termino + ': ' + x.def));
});

test('Historia abre un rosco completo y un duelo; cada bloque da para varios juegos', () => {
    const todo = J.pools(H.preguntas, conceptos);
    assert.ok(J.buildRing(todo.terms).length >= 25);
    const [a, b] = J.buildDuel(todo.terms);
    assert.ok(a.length >= 20 && a.length === b.length);
    assert.equal(new Set(a.concat(b).map(x => x.t.id)).size, a.length * 2);
    a.forEach(x => { const w = J.letters(x.t.termino); assert.ok(x.mode === 'empieza' ? w[0] === x.L.toLowerCase() : w.includes(x.L.toLowerCase())); });
    H.bloques.forEach(q => {
        const us = H.unidades.filter(u => u.bloque === q.n).map(u => 'he' + u.id + '-');
        const de = l => l.filter(x => us.some(u => x.id.startsWith(u)));
        const p = J.pools(de(H.preguntas), de(conceptos));
        assert.ok(p.mc.length >= 6 && p.terms.length >= 4, 'bloque ' + q.n);
    });
});

test('los identificadores de las preguntas reales son los del repaso; los conceptos van aparte', () => {
    const ids = new Set(H.preguntas.map(p => p.id));
    const p = J.pools(H.preguntas, conceptos);
    p.terms.concat(p.mc, p.vf).forEach(x => assert.equal(ids.has(x.id), !x.libre, x.id));
});

test('saca definiciones de los apuntes sin inventar', () => {
    const t = J.extraerTerminos('▪ Movilidad articular: capacidad de mover una articulación.\nNota: esto entra en el examen seguro.\nLa fotosíntesis es el proceso por el que las plantas fabrican alimento. Hoy es muy tarde para salir.\nEn 1812: se aprobó la Constitución de Cádiz.');
    assert.deepEqual(t.map(x => x[0]), ['Movilidad articular', 'Fotosíntesis']);
});

test('lo fallado sale antes que lo dominado', () => {
    const lista = Array.from({ length: 20 }, (_, i) => ({ id: 'q' + i }));
    const srs = Object.fromEntries(lista.map((x, i) => [x.id, i < 5 ? { c: 0, v: '2026-12-26' } : { c: 5, v: '2027-02-01' }]));
    let n = 0;
    for (let i = 0; i < 300; i++) n += J.pick(lista, srs, 5, '2026-12-26').filter(x => srs[x.id].c === 0).length;
    assert.ok(n / 300 > 4, String(n / 300));
    assert.equal(m.repasar(srs.q0, true, '2026-12-26').c, 1);
});

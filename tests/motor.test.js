const test = require('node:test');
const assert = require('node:assert/strict');
const m = require('../js/motor.js');
const { TXT, IDIOMAS } = require('../js/i18n.js');

const om = x => Object.assign({ tipo: 'opcion-multiple', enunciado: 'P', opciones: ['a', 'b', 'c'], correcta: 1 }, x);

test('cada tanda de la IA usa referencias distintas', () => {
    const r = { preguntas: [om({ fragmento: 'uno' })] };
    const a = m.adaptarRespuestaIA(r), b = m.adaptarRespuestaIA(r);
    assert.notEqual(a.preguntas[0].referencia, b.preguntas[0].referencia);
    assert.equal(a.fragmentos[a.preguntas[0].referencia].texto, 'uno');
});

test('descarta preguntas que no se pueden corregir', () => {
    [om({ correcta: 7 }), om({ correcta: null }), om({ correcta: '' }), om({ opciones: ['a'] }), om({ enunciado: ' ' }),
        { tipo: 'completar', enunciado: 'x ____', respuestasValidas: [] }, { tipo: 'verdadero-falso', enunciado: 'x' }, { tipo: 'otro', enunciado: 'x' }, null
    ].forEach(p => assert.equal(m.validarPregunta(p), null));
    assert.equal(m.validarPregunta(om({ correcta: 'C' })).correcta, 2);
    assert.equal(m.validarPregunta(om({ correcta: '0' })).correcta, 0);
    assert.equal(m.validarPregunta({ tipo: 'verdadero-falso', enunciado: 'x', correctaBool: false }).correcta, false);
});

test('cada pregunta recibe un identificador propio', () => {
    const { preguntas } = m.validarTest({ preguntas: [om(), om(), om({ id: undefined })] });
    assert.equal(new Set(preguntas.map(p => p.id)).size, 3);
    preguntas.forEach(p => assert.equal(typeof p.id, 'string'));
});

test('los identificadores hostiles se sustituyen', () => {
    assert.match(m.validarPregunta(om({ id: '"><img src=x>' })).id, /^[\w-]+$/);
});

test('corrige ignorando tildes, mayúsculas y puntuación', () => {
    const p = { tipo: 'completar', respuestasValidas: ['Estática'] };
    assert.ok(m.corregir(p, ' estatica. '));
    assert.ok(!m.corregir(p, 'dinámica'));
    assert.ok(!m.corregir(p, '...'));
    const s = { tipo: 'completar', respuestasValidas: ['CNT'] };
    assert.ok(m.corregir(s, 'la C.N.T.') && m.corregir(s, 'cnt') && !m.corregir(s, 'la') && !m.corregir(s, 'UGT'));
    const c = { tipo: 'respuesta-corta', respuestasValidas: [], palabrasClave: ['contrac', 'relaj'], minimoClaves: 2 };
    assert.ok(m.corregir(c, 'Contracción y relajación'));
    assert.ok(!m.corregir(c, 'solo contracción'));
});

test('puntúa con penalización y sin penalizar blancos', () => {
    const items = [{ ok: true }, { ok: true }, { ok: false }, { ok: null }];
    assert.deepEqual([m.puntuar(items, '0').porcentaje, m.puntuar(items, '1').porcentaje], [50, 25]);
    assert.equal(m.puntuar(items, '1').blancos, 1);
    assert.equal(m.puntuar([{ ok: false }], '1').nota, 0);
});

test('repaso espaciado', () => {
    const h = '2026-12-30';
    let e = m.repasar(null, true, h);
    assert.deepEqual([e.c, e.v], [1, '2026-12-31']);
    assert.deepEqual(m.repasar(e, true, h).v, '2026-12-31', 'acertar antes de tiempo no avanza');
    e = m.repasar(e, true, '2026-12-31');
    assert.deepEqual([e.c, e.v], [2, '2027-01-03']);
    assert.deepEqual(m.repasar(e, false, '2027-01-03').v, '2027-01-03');
    assert.equal(m.repasar({ c: 4, v: h, n: 4 }, true, h, '2027-01-05').v, '2027-01-04', 'antes del examen');
});

test('racha y fechas con cambio de hora', () => {
    assert.equal(m.sumarDias('2026-03-28', 2), '2026-03-30');
    assert.equal(m.diasEntre('2026-10-24', '2026-10-26'), 2);
    assert.equal(m.calcularRacha({ '2026-01-01': 1, '2025-12-31': 3 }, '2026-01-02'), 2);
    assert.equal(m.calcularRacha({ '2025-12-30': 3 }, '2026-01-02'), 0);
});

test('al ampliar no se duplican preguntas ni se superan 100', () => {
    const ps = n => Array.from({ length: n }, (_, i) => om({ enunciado: 'P' + i }));
    assert.equal(m.fusionarPreguntas(ps(3), ps(5)).length, 5);
    assert.equal(m.fusionarPreguntas(ps(3), ps(150)).length, 100);
});

test('todos los textos están en los seis idiomas y con las mismas variables', () => {
    const vars = s => [...new Set(s.match(/\{\w+\}/g) || [])].sort().join();
    Object.entries(TXT).forEach(([k, fila]) => {
        assert.equal(fila.length, IDIOMAS.length, k);
        fila.forEach(s => { assert.ok(s, k); assert.equal(vars(s), vars(fila[0]), k); });
    });
});

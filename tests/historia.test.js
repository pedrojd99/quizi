const test = require('node:test');
const assert = require('node:assert/strict');
const m = require('../js/motor.js');
require('../js/historia/base.js');
['agrupacion1', 'agrupacion2', 'agrupacion3a', 'agrupacion3b', 'documentos'].forEach(f => require('../js/historia/' + f + '.js'));
const H = globalThis.HISTORIA;

test('cubre el índice oficial: 8 temas de repaso medieval y moderno, 12 y 13 de los siglos XIX y XX', () => {
    const porAg = n => H.unidades.filter(u => H.bloques.find(b => b.n === u.bloque).ag === n).length;
    assert.deepEqual([porAg(1), porAg(2), porAg(3)], [8, 12, 13]);
    H.bloques.forEach(b => assert.ok(H.unidades.some(u => u.bloque === b.n), 'bloque ' + b.n));
});

test('cada pregunta del curso es corregible, única y apunta a unos apuntes que existen', () => {
    assert.equal(new Set(H.preguntas.map(p => p.id)).size, H.preguntas.length);
    assert.equal(new Set(H.preguntas.map(p => p.enunciado)).size, H.preguntas.length);
    H.preguntas.forEach(p => {
        const q = m.validarPregunta(p);
        assert.ok(q, p.enunciado);
        assert.equal(q.id, p.id);
        assert.ok(H.fragmentos[p.referencia], p.enunciado);
        assert.ok(p.explicacion, p.enunciado);
        if (p.opciones) { assert.equal(p.opciones.length, 4, p.enunciado); assert.equal(new Set(p.opciones).size, 4, p.enunciado); }
        if (p.tipo === 'completar') assert.ok(p.enunciado.includes('____'), p.enunciado);
    });
});

test('cada tema tiene apuntes, fechas, conceptos y guion o cuestiones', () => {
    H.unidades.forEach(u => {
        assert.ok(u.notas.length >= 3 && u.fechas.length >= 4 && u.conceptos.length >= 3 && u.preguntas.length >= 6, u.id);
        u.notas.forEach(n => assert.equal((n[1].match(/\*/g) || []).length % 2, 0, 'asterisco sin cerrar en ' + u.id + ' ' + n[0]));
        if (u.bloque <= 4) assert.ok(u.cuestiones.length >= 2, u.id);
        else assert.ok(u.guion.a.length >= 4 && u.guion.b.length >= 3, u.id);
    });
    H.documentos.forEach(d => assert.equal(H.unidades.find(u => u.id === d.unidad).bloque, d.bloque, d.id));
});

test('el simulacro sigue el modelo oficial', () => {
    const bloque = id => H.unidades.find(u => u.id === id).bloque;
    const deDoc = id => H.documentos.find(d => d.id === id).bloque;
    const ag = n => H.bloques.find(b => b.n === n).ag;
    for (let i = 0; i < 200; i++) {
        const s = m.armarSimulacro(H);
        assert.deepEqual(s.cuestiones.map(c => bloque(c[0])), [1, 2, 3, 4]);
        [[s.A, 2, 3], [s.B, 3, 2]].forEach(([it, d, t]) => {
            const bd = it.documentos.map(deDoc), bt = it.temas.map(bloque);
            assert.ok(bd.length === 2 && bd[0] !== bd[1] && bd.every(b => ag(b) === d));
            assert.ok(bt.length === 2 && bt[0] !== bt[1] && bt.every(b => ag(b) === t));
        });
    }
});

test('nota de la PAU con el descuento oficial por faltas', () => {
    const g = [{ max: 1.5, total: 5, marcados: 5 }, { max: 1.5, total: 5, marcados: 5 }, { max: 2, total: 5, marcados: 5 }, { max: 2, total: 5, marcados: 5 }, { max: 1.5, total: 5, marcados: 5 }, { max: 1.5, total: 4, marcados: 4 }];
    assert.equal(m.notaPau(g, 2).nota, 10);
    assert.equal(m.notaPau(g, 3).nota, 9.9);
    assert.equal(m.notaPau(g, 40).nota, 9);
    assert.equal(m.notaPau([{ max: 3, total: 4, marcados: 0 }], 9).nota, 0);
});

test('el plan reparte todos los temas antes del examen y respeta los días elegidos', () => {
    const ids = H.unidades.map(u => u.id);
    const { plan, simulacros } = m.repartir(ids, '2026-12-26', '2027-06-01', [1, 3, 5]);
    assert.equal(Object.keys(plan).length, ids.length);
    const fechas = ids.map(i => plan[i]);
    assert.deepEqual(fechas, fechas.slice().sort());
    fechas.concat(simulacros).forEach(f => {
        assert.ok(f >= '2026-12-26' && f < '2027-06-01');
        assert.ok([1, 3, 5].includes(new Date(f + 'T12:00').getDay()));
    });
    assert.equal(simulacros.length, 3);
    assert.ok(simulacros[0] > fechas.at(-1), 'los simulacros van después de los temas');
    const corto = m.repartir(ids, '2026-12-26', '2026-12-27', []);
    assert.deepEqual([...new Set(Object.values(corto.plan))], ['2026-12-26']);
    assert.equal(Object.keys(m.repartir(ids, '2026-12-26', '2026-12-28', [3]).plan).length, 33, 'sin días útiles usa hoy');
});

test('las tareas de hoy incluyen lo atrasado y lo ya hecho hoy', () => {
    const c = { plan: { a: '2027-01-01', b: '2027-01-02', c: '2027-01-02', d: '2027-01-05' }, hechas: { a: '2027-01-01', b: '2027-01-02' }, simulacros: ['2027-01-02'] };
    const h = m.planDeHoy(c, '2027-01-02');
    assert.deepEqual([h.temas, h.atrasadas, h.siguiente, h.simulacro], [['b', 'c'], [], { id: 'd', fecha: '2027-01-05' }, true]);
    assert.deepEqual(m.planDeHoy(c, '2027-01-03').atrasadas, ['c']);
});

test('la búsqueda encuentra el apartado correcto y calla si no hay nada', () => {
    const pasajes = H.unidades.flatMap(u => u.notas.map(([t, x]) => ({ titulo: u.titulo + ' ' + t, texto: x, u: u.id })));
    const casos = { '¿Qué fue la desamortización de Madoz?': '8a', 'explícame el encasillado': '7a', '¿Por qué perdió España Cuba en 1898?': '7c', 'clara campoamor voto femenino': '10a', 'decretos de nueva planta': '4a', 'Plan de Estabilización 1959': '11b', '¿Qué pasó en Annual?': '9b', 'romanización': '1b', 'pactos de la moncloa': '12a' };
    Object.entries(casos).forEach(([q, u]) => assert.equal((m.buscarPasajes(q, pasajes, 3)[0] || {}).u, u, q));
    assert.equal(m.buscarPasajes('receta de tortilla con cebolla', pasajes, 3).length, 0);
    assert.equal(m.buscarPasajes('¿y eso?', pasajes, 3).length, 0);
});

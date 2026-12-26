// Curso de Historia de España (2.º de Bachillerato), según las Directrices y Orientaciones
// de la PAU de Andalucía 2026-27. Los apuntes son originales de Quizy.
// Los identificadores salen de la unidad y el orden: añade preguntas al final, no reordenes,
// o el progreso guardado de cada estudiante apuntará a otra pregunta.
const HISTORIA = {
    id: 'c_historia',
    nombre: 'Historia de España',
    curso: '2.º de Bachillerato',
    bloques: [
        { n: 1, ag: 1, titulo: 'De los primeros humanos a los visigodos', periodo: 'Hasta 711' },
        { n: 2, ag: 1, titulo: 'La Edad Media', periodo: '711-1474' },
        { n: 3, ag: 1, titulo: 'La Monarquía Hispánica', periodo: '1474-1700' },
        { n: 4, ag: 1, titulo: 'Los primeros Borbones', periodo: '1700-1788' },
        { n: 5, ag: 2, titulo: 'La crisis del Antiguo Régimen', periodo: '1788-1833' },
        { n: 6, ag: 2, titulo: 'La construcción del Estado liberal', periodo: '1833-1874' },
        { n: 7, ag: 2, titulo: 'La Restauración borbónica', periodo: '1874-1902' },
        { n: 8, ag: 2, titulo: 'Economía y sociedad en el siglo XIX', periodo: 'Siglo XIX' },
        { n: 9, ag: 3, titulo: 'La crisis de la Restauración', periodo: '1902-1931' },
        { n: 10, ag: 3, titulo: 'Segunda República y Guerra Civil', periodo: '1931-1939' },
        { n: 11, ag: 3, titulo: 'La dictadura franquista', periodo: '1939-1975' },
        { n: 12, ag: 3, titulo: 'Democracia e integración en Europa', periodo: 'Desde 1975' }
    ],
    unidades: [],
    documentos: []
};

// om: la primera opción es la correcta (la app las baraja). El último número es el apartado de los apuntes.
const om = (enunciado, opciones, explicacion, s) => ({ tipo: 'opcion-multiple', enunciado, opciones, correcta: 0, explicacion, s });
const vf = (enunciado, correcta, explicacion, s) => ({ tipo: 'verdadero-falso', enunciado, correcta, explicacion, s });
const co = (enunciado, respuestasValidas, explicacion, s) => ({ tipo: 'completar', enunciado, respuestasValidas, explicacion, s });

if (typeof module !== 'undefined') Object.assign(globalThis, { HISTORIA, om, vf, co });

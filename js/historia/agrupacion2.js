// Agrupación de contenidos II: bloques 5 a 8 (documento en el itinerario A, tema en el B)
HISTORIA.unidades.push(
{
    id: '5a', bloque: 5, titulo: 'Crisis de la monarquía borbónica. La Guerra de la Independencia', periodo: '1808-1814',
    notas: [
        ['El reinado de Carlos IV', 'La Revolución Francesa paralizó las reformas ilustradas. Desde 1792 gobernó *Manuel Godoy*. Tras la derrota frente a la Francia revolucionaria (Paz de Basilea, 1795), España se alió con ella contra Gran Bretaña; el resultado fue el desastre naval de *Trafalgar* (1805), que cortó el comercio con América y hundió la Hacienda.\n\nPor el *Tratado de Fontainebleau* (1807), Godoy permitió el paso de las tropas de Napoleón hacia Portugal, que aprovecharon para ocupar plazas españolas.'],
        ['De Aranjuez a Bayona', 'En marzo de 1808 el *motín de Aranjuez* provocó la caída de Godoy y la abdicación de Carlos IV en su hijo Fernando VII. Napoleón llamó a los dos a *Bayona* y logró que le cedieran la Corona, que entregó a su hermano *José I*. El nuevo rey promulgó el *Estatuto de Bayona*, una carta otorgada con reformas moderadas.\n\nEl 2 de mayo de 1808 Madrid se levantó contra los franceses. La revuelta se extendió y surgieron juntas locales y provinciales, coordinadas por la *Junta Suprema Central*.'],
        ['Fases de la guerra', '- *1808*: resistencia de ciudades sitiadas como *Zaragoza* y *Gerona*, y victoria española en *Bailén* (julio), que obligó a José I a abandonar Madrid.\n- *1808-1812*: Napoleón interviene en persona y los franceses dominan casi todo el territorio, salvo Cádiz. La *guerrilla* hostiga al invasor.\n- *1812-1814*: Napoleón retira tropas para la campaña de Rusia. El ejército aliado de *Wellington* vence en Arapiles, Vitoria y San Marcial. El Tratado de *Valençay* (diciembre de 1813) devuelve el trono a Fernando VII.'],
        ['Bandos y consecuencias', 'Los *afrancesados* colaboraron con José I por convicción reformista o por interés. Entre los patriotas había absolutistas, que querían la vuelta al pasado, y liberales, que aprovecharon el vacío de poder para hacer reformas en Cádiz.\n\nLa guerra causó cientos de miles de muertes, destruyó campos, industrias y patrimonio, arruinó la Hacienda, dejó un ejército con peso político y aceleró la *independencia de la América española*.']
    ],
    fechas: [['1805', 'Derrota de Trafalgar'], ['Octubre de 1807', 'Tratado de Fontainebleau'], ['Marzo de 1808', 'Motín de Aranjuez'], ['2 de mayo de 1808', 'Levantamiento de Madrid'], ['Julio de 1808', 'Batalla de Bailén'], ['1813', 'Vitoria, San Marcial y Tratado de Valençay']],
    conceptos: [['Afrancesado', 'Español que colaboró con el gobierno de José I Bonaparte.'], ['Junta Suprema Central', 'Órgano que coordinó las juntas provinciales y asumió el poder en nombre de Fernando VII en 1808.'], ['Guerrilla', 'Forma de lucha de pequeños grupos armados que hostigan a un ejército superior con ataques por sorpresa.']],
    preguntas: [
        om('¿Qué permitió el Tratado de Fontainebleau?', ['El paso de tropas francesas por España hacia Portugal', 'La vuelta de Fernando VII al trono', 'La alianza de España con Gran Bretaña', 'La independencia de las colonias americanas'], 'Lo firmó Godoy en 1807 y abrió la puerta a la ocupación.', 0),
        om('¿Qué ocurrió en Bayona en 1808?', ['Carlos IV y Fernando VII cedieron sus derechos a Napoleón', 'Se aprobó la primera Constitución liberal', 'Los franceses fueron derrotados', 'Se creó la Junta Suprema Central'], 'Napoleón entregó la Corona a su hermano José.', 1),
        om('¿Qué importancia tuvo la batalla de Bailén?', ['Fue la primera gran derrota de un ejército napoleónico y obligó a José I a dejar Madrid', 'Puso fin a la guerra', 'Provocó el motín de Aranjuez', 'Supuso la entrada de los Cien Mil Hijos de San Luis'], 'La ganó el ejército del general Castaños en julio de 1808.', 2),
        vf('El Estatuto de Bayona fue una Constitución aprobada por unas Cortes elegidas por el pueblo.', false, 'Fue una carta otorgada: la concedía el monarca, sin soberanía nacional.', 1),
        co('Los españoles que apoyaron a José I recibieron el nombre de ____.', ['afrancesados', 'afrancesado', 'josefinos', 'juramentados'], 'Muchos se exiliaron al terminar la guerra.', 3),
        vf('La guerra favoreció el proceso de independencia de la América española.', true, 'El vacío de poder en la metrópoli llevó a crear juntas también en América.', 3)
    ],
    guion: {
        a: ['Sitúa el proceso entre 1808 y 1814, con sus antecedentes en el reinado de Carlos IV', 'Fontainebleau, motín de Aranjuez y abdicaciones de Bayona', 'Dos de mayo, juntas y Junta Suprema Central', 'Fases militares: Bailén, dominio francés, ofensiva de Wellington', 'Bandos: afrancesados, absolutistas y liberales'],
        b: ['Causas: crisis dinástica, dependencia de Francia y ruina de la Hacienda', 'Consecuencias demográficas y económicas', 'La guerra como origen de la revolución liberal', 'Relación con la independencia de América']
    }
},
{
    id: '5b', bloque: 5, titulo: 'Las Cortes de Cádiz y la Constitución de 1812', periodo: '1810-1814',
    notas: [
        ['La convocatoria', 'La Junta Suprema Central convocó Cortes y cedió el poder a un Consejo de Regencia. Las sesiones empezaron el *24 de septiembre de 1810* en la Isla de León (San Fernando) y siguieron en *Cádiz*, protegida por la flota británica. Muchos diputados no pudieron llegar y fueron sustituidos por residentes en la ciudad, donde abundaba la burguesía comercial. Había *liberales*, *absolutistas* y un grupo reformista moderado, los jovellanistas.'],
        ['La obra legislativa', 'En su primer decreto las Cortes proclamaron la *soberanía nacional*. Después aprobaron la libertad de imprenta (1810), la abolición de los *señoríos jurisdiccionales* (1811), la supresión de la *Inquisición* (1813) y la libertad de industria frente a los gremios (1813). Eran medidas para desmontar el *Antiguo Régimen*.'],
        ['La Constitución de 1812', 'Se promulgó el *19 de marzo de 1812*, día de San José, de ahí el apodo de «La Pepa». Establecía:\n- *Soberanía nacional*.\n- *División de poderes*: legislativo en las Cortes con el rey, ejecutivo en el rey y judicial en los tribunales.\n- Monarquía moderada hereditaria.\n- Cortes de *una sola cámara*, elegidas por sufragio universal masculino *indirecto*.\n- Derechos como la propiedad, la libertad civil o la igualdad ante la ley, dispersos en el texto.\n- *Confesionalidad católica*, sin tolerancia de otros cultos: una concesión a los absolutistas.\n- Milicia Nacional y enseñanza primaria.'],
        ['Alcance', 'Apenas pudo aplicarse por la guerra, y Fernando VII la derogó en *1814*. Volvió a estar vigente en 1820-1823 y, brevemente, en 1836. Fue la primera Constitución elaborada por unas Cortes españolas y un modelo para el liberalismo de Portugal, Italia y la América hispana.']
    ],
    fechas: [['24 de septiembre de 1810', 'Primera sesión de las Cortes'], ['1811', 'Abolición de los señoríos jurisdiccionales'], ['19 de marzo de 1812', 'Promulgación de la Constitución'], ['1813', 'Abolición de la Inquisición'], ['Mayo de 1814', 'Fernando VII la deroga']],
    conceptos: [['Soberanía nacional', 'Principio según el cual el poder supremo pertenece a la nación y no al rey.'], ['Señorío jurisdiccional', 'Territorio en el que un señor nombraba autoridades, administraba justicia y cobraba rentas por ello.'], ['Sufragio indirecto', 'Sistema en el que los votantes eligen a unos representantes que, a su vez, eligen a los diputados.']],
    preguntas: [
        om('¿Dónde reside la soberanía según la Constitución de 1812?', ['En la nación', 'En el rey', 'En las Cortes con el rey', 'En las provincias'], 'La soberanía compartida entre rey y Cortes es propia del liberalismo moderado (1845, 1876).', 2),
        om('¿Cómo eran las Cortes previstas en 1812?', ['Unicamerales', 'Bicamerales, con Senado', 'Estamentales', 'Nombradas por el rey'], 'Tenían una sola cámara, elegida por sufragio universal masculino indirecto.', 2),
        om('¿Qué suprimieron las Cortes de Cádiz en 1811?', ['Los señoríos jurisdiccionales', 'La monarquía', 'La propiedad privada', 'El Concordato'], 'Los señores perdieron sus funciones de gobierno y justicia, pero muchos conservaron las tierras como propiedad.', 1),
        vf('La Constitución de 1812 reconocía la libertad de cultos.', false, 'Declaraba la religión católica «única verdadera» y prohibía cualquier otra.', 2),
        co('La Constitución de Cádiz se conoce popularmente como «La ____» por el día en que se promulgó.', ['Pepa'], 'Se promulgó el 19 de marzo, festividad de San José.', 2),
        vf('La Constitución de 1812 volvió a estar vigente durante el Trienio Liberal.', true, 'Fernando VII tuvo que jurarla en 1820.', 3)
    ],
    guion: {
        a: ['Contexto: guerra y vacío de poder; Junta Central y Regencia', 'Convocatoria, sede y composición de las Cortes', 'Decretos contra el Antiguo Régimen: imprenta, señoríos, Inquisición, gremios', 'Constitución de 1812: soberanía nacional y división de poderes', 'Otros rasgos: unicameralidad, sufragio y confesionalidad'],
        b: ['Paso de súbditos a ciudadanos: ruptura con el Antiguo Régimen', 'Límites: guerra, compromiso con los absolutistas y escasa aplicación', 'Derogación en 1814 y vigencias posteriores', 'Influencia en el liberalismo español, europeo y americano']
    }
},
{
    id: '5c', bloque: 5, titulo: 'Fernando VII: absolutismo e intentos liberales', periodo: '1814-1833',
    notas: [
        ['Sexenio absolutista (1814-1820)', 'Fernando VII regresó en 1814 y, apoyado por el *Manifiesto de los Persas* y parte del ejército, derogó la Constitución con el decreto del *4 de mayo*. Restableció la Inquisición y persiguió a liberales y afrancesados. La Hacienda estaba en quiebra y los liberales, junto a militares descontentos, recurrieron al *pronunciamiento*: fracasaron, entre otros, Porlier y Lacy.'],
        ['Trienio Liberal (1820-1823)', 'El 1 de enero de 1820 el teniente coronel *Rafael del Riego* se sublevó en *Las Cabezas de San Juan* (Sevilla) con tropas destinadas a América. El rey juró la Constitución. Se recuperó la obra de Cádiz: abolición de señoríos, supresión de conventos y Milicia Nacional.\n\nLos liberales se dividieron en *moderados* (doceañistas) y *exaltados* (veinteañistas). El rey conspiró y pidió ayuda a la *Santa Alianza*, que envió en 1823 a los *Cien Mil Hijos de San Luis*.'],
        ['Década Ominosa (1823-1833)', 'Volvieron el absolutismo y una dura represión: Riego fue ejecutado en 1823, y *Mariana Pineda* y *Torrijos*, en 1831. Aun así hubo reformas administrativas y económicas, como el Consejo de Ministros o el presupuesto del Estado, y un acercamiento a los liberales moderados. Los absolutistas más intransigentes se agruparon en torno al hermano del rey, *Carlos María Isidro*.'],
        ['América y la cuestión sucesoria', 'Entre 1810 y 1824 se independizó la América continental, dirigida por los criollos y líderes como *Bolívar* y *San Martín*. La batalla de *Ayacucho* (1824) puso fin al dominio español; solo quedaron Cuba y Puerto Rico, además de Filipinas.\n\nEn 1830 el rey publicó la *Pragmática Sanción*, que anulaba la Ley Sálica y permitía reinar a su hija *Isabel*. Don Carlos no lo aceptó. En los *sucesos de La Granja* (1832) el rey enfermo llegó a anularla y luego la restableció, y María Cristina buscó el apoyo de los liberales. Al morir el rey en 1833 empezó la guerra.']
    ],
    fechas: [['4 de mayo de 1814', 'Decreto que anula la obra de Cádiz'], ['1 de enero de 1820', 'Pronunciamiento de Riego'], ['1823', 'Cien Mil Hijos de San Luis'], ['1824', 'Batalla de Ayacucho'], ['1830', 'Pragmática Sanción'], ['1833', 'Muerte de Fernando VII']],
    conceptos: [['Pronunciamiento', 'Levantamiento militar para cambiar el gobierno o el régimen, con la esperanza de lograr más apoyos.'], ['Manifiesto de los Persas', 'Escrito de un grupo de diputados absolutistas que pedía a Fernando VII anular la obra de Cádiz.'], ['Pragmática Sanción', 'Norma que permitía a las mujeres heredar el trono al anular la Ley Sálica.']],
    preguntas: [
        om('¿Qué pedía el Manifiesto de los Persas?', ['La vuelta al absolutismo', 'La Constitución de 1812', 'La independencia de América', 'La abolición de la Inquisición'], 'Lo entregaron a Fernando VII en 1814 diputados absolutistas.', 0),
        om('¿Qué puso fin al Trienio Liberal?', ['La intervención de los Cien Mil Hijos de San Luis', 'El pronunciamiento de Riego', 'La muerte de Fernando VII', 'El Convenio de Vergara'], 'Era un ejército francés enviado en 1823 en nombre de la Santa Alianza.', 1),
        om('¿Qué permitía la Pragmática Sanción?', ['Que reinara una mujer', 'La libertad de imprenta', 'La venta de bienes de la Iglesia', 'El regreso de los exiliados'], 'Abrió el paso a Isabel II y al conflicto con don Carlos.', 3),
        vf('Los exaltados eran el sector más conservador del liberalismo durante el Trienio.', false, 'Defendían reformas más rápidas; los moderados buscaban el acuerdo con el rey.', 1),
        co('La batalla de ____ (1824) puso fin al dominio español en la América continental.', ['Ayacucho'], 'España conservó Cuba y Puerto Rico hasta 1898.', 3),
        om('¿Qué liberal fue ejecutada en Granada en 1831?', ['Mariana Pineda', 'Agustina de Aragón', 'Clara Campoamor', 'Juana la Beltraneja'], 'Se la acusó de bordar una bandera para una conspiración liberal.', 2)
    ],
    guion: {
        a: ['Tres etapas con fechas: 1814-1820, 1820-1823 y 1823-1833', 'Decreto de mayo de 1814 y represión', 'Riego, Trienio y división entre moderados y exaltados', 'Santa Alianza y Cien Mil Hijos de San Luis', 'Independencia de América continental'],
        b: ['Lucha entre absolutismo y liberalismo como hilo del reinado', 'El ejército como protagonista político: los pronunciamientos', 'Quiebra de la Hacienda y pérdida de América', 'Cuestión sucesoria como origen del carlismo']
    }
},
{
    id: '6a', bloque: 6, titulo: 'Las regencias: revolución liberal y Primera Guerra Carlista', periodo: '1833-1843',
    notas: [
        ['La Primera Guerra Carlista (1833-1840)', 'Los *carlistas* defendían los derechos de don Carlos, el absolutismo, la religión tradicional y los fueros, con el lema «Dios, Patria, Rey». Tenían apoyo en el campo del País Vasco, Navarra, el Maestrazgo y parte de Cataluña. Los *isabelinos* reunían a los liberales, la burguesía, buena parte de la nobleza y las ciudades.\n\nDestacaron los generales carlistas *Zumalacárregui*, herido de muerte en el sitio de Bilbao de 1835, y Cabrera. El *Convenio de Vergara* (1839), entre Maroto y Espartero, cerró la guerra en el norte; Cabrera resistió hasta 1840.'],
        ['Regencia de María Cristina (1833-1840)', 'Para sostener el trono de su hija, la regente se apoyó en los liberales. Martínez de la Rosa elaboró el *Estatuto Real* (1834), una carta otorgada. En 1833 Javier de Burgos había dividido España en *provincias*.\n\nLa presión progresista llevó al gobierno a *Mendizábal*, que inició la desamortización. En agosto de 1836 el motín de *La Granja* obligó a restablecer la Constitución de 1812, sustituida por la de *1837*.'],
        ['La Constitución de 1837', 'Fue un texto progresista con concesiones a los moderados: *soberanía nacional*, declaración de derechos, dos cámaras (Congreso y Senado), rey con derecho de veto y disolución, y compromiso de mantener el culto católico. El sufragio, *censitario*, quedaba para la ley electoral.\n\nSe consolidaron dos partidos: *moderados*, partidarios de un poder real fuerte y de un voto muy restringido, y *progresistas*, que defendían la Milicia Nacional, ayuntamientos elegidos y más votantes.'],
        ['Regencia de Espartero (1840-1843)', 'La Ley de Ayuntamientos de 1840 provocó una revuelta progresista. María Cristina se exilió y el general *Espartero* asumió la regencia. Gobernó de forma autoritaria; su política librecambista irritó a la industria catalana y ordenó bombardear *Barcelona* en 1842. Un levantamiento lo derribó en 1843, y las Cortes adelantaron la mayoría de edad de *Isabel II*, que tenía 13 años.']
    ],
    fechas: [['1833', 'Comienza la guerra carlista; división provincial'], ['1834', 'Estatuto Real'], ['1836', 'Desamortización de Mendizábal y motín de La Granja'], ['1837', 'Constitución progresista'], ['1839', 'Convenio de Vergara'], ['1843', 'Caída de Espartero y mayoría de edad de Isabel II']],
    conceptos: [['Carlismo', 'Movimiento que defendía los derechos de don Carlos y sus descendientes, el tradicionalismo y los fueros.'], ['Carta otorgada', 'Norma concedida por el monarca, que no reconoce la soberanía nacional.'], ['Sufragio censitario', 'Derecho de voto limitado a quienes tienen cierta renta o pagan ciertos impuestos.']],
    preguntas: [
        om('¿Qué defendían los carlistas?', ['El absolutismo, la religión tradicional y los fueros', 'La república federal', 'La soberanía nacional y la Milicia', 'La desamortización'], 'Su lema era «Dios, Patria, Rey».', 0),
        om('¿Qué fue el Estatuto Real de 1834?', ['Una carta otorgada', 'Una Constitución progresista', 'Un tratado con los carlistas', 'Una ley de ferrocarriles'], 'Lo impulsó Martínez de la Rosa y no reconocía la soberanía nacional.', 1),
        om('¿Qué rasgo es propio de la Constitución de 1837?', ['Soberanía nacional y dos cámaras', 'Soberanía compartida y sufragio universal', 'República y división federal', 'Cámara única y ausencia de rey'], 'Combinaba principios progresistas con concesiones a los moderados.', 2),
        vf('El Convenio de Vergara fue firmado por Maroto y Espartero.', true, 'Puso fin a la guerra en el norte en 1839 y reconocía grados a los oficiales carlistas.', 0),
        co('El general ____ fue regente entre 1840 y 1843 y ordenó bombardear Barcelona.', ['Espartero', 'Baldomero Espartero', 'general Espartero'], 'Pertenecía al partido progresista.', 3),
        vf('El sufragio censitario permitía votar a todos los hombres mayores de edad.', false, 'Solo podían votar quienes alcanzaban cierta renta o contribución.', 2)
    ],
    guion: {
        a: ['Cronología: regencias de María Cristina y de Espartero', 'Guerra carlista: bandos, apoyos y Convenio de Vergara', 'Estatuto Real y Constitución de 1837', 'Mendizábal y motín de La Granja', 'Moderados y progresistas: diferencias'],
        b: ['La guerra empujó a la Corona a apoyarse en los liberales', 'Desmantelamiento del Antiguo Régimen: propiedad, señoríos, administración', 'Peso creciente de los militares en la política', 'Causas de la caída de Espartero y consecuencias']
    }
},
{
    id: '6b', bloque: 6, titulo: 'El reinado efectivo de Isabel II', periodo: '1843-1868',
    notas: [
        ['Década Moderada (1844-1854)', 'Dirigida por el general *Narváez*, construyó un Estado *centralista*. La *Constitución de 1845* estableció la soberanía compartida entre el rey y las Cortes, un Senado de nombramiento real, el sufragio muy censitario y la confesionalidad católica.\n\nSe crearon la *Guardia Civil* (1844), el sistema fiscal de Mon-Santillán (1845) y un Código Penal, y se firmó el *Concordato* de 1851 con la Santa Sede. Entre 1846 y 1849 hubo una segunda guerra carlista en Cataluña.'],
        ['Bienio Progresista (1854-1856)', 'La *Vicalvarada*, pronunciamiento de O\'Donnell, logró apoyo popular con el *Manifiesto de Manzanares*. Espartero volvió al gobierno. Se elaboró una Constitución en 1856 que no llegó a promulgarse, la *desamortización de Madoz* y la *Ley de Ferrocarriles* (ambas en 1855). La conflictividad social y la ruptura entre Espartero y O\'Donnell acabaron con el bienio.'],
        ['Unión Liberal y moderados (1856-1868)', 'La *Unión Liberal* de O\'Donnell reunía a moderados y progresistas templados. Vivió años de crecimiento y una política exterior de prestigio: guerra de *África* (1859-1860), México, Indochina y Santo Domingo. En 1857 se aprobó la *Ley Moyano* de instrucción pública.\n\nDesde 1863 predominaron los gobiernos moderados autoritarios, con un breve regreso de O\'Donnell (1865-1866). Hubo represión, como la de la *noche de San Daniel* (1865) o la de los sargentos de *San Gil* (1866).'],
        ['La crisis final', 'En 1866 coincidieron una crisis *financiera*, ligada a los ferrocarriles, otra industrial por falta de algodón y otra de *subsistencias*. Progresistas y demócratas firmaron el *Pacto de Ostende* (1866) para destronar a la reina, al que se sumó la Unión Liberal tras la muerte de O\'Donnell en 1867. En septiembre de 1868 estalló la revolución.']
    ],
    fechas: [['1844', 'Creación de la Guardia Civil'], ['1845', 'Constitución moderada'], ['1851', 'Concordato con la Santa Sede'], ['1854', 'Vicalvarada y Manifiesto de Manzanares'], ['1855', 'Leyes de Madoz y de Ferrocarriles'], ['1866', 'Pacto de Ostende']],
    conceptos: [['Soberanía compartida', 'Principio del liberalismo moderado: el poder reside a la vez en el rey y en las Cortes.'], ['Concordato', 'Acuerdo entre un Estado y la Santa Sede sobre la situación de la Iglesia.'], ['Unión Liberal', 'Partido de centro creado por O\'Donnell entre moderados y progresistas.']],
    preguntas: [
        om('¿Qué principio recogía la Constitución de 1845?', ['La soberanía compartida entre el rey y las Cortes', 'La soberanía nacional', 'La soberanía popular', 'El Estado federal'], 'Es el rasgo central del liberalismo moderado.', 0),
        om('¿Qué medida corresponde al Bienio Progresista?', ['La desamortización de Madoz', 'La creación de la Guardia Civil', 'El Concordato de 1851', 'La abolición de la Inquisición'], 'Se aprobó en 1855, igual que la Ley de Ferrocarriles.', 1),
        om('¿Qué acordaron progresistas y demócratas en Ostende en 1866?', ['Derribar a Isabel II', 'Apoyar a don Carlos', 'Firmar la paz en Marruecos', 'Repartirse el gobierno por turnos'], 'La Unión Liberal se sumó tras morir O\'Donnell.', 3),
        vf('La Guardia Civil se creó durante la Década Moderada.', true, 'Nació en 1844 para mantener el orden, sobre todo en el medio rural.', 0),
        co('La ley de instrucción pública de 1857 se conoce como Ley ____.', ['Moyano'], 'Organizó la enseñanza en primaria, secundaria y superior durante más de un siglo.', 2),
        vf('Isabel II se apoyó de forma equilibrada en moderados y progresistas.', false, 'Favoreció casi siempre a los moderados, por lo que los progresistas recurrieron a los pronunciamientos.', 0)
    ],
    guion: {
        a: ['Etapas: Década Moderada, Bienio, Unión Liberal y crisis final', 'Constitución de 1845 y centralización', 'Vicalvarada, Manzanares y leyes de 1855', 'O\'Donnell y la política exterior', 'Pacto de Ostende'],
        b: ['Construcción de un Estado liberal centralizado y su base social', 'Exclusión de los progresistas y recurso al pronunciamiento', 'Crisis económica de 1866 como detonante', 'Desprestigio de la Corona y camino a 1868']
    }
},
{
    id: '6c', bloque: 6, titulo: 'El Sexenio Democrático: revolución, Constitución de 1869 y Amadeo I', periodo: '1868-1873',
    notas: [
        ['La Gloriosa', 'En septiembre de 1868 la escuadra al mando de *Topete* se sublevó en *Cádiz*, junto a los generales *Prim* y *Serrano*. Se formaron juntas revolucionarias en las ciudades. Las tropas leales a la reina fueron derrotadas en *Alcolea* (Córdoba) e Isabel II marchó a Francia. El gobierno provisional, presidido por Serrano, reconoció libertades y convocó elecciones por *sufragio universal masculino*.'],
        ['La Constitución de 1869', 'Es la primera *democrática* de España: *soberanía nacional*, división de poderes, monarquía con poder limitado, dos cámaras, amplia declaración de derechos (reunión, asociación, expresión, inviolabilidad del domicilio), *sufragio universal masculino* y *libertad de cultos*, con obligación del Estado de mantener el católico.\n\nSerrano fue nombrado regente y Prim, jefe de gobierno.'],
        ['Problemas abiertos', 'El *Grito de Yara* (octubre de 1868) inició la primera guerra de *Cuba*, la de los Diez Años. Los republicanos federales se levantaron en 1869, los carlistas se reorganizaron y llegó la Primera Internacional. En economía se apostó por el librecambio (arancel Figuerola) y se creó la *peseta* (1868).'],
        ['Amadeo I (1871-1873)', 'Prim impulsó la candidatura de *Amadeo de Saboya*, elegido por las Cortes en noviembre de 1870. Prim, su principal apoyo, fue asesinado en diciembre, justo antes de la llegada del rey. Amadeo se encontró con la oposición de carlistas, republicanos, alfonsinos y parte de la nobleza y la Iglesia, la división de sus partidarios (Sagasta y Ruiz Zorrilla), la *tercera guerra carlista* (1872) y la de Cuba. Abdicó en *febrero de 1873*.']
    ],
    fechas: [['Septiembre de 1868', 'La Gloriosa'], ['Octubre de 1868', 'Grito de Yara; se crea la peseta'], ['Junio de 1869', 'Constitución democrática'], ['Diciembre de 1870', 'Asesinato de Prim'], ['1871', 'Amadeo I jura la Constitución'], ['Febrero de 1873', 'Abdicación de Amadeo I']],
    conceptos: [['Sufragio universal masculino', 'Derecho de voto para todos los hombres mayores de edad, sin requisitos de renta.'], ['La Gloriosa', 'Revolución de septiembre de 1868 que destronó a Isabel II.'], ['Alfonsinos', 'Partidarios de restaurar a los Borbones en la persona de Alfonso, hijo de Isabel II.']],
    preguntas: [
        om('¿Qué novedad trajo la Constitución de 1869?', ['Sufragio universal masculino y libertad de cultos', 'La república federal', 'El voto femenino', 'La soberanía compartida'], 'Se considera la primera Constitución democrática española.', 1),
        om('¿Quién era el principal apoyo de Amadeo I y fue asesinado antes de su llegada?', ['El general Prim', 'El general Serrano', 'Cánovas del Castillo', 'Emilio Castelar'], 'Fue tiroteado en Madrid a finales de diciembre de 1870.', 3),
        om('¿Qué batalla decidió la caída de Isabel II?', ['Alcolea', 'Bailén', 'Vitoria', 'Ayacucho'], 'Se libró en septiembre de 1868 junto al Guadalquivir, cerca de Córdoba.', 0),
        vf('El Grito de Yara marcó el inicio de la Guerra de los Diez Años en Cuba.', true, 'Lo lanzó Carlos Manuel de Céspedes en octubre de 1868.', 2),
        co('En 1868 el gobierno provisional creó una nueva moneda nacional, la ____.', ['peseta'], 'Se mantuvo hasta la llegada del euro.', 2),
        vf('La Constitución de 1869 establecía una república.', false, 'Mantenía la monarquía, por lo que hubo que buscar un nuevo rey.', 1)
    ],
    guion: {
        a: ['Causas y protagonistas de la revolución de septiembre de 1868', 'Gobierno provisional y primeras medidas', 'Constitución de 1869: rasgos democráticos', 'Búsqueda de rey y elección de Amadeo I', 'Conflictos: Cuba, carlistas, republicanos'],
        b: ['Del liberalismo censitario a la democracia', 'Falta de apoyos de la nueva monarquía y muerte de Prim', 'División de la coalición que hizo la revolución', 'La abdicación abre el paso a la República']
    }
},
{
    id: '6d', bloque: 6, titulo: 'La Primera República y su fracaso', periodo: '1873-1874',
    notas: [
        ['Proclamación', 'El *11 de febrero de 1873*, tras la abdicación de Amadeo I, el Congreso y el Senado reunidos proclamaron la República. Muchos votos vinieron de monárquicos sin alternativa, así que nació con *pocos apoyos* reales. Los republicanos estaban divididos entre *unitarios* y *federales*, y estos, a su vez, entre benevolentes e intransigentes.'],
        ['Cuatro presidentes en once meses', '- *Estanislao Figueras*: agitación social y convocatoria de Cortes constituyentes.\n- *Francisco Pi y Margall*: proyecto de *Constitución federal*, con diecisiete Estados, entre ellos Cuba y Puerto Rico; no llegó a aprobarse.\n- *Nicolás Salmerón*: usó el ejército contra los cantones y dimitió para no firmar penas de muerte.\n- *Emilio Castelar*: giro autoritario, con las Cortes suspendidas.\n\nEntre sus reformas están la abolición de la esclavitud en *Puerto Rico* y la supresión del impuesto de consumos y de las quintas.'],
        ['Los conflictos', 'Coincidieron tres guerras: la de *Cuba*, la *carlista*, en su momento de mayor fuerza, y la sublevación *cantonal*. En julio de 1873 ciudades del levante y Andalucía, como Cartagena, Sevilla, Cádiz o Málaga, se proclamaron cantones autónomos, sin querer separarse de España, para imponer el federalismo desde abajo. *Cartagena* resistió hasta enero de 1874.'],
        ['El final', 'El 3 de enero de 1874 el general *Pavía* disolvió las Cortes por la fuerza cuando Castelar perdía la votación. El general Serrano gobernó sin Cortes durante 1874, en una república solo de nombre. Cánovas preparaba la vuelta de los Borbones, y el *29 de diciembre de 1874* el general *Martínez Campos* se pronunció en *Sagunto* y proclamó rey a Alfonso XII.']
    ],
    fechas: [['11 de febrero de 1873', 'Proclamación de la República'], ['Marzo de 1873', 'Abolición de la esclavitud en Puerto Rico'], ['Julio de 1873', 'Sublevación cantonal'], ['3 de enero de 1874', 'Golpe de Pavía'], ['29 de diciembre de 1874', 'Pronunciamiento de Sagunto']],
    conceptos: [['Federalismo', 'Modelo de Estado formado por territorios con amplio autogobierno unidos por un pacto.'], ['Cantonalismo', 'Movimiento republicano de 1873 que proclamó cantones autónomos para construir la federación desde abajo.'], ['Quintas', 'Sistema de reclutamiento por sorteo, muy impopular porque los ricos podían librarse pagando.']],
    preguntas: [
        om('¿Qué quería imponer el movimiento cantonal?', ['Una república federal construida desde abajo', 'La vuelta de Isabel II', 'El reinado de don Carlos', 'La independencia de Cuba'], 'Varias ciudades se proclamaron cantones en julio de 1873.', 2),
        om('¿Quién presidía la República cuando se redactó el proyecto de Constitución federal?', ['Francisco Pi y Margall', 'Emilio Castelar', 'Francisco Serrano', 'Estanislao Figueras'], 'Era el gran teórico del federalismo español.', 1),
        om('¿Qué hizo el general Pavía en enero de 1874?', ['Disolvió las Cortes por la fuerza', 'Proclamó rey a Alfonso XII', 'Dirigió el cantón de Cartagena', 'Firmó la paz en Cuba'], 'La proclamación de Alfonso XII la hizo Martínez Campos en diciembre.', 3),
        vf('La República se proclamó gracias a una amplia mayoría de diputados republicanos.', false, 'La mayoría de las Cortes era monárquica; la República nació por falta de alternativa.', 0),
        co('El cantón que más resistió, hasta enero de 1874, fue el de ____.', ['Cartagena'], 'Contaba con el arsenal y parte de la flota.', 2),
        vf('La Primera República abolió la esclavitud en Puerto Rico.', true, 'En Cuba no desapareció del todo hasta 1886.', 1)
    ],
    guion: {
        a: ['Proclamación el 11 de febrero de 1873 y escasez de apoyos', 'Los cuatro presidentes y su orientación', 'Proyecto de Constitución federal de 1873', 'Conflictos simultáneos: Cuba, carlistas, cantones', 'Pavía, Serrano y pronunciamiento de Sagunto'],
        b: ['División de los republicanos', 'Miedo de las clases propietarias a la revolución social', 'El ejército como árbitro de la política', 'Consecuencia: la Restauración y su búsqueda de estabilidad']
    }
},
{
    id: '7a', bloque: 7, titulo: 'La Restauración y el sistema canovista', periodo: '1874-1902',
    notas: [
        ['La vuelta de los Borbones', 'Isabel II había abdicado en su hijo en 1870, y en 1873 encargó a *Antonio Cánovas del Castillo* dirigir la causa alfonsina. Cánovas redactó el *Manifiesto de Sandhurst* (1 de diciembre de 1874), que firmó Alfonso y prometía una monarquía constitucional. El pronunciamiento de *Martínez Campos* precipitó la vuelta de *Alfonso XII*, que llegó en enero de 1875.'],
        ['La Constitución de 1876', 'Fue moderada pero *flexible*, para que pudieran gobernar partidos distintos: *soberanía compartida* entre las Cortes y el rey; amplios poderes de la Corona (ejecutivo, disolución de Cortes, mando del ejército); dos cámaras; *Estado confesional* con tolerancia del culto privado; derechos regulados por leyes posteriores; y sufragio sin definir: censitario en 1878 y *universal masculino en 1890*. Estuvo vigente hasta 1923.'],
        ['Bipartidismo y turno', 'Dos partidos aceptaban el sistema: el *Conservador*, de Cánovas, apoyado en terratenientes y alta burguesía, y el *Liberal*, de *Sagasta*, con clases medias y profesionales. Se alternaban de forma pacífica: el *turnismo*. Así se evitaba que el ejército decidiera los gobiernos, como en el reinado de Isabel II.'],
        ['El fraude electoral', 'El rey nombraba primero al nuevo gobierno, y este fabricaba después su mayoría. El ministro de la *Gobernación* repartía los escaños (*encasillado*) y los gobernadores civiles transmitían la lista a los *caciques*, que controlaban el voto con favores o amenazas. Si no bastaba, se recurría al *pucherazo*. El *caciquismo* tuvo especial fuerza en el mundo rural, como en Andalucía.\n\nEn 1876 terminó la guerra carlista y se suprimieron los fueros vascos, compensados con los *conciertos económicos* (1878).']
    ],
    fechas: [['1 de diciembre de 1874', 'Manifiesto de Sandhurst'], ['29 de diciembre de 1874', 'Pronunciamiento de Sagunto'], ['1876', 'Constitución y fin de la tercera guerra carlista'], ['1878', 'Conciertos económicos vascos'], ['1890', 'Sufragio universal masculino']],
    conceptos: [['Turnismo', 'Alternancia pactada en el gobierno de los partidos Conservador y Liberal.'], ['Encasillado', 'Reparto previo de los escaños por el Ministerio de la Gobernación antes de las elecciones.'], ['Cacique', 'Persona influyente de una localidad que controlaba el voto con favores o presiones.']],
    preguntas: [
        om('¿Qué función tenía el encasillado?', ['Asignar los escaños antes de que se votara', 'Contar los votos con garantías', 'Repartir tierras', 'Organizar el servicio militar'], 'Lo elaboraba el Ministerio de la Gobernación.', 3),
        om('¿Cómo trataba la religión la Constitución de 1876?', ['Estado católico con tolerancia de otros cultos en privado', 'Estado laico', 'Prohibición de cualquier otro culto', 'Plena libertad de cultos en público'], 'El artículo 11 permitía creer y practicar otro culto, pero no manifestarlo en público.', 1),
        om('¿Por qué se dice que la Constitución de 1876 era flexible?', ['Dejaba cuestiones como el sufragio a leyes posteriores', 'Podía cambiarla el rey por decreto', 'No tenía articulado', 'Se renovaba cada cuatro años'], 'Así podían gobernar con ella tanto conservadores como liberales.', 1),
        vf('En la Restauración, el partido que ganaba las elecciones era llamado a formar gobierno.', false, 'Era al revés: el rey nombraba gobierno y este organizaba unas elecciones que siempre ganaba.', 3),
        co('El Partido Liberal de la Restauración estaba dirigido por Práxedes Mateo ____.', ['Sagasta', 'Práxedes Mateo Sagasta'], 'Se alternaba con el Conservador de Cánovas.', 2),
        vf('El sistema de turno buscaba evitar los pronunciamientos militares.', true, 'La alternancia pacífica hacía innecesario recurrir al ejército para llegar al poder.', 2)
    ],
    guion: {
        a: ['Vuelta de Alfonso XII: Cánovas, Sandhurst, Sagunto', 'Constitución de 1876: soberanía compartida y flexibilidad', 'Partidos dinásticos y turno', 'Funcionamiento electoral: encasillado, caciques, pucherazo', 'Fin de la guerra carlista y de los fueros'],
        b: ['Estabilidad como respuesta a la crisis del Sexenio', 'Contradicción entre apariencia constitucional y fraude', 'Base social: oligarquía y mundo rural', 'Exclusión de republicanos, obreros y nacionalistas, origen de su crisis']
    }
},
{
    id: '7b', bloque: 7, titulo: 'Alfonso XII y la Regencia: conservadores y liberales', periodo: '1875-1902',
    notas: [
        ['Reinado de Alfonso XII (1875-1885)', 'Predominaron los gobiernos de *Cánovas*, que restringieron las libertades de prensa, reunión y cátedra, lo que llevó a la fundación de la *Institución Libre de Enseñanza* (1876). Se acabaron la guerra carlista (1876) y la de Cuba con la *Paz de Zanjón* (1878). En 1881 gobernó por primera vez *Sagasta*.'],
        ['La Regencia (1885-1902)', 'Alfonso XII murió en 1885 y su viuda, *María Cristina de Habsburgo*, asumió la regencia. Cánovas y Sagasta consolidaron el turno en el llamado *Pacto de El Pardo*.\n\nEl «gobierno largo» de Sagasta (1885-1890) amplió derechos: Ley de *Asociaciones* (1887), juicio por *jurado* (1888), *Código Civil* (1889) y *sufragio universal masculino* (1890). También se abolió por completo la esclavitud en Cuba (1886).'],
        ['La oposición al sistema', '- *Carlistas*: divididos tras su derrota.\n- *Republicanos*: Castelar, Ruiz Zorrilla, Salmerón y Pi y Margall no lograron unirse de forma duradera.\n- *Movimiento obrero*: el *PSOE* (1879) y la *UGT* (1888), fundados por Pablo Iglesias, y un anarquismo fuerte en Andalucía y Cataluña, con una corriente partidaria del atentado. El anarquista Angiolillo asesinó a *Cánovas* en 1897.'],
        ['Los nacionalismos', 'En *Cataluña*, la Renaixença cultural pasó a la política con las *Bases de Manresa* (1892) y la *Lliga Regionalista* (1901), conservadora y autonomista. En el *País Vasco*, *Sabino Arana* fundó el *PNV* (1895), tradicionalista y católico, en respuesta a la pérdida de los fueros y a la inmigración de la industria. En *Galicia* el movimiento fue más cultural, y en *Andalucía* el andalucismo arrancó con figuras como Blas Infante ya en el siglo XX.']
    ],
    fechas: [['1876', 'Institución Libre de Enseñanza'], ['1879', 'Fundación del PSOE'], ['1885', 'Muerte de Alfonso XII'], ['1888', 'Fundación de la UGT'], ['1890', 'Sufragio universal masculino'], ['1895', 'Fundación del PNV'], ['1897', 'Asesinato de Cánovas']],
    conceptos: [['Pacto de El Pardo', 'Acuerdo atribuido a Cánovas y Sagasta en 1885 para mantener el turno durante la Regencia.'], ['Institución Libre de Enseñanza', 'Centro educativo privado y laico fundado por profesores apartados de la Universidad, con Giner de los Ríos.'], ['Bases de Manresa', 'Programa del catalanismo político de 1892 que reclamaba amplio autogobierno.']],
    preguntas: [
        om('¿Qué gobierno aprobó el sufragio universal masculino en 1890?', ['El de Sagasta', 'El de Cánovas', 'El de Maura', 'El de Castelar'], 'Fue la gran reforma del «gobierno largo» liberal, aunque el fraude limitó su efecto.', 1),
        om('¿Quién fundó el PNV en 1895?', ['Sabino Arana', 'Francesc Cambó', 'Pablo Iglesias', 'Blas Infante'], 'Defendía la recuperación de los fueros y una identidad vasca tradicional.', 3),
        om('¿Qué garantizó el Pacto de El Pardo?', ['La continuidad del turno tras la muerte de Alfonso XII', 'La independencia de Cuba', 'La unión de los republicanos', 'La vuelta de los fueros vascos'], 'Conservadores y liberales apoyaron la regencia de María Cristina.', 1),
        vf('El PSOE se fundó antes que la UGT.', true, 'El partido nació en 1879 y el sindicato en 1888.', 2),
        co('La Paz de ____ (1878) puso fin a la Guerra de los Diez Años en Cuba.', ['Zanjón'], 'España prometió reformas que se retrasaron.', 0),
        vf('La Institución Libre de Enseñanza fue creada por la Iglesia para controlar la educación.', false, 'La fundaron profesores apartados de la Universidad por defender la libertad de cátedra.', 0)
    ],
    guion: {
        a: ['Alfonso XII: gobiernos conservadores y pacificación', 'Regencia de María Cristina y Pacto de El Pardo', 'Reformas de Sagasta, con al menos tres leyes', 'Oposición: carlistas, republicanos, movimiento obrero', 'Nacionalismos catalán y vasco'],
        b: ['Estabilidad política lograda por el turno', 'Contraste entre reformas legales y fraude', 'Nuevas fuerzas sociales fuera del sistema', 'Cómo esas fuerzas anuncian la crisis del siglo XX']
    }
},
{
    id: '7c', bloque: 7, titulo: 'Guerra colonial y crisis de 1898', periodo: '1895-1902',
    notas: [
        ['Causas', 'Tras la Paz de Zanjón (1878) las reformas prometidas a *Cuba* llegaron tarde. La economía de la isla dependía del azúcar y del mercado de *Estados Unidos*, pero los aranceles españoles la obligaban a comprar productos peninsulares. En 1892 *José Martí* fundó el Partido Revolucionario Cubano. En Filipinas, *José Rizal* encabezó la crítica al dominio español y al poder de las órdenes religiosas.'],
        ['La guerra (1895-1898)', 'El *Grito de Baire* (febrero de 1895) abrió la guerra en Cuba. Fracasada la vía negociadora de Martínez Campos, el general *Weyler* concentró a la población campesina en núcleos vigilados, con una altísima mortalidad. En 1896 se levantó *Filipinas* y Rizal fue fusilado. En 1897 Sagasta concedió la autonomía a Cuba, demasiado tarde.\n\nEstados Unidos, con intereses económicos y estratégicos, usó la explosión del acorazado *Maine* (febrero de 1898) para declarar la guerra. La flota española fue destruida en *Cavite* (Filipinas) y *Santiago de Cuba*.'],
        ['La Paz de París', 'En diciembre de 1898 España firmó el *Tratado de París*: Cuba quedó independiente bajo tutela de Estados Unidos, que recibió *Puerto Rico*, *Filipinas* y Guam. En 1899 se vendieron a Alemania las Carolinas, las Marianas y Palaos.'],
        ['Consecuencias', 'Las pérdidas humanas fueron enormes, la mayoría por enfermedad, y recayeron en las familias pobres que no podían pagar para librarse del servicio militar. La economía resistió mejor de lo esperado gracias a la *repatriación de capitales*, aunque se perdieron mercados.\n\nEl «Desastre» causó una profunda crisis moral. El *regeneracionismo* de *Joaquín Costa* denunció la «oligarquía y caciquismo», y la *Generación del 98* reflexionó sobre España. Crecieron el antimilitarismo popular, el resentimiento del ejército y los nacionalismos, pero el sistema político sobrevivió.']
    ],
    fechas: [['1878', 'Paz de Zanjón'], ['Febrero de 1895', 'Grito de Baire'], ['1896', 'Sublevación de Filipinas'], ['Febrero de 1898', 'Explosión del Maine'], ['Mayo-julio de 1898', 'Derrotas de Cavite y Santiago'], ['10 de diciembre de 1898', 'Tratado de París']],
    conceptos: [['Regeneracionismo', 'Corriente, anterior a 1898 pero impulsada por el Desastre, que denunciaba los males de España y proponía modernizar la economía, la educación y la política.'], ['Reconcentración', 'Política de Weyler que encerró a la población rural cubana en zonas controladas para aislar a los insurgentes.'], ['Desastre del 98', 'Nombre dado a la derrota ante Estados Unidos y la pérdida de las últimas grandes colonias.']],
    preguntas: [
        om('¿Qué hecho usó Estados Unidos para entrar en guerra en 1898?', ['La explosión del acorazado Maine', 'El fusilamiento de Rizal', 'El asesinato de Cánovas', 'La batalla de Cavite'], 'Culpó a España sin pruebas; hoy se considera más probable una causa accidental.', 1),
        om('¿Qué recibió Estados Unidos en el Tratado de París?', ['Puerto Rico, Filipinas y Guam', 'Cuba y Canarias', 'Las Carolinas y las Marianas', 'Marruecos y Guinea'], 'Cuba quedó independiente, pero bajo su tutela.', 2),
        om('¿Quién denunció la «oligarquía y caciquismo» como forma de gobierno de España?', ['Joaquín Costa', 'Valeriano Weyler', 'José Martí', 'Sabino Arana'], 'Es la figura principal del regeneracionismo.', 3),
        vf('El Desastre del 98 provocó la caída inmediata del sistema de la Restauración.', false, 'El turno continuó; el sistema no cayó hasta 1923.', 3),
        co('La guerra final de independencia de Cuba empezó en 1895 con el Grito de ____.', ['Baire'], 'El de Yara había iniciado la guerra de 1868.', 1),
        vf('La repatriación de capitales desde las colonias ayudó a la economía española tras 1898.', true, 'Favoreció, por ejemplo, la creación de bancos.', 3)
    ],
    guion: {
        a: ['Antecedentes: Zanjón, dependencia económica, Martí y Rizal', 'Desarrollo de la guerra: Baire, Weyler, autonomía de 1897', 'Intervención de Estados Unidos: Maine, Cavite, Santiago', 'Tratado de París y territorios perdidos', 'Venta de los archipiélagos a Alemania'],
        b: ['Causas: errores políticos españoles e intereses de Estados Unidos', 'Consecuencias humanas y desigualdad del reclutamiento', 'Efectos económicos matizados', 'Crisis moral: regeneracionismo, Generación del 98, nacionalismos y ejército']
    }
},
{
    id: '8a', bloque: 8, titulo: 'Cambios agrarios y desamortizaciones', periodo: 'Siglo XIX',
    notas: [
        ['El problema de la tierra', 'A comienzos del siglo XIX gran parte del suelo estaba *amortizada*: pertenecía a la Iglesia (*manos muertas*), a los municipios o a la nobleza mediante *mayorazgos*, y no se podía vender. Los liberales querían convertirla en *propiedad privada* libre. Lo hicieron con tres medidas: abolición de los señoríos, supresión de los mayorazgos y *desamortización*, es decir, nacionalización y venta en subasta de los bienes de la Iglesia y los ayuntamientos.'],
        ['Mendizábal (1836-1837)', 'Hubo precedentes con Carlos IV (1798, llamada de Godoy aunque la aprobó el ministro Soler), José I, las Cortes de Cádiz y el Trienio. La gran *desamortización eclesiástica* fue la de *Mendizábal*, en plena guerra carlista. Afectó primero a los bienes de los conventos suprimidos (*clero regular*) y después a los del *clero secular*. Buscaba reducir la *deuda pública*, financiar la guerra, crear compradores comprometidos con la causa liberal y debilitar a una Iglesia próxima al carlismo.'],
        ['Madoz (1855)', 'La *Ley General de Desamortización* de Pascual *Madoz*, aprobada en el Bienio Progresista, fue la de mayor volumen. Incluía bienes de la Iglesia y, sobre todo, de los *municipios*: los *propios*, que se arrendaban, y los *comunes*, de uso libre para los vecinos. El dinero se destinó a la deuda y al *ferrocarril*.'],
        ['Consecuencias', '- *Sociales*: compraron sobre todo burgueses, nobles y labradores ricos, porque se vendía en subasta y en lotes grandes. Se reforzó el *latifundio* en Andalucía y Extremadura, y los campesinos perdieron los comunales, lo que empujó a los jornaleros a las protestas agrarias.\n- *Económicas*: aumentó la superficie cultivada, sobre todo de cereal, vid y olivo, sin una modernización técnica general; la deuda se alivió, pero no se eliminó.\n- *Culturales*: se perdió o dispersó patrimonio de los conventos.\n\nA finales de siglo, la llegada de grano extranjero barato y la *filoxera* provocaron una crisis agraria y el arancel proteccionista de 1891.']
    ],
    fechas: [['1798', 'Primera desamortización, con Carlos IV (llamada de Godoy)'], ['19 de febrero de 1836', 'Decreto de Mendizábal'], ['1837', 'Se extiende al clero secular'], ['1855', 'Ley de Madoz'], ['1891', 'Arancel proteccionista']],
    conceptos: [['Desamortización', 'Expropiación por el Estado de bienes de la Iglesia o los municipios para venderlos en subasta.'], ['Manos muertas', 'Propietarios, como la Iglesia, cuyos bienes no podían venderse.'], ['Bienes de propios', 'Tierras del municipio que se arrendaban para obtener ingresos.']],
    preguntas: [
        om('¿Qué bienes afectó sobre todo la desamortización de Madoz, a diferencia de la de Mendizábal?', ['Los de los municipios', 'Los de la Corona', 'Los de los conventos', 'Los de los burgueses'], 'Por eso se habla de desamortización civil, aunque también incluyó bienes eclesiásticos.', 2),
        om('¿Qué objetivo tenía la desamortización de Mendizábal?', ['Reducir la deuda y financiar la guerra carlista', 'Repartir tierras gratis a los jornaleros', 'Devolver bienes a la Iglesia', 'Financiar la guerra de Cuba'], 'También buscaba ganar apoyos para la causa liberal.', 1),
        om('¿Quiénes compraron la mayor parte de las tierras?', ['Burgueses, nobles y labradores ricos', 'Jornaleros sin tierra', 'Órdenes religiosas', 'Ayuntamientos'], 'La venta en subasta dejaba fuera a los campesinos pobres.', 3),
        vf('Las desamortizaciones eliminaron el latifundio en Andalucía.', false, 'Lo reforzaron, porque quienes ya tenían recursos ampliaron sus propiedades.', 3),
        co('Las tierras municipales que los vecinos podían usar libremente se llamaban bienes ____.', ['comunes', 'comunales', 'del común'], 'Los de propios, en cambio, se arrendaban.', 2),
        vf('El ferrocarril se financió en parte con la desamortización de 1855.', true, 'La Ley de Ferrocarriles se aprobó ese mismo año.', 2)
    ],
    guion: {
        a: ['Situación previa: manos muertas, mayorazgos y señoríos', 'Definición de desamortización y precedentes', 'Mendizábal: fechas, bienes afectados y objetivos', 'Madoz: fecha, bienes municipales y objetivos', 'Evolución de los cultivos y crisis de fin de siglo'],
        b: ['Paso a la propiedad privada capitalista', 'Quién compró y por qué: refuerzo del latifundio', 'Pérdida de los comunales y conflictividad jornalera, con el caso andaluz', 'Balance: Hacienda, producción y patrimonio']
    }
},
{
    id: '8b', bloque: 8, titulo: 'Industrialización y movimiento obrero', periodo: 'Siglo XIX',
    notas: [
        ['Una industrialización tardía y desigual', 'España se industrializó tarde respecto a Gran Bretaña y con fuertes diferencias regionales. Los obstáculos fueron un *mercado interior* pobre, malas comunicaciones, falta de *capital* y de carbón de calidad, atraso técnico, inestabilidad política y la pérdida del mercado americano. Los industriales catalanes y los cerealistas pedían *proteccionismo* frente a los partidarios del *librecambio*.'],
        ['Sectores', '- *Textil*: algodón en *Cataluña*, con la fábrica Bonaplata y su máquina de vapor (1832-1833).\n- *Siderurgia*: primero en *Málaga* (Marbella), lastrada por usar carbón vegetal; después en *Asturias*, y desde los años 1880 en *Vizcaya*, que exportaba hierro a Gran Bretaña y traía carbón.\n- *Minería*: la ley de 1868 facilitó la entrada de capital extranjero, como en *Riotinto* (Huelva).\n- *Ferrocarril*: la línea Barcelona-Mataró se abrió en *1848*; la ley de 1855 impulsó la red con capital francés y permitió importar material.\n- *Banca*: el Banco de España toma ese nombre en 1856.'],
        ['Una nueva sociedad', 'La sociedad estamental dio paso a la de *clases*, basada en la riqueza. La burguesía se unió a la antigua nobleza en una nueva élite. El *proletariado* sufría jornadas de más de doce horas, salarios bajos, trabajo infantil y barrios insalubres. En el campo, la mayoría eran *jornaleros*, sobre todo en el sur.'],
        ['El movimiento obrero', 'Comenzó con el *ludismo* (Alcoy, 1821; quema de la fábrica Bonaplata, 1835) y las sociedades de ayuda mutua de los años 1840. En 1855 se convocó en Barcelona la primera huelga general. En el campo andaluz hubo revueltas de jornaleros en *El Arahal* (1857) y *Loja* (1861).\n\nLa *Internacional* llegó en 1868 con *Fanelli*, enviado de Bakunin, por lo que arraigó el *anarquismo* en Cataluña y Andalucía. En 1870 nació la *Federación Regional Española* de la Internacional. Su sucesora, la Federación de Trabajadores de la Región Española (1881), sufrió la represión ligada a la *Mano Negra*. El *marxismo* se organizó en el *PSOE* (1879) y la *UGT* (1888), con *Pablo Iglesias*, y tuvo más peso en Madrid, Asturias y el País Vasco.']
    ],
    fechas: [['1833', 'Entra en marcha la fábrica Bonaplata'], ['1848', 'Ferrocarril Barcelona-Mataró'], ['1855', 'Ley de Ferrocarriles y huelga general en Barcelona'], ['1868', 'Ley de minas y llegada de Fanelli'], ['1879', 'Fundación del PSOE'], ['1888', 'Fundación de la UGT']],
    conceptos: [['Proteccionismo', 'Política que grava los productos extranjeros con aranceles para defender los nacionales.'], ['Ludismo', 'Protesta obrera que destruía máquinas por considerarlas culpables del paro y los bajos salarios.'], ['Anarquismo', 'Ideología que rechaza el Estado y la propiedad privada y desconfía de la acción política parlamentaria.']],
    preguntas: [
        om('¿Por qué decayó la siderurgia andaluza?', ['Usaba carbón vegetal, más caro', 'No tenía mineral de hierro', 'La prohibió el gobierno', 'Se trasladó a Cuba'], 'Asturias, con carbón mineral, y después Vizcaya producían más barato.', 1),
        om('¿Qué línea inauguró el ferrocarril en la península en 1848?', ['Barcelona-Mataró', 'Madrid-Aranjuez', 'Sevilla-Cádiz', 'Bilbao-Santander'], 'La red creció sobre todo tras la ley de 1855.', 1),
        om('¿Qué corriente arraigó más entre los jornaleros andaluces?', ['El anarquismo', 'El carlismo', 'El marxismo', 'El catalanismo'], 'Influyó la llegada de Fanelli, enviado de Bakunin.', 3),
        vf('El PSOE seguía las ideas de Bakunin.', false, 'Era de inspiración marxista; Bakunin fue el gran referente anarquista.', 3),
        co('La destrucción de máquinas como forma de protesta obrera se llama ____.', ['ludismo', 'luddismo'], 'Un ejemplo es el de Alcoy en 1821.', 3),
        vf('La Ley de Minas de 1868 facilitó la inversión extranjera.', true, 'Compañías británicas explotaron, entre otras, las minas de Riotinto.', 1)
    ],
    guion: {
        a: ['Retraso de la industrialización y sus obstáculos', 'Textil catalán y siderurgia: Málaga, Asturias, Vizcaya', 'Ferrocarril y minería: leyes, capital extranjero', 'De la sociedad estamental a la de clases', 'Etapas del movimiento obrero hasta el PSOE y la UGT'],
        b: ['Por qué fue desigual entre regiones', 'Efectos del proteccionismo y del capital extranjero', 'Condiciones de vida como origen de la protesta', 'Arraigo distinto de anarquismo y marxismo, con el caso andaluz']
    }
}
);

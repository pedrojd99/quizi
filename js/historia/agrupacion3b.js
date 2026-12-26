// Agrupación de contenidos III, bloques 11 y 12
HISTORIA.unidades.push(
{
    id: '11a', bloque: 11, titulo: 'La creación del Estado franquista', periodo: '1939-1959',
    notas: [
        ['Bases ideológicas y sociales', 'El franquismo fue una *dictadura personal*: Franco era jefe del Estado, del gobierno, del ejército y del partido. Sus rasgos eran el *anticomunismo*, el rechazo del liberalismo, el *nacionalcatolicismo*, el nacionalismo español centralista y el *militarismo*. Se apoyaba en el ejército, la Iglesia y la Falange, y en «familias» políticas (falangistas, católicos, monárquicos, carlistas) entre las que Franco equilibraba el poder.'],
        ['Leyes y represión', 'Las *Leyes Fundamentales* hicieron de Constitución sin serlo: Fuero del Trabajo (1938), Ley de *Cortes* (1942), Fuero de los Españoles (1945), Ley de Referéndum (1945), Ley de *Sucesión* (1947), que definía España como reino, y Principios del Movimiento (1958).\n\nLa *represión* se organizó con la Ley de *Responsabilidades Políticas* (1939) y la de Represión de la Masonería y el Comunismo (1940): decenas de miles de ejecuciones, cárceles, trabajos forzados y depuraciones. Se prohibieron partidos y sindicatos libres, y el uso público de otras lenguas quedó muy limitado.'],
        ['Autarquía y sociedad', 'La *autarquía* buscaba la autosuficiencia con intervención del Estado: control de precios y comercio, y creación del *INI* (1941). El resultado fue escasez, *cartillas de racionamiento* hasta 1952, *mercado negro* (estraperlo) y hambre. A la mujer se la limitó al hogar, con la tutela legal del marido y la labor de la *Sección Femenina*.'],
        ['Del aislamiento al reconocimiento', 'En la Segunda Guerra Mundial, España pasó de la neutralidad a la *no beligerancia* y se entrevistó con Hitler en *Hendaya* (1940); envió la *División Azul* contra la URSS. Tras la derrota del Eje, la *ONU* recomendó en 1946 retirar los embajadores.\n\nLa *Guerra Fría* cambió la situación: en *1953* se firmaron el *Concordato* y los acuerdos con *Estados Unidos*, con ayuda a cambio de bases como Rota y Morón. En *1955* España entró en la ONU.\n\nLa oposición la formaron el *maquis*, el exilio y las primeras protestas, como la huelga de tranvías de Barcelona (1951) o la universitaria de Madrid (1956).']
    ],
    fechas: [['1939', 'Ley de Responsabilidades Políticas'], ['1941', 'Creación del INI'], ['1946', 'Condena de la ONU'], ['1947', 'Ley de Sucesión'], ['1953', 'Concordato y acuerdos con Estados Unidos'], ['1955', 'Ingreso en la ONU']],
    conceptos: [['Autarquía', 'Política económica que busca la autosuficiencia, con poco comercio exterior y mucho control estatal.'], ['Nacionalcatolicismo', 'Unión estrecha entre el Estado franquista y la Iglesia, con fuerte control sobre la moral y la enseñanza.'], ['Maquis', 'Guerrilla antifranquista activa sobre todo en los años cuarenta.']],
    preguntas: [
        om('¿Qué favoreció el reconocimiento internacional del régimen en los años cincuenta?', ['Su anticomunismo en el contexto de la Guerra Fría', 'La celebración de elecciones libres', 'El fin de la censura', 'La vuelta de los exiliados'], 'Estados Unidos buscaba bases militares en Europa.', 3),
        om('¿Qué establecía la Ley de Sucesión de 1947?', ['Que España era un reino y Franco designaría sucesor', 'La vuelta inmediata de don Juan', 'La República presidencialista', 'La libertad de partidos'], 'Franco nombró sucesor a Juan Carlos en 1969.', 1),
        om('¿Qué pretendía la autarquía?', ['La autosuficiencia económica', 'La entrada en el mercado europeo', 'La libertad de comercio', 'La reforma agraria'], 'Provocó escasez, racionamiento y mercado negro.', 2),
        vf('Las Leyes Fundamentales reconocían la soberanía nacional y los partidos políticos.', false, 'Daban apariencia legal a una dictadura con partido único.', 1),
        co('España ingresó en la ONU en el año ____.', ['1955'], 'Confirmó el final del aislamiento.', 3),
        vf('España envió la División Azul a luchar contra la Unión Soviética.', true, 'Era una unidad de voluntarios integrada en el ejército alemán.', 3)
    ],
    guion: {
        a: ['Rasgos ideológicos y apoyos del régimen', 'Leyes Fundamentales, con ejemplos', 'Represión: leyes y formas', 'Autarquía: INI, racionamiento, mercado negro', 'Política exterior: Hendaya, aislamiento, acuerdos de 1953, ONU'],
        b: ['Concentración de poder en Franco y equilibrio entre familias', 'Fracaso económico de la autarquía', 'La Guerra Fría como causa de la supervivencia del régimen', 'Efectos sociales de la posguerra y primeras formas de oposición']
    }
},
{
    id: '11b', bloque: 11, titulo: 'Del desarrollismo a la crisis final del franquismo', periodo: '1959-1975',
    notas: [
        ['El Plan de Estabilización', 'Al borde de la quiebra, los *tecnócratas*, ministros vinculados en buena parte al *Opus Dei*, abandonaron la autarquía. El *Plan de Estabilización* (*1959*) redujo el gasto, devaluó la peseta y abrió la economía al capital extranjero. Desde 1964, los *Planes de Desarrollo* crearon polos industriales.\n\nEl fuerte crecimiento de los años sesenta se apoyó en tres fuentes de divisas: *turismo*, *remesas de emigrantes* e *inversión extranjera*. Fue un desarrollo desigual entre regiones y dependiente del exterior.'],
        ['La sociedad cambia', 'Más de un millón de personas emigró a *Europa*, y varios millones, del campo a las ciudades: Madrid, Barcelona y el País Vasco. *Andalucía* fue una de las regiones que más población perdió. Creció la clase media, llegaron el Seat 600 y la televisión, y la mujer se incorporó poco a poco al trabajo. La *Ley General de Educación* (1970) extendió la escolarización hasta los catorce años.'],
        ['Reformas sin democracia', 'La *Ley de Prensa* de Fraga (1966) suprimió la censura previa, pero mantuvo las sanciones. La *Ley Orgánica del Estado* (1967) se presentó como una apertura sin partidos. En *1969* Franco nombró sucesor a *Juan Carlos de Borbón*. Los *aperturistas* querían reformas; el *búnker* las rechazaba. El *Tribunal de Orden Público* (1963) perseguía los delitos políticos.'],
        ['Oposición y crisis final', 'Crecieron *Comisiones Obreras*, el movimiento estudiantil, las asociaciones vecinales y parte de la Iglesia tras el Concilio Vaticano II. La reunión de *Múnich* (1962) juntó a opositores del interior y el exilio. *ETA*, fundada a finales de los años cincuenta, inició los atentados mortales en 1968.\n\nEl *Proceso de Burgos* (1970), el asesinato de *Carrero Blanco* por ETA (diciembre de 1973), la crisis del petróleo, las últimas ejecuciones (septiembre de 1975) y la *Marcha Verde* marroquí sobre el Sáhara marcaron el final. Franco murió el *20 de noviembre de 1975*.']
    ],
    fechas: [['1959', 'Plan de Estabilización'], ['1962', 'Reunión de Múnich'], ['1966', 'Ley de Prensa'], ['1969', 'Juan Carlos, sucesor'], ['1973', 'Asesinato de Carrero Blanco y crisis del petróleo'], ['20 de noviembre de 1975', 'Muerte de Franco']],
    conceptos: [['Tecnócratas', 'Ministros con perfil técnico que dirigieron la apertura económica desde finales de los cincuenta.'], ['Búnker', 'Sector más inmovilista del franquismo, contrario a cualquier apertura.'], ['Remesas', 'Dinero que los emigrantes envían a su país de origen.']],
    preguntas: [
        om('¿Qué supuso el Plan de Estabilización de 1959?', ['El fin de la autarquía y la apertura económica', 'La nacionalización de la banca', 'El inicio del racionamiento', 'La entrada en la CEE'], 'Lo impulsaron los tecnócratas ante el riesgo de quiebra.', 0),
        om('¿Qué tres fuentes de divisas sostuvieron el crecimiento de los sesenta?', ['Turismo, remesas e inversión extranjera', 'Petróleo, oro y trigo', 'Colonias, minas y pesca', 'Préstamos de la URSS, turismo y algodón'], 'Permitieron pagar las importaciones que exigía la industria.', 0),
        om('¿Quién fue asesinado por ETA en diciembre de 1973?', ['Luis Carrero Blanco', 'Carlos Arias Navarro', 'Manuel Fraga', 'José Calvo Sotelo'], 'Era el presidente del gobierno y debía garantizar la continuidad del régimen.', 3),
        vf('La Ley de Prensa de 1966 estableció una libertad de expresión plena.', false, 'Eliminó la censura previa, pero mantuvo multas y secuestros de publicaciones.', 2),
        co('En 1975 Marruecos presionó para ocupar el Sáhara español con la Marcha ____.', ['Verde'], 'Coincidió con la agonía de Franco.', 3),
        vf('Andalucía recibió gran cantidad de emigrantes de otras regiones en los años sesenta.', false, 'Fue al revés: muchos andaluces emigraron a zonas industriales y a Europa.', 1)
    ],
    guion: {
        a: ['Plan de Estabilización y tecnócratas', 'Planes de Desarrollo y fuentes de divisas', 'Emigración y cambio social', 'Leyes de 1966, 1967 y designación de 1969', 'Oposición y crisis final hasta 1975'],
        b: ['Contradicción entre modernización económica y falta de libertades', 'Desequilibrios regionales, con el caso de Andalucía', 'La nueva sociedad como base de la futura democracia', 'Factores de la crisis: Carrero, economía, aislamiento, enfermedad de Franco']
    }
},
{
    id: '12a', bloque: 12, titulo: 'La Transición a la democracia', periodo: '1975-1978',
    notas: [
        ['Tres caminos posibles', '*Juan Carlos I* fue proclamado rey el 22 de noviembre de 1975. Había tres opciones: el *continuismo* del búnker, la *reforma* desde la legalidad franquista y la *ruptura* que pedía la oposición, unida en la Junta Democrática y la Plataforma de Convergencia, fusionadas en 1976 (la «Platajunta»).\n\nEl gobierno de *Arias Navarro* apenas hizo cambios. Las huelgas y protestas crecieron, con episodios como los sucesos de *Vitoria* (marzo de 1976). En julio el rey nombró presidente a *Adolfo Suárez*.'],
        ['La Ley para la Reforma Política', 'Suárez, con Torcuato *Fernández-Miranda*, preparó una ley que cambiaba el régimen usando sus propias normas: reconocía la *soberanía popular* y creaba unas Cortes de dos cámaras elegidas por *sufragio universal*. La aprobaron las Cortes franquistas en noviembre de 1976 y la ciudadanía en el *referéndum* del *15 de diciembre de 1976*, con más del 90 % de votos favorables.'],
        ['Camino de las urnas', 'El terrorismo de ETA, el GRAPO y la extrema derecha puso en riesgo el proceso; el peor momento fue enero de 1977, con el asesinato de los *abogados de Atocha*. El gobierno legalizó partidos y sindicatos, y el *9 de abril de 1977*, el *PCE*.\n\nLas elecciones del *15 de junio de 1977* las ganó la *UCD* de Suárez, sin mayoría absoluta, seguida del *PSOE* de Felipe González. El PCE y Alianza Popular quedaron lejos.'],
        ['El consenso', 'Las nuevas Cortes debían elaborar una Constitución. Con una inflación superior al 20 %, partidos y agentes sociales firmaron los *Pactos de la Moncloa* (octubre de 1977). Se aprobó la *Ley de Amnistía* y se restableció la *Generalitat*, con la vuelta de *Tarradellas* del exilio. En *Andalucía*, las manifestaciones del *4 de diciembre de 1977* reclamaron la autonomía.']
    ],
    fechas: [['22 de noviembre de 1975', 'Proclamación de Juan Carlos I'], ['Julio de 1976', 'Suárez, presidente'], ['15 de diciembre de 1976', 'Referéndum de la Ley para la Reforma Política'], ['Enero de 1977', 'Matanza de Atocha'], ['9 de abril de 1977', 'Legalización del PCE'], ['15 de junio de 1977', 'Primeras elecciones democráticas'], ['Octubre de 1977', 'Pactos de la Moncloa']],
    conceptos: [['Ruptura democrática', 'Propuesta de la oposición de acabar con el franquismo mediante un gobierno provisional y sin usar sus leyes.'], ['Pactos de la Moncloa', 'Acuerdos económicos y políticos de 1977 para frenar la crisis y dar estabilidad a la Transición.'], ['Consenso', 'Método de la Transición: acuerdos entre fuerzas opuestas mediante cesiones mutuas.']],
    preguntas: [
        om('¿Qué hizo posible la Ley para la Reforma Política?', ['Pasar a un sistema democrático desde la legalidad franquista', 'Restaurar la República', 'Prohibir los partidos', 'Entrar en la OTAN'], 'La aprobaron las propias Cortes franquistas y después un referéndum.', 1),
        om('¿Qué partido ganó las elecciones de junio de 1977?', ['UCD', 'PSOE', 'PCE', 'Alianza Popular'], 'No tuvo mayoría absoluta, lo que favoreció el consenso.', 2),
        om('¿Qué problema querían resolver los Pactos de la Moncloa?', ['La crisis económica y la inflación', 'La guerra del Sáhara', 'La sucesión al trono', 'La entrada en la CEE'], 'Los firmaron las principales fuerzas políticas en octubre de 1977.', 3),
        vf('El PCE fue legal desde la muerte de Franco.', false, 'Se legalizó en abril de 1977, con el malestar de parte del ejército.', 2),
        co('El presidente que dirigió la reforma política desde julio de 1976 fue Adolfo ____.', ['Suárez', 'Adolfo Suárez'], 'Sustituyó a Arias Navarro.', 0),
        vf('La oposición democrática defendía al principio la ruptura con el régimen.', true, 'Terminó aceptando una salida negociada, la «ruptura pactada».', 0)
    ],
    guion: {
        a: ['Proclamación del rey y gobierno de Arias', 'Suárez y la Ley para la Reforma Política', 'Legalización de partidos y violencia política', 'Elecciones de junio de 1977', 'Pactos de la Moncloa, amnistía y preautonomías'],
        b: ['Continuismo, reforma y ruptura', 'Papel de la movilización social y de los dirigentes', 'Dificultades: crisis, terrorismo, ejército', 'El consenso y su resultado: la Constitución de 1978']
    }
},
{
    id: '12b', bloque: 12, titulo: 'La Constitución de 1978 y los gobiernos de UCD', periodo: '1978-1982',
    notas: [
        ['Elaboración', 'Una *ponencia* de siete diputados redactó el proyecto: Cisneros, Herrero de Miñón y Pérez-Llorca (UCD), Peces-Barba (PSOE), Solé Tura (comunistas), Roca (minoría catalana) y Fraga (AP). Las Cortes la aprobaron en octubre, y fue ratificada en el referéndum del *6 de diciembre de 1978* con cerca del 88 % de los votos. En el País Vasco hubo una gran abstención, promovida por el PNV.'],
        ['Contenido', '- *Estado social y democrático de Derecho*; *soberanía nacional*, que reside en el pueblo.\n- *Monarquía parlamentaria*: el rey tiene funciones simbólicas y de arbitraje.\n- División de poderes, con *Congreso* y *Senado*, y un *Tribunal Constitucional*.\n- Amplia declaración de *derechos y libertades*.\n- Estado *aconfesional*, con cooperación con la Iglesia católica y otras confesiones.\n- *Estado de las autonomías*, entre la unidad de la nación y el derecho a la autonomía de nacionalidades y regiones.'],
        ['Autonomías: el caso andaluz', 'Había dos vías: la del artículo *151*, rápida y con más competencias, y la del *143*, más lenta. Cataluña y el País Vasco tuvieron Estatuto en 1979. Andalucía reclamó la vía rápida y la ganó en el referéndum del *28 de febrero de 1980*, pese a que en Almería no se alcanzó el mínimo exigido, algo que se resolvió con un acuerdo político. El *Estatuto de Andalucía* se aprobó en *1981*. El mapa autonómico se completó en 1983; Ceuta y Melilla fueron ciudades autónomas en 1995.'],
        ['Crisis de UCD y 23-F', 'UCD volvió a ganar en 1979, pero las divisiones internas, el paro, la segunda crisis del petróleo y el terrorismo desgastaron a Suárez, que dimitió en enero de 1981. El *23 de febrero de 1981*, durante la votación de su sucesor, el teniente coronel *Tejero* asaltó el Congreso mientras Milans del Bosch sacaba los tanques en Valencia. El golpe fracasó; el rey lo desautorizó en televisión.\n\n*Calvo-Sotelo* gobernó hasta 1982: ley del divorcio (1981) y entrada en la *OTAN* (mayo de 1982).']
    ],
    fechas: [['6 de diciembre de 1978', 'Referéndum de la Constitución'], ['1979', 'Estatutos de Cataluña y el País Vasco'], ['28 de febrero de 1980', 'Referéndum de autonomía de Andalucía'], ['23 de febrero de 1981', 'Intento de golpe de Estado'], ['1981', 'Estatuto de Andalucía y ley del divorcio'], ['Mayo de 1982', 'Entrada en la OTAN']],
    conceptos: [['Monarquía parlamentaria', 'Sistema en el que el rey es jefe del Estado sin poder de gobierno, que corresponde a un ejecutivo elegido por el Parlamento.'], ['Estado de las autonomías', 'Organización territorial que reparte competencias entre el Estado y las comunidades autónomas.'], ['Aconfesional', 'Que no tiene religión oficial, aunque puede cooperar con las confesiones.']],
    preguntas: [
        om('¿Qué forma política establece la Constitución de 1978?', ['Monarquía parlamentaria', 'República federal', 'Monarquía absoluta', 'Dictadura constitucional'], 'La recoge el artículo 1.3.', 1),
        om('¿Qué se votó en Andalucía el 28 de febrero de 1980?', ['El acceso a la autonomía por la vía del artículo 151', 'La Constitución', 'La entrada en la OTAN', 'Las primeras elecciones autonómicas'], 'Por eso el 28 de febrero es el Día de Andalucía.', 2),
        om('¿Qué se estaba votando cuando Tejero asaltó el Congreso?', ['La investidura de Leopoldo Calvo-Sotelo', 'La Constitución', 'La ley del divorcio', 'El ingreso en la CEE'], 'Suárez había dimitido unas semanas antes.', 3),
        vf('La Constitución de 1978 define España como un Estado confesional católico.', false, 'Es aconfesional: ninguna confesión tiene carácter estatal.', 1),
        co('El grupo de siete diputados que redactó el proyecto se llama ____ constitucional.', ['ponencia', 'ponencia constitucional'], 'Representaba a la mayoría de los grupos de la Cámara.', 0),
        vf('España entró en la OTAN con un gobierno de UCD.', true, 'Fue en mayo de 1982, con Calvo-Sotelo.', 3)
    ],
    guion: {
        a: ['Elaboración por consenso y referéndum', 'Rasgos de la Constitución: Estado, monarquía, poderes, derechos', 'Estado de las autonomías y vías de acceso', 'Autonomía andaluza', 'Dimisión de Suárez, 23-F, Calvo-Sotelo'],
        b: ['El consenso frente a las constituciones de partido del pasado', 'Comparación con 1931 o 1876', 'Amenazas: golpismo, terrorismo y crisis', 'El fracaso del 23-F y la consolidación democrática']
    }
},
{
    id: '12c', bloque: 12, titulo: 'La etapa socialista', periodo: '1982-1996',
    notas: [
        ['El cambio de 1982', 'El *28 de octubre de 1982* el PSOE de *Felipe González* logró una gran mayoría absoluta (202 diputados). UCD se hundió y Alianza Popular pasó a ser la principal fuerza de la oposición. La alternancia pacífica con un partido vencido en la guerra suele tomarse como el final de la Transición. González gobernó hasta 1996.'],
        ['Reformas económicas', 'Para sanear la economía se aplicó la *reconversión industrial* de sectores como la siderurgia, los astilleros y la minería, con miles de despidos y protestas; en Andalucía afectó a los astilleros de Cádiz. Desde 1985 llegó una fuerte expansión, con fondos europeos e inversión exterior.\n\nLos sindicatos rechazaron la política laboral con la *huelga general del 14 de diciembre de 1988*.'],
        ['Estado del bienestar y sociedad', 'Se universalizó la *sanidad* (Ley General de Sanidad, 1986), se amplió la educación obligatoria hasta los *dieciséis* años (*LOGSE*, 1990), se extendieron las pensiones y se despenalizó el *aborto* en ciertos supuestos (1985). La reforma militar sometió al ejército al poder civil.'],
        ['Europa y el final de la etapa', 'España entró en la *Comunidad Económica Europea* el *1 de enero de 1986* y votó permanecer en la *OTAN* en el referéndum de marzo de ese año. En *1992* se celebraron los Juegos Olímpicos de Barcelona y la *Expo de Sevilla*, con la llegada del AVE.\n\nLa crisis económica de 1992-1993, los casos de *corrupción* (Filesa, Roldán) y el escándalo de los *GAL*, grupos que practicaron terrorismo contra el entorno de ETA con implicación de responsables del Estado, desgastaron al gobierno. El *Partido Popular* de Aznar ganó en 1996.']
    ],
    fechas: [['28 de octubre de 1982', 'Mayoría absoluta del PSOE'], ['1 de enero de 1986', 'Entrada en la CEE'], ['Marzo de 1986', 'Referéndum de la OTAN'], ['14 de diciembre de 1988', 'Huelga general'], ['1990', 'LOGSE'], ['1992', 'Expo de Sevilla y Juegos de Barcelona'], ['1996', 'Victoria del PP']],
    conceptos: [['Reconversión industrial', 'Reforma de sectores en crisis con cierres, despidos e inversiones para hacerlos competitivos.'], ['Estado del bienestar', 'Modelo en el que el Estado garantiza servicios como sanidad, educación y pensiones.'], ['GAL', 'Grupos Antiterroristas de Liberación: cometieron asesinatos y secuestros contra el entorno de ETA entre 1983 y 1987.']],
    preguntas: [
        om('¿Cuándo entró España en la Comunidad Económica Europea?', ['El 1 de enero de 1986', 'El 28 de octubre de 1982', 'El 1 de enero de 2002', 'El 6 de diciembre de 1978'], 'El tratado de adhesión se había firmado en junio de 1985.', 3),
        om('¿Qué decidió el referéndum de marzo de 1986?', ['La permanencia en la OTAN', 'La entrada en el euro', 'La reforma de la Constitución', 'La autonomía de Andalucía'], 'El PSOE había cambiado de posición y pidió el sí.', 3),
        om('¿Qué fue la reconversión industrial?', ['El ajuste de sectores en crisis con cierres y despidos', 'La nacionalización de toda la industria', 'La vuelta a la autarquía', 'La creación de los polos de desarrollo'], 'Afectó a siderurgia, astilleros y minería.', 1),
        vf('La huelga del 14 de diciembre de 1988 fue convocada contra la política del gobierno socialista.', true, 'La convocaron UGT y CC. OO.; supuso la ruptura entre el PSOE y su sindicato histórico.', 1),
        co('En 1992 Sevilla acogió la Exposición ____.', ['Universal', 'Universal de Sevilla'], 'Coincidió con la inauguración del AVE Madrid-Sevilla.', 3),
        vf('La LOGSE amplió la educación obligatoria hasta los dieciséis años.', true, 'Creó la ESO.', 2)
    ],
    guion: {
        a: ['Elecciones de 1982 y mayorías socialistas', 'Reconversión y política económica', 'Sanidad, educación y derechos', 'CEE y OTAN', '1992, crisis, corrupción, GAL y derrota de 1996'],
        b: ['Consolidación de la democracia', 'Modernización y su coste social', 'Efectos de la integración europea, también en Andalucía', 'Causas del desgaste y de la alternancia']
    }
},
{
    id: '12d', bloque: 12, titulo: 'La alternancia política en democracia', periodo: '1996-2012',
    notas: [
        ['Los gobiernos de Aznar (1996-2004)', 'En la primera legislatura, sin mayoría absoluta, *José María Aznar* pactó con CiU, PNV y Coalición Canaria. Se privatizaron empresas públicas, se redujo el déficit y España entró en el *euro* (1999; monedas y billetes en 2002). Terminó el servicio militar obligatorio (2001).\n\nCon mayoría absoluta desde 2000, aumentó la tensión: huelga general de 2002, hundimiento del *Prestige* y apoyo a la *guerra de Irak* (2003), con manifestaciones masivas. El *11 de marzo de 2004* un atentado yihadista en trenes de Madrid mató a más de 190 personas. Tres días después ganó el PSOE.'],
        ['Los gobiernos de Zapatero (2004-2011)', '*José Luis Rodríguez Zapatero* retiró las tropas de Irak y amplió derechos: *matrimonio entre personas del mismo sexo* (2005), Ley contra la *Violencia de Género* (2004), *Dependencia* (2006), *Igualdad* (2007) y *Memoria Histórica* (2007). Se reformaron varios Estatutos: el de Cataluña (2006), recortado por el Tribunal Constitucional en 2010, y el de *Andalucía* (2007).'],
        ['La crisis de 2008', 'La crisis financiera internacional coincidió con el estallido de la *burbuja inmobiliaria*. El paro superó el 20 %. En mayo de 2010 el gobierno, presionado por la Unión Europea, aprobó recortes, y en 2011 se reformó el *artículo 135* de la Constitución para priorizar la estabilidad presupuestaria. El malestar se expresó en el movimiento *15-M* (2011). En octubre de 2011 *ETA* anunció el cese definitivo de su actividad armada, tras más de ochocientos asesinatos.'],
        ['El regreso del PP (2011-2012)', 'En noviembre de 2011 *Mariano Rajoy* obtuvo mayoría absoluta. En 2012 aprobó una *reforma laboral* y nuevos recortes, y pidió ayuda europea para sanear las cajas de ahorro. Hubo dos huelgas generales. La crisis debilitó el *bipartidismo* y aumentó la desconfianza hacia las instituciones, mientras crecía el independentismo en Cataluña.']
    ],
    fechas: [['1996', 'Aznar, presidente'], ['2002', 'Circulación del euro'], ['11 de marzo de 2004', 'Atentados de Madrid'], ['2005', 'Matrimonio entre personas del mismo sexo'], ['2008', 'Comienza la crisis económica'], ['2011', '15-M, cese de ETA y victoria de Rajoy'], ['2012', 'Reforma laboral']],
    conceptos: [['Alternancia', 'Cambio pacífico del partido que gobierna como resultado de unas elecciones.'], ['Burbuja inmobiliaria', 'Subida exagerada y especulativa del precio de la vivienda, seguida de una caída brusca.'], ['15-M', 'Movimiento ciudadano de protesta nacido en 2011 contra los recortes y a favor de una democracia más participativa.']],
    preguntas: [
        om('¿Qué decisión de Aznar provocó manifestaciones masivas en 2003?', ['El apoyo a la guerra de Irak', 'La entrada en el euro', 'El fin del servicio militar', 'La ley de Dependencia'], 'Se justificó por unas armas de destrucción masiva que no se encontraron.', 0),
        om('¿Qué se reformó en 2011 en el artículo 135 de la Constitución?', ['La estabilidad presupuestaria', 'La sucesión al trono', 'La forma del Estado', 'El derecho de voto'], 'Se pactó entre PSOE y PP en plena crisis de la deuda.', 2),
        om('¿Qué ley corresponde al gobierno de Zapatero?', ['La de matrimonio entre personas del mismo sexo', 'La del divorcio de 1981', 'La LOGSE', 'La Ley General de Sanidad'], 'Se aprobó en 2005.', 1),
        vf('ETA anunció el cese definitivo de su actividad armada en 2011.', true, 'Se disolvió en 2018.', 2),
        co('Los billetes y monedas de ____ empezaron a circular en 2002.', ['euro', 'euros'], 'La moneda existía para operaciones financieras desde 1999.', 0),
        vf('Los atentados del 11 de marzo de 2004 fueron obra de ETA.', false, 'La sentencia judicial los atribuyó a una célula yihadista.', 0)
    ],
    guion: {
        a: ['Gobiernos de Aznar: dos legislaturas', 'Euro, Irak y 11-M', 'Gobiernos de Zapatero: derechos y Estatutos', 'Crisis de 2008, 15-M y fin de ETA', 'Victoria de Rajoy y reformas de 2012'],
        b: ['Normalidad de la alternancia democrática', 'Crecimiento basado en la construcción y sus efectos', 'Influencia de la Unión Europea en la política económica', 'Desafección y cambios en el sistema de partidos']
    }
}
);

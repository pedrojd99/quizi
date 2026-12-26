// Agrupación de contenidos III, bloques 9 y 10 (tema en el itinerario A, documento en el B)
HISTORIA.unidades.push(
{
    id: '9a', bloque: 9, titulo: 'Alfonso XIII y los intentos de regeneración', periodo: '1902-1917',
    notas: [
        ['Un sistema que quiere reformarse', 'Alfonso XIII fue mayor de edad en *1902*. El turno seguía, pero sin Cánovas ni Sagasta los partidos se dividieron. Influidos por el regeneracionismo, algunos políticos intentaron reformar el sistema sin romperlo. El rey intervino mucho en la vida política y se apoyó en el ejército; la *Ley de Jurisdicciones* (1906) puso bajo tribunales militares las ofensas a las Fuerzas Armadas.'],
        ['Maura y la Semana Trágica', 'El conservador *Antonio Maura* (1907-1909) defendía la «*revolución desde arriba*»: ley electoral de 1907, protección de la industria y un proyecto de administración local.\n\nEn 1909 se llamó a los *reservistas* para combatir en *Marruecos*, muchos de ellos padres de familia obreros. En Barcelona estalló la *Semana Trágica* (julio de 1909): huelga, barricadas y quema de conventos. La represión y el fusilamiento del pedagogo *Ferrer Guardia* causaron protestas en Europa y la caída de Maura.'],
        ['Canalejas', 'El liberal *José Canalejas* (1910-1912) aprobó la *Ley del Candado*, que limitaba temporalmente nuevas órdenes religiosas, el servicio militar obligatorio, aunque se podía reducir pagando, y la supresión del impuesto de consumos. Preparó la *Mancomunitat* de Cataluña, creada en 1914. Fue asesinado por un anarquista en *1912*. Ese año se estableció el *Protectorado* de Marruecos, compartido con Francia.'],
        ['La oposición y la Gran Guerra', 'Crecieron la *Lliga*, el republicanismo de Lerroux, el PSOE, que en 1910 llevó a Pablo Iglesias al Congreso, y el anarcosindicalismo, con la *CNT* (1910).\n\nEspaña fue *neutral* en la Primera Guerra Mundial, con la opinión dividida entre *aliadófilos* y *germanófilos*. Las exportaciones trajeron grandes beneficios empresariales, pero también *inflación*: los salarios no subieron al mismo ritmo y aumentó el malestar social.']
    ],
    fechas: [['1902', 'Mayoría de edad de Alfonso XIII'], ['1906', 'Ley de Jurisdicciones'], ['Julio de 1909', 'Semana Trágica'], ['1910', 'Fundación de la CNT'], ['1912', 'Asesinato de Canalejas; Protectorado de Marruecos'], ['1914', 'Mancomunitat y neutralidad']],
    conceptos: [['Revolución desde arriba', 'Programa de Maura para reformar el sistema desde el gobierno y evitar una revolución popular.'], ['Protectorado', 'Territorio que conserva sus autoridades, pero cuyo control político y militar ejerce otro Estado.'], ['Mancomunitat', 'Unión de las cuatro diputaciones catalanas, creada en 1914 con funciones administrativas.']],
    preguntas: [
        om('¿Qué desencadenó la Semana Trágica de Barcelona?', ['La llamada de reservistas para la guerra de Marruecos', 'El asesinato de Canalejas', 'El golpe de Primo de Rivera', 'La neutralidad en la Gran Guerra'], 'Los ricos podían librarse pagando, lo que agravó la indignación obrera.', 1),
        om('¿Quién defendió la «revolución desde arriba»?', ['Antonio Maura', 'Pablo Iglesias', 'Alejandro Lerroux', 'José Canalejas'], 'Quería regenerar el sistema desde el gobierno.', 1),
        om('¿Qué regulaba la Ley del Candado de 1910?', ['La instalación de nuevas órdenes religiosas', 'La jornada laboral', 'El voto femenino', 'El comercio con América'], 'La aprobó el gobierno de Canalejas.', 2),
        vf('España entró en la Primera Guerra Mundial en el bando aliado.', false, 'Se mantuvo neutral, aunque la opinión pública se dividió.', 3),
        co('El sindicato anarcosindicalista fundado en Barcelona en 1910 fue la ____.', ['CNT', 'Confederación Nacional del Trabajo'], 'Llegó a ser el sindicato con más fuerza en Cataluña.', 3),
        vf('La inflación durante la Gran Guerra perjudicó a los trabajadores.', true, 'Los precios subieron más que los salarios.', 3)
    ],
    guion: {
        a: ['Comienzo del reinado y crisis de los partidos dinásticos', 'Reformas de Maura', 'Marruecos y Semana Trágica', 'Reformas de Canalejas', 'Oposición: republicanos, PSOE, CNT, catalanismo'],
        b: ['Influencia del regeneracionismo', 'Límites de la reforma: caciquismo e intervención del rey y el ejército', 'Marruecos como fuente de conflicto social', 'Efectos económicos de la neutralidad y camino a 1917']
    }
},
{
    id: '9b', bloque: 9, titulo: 'La crisis de 1917 y el final del sistema', periodo: '1917-1923',
    notas: [
        ['Las tres crisis de 1917', '- *Militar*: las *Juntas de Defensa*, formadas por oficiales de la península, protestaron por los sueldos y los ascensos por méritos de guerra. El gobierno cedió.\n- *Política*: con las Cortes cerradas, Cambó reunió en Barcelona la *Asamblea de Parlamentarios* (julio), que pedía Cortes constituyentes y autonomía.\n- *Social*: UGT y CNT convocaron la *huelga general* de agosto, reprimida por el ejército con decenas de muertos. El comité de huelga, con Besteiro y Largo Caballero, fue encarcelado.\n\nLos tres movimientos no se unieron: la burguesía y los militares temían la revolución.'],
        ['Conflictividad social', 'La Revolución rusa animó las protestas. En *Andalucía* el *Trienio Bolchevique* (1918-1920) sumó huelgas de jornaleros y ocupaciones de tierras. En Barcelona, la huelga de *La Canadiense* (1919) contribuyó a lograr la *jornada de ocho horas*. Siguieron años de *pistolerismo* entre sindicalistas y patronal, con la Ley de Fugas. El presidente *Eduardo Dato* fue asesinado en 1921. Ese año nació el *PCE*.'],
        ['El desastre de Annual', 'En julio de 1921 las cabilas rifeñas de *Abd el-Krim* destrozaron al ejército del general Silvestre en *Annual*, con unos diez mil muertos. La opinión pública exigió responsabilidades. El *Expediente Picasso* investigó a los mandos militares; la oposición extendió las acusaciones al gobierno y al rey.'],
        ['Descomposición política', 'Entre 1917 y 1923 hubo gobiernos muy breves, algunos *de concentración*. Los partidos dinásticos estaban rotos y no podían formar mayorías. Las Cortes debatieron las responsabilidades de Annual en 1922 y, antes de que una nueva comisión presentara su dictamen, el general *Primo de Rivera* dio un golpe de Estado en septiembre de *1923*.']
    ],
    fechas: [['Julio de 1917', 'Asamblea de Parlamentarios'], ['Agosto de 1917', 'Huelga general'], ['1918-1920', 'Trienio Bolchevique en Andalucía'], ['1919', 'Huelga de La Canadiense'], ['1921', 'Asesinato de Dato y desastre de Annual'], ['Septiembre de 1923', 'Golpe de Primo de Rivera']],
    conceptos: [['Juntas de Defensa', 'Asociaciones de oficiales que en 1917 presionaron al gobierno para mejorar su situación.'], ['Pistolerismo', 'Enfrentamiento con asesinatos entre pistoleros de la patronal y grupos sindicalistas en Barcelona.'], ['Expediente Picasso', 'Informe del general Picasso sobre las responsabilidades militares del desastre de Annual.']],
    preguntas: [
        om('¿Qué pedía la Asamblea de Parlamentarios de 1917?', ['Cortes constituyentes y autonomía', 'La vuelta de los carlistas', 'La entrada en la guerra', 'Un directorio militar'], 'La impulsó Cambó con las Cortes cerradas.', 0),
        om('¿Qué investigó el Expediente Picasso?', ['Las responsabilidades por Annual', 'La Semana Trágica', 'El asesinato de Dato', 'El fraude electoral'], 'El golpe de 1923 impidió que la comisión de responsabilidades de las Cortes presentara su dictamen.', 2),
        om('¿Qué fue el Trienio Bolchevique?', ['Una oleada de huelgas campesinas en Andalucía', 'Un gobierno comunista', 'La ocupación soviética de Barcelona', 'La fundación de la CNT'], 'Se desarrolló entre 1918 y 1920.', 1),
        vf('Militares, parlamentarios y obreros actuaron unidos en 1917.', false, 'Sus objetivos eran distintos, y el ejército reprimió la huelga general.', 0),
        co('El líder rifeño que derrotó al ejército español en Annual fue Abd el-____.', ['Krim', 'Abd el-Krim', 'el Krim', 'Karim', 'Abdelkrim'], 'Llegó a proclamar la República del Rif.', 2),
        vf('La huelga de La Canadiense está relacionada con la jornada de ocho horas.', true, 'El gobierno la reguló por decreto en 1919.', 1)
    ],
    guion: {
        a: ['Contexto: efectos de la guerra mundial', 'Crisis militar: Juntas de Defensa', 'Crisis política: Asamblea de Parlamentarios', 'Crisis social: huelga de agosto', 'Trienio Bolchevique, pistolerismo y Annual'],
        b: ['Por qué fracasaron los movimientos de 1917', 'Radicalización social e influencia rusa', 'El ejército gana peso frente al poder civil', 'Relación entre Annual, responsabilidades y golpe de 1923']
    }
},
{
    id: '9c', bloque: 9, titulo: 'La dictadura de Primo de Rivera y la caída de la monarquía', periodo: '1923-1931',
    notas: [
        ['El golpe de Estado', 'El *13 de septiembre de 1923* el capitán general de Cataluña, *Miguel Primo de Rivera*, se sublevó. Alegaba la conflictividad social, el separatismo, la corrupción de los partidos y Marruecos; también frenaba la exigencia de responsabilidades por Annual. Con la aceptación del *rey*, suspendió la Constitución de 1876, disolvió las Cortes y prohibió los partidos. Tuvo el apoyo de la burguesía catalana, el ejército y la Iglesia, y una escasa resistencia.'],
        ['Los dos Directorios', '- *Directorio Militar* (1923-1925): censura, extensión del *Somatén*, supresión de la Mancomunitat, Estatuto Municipal y partido único, la *Unión Patriótica*. Su gran éxito fue el *desembarco de Alhucemas* (1925), con Francia, que llevó a la pacificación de Marruecos en 1927.\n- *Directorio Civil* (1925-1930): ministros civiles como Calvo Sotelo y una *Asamblea Nacional Consultiva* (1927) que preparó una Constitución sin éxito.'],
        ['Economía y sociedad', 'Se aprovechó la prosperidad de los años veinte con un fuerte *intervencionismo*: obras públicas, carreteras, Confederaciones Hidrográficas y monopolios como *CAMPSA*. En 1929 se celebraron las exposiciones de *Sevilla* y Barcelona. Todo aumentó la deuda.\n\nLas relaciones laborales se canalizaron con los *comités paritarios*, en los que participó la UGT; la CNT y el PCE fueron perseguidos.'],
        ['La caída', 'Crecieron las críticas de intelectuales como Unamuno, estudiantes, republicanos, catalanistas y parte del ejército. Sin apoyos, Primo de Rivera dimitió en *enero de 1930*. Le siguió el general Berenguer, la «*dictablanda*».\n\nRepublicanos, socialistas y catalanistas de izquierda acordaron traer la República en el *Pacto de San Sebastián* (agosto de 1930). La sublevación de *Jaca* fracasó en diciembre. El gobierno de Aznar convocó elecciones municipales para el *12 de abril de 1931*: ganaron las candidaturas republicanas en la mayoría de las capitales, y el rey se marchó.']
    ],
    fechas: [['13 de septiembre de 1923', 'Golpe de Estado'], ['Septiembre de 1925', 'Desembarco de Alhucemas'], ['1927', 'Asamblea Nacional Consultiva'], ['1929', 'Exposiciones de Sevilla y Barcelona'], ['Enero de 1930', 'Dimisión de Primo de Rivera'], ['Agosto de 1930', 'Pacto de San Sebastián'], ['12 de abril de 1931', 'Elecciones municipales']],
    conceptos: [['Directorio', 'Gobierno formado por un grupo de personas que concentra el poder; primero militar y después civil con Primo de Rivera.'], ['Comités paritarios', 'Organismos con igual número de patronos y obreros para resolver conflictos laborales.'], ['Pacto de San Sebastián', 'Acuerdo de 1930 entre fuerzas republicanas, al que se sumó el PSOE, para acabar con la monarquía.']],
    preguntas: [
        om('¿Qué postura tomó Alfonso XIII ante el golpe de 1923?', ['Lo aceptó y encargó el gobierno a Primo de Rivera', 'Lo combatió con el ejército', 'Abdicó de inmediato', 'Convocó Cortes constituyentes'], 'Eso ligó el destino de la monarquía al de la dictadura.', 0),
        om('¿Qué éxito militar logró la dictadura en 1925?', ['El desembarco de Alhucemas', 'La victoria de Annual', 'La toma de Tetuán a Francia', 'La batalla del Ebro'], 'La operación conjunta con Francia permitió acabar la guerra de Marruecos.', 1),
        om('¿Qué se acordó en San Sebastián en agosto de 1930?', ['Una acción conjunta para traer la República', 'El regreso del turno', 'La autonomía vasca', 'El apoyo a Berenguer'], 'Reunió a republicanos y catalanistas; el PSOE se adhirió después.', 3),
        vf('La UGT participó en los comités paritarios de la dictadura.', true, 'La CNT, en cambio, fue ilegalizada.', 2),
        co('El partido único creado por la dictadura se llamó Unión ____.', ['Patriótica'], 'No llegó a tener una ideología ni una base sólidas.', 1),
        vf('Las elecciones del 12 de abril de 1931 eran unas generales.', false, 'Eran municipales, pero se interpretaron como un plebiscito sobre la monarquía.', 3)
    ],
    guion: {
        a: ['Golpe de 1923: causas y apoyos', 'Directorio Militar: medidas y Alhucemas', 'Directorio Civil: intento de institucionalización', 'Política económica y social', 'Dimisión, Berenguer, Pacto de San Sebastián, elecciones de abril'],
        b: ['Solución autoritaria a la crisis de la Restauración', 'Bonanza internacional y deuda', 'Pérdida progresiva de apoyos', 'Responsabilidad del rey y descrédito de la monarquía']
    }
},
{
    id: '10a', bloque: 10, titulo: 'La implantación de la Segunda República. La Constitución de 1931', periodo: '1931',
    notas: [
        ['Proclamación', 'El *14 de abril de 1931* se proclamó la República en Éibar, Barcelona, Madrid y otras ciudades. Alfonso XIII salió de España sin abdicar. El *gobierno provisional*, presidido por *Niceto Alcalá-Zamora*, reunía a republicanos conservadores, de centro e izquierda, socialistas y catalanistas.\n\nLlegaba con gran entusiasmo popular, pero en plena crisis económica internacional, con paro agrario y con el recelo de la Iglesia, los terratenientes y parte del ejército.'],
        ['Primeras medidas y conflictos', 'Decretos del gobierno provisional protegieron a jornaleros y arrendatarios, impulsaron la escuela y permitieron el retiro voluntario de militares (*reforma de Azaña*). En Barcelona, *Macià* había proclamado una República catalana; tras negociar con el gobierno la cambió por la *Generalitat* provisional.\n\nEn mayo de 1931 hubo *quema de conventos* en Madrid, Málaga y otras ciudades, lo que alejó a muchos católicos del régimen. La CNT mantuvo las huelgas.'],
        ['Las Cortes constituyentes', 'Las elecciones de *junio de 1931* dieron una amplia mayoría a la coalición republicano-socialista; el PSOE fue el partido más votado. Las mujeres podían ser elegidas, pero todavía no votar. El debate más duro fue el religioso, que provocó la dimisión de Alcalá-Zamora como jefe del gobierno. Lo sustituyó *Manuel Azaña*.'],
        ['La Constitución de 1931', 'Aprobada el *9 de diciembre de 1931*, definía España como «República democrática de trabajadores de toda clase»:\n- *Soberanía popular* y división de poderes, con *una sola cámara* y un presidente de la República.\n- *Estado integral*, compatible con la *autonomía* de las regiones.\n- *Estado laico*: sin religión oficial, con límites a las órdenes religiosas, *matrimonio civil* y *divorcio*.\n- Amplios derechos, incluidos los sociales; la propiedad quedaba subordinada al interés general.\n- *Sufragio universal*, también *femenino*, defendido por *Clara Campoamor* frente a las dudas de Victoria Kent.\n\nAlcalá-Zamora fue elegido presidente de la República, y Azaña, jefe del gobierno.']
    ],
    fechas: [['14 de abril de 1931', 'Proclamación de la República'], ['Mayo de 1931', 'Quema de conventos'], ['28 de junio de 1931', 'Elecciones a Cortes constituyentes'], ['9 de diciembre de 1931', 'Constitución'], ['1933', 'Las mujeres votan por primera vez en unas generales']],
    conceptos: [['Estado integral', 'Modelo de 1931: un Estado único que permite la autonomía de las regiones que la pidan.'], ['Laicismo', 'Separación entre el Estado y las confesiones religiosas.'], ['Sufragio universal', 'Derecho de voto de todos los ciudadanos adultos, hombres y mujeres.']],
    preguntas: [
        om('¿Quién defendió el voto femenino en las Cortes de 1931?', ['Clara Campoamor', 'Victoria Kent', 'Dolores Ibárruri', 'Mariana Pineda'], 'Kent creía que convenía aplazarlo por temor a la influencia de la Iglesia.', 3),
        om('¿Cómo organizaba el territorio la Constitución de 1931?', ['Como Estado integral con autonomías posibles', 'Como Estado federal', 'Como Estado centralista sin excepciones', 'Como confederación de cantones'], 'Cataluña tuvo su Estatuto en 1932.', 3),
        om('¿Quién presidió el gobierno provisional formado el 14 de abril de 1931?', ['Niceto Alcalá-Zamora', 'Manuel Azaña', 'Francisco Largo Caballero', 'Alejandro Lerroux'], 'Procedía del liberalismo monárquico y era católico.', 0),
        vf('La Constitución de 1931 establecía unas Cortes con Congreso y Senado.', false, 'Eran unicamerales.', 3),
        co('El debate que provocó la dimisión de Alcalá-Zamora como jefe del gobierno fue el de la cuestión ____.', ['religiosa'], 'Le sustituyó Manuel Azaña.', 2),
        vf('En las elecciones de junio de 1931 las mujeres pudieron votar.', false, 'Podían ser elegidas, pero no votaron en unas generales hasta 1933.', 2)
    ],
    guion: {
        a: ['Elecciones municipales y proclamación el 14 de abril', 'Gobierno provisional: composición y primeras medidas', 'Elecciones de junio de 1931', 'Constitución: soberanía, cámara única, laicidad', 'Autonomías, derechos y voto femenino'],
        b: ['Contexto de crisis económica internacional', 'Carácter avanzado de la Constitución', 'La cuestión religiosa como factor de división', 'Expectativas de reforma y resistencias']
    }
},
{
    id: '10b', bloque: 10, titulo: 'Bienio reformista, bienio conservador y Frente Popular', periodo: '1931-1936',
    notas: [
        ['Bienio reformista (1931-1933)', 'El gobierno de *Azaña*, con republicanos de izquierda y socialistas, impulsó:\n- *Reforma agraria* (1932): expropiar fincas para asentar jornaleros. Avanzó muy despacio por falta de dinero y la resistencia de los propietarios.\n- *Reforma militar*: menos oficiales y lealtad a la República.\n- *Educación*: miles de escuelas, enseñanza mixta y laica, y *Misiones Pedagógicas*.\n- *Estatuto de Cataluña* (1932).\n- Leyes laborales de *Largo Caballero*, divorcio y límites a la Iglesia.\n\nTuvo la oposición de la derecha, con el golpe fallido de *Sanjurjo* (agosto de 1932), y de los anarquistas. La matanza de *Casas Viejas* (Cádiz, enero de 1933) desgastó al gobierno.'],
        ['Bienio conservador (1933-1935)', 'En noviembre de 1933 ganaron las derechas: la *CEDA* de *Gil-Robles* y el Partido Radical de *Lerroux*, que gobernó. Se frenaron o anularon reformas. Ese año se había fundado *Falange Española*.\n\nLa entrada de ministros de la CEDA desencadenó la *revolución de octubre de 1934*. En Cataluña, Companys proclamó un Estado catalán dentro de la República federal. En *Asturias* los mineros protagonizaron una insurrección obrera, reprimida por tropas de África, con más de mil muertos. Escándalos como el *estraperlo* hundieron a los radicales.'],
        ['El Frente Popular (1936)', 'La izquierda se unió en el *Frente Popular* y ganó las elecciones de *febrero de 1936*. Azaña volvió al gobierno y en mayo pasó a presidir la República, con Casares Quiroga al frente del ejecutivo. Se concedió la amnistía, se reanudaron la reforma agraria y el Estatuto catalán, y hubo ocupaciones de tierras en Extremadura y Andalucía.'],
        ['Hacia el golpe', 'La violencia política creció entre falangistas y grupos de izquierda. Desde marzo un grupo de generales, con *Mola* como director, preparaba un golpe. El asesinato del teniente *Castillo* y, horas después, el del líder monárquico *Calvo Sotelo* (13 de julio) aceleraron una conspiración ya en marcha.']
    ],
    fechas: [['Agosto de 1932', 'Sanjurjada'], ['Septiembre de 1932', 'Ley de Reforma Agraria y Estatuto de Cataluña'], ['Enero de 1933', 'Casas Viejas'], ['Noviembre de 1933', 'Victoria de las derechas'], ['Octubre de 1934', 'Revolución de Asturias'], ['16 de febrero de 1936', 'Victoria del Frente Popular'], ['13 de julio de 1936', 'Asesinato de Calvo Sotelo']],
    conceptos: [['CEDA', 'Confederación Española de Derechas Autónomas, gran partido católico y conservador dirigido por Gil-Robles.'], ['Frente Popular', 'Coalición electoral de republicanos de izquierda, socialistas y comunistas en 1936.'], ['Reforma agraria', 'Conjunto de medidas para redistribuir la tierra entre campesinos sin ella.']],
    preguntas: [
        om('¿Qué desencadenó la revolución de octubre de 1934?', ['La entrada de ministros de la CEDA en el gobierno', 'La matanza de Casas Viejas', 'El triunfo del Frente Popular', 'La Sanjurjada'], 'La izquierda veía en la CEDA una amenaza autoritaria.', 1),
        om('¿Dónde ocurrieron los sucesos de Casas Viejas?', ['En la provincia de Cádiz', 'En Asturias', 'En Badajoz', 'En Barcelona'], 'La Guardia de Asalto y la Guardia Civil mataron a campesinos anarquistas.', 0),
        om('¿Qué cargo pasó a ocupar Azaña en mayo de 1936?', ['La presidencia de la República', 'La jefatura del ejército', 'La presidencia de las Cortes', 'La dirección de la CEDA'], 'Sustituyó a Alcalá-Zamora.', 2),
        vf('La reforma agraria resolvió con rapidez el problema del latifundio.', false, 'Se aplicó con mucha lentitud, lo que frustró a los jornaleros.', 0),
        co('La gran formación de la derecha católica dirigida por Gil-Robles era la ____.', ['CEDA', 'Confederación Española de Derechas Autónomas'], 'Fue el grupo más numeroso de las Cortes de 1933.', 1),
        vf('La conspiración militar comenzó después del asesinato de Calvo Sotelo.', false, 'Llevaba meses preparándose; el asesinato aceleró el golpe.', 3)
    ],
    guion: {
        a: ['Tres etapas con fechas y gobiernos', 'Reformas del primer bienio: agraria, militar, educativa, territorial', 'Oposición: Sanjurjada y Casas Viejas', 'Bienio conservador y octubre de 1934', 'Frente Popular y primavera de 1936'],
        b: ['Alcance y límites de las reformas', 'Polarización política y social', 'Influencia del contexto internacional: crisis y fascismos', 'Causas inmediatas y de fondo del golpe']
    }
},
{
    id: '10c', bloque: 10, titulo: 'Guerra Civil: evolución militar y consecuencias', periodo: '1936-1939',
    notas: [
        ['La sublevación', 'El *17 de julio de 1936* se sublevó el ejército de *Melilla*, y al día siguiente se extendió a la península. El golpe triunfó en Galicia, Castilla y León, Navarra, parte de Aragón y Andalucía (*Sevilla*, con *Queipo de Llano*, Cádiz, Córdoba y Granada), Canarias y Baleares, salvo Menorca. Fracasó en Madrid, Barcelona, Valencia, Bilbao y las zonas industriales. Al no triunfar ni ser derrotado del todo, el golpe se convirtió en *guerra civil*.'],
        ['Las fases de la guerra', '- *Avance hacia Madrid* (julio de 1936-marzo de 1937): el ejército de África cruzó el Estrecho con ayuda alemana e italiana, tomó Badajoz y llegó a Madrid, que resistió. Siguieron el *Jarama* y *Guadalajara*. Málaga cayó en febrero de 1937.\n- *Campaña del norte* (1937): bombardeo de *Guernica* (26 de abril) y caída de Bilbao, Santander y Asturias, pese a las ofensivas republicanas de Brunete y Belchite.\n- *Aragón y el Mediterráneo* (1937-1938): Teruel y llegada de los sublevados al mar por Vinaroz (abril de 1938), que partió en dos la zona republicana.\n- *Ebro y final* (1938-1939): la batalla del *Ebro* (julio-noviembre de 1938) agotó a la República. Cataluña cayó a principios de 1939. El golpe del coronel *Casado* precipitó el fin, y el *1 de abril de 1939* Franco dio la guerra por terminada.'],
        ['La represión y la población civil', 'La violencia contra civiles afectó a las dos retaguardias. En la zona sublevada fue dirigida por las autoridades militares desde el principio, con casos como el de Badajoz o el asesinato de *Federico García Lorca* en Granada. En la republicana fue más intensa en los primeros meses, cuando el Estado perdió el control, con las *checas*. El caso más grave fue *Paracuellos* (noviembre-diciembre de 1936), con miles de presos ejecutados e implicación de responsables del orden público de Madrid. También fueron víctimas civiles los bombardeados o los que huían, como en la carretera de *Málaga a Almería*.'],
        ['Consecuencias', '- *Demográficas*: cientos de miles de muertos y unos 450 000 exiliados a principios de 1939; muchos no volvieron. Caída de la natalidad.\n- *Económicas*: destrucción de viviendas, transportes y ganado, pérdida de reservas y hambre.\n- *Sociales y culturales*: represión de los vencidos, prisión, depuración de maestros y funcionarios, y exilio de intelectuales.\n- *Políticas*: una dictadura de casi cuarenta años.']
    ],
    fechas: [['17-18 de julio de 1936', 'Sublevación militar'], ['Noviembre de 1936', 'Comienza la batalla de Madrid'], ['26 de abril de 1937', 'Bombardeo de Guernica'], ['Abril de 1938', 'Los sublevados llegan a Vinaroz'], ['Julio-noviembre de 1938', 'Batalla del Ebro'], ['1 de abril de 1939', 'Fin de la guerra']],
    conceptos: [['Legión Cóndor', 'Unidad aérea alemana que apoyó a los sublevados y bombardeó Guernica.'], ['Depuración', 'Investigación y expulsión de funcionarios por sus ideas o su conducta política.'], ['Guerra de desgaste', 'Estrategia que busca agotar los recursos del enemigo más que lograr una victoria rápida.']],
    preguntas: [
        om('¿Qué batalla agotó las fuerzas republicanas en 1938?', ['La del Ebro', 'La de Guadalajara', 'La de Brunete', 'La de Bailén'], 'Fue la más larga y sangrienta; dejó abierta la conquista de Cataluña.', 1),
        om('¿Qué consecuencia militar tuvo la llegada a Vinaroz en abril de 1938?', ['La zona republicana quedó partida en dos', 'Cayó Madrid', 'Terminó la campaña del norte', 'Francia entró en la guerra'], 'Cataluña quedó aislada del resto del territorio republicano.', 1),
        om('¿Quién encabezó la sublevación en Sevilla?', ['Gonzalo Queipo de Llano', 'Emilio Mola', 'José Sanjurjo', 'Vicente Rojo'], 'Usó la radio como instrumento de propaganda y de terror.', 0),
        vf('El golpe de julio de 1936 triunfó en Madrid y Barcelona.', false, 'Fracasó en las grandes ciudades industriales, y eso llevó a la guerra.', 0),
        co('El 26 de abril de 1937 la Legión Cóndor bombardeó la villa vasca de ____.', ['Guernica', 'Gernika'], 'Picasso la convirtió en símbolo contra la guerra.', 1),
        vf('El ejército de África cruzó el Estrecho con ayuda de Alemania e Italia.', true, 'El puente aéreo fue decisivo para el avance hacia Madrid.', 1)
    ],
    guion: {
        a: ['Sublevación y división del territorio', 'Avance hacia Madrid y su resistencia', 'Campaña del norte', 'Aragón, Mediterráneo, Ebro y caída de Cataluña', 'Final: Casado y 1 de abril de 1939'],
        b: ['Por qué el golpe derivó en guerra', 'Factores de la victoria franquista: unidad de mando y ayuda exterior', 'Represión en ambas retaguardias, con sus diferencias', 'Consecuencias demográficas, económicas, sociales y políticas']
    }
},
{
    id: '10d', bloque: 10, titulo: 'Guerra Civil: política en los dos bandos y dimensión internacional', periodo: '1936-1939',
    notas: [
        ['La zona republicana', 'El golpe militar quebró la autoridad del Estado, y el reparto de armas a los sindicatos dejó el poder en manos de comités y milicias. Se abrió una *revolución social*, con *colectivizaciones* de tierras y fábricas, sobre todo en Cataluña y Aragón.\n\n*Largo Caballero* (septiembre de 1936) formó un gobierno con socialistas, comunistas, republicanos y, después, anarquistas como *Federica Montseny*; creó el Ejército Popular. Anarquistas y POUM querían revolución y guerra a la vez; comunistas, republicanos y parte del PSOE daban prioridad a ganar la guerra. Los *sucesos de mayo de 1937* en Barcelona enfrentaron a ambos sectores y dieron paso a *Juan Negrín*, que buscó resistir y propuso los *Trece Puntos* (1938) para negociar.'],
        ['La zona sublevada', 'Muerto Sanjurjo en accidente, una *Junta de Defensa Nacional* dirigió el territorio desde Burgos. El 1 de octubre de 1936 *Franco* asumió la jefatura del gobierno del Estado y el mando militar. Con el *Decreto de Unificación* (abril de 1937) fundió a falangistas y carlistas en un partido único, *FET y de las JONS*.\n\nEl primer gobierno, de enero de 1938, anuló las reformas republicanas y aprobó el *Fuero del Trabajo*, inspirado en el fascismo italiano. La Iglesia dio legitimidad a la causa al presentarla como «*cruzada*».'],
        ['La dimensión internacional', 'Gran Bretaña y Francia impulsaron el *Comité de No Intervención*, que muchos incumplieron.\n- Con los sublevados: *Alemania* (Legión Cóndor), *Italia* (decenas de miles de soldados), *Portugal* y empresas que vendieron petróleo a crédito.\n- Con la República: la *URSS*, pagada con las reservas de oro del Banco de España, *México* y las *Brigadas Internacionales*, con unos 35 000 voluntarios de muchos países.'],
        ['Una guerra de su tiempo', 'España fue vista como el primer choque entre *fascismo, comunismo y democracia*, y como campo de pruebas de armas y tácticas de la Segunda Guerra Mundial. Los *Acuerdos de Múnich* (septiembre de 1938), con los que las democracias cedieron ante Hitler, acabaron con la esperanza de Negrín de enlazar la guerra española con un conflicto europeo.']
    ],
    fechas: [['Septiembre de 1936', 'Gobierno de Largo Caballero; Comité de No Intervención'], ['1 de octubre de 1936', 'Franco, jefe del Estado en la zona sublevada'], ['Abril de 1937', 'Decreto de Unificación'], ['Mayo de 1937', 'Sucesos de Barcelona; gobierno de Negrín'], ['Marzo de 1938', 'Fuero del Trabajo'], ['Septiembre de 1938', 'Acuerdos de Múnich']],
    conceptos: [['Colectivización', 'Paso de tierras y empresas a la gestión común de los trabajadores.'], ['Decreto de Unificación', 'Norma de abril de 1937 que creó el partido único FET y de las JONS bajo el mando de Franco.'], ['Brigadas Internacionales', 'Unidades de voluntarios extranjeros que lucharon por la República.']],
    preguntas: [
        om('¿Qué enfrentó a las fuerzas republicanas en mayo de 1937?', ['Si la revolución debía ir unida a la guerra o esperar a la victoria', 'La elección de un rey', 'La ayuda a Alemania', 'La forma de la bandera'], 'Tras los combates de Barcelona, Negrín sustituyó a Largo Caballero.', 0),
        om('¿Qué creó el Decreto de Unificación?', ['El partido único FET y de las JONS', 'Las Brigadas Internacionales', 'El Ejército Popular', 'El Frente Popular'], 'Unió por orden de Franco a falangistas y carlistas.', 1),
        om('¿Qué país fue el principal proveedor de armas de la República?', ['La URSS', 'Francia', 'Gran Bretaña', 'Estados Unidos'], 'Se pagó con las reservas de oro del Banco de España.', 2),
        vf('El Comité de No Intervención impidió que Alemania e Italia ayudaran a Franco.', false, 'Los dos países lo firmaron y lo incumplieron.', 2),
        co('La dirigente anarquista ____ fue ministra en el gobierno de Largo Caballero.', ['Federica Montseny', 'Montseny'], 'Es considerada la primera ministra de España.', 0),
        vf('La Iglesia católica apoyó mayoritariamente a los sublevados.', true, 'La jerarquía presentó la guerra como una cruzada.', 1)
    ],
    guion: {
        a: ['Revolución social y gobiernos republicanos', 'Sucesos de mayo de 1937 y Negrín', 'Ascenso de Franco y partido único', 'Primer gobierno franquista y Fuero del Trabajo', 'Apoyos internacionales a cada bando'],
        b: ['División republicana frente a la unidad de mando sublevada', 'Peso desigual de la ayuda exterior', 'La No Intervención y la política de apaciguamiento', 'La guerra como antesala de la Segunda Guerra Mundial y de la dictadura']
    }
}
);

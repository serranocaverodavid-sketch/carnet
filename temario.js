// Temario único: apuntes del libro del B (coche) y del A1 (moto) juntos por temas y sin lo repetido.
// b = libro de coche, a = lo que añade el libro de moto, res = resúmenes de la web, pr = tests para practicar.
window.TEMARIO = [
 {
  "t": "Conceptos básicos",
  "g": "comun",
  "res": [],
  "pr": [],
  "b": [
   "Conductor: quien maneja la dirección, va al mando de un vehículo o tiene a su cargo un animal. En prácticas, el conductor es quien está a cargo de los mandos adicionales.",
   "Conductor habitual: quien conduce el vehículo de forma usual con consentimiento del titular. Titular: a cuyo nombre está inscrito el vehículo en el registro oficial.",
   "Peatón: quien va a pie. También quien empuja a pie una bici o un ciclomotor de dos ruedas, quien arrastra un vehículo pequeño sin motor, quien va en silla de ruedas (con o sin motor) y quien usa patines o monopatín.",
   "Masa en carga: el vehículo cargado, contando conductor, pasajeros y carga.",
   "MMA (masa máxima autorizada): la mayor masa en carga con la que puede circular.",
   "NO son vehículos de motor: ciclomotores, cuatriciclos ligeros, ciclos de motor, tranvías, vehículos para personas de movilidad reducida, VMP (patinete) y bicicletas con pedaleo asistido.",
   "SÍ son automóviles: motos, motos con sidecar, vehículos de tres ruedas, cuatriciclos pesados, turismos, furgonetas, camiones, autobuses, autocaravanas… El tractor, la maquinaria, el tren turístico y el quad-ATV son vehículos especiales.",
   "Autobús: más de 9 plazas incluido el conductor. Furgoneta y camión: hasta 9 plazas.",
   "Furgón o furgoneta: la cabina está integrada en la carrocería. Camión: la cabina NO está integrada.",
   "Pick-up: hasta 3.500 kg de MMA; los asientos y la carga no comparten compartimento.",
   "Mixto adaptable: lleva personas y mercancías, a la vez o no. Autocaravana: sirve de vivienda.",
   "Vehículo articulado = vehículo de motor + semirremolque. Tren de carretera = vehículo de motor + remolque. Megacamión: más de 6 líneas de ejes y hasta 25,25 m de largo.",
   "Plataforma = calzada + arcenes. Calzada: por donde se circula; es estrecha si mide 6,5 m o menos. Carril: es estrecho si mide menos de 3 m.",
   "Arcén: zona afirmada pegada a la calzada, no destinada a automóviles salvo casos especiales. Mediana: separa las plataformas y no se circula por ella.",
   "Apartadero: ensanche para detenerse sin estorbar. Isleta: zona elevada o marcada que guía la circulación. Refugio: zona para peatones situada en la calzada y protegida del tráfico.",
   "Intersección: cruce de vías al mismo nivel. Paso a nivel: cruce a la misma altura de una vía con una línea de tren.",
   "Curva de visibilidad reducida: no deja ver todo el ancho de la calzada ni los vehículos que vienen. Rasante de visibilidad reducida: no deja ver a los que vienen por la otra rasante.",
   "Vía urbana: dentro de poblado, excepto las travesías. Travesía: tramo de carretera que cruza un poblado, salvo que haya una variante o ronda a la que se pueda acceder.",
   "Autopista: solo para automóviles y sin acceso a las propiedades colindantes. Autovía: con acceso limitado. Las dos tienen calzadas separadas y cruces a distinto nivel.",
   "Vía para automóviles: exclusiva para automóviles, con una sola calzada. Carretera convencional: el resto. Vía de servicio: paralela a una carretera y conectada con ella en algunos puntos.",
   "Vía ciclista: carril bici, carril bici protegido, acera bici, pista bici y senda ciclable (esta también es para peatones)."
  ],
  "a": [
   "Tara (masa en vacío): con dotación completa de agua, combustible, lubricante, repuestos, herramientas y accesorios; SIN personal de servicio, pasajeros ni carga.",
   "Masa en orden de marcha: tara + masa estándar del conductor (75 kg).",
   "Vehículo especial: autopropulsado o remolcado, para obras o servicios, que sobrepasa límites técnicos (incluye maquinaria agrícola).",
   "Semirremolque: no autopropulsado, acoplado a automóvil, sobre el que reposa parte de él. Remolque: no autopropulsado, remolcado por vehículo de motor.",
   "Ciclomotor 2 o 3 ruedas: hasta 50 cm³ (combustión) y 45 km/h. Cuatriciclo ligero: ≤45 km/h, masa en orden de marcha ≤425 kg, ≤50 cm³ (chispa) o ≤500 cm³ (compresión), máx. 2 plazas.",
   "Ciclo: al menos 2 ruedas, por esfuerzo muscular. Bicicleta: ciclo de 2 ruedas.",
   "Bicicleta de pedaleo asistido: motor ≤250 W, se corta a 25 km/h o si se deja de pedalear.",
   "Vehículo de movilidad personal (VMP): 1+ ruedas, una plaza, eléctrico, velocidad por diseño entre 6 y 25 km/h.",
   "Vehículo para personas de movilidad reducida: tara ≤350 kg, ≤45 km/h; se equipara a ciclomotor de 3 ruedas.",
   "Ciclos, bicis de pedaleo asistido y VMP no necesitan permiso ni licencia.",
   "Ciclo de motor: ayuda al pedaleo, se corta a ≤25 km/h, potencia ≤1000 W.",
   "Vehículo de tres ruedas: ruedas simétricas, >50 cm³ y/o >45 km/h. Cuatriciclo pesado: masa en orden de marcha ≤450 kg (pasajeros) o ≤600 kg (mercancías).",
   "Motocicleta: >50 cm³ y/o >45 km/h. De 2 ruedas: sin sidecar. De 3 ruedas: asimétricas, con sidecar.",
   "Quad-ATV: vehículo especial de 4 o más ruedas, para fuera de carretera, conductor a horcajadas, dirección por manillar."
  ]
 },
 {
  "t": "Permisos, puntos y documentación",
  "g": "comun",
  "res": [
   [
    "B",
    "perm"
   ],
   [
    "A1",
    "mperm"
   ],
   [
    "B",
    "veh"
   ]
  ],
  "pr": [
   [
    "B",
    "perm"
   ],
   [
    "A1",
    "mperm"
   ],
   [
    "B",
    "veh"
   ]
  ],
  "b": [
   "Para circular hay que llevar: permiso de conducción, permiso de circulación y tarjeta ITV del vehículo (y del remolque, si lo hay), con la última inspección. Valen originales o copias cotejadas; el permiso de conducir también se puede enseñar en digital.",
   "Licencias: LCM desde los 14 años (vehículos de movilidad reducida; con pasajero, desde los 16) y LVA desde los 16 (vehículos agrícolas).",
   "Permiso AM: 15 años. A1: 16 años. A2: 18 años. A: 20 años. B: 18 años.",
   "B: automóviles de hasta 3.500 kg de MMA y 9 plazas con el conductor. También ciclomotores y cuatriciclos. Triciclos de más de 15 kW, solo a partir de los 21 años.",
   "B con remolque: se puede llevar un remolque ligero (hasta 750 kg). Si pesa más, el conjunto no puede pasar de 3.500 kg.",
   "B96: autorización para conjuntos de más de 3.500 kg y hasta 4.250 kg. B+E: remolques de hasta 3.500 kg.",
   "Con el B de más de 3 años puedes llevar en España motos de las del A1. Con más de 2 años, vehículos de mercancías de combustible alternativo de hasta 4.250 kg.",
   "Conducir con un permiso que no vale para ese vehículo: 4 puntos.",
   "Novel: quien lleva menos de un año con su primer permiso. Lleva la placa L detrás, a la izquierda.",
   "Si cambias de domicilio u otros datos, tienes 15 días para comunicarlo a Tráfico.",
   "Premio por no perder puntos: de 12 a 14 a los 3 años y de 14 a 15 tres años después. El máximo es 15.",
   "Recuperar puntos: 2 años sin infracciones te devuelven los 12. Curso de 10 horas: hasta 4 puntos, una vez cada 2 años. Curso de conducción segura: 2 puntos extra, hasta 15.",
   "Si pierdes todos los puntos: 6 meses sin poder sacarlo (3 los profesionales), curso de 20 horas y examen teórico. Si se repite en los 3 años siguientes, el plazo se duplica.",
   "6 PUNTOS: alcohol por encima de 0,50 mg/l (0,30 noveles y profesionales), drogas, negarse a la prueba, conducción temeraria, sentido contrario, carreras, inhibidor de radar, móvil en la mano, arrojar objetos peligrosos y adelantar a ciclistas con peligro o sin dejar 1,5 m.",
   "4 PUNTOS: alcohol de 0,25 a 0,50 mg/l (0,15 a 0,30 noveles y profesionales), saltarse un STOP, un ceda o un semáforo en rojo, adelantar con peligro o sin visibilidad, marcha atrás en autopista, desobedecer a los agentes, no guardar la distancia, y no usar cinturón, sillita o casco.",
   "El responsable de una infracción es quien la comete. El conductor responde si el pasajero va sin casco o un menor sin sillita; el titular, de la documentación, la ITV y el estado del vehículo.",
   "Permiso de circulación: es obligatorio para vehículos a motor, ciclomotores y remolques de más de 750 kg. No lo necesitan bicis ni VMP (el patinete lleva un certificado).",
   "Matrículas: coches, delante y detrás. Motos, ciclomotores y vehículos especiales, solo detrás. Taxi y VTC: placa azul detrás.",
   "Remolque ligero (hasta 750 kg): lleva la matrícula del coche. De más de 750 kg: lleva dos placas, la del coche y la suya, que es roja.",
   "ITV de un turismo: exento los primeros 4 años, cada 2 años hasta los 10 y cada año a partir de los 10.",
   "ITV de furgoneta o camión hasta 3.500 kg: exento 2 años, cada 2 años hasta los 6, cada año hasta los 10 y cada 6 meses a partir de los 10.",
   "ITV de caravana remolcada (más de 750 kg): exenta 6 años y después cada 2.",
   "ITV favorable: pegatina en la parte superior derecha del parabrisas. Desfavorable (defecto grave): solo puedes ir al taller y volver, con menos de 2 meses para arreglarlo. Negativa (muy grave): solo sale en grúa.",
   "Circular sin la ITV en vigor: multa, y te dan 10 días para pasarla.",
   "El seguro obligatorio cubre los daños a otras personas y a sus bienes. NO cubre las lesiones del conductor, ni tu coche, ni lo que llevas dentro, ni un coche robado.",
   "Los agentes comprueban el seguro en el fichero FIVA. Si no lo tienes: inmovilización, depósito de un mes (tres si repites) y multa de 601 a 3.005 €.",
   "El parte amistoso se rellena en un lugar seguro fuera de la vía, nunca en la calzada ni en el arcén."
  ],
  "a": [
   "Conductor novel: el que obtiene por primera vez un permiso, durante su primer año de antigüedad.",
   "Conductor habitual: no tiene por qué ser el titular. Si hay expediente sancionador y no coinciden, el titular debe comunicar los datos del conductor habitual.",
   "DEV (dirección electrónica vial): sustituye al domicilio postal para notificaciones; obligatoria para empresas, voluntaria para ciudadanos; necesita DNI electrónico o certificado digital.",
   "TESTRA (tablón edictal de sanciones de tráfico): sustituye a los boletines oficiales de la provincia; pasados 20 días naturales desde la publicación se entiende notificado.",
   "Conductor novel: primer permiso (AM, A1, A2, B) durante el primer año; placa L en la parte trasera, visible.",
   "Alcohol: 0,15 mg/l aire para conductores con menos de 2 años de permiso; 0,25 mg/l a partir de 2 años.",
   "Cambios de datos del permiso: comunicar a Tráfico en 15 días como máximo. Todos los permisos de un titular constan en un único documento.",
   "Licencias: LCM (vehículos personas movilidad reducida, 14 años; no hace falta con A1 o B); LVA (vehículos especiales agrícolas ≤45 km/h, 16 años; no hace falta con B).",
   "AM (15 años): vehículos de movilidad reducida, ciclomotores de 2-3 ruedas, cuatriciclos ligeros.",
   "A1 (16 años): motos ≤125 cm³, ≤11 kW, ≤0,1 kW/kg; triciclos ≤15 kW. Implica AM.",
   "A2 (18 años): motos ≤35 kW, ≤0,2 kW/kg, no derivadas de un vehículo con más del doble de potencia; triciclos ≤15 kW. Implica A1.",
   "A (20 años, con 2 años de A2): motos con o sin sidecar, triciclos. Hasta los 21 no autoriza triciclos >15 kW.",
   "B (18 años): turismos MMA ≤3.500 kg, ≤9 plazas con conductor, remolque ≤750 kg; conjuntos >750 kg de remolque si el conjunto ≤4.250 kg (código 96). Con más de 3 años: motos de la clase A1 en España. Vehículos especiales no agrícolas ≤40 km/h.",
   "B+E (18): remolque o semirremolque de MMA ≤3.500 kg.",
   "Validez: AM, A1, A2, A, B, B+E, LCM y LVA → cada 10 años hasta 65; cada 5 años desde 65.",
   "Reconocimiento médico (psicotécnico) obligatorio; permisos ordinarios o extraordinarios según aptitudes.",
   "Puntos: 12 de inicio general; 8 para quien obtiene permiso por primera vez o lo recupera tras perder todos. A los 2 años sin infracciones que resten puntos → 12. Bonificación: +2 a los 3 años sin infracciones (14), +1 a los otros 3 (15).",
   "No se pierden más de 8 puntos en un día por acumulación, salvo infracciones muy graves.",
   "6 puntos: alcohol >0,50 mg/l (profesionales y noveles >0,30); drogas; conducción temeraria o sentido contrario; carreras no autorizadas; inhibidores de radar; exceso de más del 50 % en tiempos de conducción; manipular tacógrafo o limitador; móvil sujeto con la mano; negarse a pruebas de alcohol o drogas; arrojar objetos que puedan provocar incendios; adelantar poniendo en peligro a ciclistas o sin la separación mínima de 1,5 m.",
   "4 puntos: alcohol 0,25-0,50 mg/l (noveles 0,15-0,30); conducir sin permiso de la clase; no respetar prioridad, STOP, ceda el paso o semáforo rojo; adelantar poniendo en peligro; marcha atrás en autopista; no mantener distancia; no usar cinturón, casco o SRI; conducir con permiso suspendido.",
   "3 puntos: cambio de sentido incumpliendo normas; cascos o auriculares conectados a aparatos de sonido (incluido dentro del casco); uso manual del móvil u otros dispositivos que no se sujetan; llevar detectores de radar.",
   "Velocidad (tabla): p. ej. en vía de 120, 121-150 multa 100 € sin puntos; 151-170 → 2 puntos y 300 €; 171-180 → 4 puntos y 400 €; 181-190 → 6 puntos y 500 €; >190 → 6 puntos y 600 €. En vía de 50: 51-70 100 €; 71-80 2 pts; 81-90 4 pts; 91-100 6 pts; >100 6 pts 600 €.",
   "Denuncia: el agente puede notificar después si está vigilando el tráfico. 20 días naturales para alegaciones o para pagar con reducción.",
   "Intercambio transfronterizo UE: exceso de velocidad, cinturón o casco, alcohol o drogas, semáforo rojo o STOP, carril indebido, móvil, impago de peaje.",
   "Documentación del vehículo: permiso o licencia de circulación, tarjeta ITV o certificado de características (ciclomotores) y recibo del seguro. Se pueden llevar en formato digital.",
   "Placas: motos y ciclomotores una placa trasera centrada; automóviles delante y detrás; remolques ≤750 kg placa del tractor; >750 kg placa propia.",
   "Licencia de circulación: ciclomotores, ciclos de motor y vehículos para personas de movilidad reducida. Permiso de circulación: vehículos a motor y remolques >750 kg.",
   "Venta: el vendedor comunica la transmisión a Tráfico en 10 días; el comprador pide el cambio en 30 días. Cambios de datos del permiso de circulación: 15 días.",
   "ITV: ciclomotores de 2 ruedas exentos hasta 3 años y después cada 2 años. Resto categoría L (motocicletas, ciclomotores de 3 ruedas, cuatriciclos, quads): exentos hasta 4 años, después cada 2 años (bienal).",
   "Resultado ITV: favorable (sin defectos o con defectos leves). El defecto más detectado son los frenos.",
   "ITV de moto (p31): número de bastidor visible; luces (cruce, carretera, intermitentes, freno al accionar maneta y pedal, placa, catadióptrico); frenos; neumáticos homologados; 2 retrovisores (o solo el izquierdo si no supera 100 km/h); guardabarros y protectores de cadena; placa; escape homologado (prohibido \"escape libre\"); emisiones y ruido; claxon y velocímetro; pérdidas de líquido; suspensión; holguras; estriberas y asideras.",
   "Defectos leves (sin efecto en seguridad), graves (disminuyen la seguridad o afectan al medio ambiente), muy graves (riesgo directo e inmediato).",
   "Accesorios no de serie: homologados, sin superar medidas de la tarjeta ITV, sin aristas.",
   "Distintivo ITV: en motos, visible y autoadhesivo; el color cambia según el año (verde, amarillo, rojo).",
   "Inspección extraordinaria: vehículos no homologados antes de matricular, reformas importantes, daños importantes, duplicado de tarjeta ITV.",
   "Seguro obligatorio (responsabilidad civil): todos los vehículos a motor, ciclomotores, ciclos de motor y remolques >750 kg. Agentes consultan el FIVA. Sin seguro: prohibición de circular, precinto o depósito, multa de 601,10 € a 3.005,06 €.",
   "Tomador: quien contrata el seguro y lo mantiene en vigor.",
   "Cubre: daños personales (salvo culpa exclusiva del perjudicado o fuerza mayor ajena) y daños a bienes de terceros. NO cubre: daños personales del conductor del vehículo asegurado; daños materiales del propio vehículo, de las cosas transportadas ni de bienes del tomador, propietario, conductor, cónyuge o familiares hasta 3er grado.",
   "Coberturas mínimas: 70 millones € por siniestro en daños a personas; 15 millones € en daños a bienes."
  ]
 },
 {
  "t": "Señales",
  "g": "comun",
  "res": [
   [
    "B",
    "sen"
   ]
  ],
  "pr": [
   [
    "B",
    "sen"
   ]
  ],
  "b": [
   "Si una norma y una señal se contradicen, gana la señal.",
   "Si hay señales distintas a cada lado: la de la derecha es para los que giran a la derecha; la de la izquierda, para los que siguen de frente o giran a la izquierda.",
   "Línea discontinua: separa carriles y se puede cruzar para maniobras permitidas. No se circula encima, salvo si es necesario y seguro en carriles de menos de 3 m.",
   "Trazos más juntos de lo normal: se acerca una línea continua o un tramo peligroso. Línea más ancha: separa un carril especial.",
   "Dos líneas discontinuas a cada lado de un carril: carril reversible.",
   "Continua pegada a discontinua: se obedece la que tienes más cerca. En doble sentido, la continua no te impide volver a tu derecha después de adelantar.",
   "Paso de peatones: franjas blancas, sin alternar con otros colores. Paso ciclista: dos líneas transversales discontinuas paralelas. En los dos tienes que dejar pasar.",
   "No se estaciona, por norma general, al menos en los 6 m anteriores a un paso de peatones; son 3 m si la acera está alineada con el límite interior de la banda de estacionamiento.",
   "Lomo de asno: tres triángulos blancos en la rampa de subida.",
   "Flecha de retorno: avisa de que se acerca una línea continua; vuelve al carril derecho cuanto antes. Flecha de salida: ya puedes empezar a cambiar de carril para salir.",
   "Amarillo en el borde o bordillo: línea CONTINUA = ni parar ni estacionar. DISCONTINUA = no estacionar (sí parar). ZIGZAG = no estacionar. CUADRÍCULA = no entres si te puedes quedar parado dentro.",
   "Cuadrícula blanca y roja: lecho de frenado. Solo para emergencias; prohibido parar, estacionar o usarlo para otra cosa.",
   "Damero (cuadraditos que vibran y suenan): hay un riesgo mayor del que parece, por ejemplo una glorieta. Marcas de guiado para motoristas: avisan de una curva peligrosa y de la zona que conviene no pisar.",
   "Panel bajo una señal de peligro: \"1000 m\" = distancia HASTA el peligro. \"↑ 800 m ↑\" = lo que DURA el peligro.",
   "Balizas de aproximación a paso a nivel, puente móvil o muelle: 3 bandas = 200 m, 2 bandas = 150 m, 1 banda = 100 m.",
   "La señal de reglamentación junto a la de entrada a poblado vale para todo el poblado, salvo que dentro se indique otra cosa.",
   "Limitación de masa, altura, anchura o longitud: cuenta siempre la carga.",
   "Giro a la izquierda prohibido: también prohíbe cambiar de sentido. Cambio de sentido prohibido: no prohíbe girar a la izquierda.",
   "Adelantamiento prohibido: no adelantes a vehículos de motor si para ello invades el sentido contrario. La de camiones afecta a los de más de 3.500 kg de MMA, aunque no invadan.",
   "Estacionamiento prohibido (un aspa simple): sí deja parar. Quincenas: el cambio se hace a las 9 de la mañana.",
   "Cadenas para nieve obligatorias: al menos en una rueda a cada lado del mismo eje motor, o neumáticos especiales de nieve.",
   "Carretera multicarril: dos carriles o más por sentido, pero puede tener cruces al mismo nivel. Carretera 2+1: tres carriles; el central se alterna entre los dos sentidos para adelantar.",
   "Cuadrada azul con velocidad: es un consejo, no una obligación.",
   "Zona de estancia y juego (residencial): máximo 10 km/h y prioridad del peatón. Zona de coexistencia: máximo 20 km/h y prioridad del peatón. En las dos se aparca solo en los sitios marcados y se puede jugar.",
   "Señal azul o verde de vía reservada para ciclos o VMP: los demás no pueden usarla. Senda ciclopeatonal (verde): la comparten peatones, ciclos y, en su caso, VMP.",
   "Paneles antes de una salida de autopista: 3 bandas = 300 m, 2 = 200 m, 1 = 100 m.",
   "Carril con velocidad mínima: solo para quien vaya a esa velocidad o más. Carril VAO \"2+\": solo vehículos con ese número de ocupantes o más.",
   "Carril bus/taxi/moto con línea discontinua: puedes entrar solo para una maniobra que no sea parar, estacionar, cambiar de sentido ni adelantar, dejando paso a los autorizados.",
   "Colores de las carreteras: azul = autopista y autovía, rojo = nacional, verde = red europea \"E\", naranja, marrón oscuro/verde y amarillo = redes autonómicas de 1º, 2º y 3º nivel. \"AP\" = autopista de peaje.",
   "Entrada a poblado: desde ahí rigen las normas de poblado. La misma señal tachada en rojo: dejan de valer.",
   "Semáforo rojo fijo: prohibido pasar. Amarillo fijo: hay que pararse, salvo que no puedas hacerlo con seguridad. Verde: puedes pasar, pero no entres si te vas a quedar parado en medio.",
   "Una o dos luces rojas intermitentes: prohibido pasar temporalmente (paso a nivel, puente móvil, salida de bomberos, aeronaves). Amarillo intermitente: precaución y ceder; no te libra de un STOP.",
   "Hito de vértice: el punto donde se separan dos corrientes de tráfico. Hitos de arista: a la izquierda blancos, a la derecha blancos o amarillos.",
   "Paneles de curva (flechas blancas y azules): 1 panel = peligro bajo, 2 = medio, 3 = alto.",
   "Balizas en el suelo con luz verde, naranja o roja: solo se puede pasar por la verde.",
   "Balizamiento luminoso en tramos con niebla: ámbar fijo marca el trazado; rojo fijo avisa de que acaba de pasar un vehículo.",
   "Barreras, pretiles y atenuadores: reducen las consecuencias de salirse, pero no evitan el accidente ni eliminan el riesgo.",
   "Señales de obras: fondo amarillo. Si es señalización circunstancial por otra causa (no obras): naranja.",
   "Las órdenes de los agentes se obedecen siempre. También pueden regular: Policía Militar, personal de obras, acompañantes de transportes especiales y patrullas escolares (con paleta de STOP y prendas visibles a 150 m).",
   "No respetar a los agentes: 4 puntos.",
   "Agente con el brazo en vertical: se paran todos, salvo quien ya esté dentro del cruce. Brazos en horizontal: se paran los que vienen de las direcciones que cortan los brazos, y sigue valiendo aunque los baje si no cambia de posición.",
   "Desde el vehículo del agente: bandera ROJA = calzada cerrada, VERDE = abierta otra vez, AMARILLA = atención, peligro cerca. Brazo hacia abajo fijo = párate a la derecha.",
   "Coche policial detrás de ti con luz roja o destellos hacia delante: párate a la derecha, delante de él, y sigue sus instrucciones por megafonía.",
   "R-110: prohibida la entrada a vehículos que lleven más de 1.000 litros de productos que contaminan el agua. Para ellos, la R-415 marca la calzada obligatoria.",
   "Catálogo nuevo de señales (en vigor desde el 1 de julio de 2025 y ya en el examen): patinetes y otros VMP (R-118, R-119, R-420, R-421), zona de coexistencia a 20 km/h (S-47), jabalíes (P-24a), personas con necesidades motrices (P-21b), neumáticos de invierno (R-412b), carretera 2+1 (S-1c), panel de 1,5 m al adelantar a ciclos (S-891)… Las tienes dibujadas en Señales, grupo «Nuevas (2025)»."
  ],
  "a": [
   "La señalización advierte e informa con antelación y ordena el comportamiento; tiene que ser clara, sencilla y uniforme.",
   "ORDEN DE PRIORIDAD de las señales (regla \"ABSVV\"): 1º Agentes, 2º Balizamiento (señales circunstanciales y de balizamiento), 3º Semáforos, 4º señales Verticales, 5º marcas Viales.",
   "Excepciones: un semáforo cuadrado (de carril) no prevalece sobre las demás señales; si un semáforo circular tiene amarillo intermitente se respetan las demás señales; si se contradicen dos señales del mismo tipo, se obedece la más restrictiva; de distinto tipo, la prioritaria según el orden; si se contradicen una norma y una señal, se obedece la señal.",
   "Las señales se aplican a toda la calzada; si están en el lado derecho, deben obedecerla todos los conductores a los que se dirijan. Si hay un semáforo o señal en el lado izquierdo, la obedecen los que giran a la izquierda. Con distintas indicaciones a cada lado: la derecha si vas a girar a la derecha y la izquierda si sigues recto o giras a la izquierda.",
   "Marcas viales: regulan la circulación, advierten o guían. Blancas en general; amarillas en tramos de obras (si se mantienen las blancas anteriores, mandan las amarillas). En vías urbanas puede haber formas geométricas de colores para la movilidad activa y el calmado del tráfico (NO son marcas viales). Tramos de ensayo con marcas distintas, señalizados verticalmente.",
   "Marca transversal discontinua: indica que no se debe rebasar en virtud de un ceda el paso, flecha verde o amarillo intermitente en semáforo o norma de prioridad; cuando la visibilidad sea reducida hay que detenerse.",
   "Paso para peatones: bandas paralelas al eje de la calzada (cebreado blanco); los vehículos deben dejar paso. Parada antes del paso: la línea de detención se puede situar hasta un máximo de 4 m antes.",
   "Paso para ciclistas: dos líneas transversales discontinuas y paralelas; hay que dejarles paso; puede pigmentarse en rojo.",
   "Flechas: de selección de carriles (obligan a seguir la dirección del carril), de salida, de fin de carril (el carril termina, hay que abandonarlo respetando la prioridad), de retorno (flecha hacia la derecha en el eje de una calzada de doble sentido: anuncia línea continua, desistir de adelantar o terminar cuanto antes). En glorietas: direcciones que se pueden tomar.",
   "Miniglorietas: diámetro menor de 4 m; la isleta central puede ser pisada por vehículos pesados.",
   "Señales horizontales (mismo significado que las verticales, solo para el carril donde están): STOP (detenerse en la línea y ceder el paso), Ceda el paso (triángulo con vértice hacia el conductor), Limitación de velocidad (cifra en km/h; se aplica hasta la próxima señal de fin de limitación o de nueva velocidad máxima).",
   "Marca longitudinal continua: ningún conductor debe atravesarla ni circular sobre ella; si separa sentidos, tampoco circular por su izquierda. Doble línea continua = igual que una. Continua + discontinua adosadas: solo se tiene en cuenta la línea más cercana al sentido en que se circula (si la discontinua está de tu lado puedes adelantar y volver; la continua de tu lado prohíbe cruzarla). Otras: separar carril de trenzado, carril bus/taxi (marca más ancha), calzadas en bifurcaciones.",
   "Discontinua de interrupción y guía: permite traspasar la continua para girar o acceder; prolongación de marcas dentro de una intersección. Separación de sentidos sin regular el adelantamiento (líneas cortas en carreteras de montaña con visibilidad reducida): solo guían. Marca de borde de calzada (continua o discontinua): no cambia el uso del arcén.",
   "Marca transversal continua (línea de detención): no se puede franquear por STOP, prohibición de pasar sin detenerse, paso de peatones, semáforo o agente, paso a nivel o puente móvil. Si no hay visibilidad, detenerse de nuevo donde la haya.",
   "Zonas reservadas (inscripciones): BUS/taxi, personas con movilidad reducida, peatones, bicicletas, bicis de carga, motos y ciclomotores (también eléctricos), VMP, coches eléctricos, VAO (alta ocupación, rombo). Pictogramas en plazas: farmacia, centro de salud.",
   "Inscripciones: punto kilométrico (para salvamento aéreo); de orientación (carretera, población, aeropuerto...).",
   "Cebreado (franjas oblicuas enmarcadas por línea continua): ningún conductor puede entrar, excepto los obligados a circular por el arcén.",
   "Líneas de estacionamiento: blancas (o de otros colores, p.ej. azul = zona de estacionamiento limitado). Letras \"P\" y \"N\" con aspa: paso a nivel. Marca de comienzo de carril reservado.",
   "Marcas amarillas: longitudinal discontinua en bordillo = estacionamiento prohibido (o limitado si señal vertical); longitudinal continua = parada y estacionamiento prohibidos; zig-zag = estacionamiento prohibido (reservado a bus, carga y descarga...); cuadrícula amarilla = no entrar en la intersección si se puede quedar detenido (aunque se tenga prioridad).",
   "Marca de separación de seguridad entre vehículos (chevrons ^): referencia de distancia mínima en túneles y tramos con riesgo de alcance. Marcas de acceso a lecho de frenado: cuadrícula blanca y roja.",
   "Avanza-bici / avanza-motos: espacio antes de un paso de peatones regulado por semáforo para ciclos, motos, ciclomotores y VMP cuando está en rojo; delimitado por dos líneas transversales continuas separadas 4 m.",
   "Otras marcas: líneas de borde quebradas (aproximación a paso de peatones o ciclistas), damero (reducir velocidad: aproximación a tramo con riesgo, peaje...), dientes de dragón (entrada a travesía o vía urbana: reducir velocidad), marcas de guiado para motoristas en curvas (zona del carril a no pisar), resaltes o medios que producen efectos acústicos y vibraciones.",
   "Señales verticales: visibles y legibles de noche; las luminosas pueden ser blanco sobre fondo oscuro. Panel complementario debajo. Panel \"EXCEPTO\" + pictograma: la señal afecta a todos salvo a ese vehículo. LEDs blancos, amarillos o ámbar. Prohibido modificar las señales o poner objetos que confundan, reduzcan su visibilidad o deslumbren.",
   "Clasificación: advertencia de peligro (triángulo, borde rojo); reglamentación: prioridad, prohibición de entrada, restricción de paso, otras de prohibición o restricción (círculo rojo), obligación (círculo azul), fin de prohibición/obligación; indicación: indicaciones generales, carriles, servicio, paneles complementarios, otras, orientación (preseñalización, dirección, identificación de carreteras, localización, confirmación, uso específico en poblado).",
   "Advertencia de peligro: panel debajo con distancia (\"1000 m\" = distancia hasta el peligro) o con flechas (\"↑800 m↑\" = longitud/duración del peligro). P-1 intersección con prioridad (1a derecha, 1b izquierda, 1c/1d incorporación), P-1e tramo con accesos directos (deben ceder los de los accesos), P-2 intersección con prioridad de la derecha (aspa), P-3 semáforos, P-4 glorieta, P-5 puente móvil, P-6 tranvía (tiene prioridad), P-7 paso a nivel con barreras, P-8 sin barreras, P-9/P-10 balizas de aproximación a paso a nivel, puente móvil o muelle (3 franjas = 150 m... cada baliza: 200 m, 150 m, 100 m... la de 200 m va acompañada de la señal), P-11 situación de paso a nivel sin barreras (aspa; 11a más de una vía), P-12 aeropuerto, P-13 curva peligrosa, P-14 curvas peligrosas, P-15 perfil irregular (15a resalte, 15b badén), P-16 bajada/subida fuerte pendiente (%), P-17 estrechamiento, P-18 obras, P-19 pavimento deslizante, P-20 peatones (20a paso, 20b peatones, 20c pasos peatones y ciclistas), P-21 niños / personas con dificultades motrices, P-22 ciclistas, P-23 animales domésticos, P-24 animales en libertad (24a jabalíes).",
   "Más peligros: P-25 circulación en dos sentidos, P-26 desprendimiento, P-27 muelle, P-28 proyección de gravilla, P-29 viento transversal, P-30 escalón lateral, P-31 congestión, P-32 obstrucción en la calzada, P-33 visibilidad reducida, P-34 hielo o nieve, P-35 trenzado, P-50 otros peligros (signo \"!\").",
   "Las señales de reglamentación rigen desde donde están colocadas (salvo panel con distancia). Una limitación de velocidad colocada junto al cartel de entrada a poblado se aplica a todo el poblado; si no, solo a la travesía.",
   "Prioridad: R-1 Ceda el paso (triángulo invertido): ceder en la próxima intersección a los que circulan por la vía a la que se aproxima. R-2 STOP: detenerse en la línea de detención (o antes de la intersección) y ceder el paso; si no hay visibilidad, detenerse de nuevo donde la haya. R-3 calzada con prioridad (rombo amarillo); R-4 fin de prioridad; R-5 prioridad en sentido contrario (flecha roja) / R-6 prioridad respecto al sentido contrario (flecha blanca, cuadrado azul).",
   "Restricción de paso: R-200 prohibido pasar sin detenerse (aduana, policía, peaje), R-201 limitación de masa (t), R-202 masa por eje, R-203 longitud, R-204 anchura, R-205 altura.",
   "R-300 separación mínima (m) entre vehículos (no aplica al ir a adelantar). R-301 velocidad máxima: rige desde la señal hasta la de fin de limitación, fin de prohibiciones u otra de velocidad máxima. Excepciones: si está con una señal de peligro (o en el mismo panel), la limitación termina al acabar el peligro; si está en una vía sin prioridad, deja de tener vigencia al salir de la intersección; si coincide con la velocidad genérica de la vía, recuerda la prohibición genérica.",
   "R-302 giro a la derecha prohibido; R-303 giro a la izquierda prohibido (incluye el cambio de sentido); R-304 media vuelta prohibida; R-305 adelantamiento prohibido (a vehículos a motor, si la maniobra invade el sentido contrario; hasta \"fin de prohibición de adelantamiento\" o \"fin de prohibiciones\"); R-306 adelantamiento prohibido para camiones (>3.500 kg). R-307 parada y estacionamiento prohibido; R-308 estacionamiento prohibido (a/b/c hacia ambos lados o lado indicado).",
   "Obligación (círculo azul): R-400 sentido obligatorio, R-401 paso obligatorio, R-402 intersección de sentido giratorio, R-403 únicas direcciones permitidas, R-407 vía reservada a ciclos, R-409 camino para animales de montura, R-410 camino para peatones (prohibido para los demás), R-411 velocidad mínima (no circular por debajo, salvo circunstancias), R-412 cadenas para nieve / R-412b neumáticos de invierno, R-413 alumbrado de corto alcance, R-418 telepeaje obligatorio, R-421 vía para ciclos y VMP, R-422 desmontar y continuar a pie (ciclistas).",
   "Fin: R-500 fin de prohibiciones, R-501 fin de limitación de velocidad, R-502 fin de prohibición de adelantamiento, R-504 fin de zona de estacionamiento limitado...",
   "Prohibición de entrada (círculo rojo): R-100 circulación prohibida (ambos sentidos), R-101 entrada prohibida (fondo rojo con barra blanca), R-102 entrada prohibida a vehículos de motor, R-103 a vehículos de motor excepto motocicletas de dos ruedas (sin sidecar), R-104 a motocicletas (y vehículos de tres ruedas asimilados), R-105 a ciclomotores (también a vehículos para personas de movilidad reducida), R-106 a vehículos de transporte de mercancías (camiones, tractocamiones, furgones, aunque vayan vacíos), R-107 mercancías por encima de una masa, R-108 mercancías peligrosas, R-109 explosivas o inflamables, R-110 contaminantes del agua (>1.000 l), R-111 agrícolas de motor, R-112 vehículos con remolque (salvo los de un solo eje), R-113 tracción animal, R-114 ciclos, R-115 carros de mano, R-116 peatones, R-117 animales de montura, R-118 VMP, R-119 ciclos y VMP, R-120 según distintivo ambiental (panel S-860).",
   "R-4 fin de prioridad. R-5 prioridad en sentido contrario (no entrar en el paso estrecho mientras no se pueda atravesar sin obligar a detenerse a los que vienen). R-6 prioridad respecto al sentido contrario (cuadrado azul, flecha blanca).",
   "R-414/415/416 calzada obligatoria para mercancías peligrosas / contaminantes / explosivas; R-417 uso obligatorio del cinturón; R-419 camino obligatorio para tractores; R-420 vía para VMP.",
   "R-503 fin de prohibición de adelantamiento para camiones; R-505 fin de vía para ciclos; R-506 fin de velocidad mínima; R-507 fin de calzada obligatoria para automóviles excepto motos de dos ruedas.",
   "Indicación (azul, rectangular): S-7 velocidad máxima aconsejada (recomendación; bajo una señal de peligro se refiere al tramo del peligro), S-8 fin, S-9 intervalo aconsejado de velocidades, S-10 fin; S-11 calzada de sentido único; S-12 tramo de calzada de sentido único; S-13 situación de paso para peatones; S-14 pasos superiores/inferiores para peatones o ciclos; S-15 calzada sin salida (recuadro rojo) y preseñalización; S-16 zona de frenado de emergencia; S-17 estacionamiento (S-17a de necesidad: farmacia, hospital, tiempo limitado); S-18 taxis; S-19 parada de autobuses; S-20 tranvías; S-21 transitabilidad en puerto de montaña; S-22 cambio de sentido al mismo nivel; S-23 hospital (evitar ruido); S-24 fin de obligación de alumbrado de corto alcance; S-25 cambio de sentido a distinto nivel; S-26 a/b/c paneles de aproximación a salida en autopista/autovía (300, 200 y 100 m); S-27 auxilio en carretera (poste SOS).",
   "S-28 calle residencial (zona de estancia y juego): velocidad máxima 10 km/h y prioridad a peatones; los vehículos solo pueden estacionar en lugares señalizados; los peatones pueden usar toda la zona; juegos y deportes autorizados. S-29 fin. S-30 zona peatonal, S-31 fin. S-32 telepeaje. S-33 senda ciclopeatonal. S-34 apartadero (para dejar libre el paso), S-34a apartadero en túnel con teléfono de emergencia. S-35 vía para ciclos (prohibida a los demás), S-36 fin; S-37 vía para VMP; S-38 ciclos y VMP; S-41/42/43 vías con espacios diferenciados para ciclos, VMP y peatones. En presencia de peatones, los ciclos y VMP reducen velocidad.",
   "Carriles: S-50 a S-53 (carriles reservados, desaparición), S-60 a S-63 bifurcaciones, S-64 y S-65 vía reservada a ciclos (adosada o en sentido opuesto), S-66 carril bici en sentido opuesto, S-68 tramo con un carril para un sentido y dos para el opuesto, S-70 a S-73 confluencias.",
   "Servicio: S-100 puesto de socorro, S-101 base de ambulancia, S-102 ITV, S-103 taller, S-104 teléfono (S.O.S. = teléfono de emergencia permanente), S-105 surtidor de carburante, S-107 taller y carburante... S-112 campamento, S-114 cafetería, S-116 hotel, S-118 información turística, S-119 albergue juvenil, S-122 lugar de interés, S-123 área de descanso, S-126 lugar pintoresco...",
   "Orientación: preseñalización (antes de la intersección: a distancia adecuada; en poblado unos 50 m; al menos 500 m en autopistas y autovías). Color: blanco con borde negro = carretera convencional; azul = autopista o autovía; la señal de salida inmediata lleva el color de la vía a la que se sale. Fondo verde = itinerario europeo E; rojo = red del Estado (N); naranja/marrón/amarillo = autonómicas o provinciales. Marrón: lugares de interés turístico (S-520 puntos geográficos). Hitos kilométricos y miriamétricos (cada 10 km).",
   "Estacionamiento: R-308 prohibido estacionar (no prohíbe la parada); R-308a/b ...; R-308c primera quincena (días 1-15, de 9 h del día 1 a 9 h del 16), R-308d segunda quincena; R-308e prohibido delante de un vado; R-309 zona de estacionamiento limitado (ORA; horario en panel); R-310 advertencias acústicas prohibidas (salvo para evitar un accidente). R-405 calzada obligatoria para motocicletas de dos ruedas; R-406 para camiones y furgones; R-407a vía para ciclos; R-407b vía para ciclomotores; R-408 camino para vehículos de tracción animal (NO prohíbe a los demás).",
   "Otras señales (S-9xx): S-991 control de velocidad (radar) en punto o tramo, de semáforo en rojo, de STOP, de separación mínima, por medios aéreos (dron/helicóptero, fondo amarillo); S-992 informativa de distancia mínima entre vehículos (número de marcas de galón tipo \"chevron\" que hay que dejar); S-993 riesgo de alcances en pendiente ascendente (camiones lentos).",
   "Semáforos para peatones: rojo (peatón inmóvil) = no cruzar; verde = cruzar; verde intermitente = se va a acabar el tiempo. Algunos tienen contador.",
   "Semáforos circulares: ROJO fijo = prohibido pasar, detenerse en la línea de detención o antes del semáforo (si el semáforo está dentro de la intersección o al otro lado, no entrar ni rebasar la línea). AMARILLO fijo = detenerse en las mismas condiciones que el rojo, salvo si el vehículo está tan cerca que no puede detenerse con seguridad. VERDE fijo = paso permitido, salvo que la circulación haga que quedes detenido en la intersección, en un paso de peatones o de ciclistas. Si quedas detenido en una intersección, abandónala cuanto antes aunque no sea en la dirección que pretendías.",
   "Flecha negra sobre luz roja o amarilla: mismo significado, solo para el movimiento indicado. Flecha verde sobre fondo circular negro: puedes seguir la dirección de la flecha aunque esté encendida otra luz; y puedes quedarte en el carril si quieres ir a otra dirección.",
   "Si estando detenido en el carril de la flecha verde llega otro que quiere seguirla, hay que seguir la flecha si estás en un carril reservado a esa dirección o en el carril que usan los que siguen esa dirección. Los que avanzan con flecha verde ceden el paso a los que circulan por el carril al que se incorporan y a los peatones.",
   "Semáforos cuadrados (de carril; solo para el carril sobre el que están): aspa roja = prohibido ocupar el carril (abandonarlo cuanto antes si circulas por él); flecha blanca o amarilla oblicua (fija o intermitente) = incorporarse al carril indicado; flecha verde hacia abajo = permitido circular por ese carril. No prevalecen sobre otras señales.",
   "Semáforos para ciclos (silueta de bici): roja prohíbe, verde permite. Para autobuses y tranvías (franja blanca sobre negro): horizontal = prohíbe; vertical = de frente; oblicua = girar; intermitente = como amarillo.",
   "Paneles de mensaje variable: no más de dos mensajes alternativos.",
   "Balizamiento: dispositivos delimitadores (prohíben el paso): fijo, móvil (barrera temporal transversal: paso a nivel, peaje, aduana), panel direccional provisional (franjas rojas y blancas), balizas de borde, conos (prohíben pasar la línea imaginaria que los une), luz roja fija (calzada totalmente cerrada), luces amarillas fijas o intermitentes (prohíben pasar la línea imaginaria que las une). Dispositivos de guía: hito de vértice (separa dos corrientes de tráfico), hitos de arista, captafaros, paneles direccionales permanentes, barreras.",
   "Otros elementos: barreras de seguridad (márgenes y medianas), pretiles (puentes), sistemas de protección para motoristas (barreras diseñadas para vehículos de dos ruedas), atenuadores de impacto (inicio de divergencias).",
   "Obras: deben estar señalizadas de día y de noche y balizadas luminosamente de noche o con mala visibilidad. En obras las marcas viales son amarillas (prevalecen sobre las blancas) y las señales de peligro y circunstanciales tienen fondo amarillo.",
   "Señales de los agentes: brazo levantado verticalmente = detenerse todos los usuarios que se acerquen (salvo los que no puedan hacerlo con seguridad; no obliga a los que ya estén dentro de una intersección). Brazo(s) extendido(s) horizontalmente = detenerse los que se acerquen desde direcciones que corten la indicada por el brazo, sea cual sea su sentido; vigente aunque baje el brazo si no cambia de posición. Balanceo de luz roja o amarilla = detenerse los usuarios hacia los que se dirige. Brazo extendido moviéndose de arriba abajo = disminuir la velocidad.",
   "Silbato: toques cortos = detención; un toque largo = reanudar la marcha. Desde el vehículo (luz azul V-1, megafonía): brazo extendido hacia abajo = detenerse en el lado derecho; bandera roja = calzada cerrada temporalmente tras su paso; bandera amarilla = extremar la atención (peligro); bandera verde = calzada de nuevo abierta; luz roja intermitente hacia delante = detener el vehículo delante del vehículo policial, en el lado derecho."
  ]
 },
 {
  "t": "La vía, sus carriles y otros usuarios",
  "g": "comun",
  "res": [
   [
    "B",
    "aut"
   ]
  ],
  "pr": [
   [
    "B",
    "aut"
   ]
  ],
  "b": [
   "Norma general: circular por la derecha y lo más cerca posible del borde, sobre todo en curvas y cambios de rasante de visibilidad reducida.",
   "Circular en sentido contrario: 6 puntos.",
   "Refugio o isleta en vía de doble sentido: se pasa por la derecha. En sentido único: por cualquier lado. En plazas y glorietas, el centro queda a tu izquierda.",
   "Por el arcén no se circula en paralelo, salvo las bicis (en columna de a dos) y los ciclomotores, estos sin invadir nunca la calzada.",
   "En el arcén no se adelanta si vais en paralelo más de 15 segundos o más de 200 metros (no se aplica a las bicis).",
   "Las bicis pueden dejar el arcén en bajadas largas con curvas. En autovía, nunca pueden ir por la calzada.",
   "Emergencia: si tu coche (hasta 3.500 kg) va tan lento que estorba gravemente, ve por el arcén derecho.",
   "Para contar carriles no cuentan los reservados (bus…) ni los de aceleración, deceleración o espera.",
   "Sentido único en poblado con carriles marcados: por el que más te convenga. Si no están marcados: por la derecha. No se aplica en autopistas ni autovías.",
   "Sentido único fuera de poblado: por el carril derecho. Los demás, solo si el tráfico o la vía lo aconsejan y sin entorpecer a los de detrás.",
   "Con tres o más carriles fuera de poblado, solo pueden usar los dos de la derecha: camiones y furgones de más de 3.500 kg, vehículos especiales de más de 3.500 kg y conjuntos de más de 7 m.",
   "Tráfico saturado: se puede circular en paralelo y no se cambia de carril salvo para girar, salir o tomar otra dirección. Prohibido adelantar por el arcén.",
   "Carril VAO: motos, turismos y mixtos sin remolque, con el número de ocupantes que se indique y hasta 3.500 kg.",
   "En el VAO entran también sin mínimo de ocupantes: etiqueta CERO, vehículos con señal V-15 (movilidad reducida), autobuses de más de 3.500 kg, urgencias y mantenimiento. ECO, C y B solo si lo indica el panel.",
   "Carril reversible: luz de cruce siempre, de día y de noche. Velocidad: la de la vía.",
   "Carril adicional circunstancial y carril en sentido contrario al habitual: máximo 80 km/h, mínimo 60 km/h y luz de cruce de día y de noche.",
   "Prohibido en autopista y autovía: peatones, animales, ciclomotores, vehículos de movilidad reducida, VMP y bicis. Excepción: ciclistas de más de 14 años por el arcén de las autovías, si ninguna señal lo prohíbe.",
   "Si por una emergencia no llegas a 60 km/h en autopista o autovía, sal por la primera salida. Solo te puede remolcar una grúa.",
   "En autopista y autovía no se recoge a quien hace autostop, ni siquiera en la zona de peaje.",
   "Arrojar objetos que puedan provocar un incendio o un accidente: 6 puntos. Conducción temeraria: 6 puntos.",
   "Al repostar: motor parado, contacto quitado, luces y radio apagadas, y sin usar el móvil.",
   "Inhibidor de radar: 6 puntos. Detector de radar: 3 puntos. Avisador de radares (por posición): permitido.",
   "Prohibido conducir con auriculares o cascos de audio. El manos libres sí se puede, si no usas las manos ni auriculares. Los motoristas pueden llevar un intercomunicador homologado en el casco.",
   "Prohibido circular con escape libre (sin silenciador).",
   "Los peatones van por la zona peatonal; si no hay, por el arcén, y si tampoco, por la calzada.",
   "Aunque haya acera, pueden ir por el arcén o la calzada: quien lleva un objeto voluminoso, un grupo dirigido o cortejo y quien va en silla de ruedas.",
   "Peatón fuera de poblado: por la IZQUIERDA. En poblado: por cualquiera de los dos lados.",
   "Siempre por la DERECHA: quien empuja una bici o ciclomotor, los grupos dirigidos y quien va en silla de ruedas.",
   "Peatón de noche fuera de poblado: elemento luminoso o reflectante visible a 150 m. Los grupos: luz blanca o amarilla delante y roja detrás.",
   "Los peatones rodean las plazas y glorietas; no las cruzan por la calzada.",
   "Hay más atropellos en poblado, pero son más graves en carretera por la velocidad.",
   "Zona de incertidumbre: el espacio alrededor de un usuario en el que puede moverse de forma imprevista. La de los peatones es mayor.",
   "No hagas señas a un peatón para que cruce. Reduce cerca de un autobús parado, sobre todo si es escolar.",
   "Niños: la mayoría de los atropellos son al salir del colegio. Ven menos campo, no localizan bien los sonidos (menores de 7 años) y confunden ver con ser vistos.",
   "Mayores: sufren lesiones más graves, y hay más atropellos cuando van solos.",
   "Casco en bici: obligatorio en vías interurbanas, salvo en subidas largas, con calor extremo o por razones médicas acreditadas. Los menores de 16 años lo llevan SIEMPRE.",
   "Bici de noche: luces, y en vías interurbanas prenda reflectante visible a 150 m.",
   "Accidentes de ciclistas: más en fin de semana y en carretera convencional, en rectas e intersecciones. La lesión más grave es en la cabeza. Evita pitar cerca de ellos.",
   "Ciclomotor: casco homologado siempre, en ciudad y en carretera. La mayoría de los accidentes son en ciudad.",
   "Conductores mayores: más accidentes en intersecciones e incorporaciones. Tardan más en reaccionar.",
   "Conductores jóvenes: el tráfico es la primera causa de muerte entre los 15 y los 29 años. Más riesgo de noche, en fin de semana, verano y Navidad, por velocidad, alcohol y exceso de confianza.",
   "Animales: los conduce un mayor de 18 años, por el arcén derecho.",
   "VMP (patinete): máximo 25 km/h. Prohibido en aceras, zonas peatonales, travesías, vías interurbanas, autopistas, autovías y túneles.",
   "VMP: también pasa controles de alcohol y drogas, y no puede usar móvil ni auriculares. Lleva dos frenos independientes, timbre, reflectantes y luz de freno.",
   "Circulación saturada: los vehículos ocupan todos los carriles. Ajusta tu velocidad a la del de delante, guarda la distancia y no cambies de carril salvo para salir o girar. Nunca uses el arcén, ni para llegar a la salida. Ir más rápido por un carril que por otro no cuenta como adelantar.",
   "Colores del estado del tráfico de la DGT: blanco = fluido; verde = intenso (condicionado); amarillo = retenciones de vez en cuando; rojo = saturado, con paradas largas; negro = carretera cortada."
  ],
  "a": [
   "Vía urbana: dentro de poblado (excepto travesías). Travesía: tramo de carretera que discurre por poblado. Vía interurbana: fuera de poblado.",
   "Autopista: exclusiva para automóviles, señalizada, acceso solo a su entrada y salida (las propiedades colindantes no tienen acceso), distintas calzadas para cada sentido separadas por mediana, sin intersecciones al mismo nivel. Puede ser de peaje o libre.",
   "Autovía: acceso limitado a propiedades colindantes, calzadas separadas, sin intersecciones al mismo nivel.",
   "Vía para automóviles: exclusiva para automóviles, una sola calzada, sin acceso a las propiedades colindantes.",
   "Carretera convencional: no reúne las características de autopistas, autovías ni vías para automóviles.",
   "Vía de servicio: camino paralelo a la carretera que da acceso a propiedades y edificios. Camino de servicio: vía auxiliar de las obras de la carretera. Camino agrícola. Variante o ronda: rodea una población. Mediana: franja longitudinal entre plataformas no destinada a circular. Bifurcación: una calzada se divide en dos sin prioridad. Ramal: une carreteras en un nudo. Confluencia: dos calzadas convergen en una.",
   "Vía ciclista (señalizada): carril-bici (adosado a la calzada), carril-bici protegido (elementos laterales), acera-bici (sobre la acera), pista-bici (segregada del tráfico, trazado independiente), senda ciclable (peatones y ciclos, segregada).",
   "Intersección: nudo donde los cruces de trayectorias se hacen al mismo nivel. Glorieta: intersección especial en la que se circula en anillo alrededor de una isleta central. Paso a nivel: cruce al mismo nivel con una línea de ferrocarril con plataforma independiente. Curva de visibilidad reducida: no se puede ver el ancho de la calzada ni los vehículos de frente. Cambio de rasante: dos tramos de distinta inclinación; de visibilidad reducida cuando impide ver los vehículos que vienen. Cuneta: zanja a cada lado para recoger el agua de lluvia.",
   "Para circular seguros: no molestar, no sorprender (advertir las maniobras con antelación), comprender.",
   "Circular por la derecha, lo más cerca posible del borde, dejando libre la mitad de la calzada del sentido contrario. Con 2 calzadas: usar la de la derecha. Con 3 calzadas: la central puede ser de doble sentido o de uno solo; las laterales solo de un sentido. Refugios, isletas o dispositivos de guía: dejarlos a la izquierda (salvo vía de sentido único). Plazas, glorietas y encuentros de vías: dejar el centro a la izquierda.",
   "Automóviles y especiales >3.500 kg: por la calzada, nunca por arcenes. Deben circular por el arcén derecho (o por la parte imprescindible de la calzada si no es transitable): vehículos de tracción animal, ciclos, ciclomotores, vehículos para personas con movilidad reducida, especiales hasta 3.500 kg, de seguimiento de ciclistas, y los vehículos que por emergencia circulen anormalmente lentos. Los obligados a ir por el arcén no pueden ir en paralelo, salvo bicicletas (columna de a dos, en fila en tramos sin visibilidad o con aglomeraciones) y ciclomotores de 2 ruedas si el arcén es suficiente.",
   "VMP: prohibido por aceras y zonas peatonales, travesías, vías interurbanas, autopistas, autovías y túneles urbanos. Deben someterse a pruebas de alcohol y drogas; prohibido el móvil manual y auriculares; casco según reglamento; de noche alumbrado y prendas reflectantes; certificado de circulación.",
   "Utilización de carriles (automóviles y especiales >3.500 kg): fuera de poblado, en calzadas de doble sentido con 2 carriles: el de la derecha. Con 3 carriles separados por marcas discontinuas: el central solo para adelantar o girar a la izquierda; nunca el izquierdo. En calzadas de un sentido con varios carriles: el derecho, los demás cuando lo aconseje el tráfico; camiones, furgones y especiales >3.500 kg y conjuntos >7 m solo el de la derecha (y el inmediato para adelantar). En poblado con más de un carril por sentido: el que más convenga al destino; no cambiar salvo para girar, adelantar, parar o estacionar (no aplica en autopistas y autovías).",
   "Carriles reservados: no cuentan los de determinadas maniobras; sí los de velocidad señalizada. Carril bus (S-51 y marca blanca): si la marca es continua, taxis y motos (si está señalizado) pueden sobrepasarla solo para abandonar el carril; si es discontinua, los demás pueden usarlo para incorporarse o cambiar de dirección cediendo el paso. Carril bici (R-407a): solo ciclos. Carril de velocidad mínima: solo para los que vayan a igual o más (prohibido usar el derecho para adelantar). Carril de aceleración (incorporación a autopista o autovía), de deceleración (salida), de espera (girar a la izquierda o cambiar de sentido).",
   "Carril reversible: delimitado por marcas dobles discontinuas, regulado por semáforos de carril; lo usan todos los autorizados; con luz de cruce encendida. Carril adicional circunstancial: con conos/balizamiento; todos salvo los obligados a ir por el arcén; velocidad mínima 60 y máxima 80 km/h, con luz de cruce. Carril en sentido contrario al habitual: por fluidez turismos sin remolque y motos; por obras todos; mínima 60, máxima 80, luz de cruce; no se puede cambiar de carril (ni adelantar) a/desde el carril normal.",
   "Atropello de especies cinegéticas: responsable el conductor si incumple normas; el titular del coto si es consecuencia directa de una acción de caza colectiva ese día o 12 horas antes; el titular de la vía si no repara la valla en plazo o no señaliza con P-24."
  ]
 },
 {
  "t": "Velocidad y distancias",
  "g": "comun",
  "res": [
   [
    "B",
    "vel"
   ]
  ],
  "pr": [
   [
    "B",
    "vel"
   ]
  ],
  "b": [
   "Velocidad adecuada: la que te deja controlar el vehículo ante cualquier imprevisto. Puede ser inadecuada aunque no pases del límite.",
   "Más velocidad o más peso = más energía cinética y lesiones más graves.",
   "Turismo, moto, autocaravana hasta 3.500 kg y pick-up: 120 en autopista y autovía, 90 en convencional.",
   "Camión, furgoneta, autocaravana de más de 3.500 kg y cualquier automóvil con remolque: 90 en autopista y autovía, 80 en convencional.",
   "Ciclomotores, ciclos y vehículos de movilidad reducida: 45 km/h. Vehículos de tres ruedas y cuatriciclos: 70 km/h.",
   "Vías sin pavimentar: 30 km/h. Transporte escolar y de menores: 10 km/h menos en vías interurbanas.",
   "Convencional con los dos sentidos separados físicamente: el titular puede fijar 100 km/h para turismos, motos y autocaravanas hasta 3.500 kg.",
   "En ciudad: 20 km/h si calzada y acera están al mismo nivel, 30 km/h con un carril por sentido, 50 km/h con dos o más carriles por sentido.",
   "Los carriles reservados (bus…) no cuentan para saber si el límite es 30 o 50.",
   "Travesías: 50 km/h. Autopista o autovía dentro de poblado: 80 km/h; si se señaliza puede ser más, nunca por encima de 120.",
   "Mercancías peligrosas: 40 km/h en travesías y en vías urbanas de dos o más carriles por sentido.",
   "DELITO por velocidad: pasarse en más de 60 km/h en vía urbana o en más de 80 km/h en interurbana. Si no es delito: 2, 4 o 6 puntos según el exceso.",
   "Carreras no autorizadas: 6 puntos.",
   "Si no llegas a la velocidad mínima y hay riesgo de que te alcancen, pon las luces de emergencia.",
   "Siempre debes poder parar dentro de lo que alcanzas a ver.",
   "Antes de reducir mucho: comprueba que puedes hacerlo y avisa tocando varias veces el freno o moviendo el brazo arriba y abajo.",
   "Distancia de frenado: desde que pisas el freno hasta parar. Con lluvia se multiplica por dos; con hielo o nieve puede ser hasta diez veces mayor.",
   "Distancia de detención = reacción + frenado.",
   "Distancia de seguridad: la que te permite parar sin chocar con el de delante. No respetarla: 4 puntos.",
   "Fuera de poblado, si no vas a adelantar, deja además hueco para que te adelanten. Los de más de 3.500 kg o más de 10 m de largo: mínimo 50 m.",
   "Ese hueco extra no hace falta: en poblado, donde está prohibido adelantar, con más de un carril por sentido o con tráfico saturado.",
   "Velocidades que mandan sobre las genéricas: las que marquen las señales, las que tenga un conductor por sus circunstancias personales y las de vehículos especiales o por su carga. Estos dos últimos casos llevan detrás la placa V-4 con la velocidad que no pueden pasar.",
   "En túneles y pasos inferiores, si no vas a adelantar: 100 m o 4 segundos con el de delante. Los vehículos de más de 3.500 kg, 150 m o 6 segundos."
  ],
  "a": [
   "Velocidad: los límites se fijan por velocidad de diseño, grado de congestión, entorno... La energía acumulada crece con el cuadrado de la velocidad. Diferencias de velocidad entre vehículos → riesgo de alcance. Un atropello a 50 km/h tiene una probabilidad de muerte del 50 %; a partir de 80 km/h es prácticamente del 100 %. Subir de 120 a 140 km/h apenas eleva la velocidad media 20 km/h pero aumenta el consumo aprox. un 20 %. Respetar los límites reduce accidentes, atropellos, consumo y contaminación.",
   "Efectos de la velocidad: el conductor recibe el 90 % de la información por la vista. Al aumentar la velocidad se reduce el ángulo de visión (parado 140°; 35 km/h 104°; 65 km/h 70°; 100 km/h 42°; 130 km/h 30°), disminuye la capacidad de percibir y reaccionar, aumentan la fatiga y la agresividad. Efecto túnel: a 80 km/h se deja de percibir el 35 % de la información. Energía cinética Ec = ½·m·v² (crece con el cuadrado de la velocidad). Subir de 120 a 140 km/h equivale a 22 m extra de altura de caída. Chocar a 50 km/h contra un obstáculo fijo ≈ caer desde casi 10 m (tercer piso); a 120 km/h ≈ caer desde 57 m. La velocidad inadecuada o excesiva duplica el índice de mortalidad de los motoristas.",
   "Velocidad adecuada: la que se adapta a las circunstancias (conductor, vehículo, vía, meteorología). Inadecuada: no se adapta, aunque esté dentro de los límites (100 km/h con niebla o hielo). Genérica: máximos y mínimos de la vía. Anormalmente reducida: en autopistas y autovías prohibido circular a menos de 60 km/h sin causa justificada; en las demás vías, por debajo de la mitad de la genérica (justificado ir a 30 km/h en lluvia intensa en vía con mínima de 45). Vehículos hasta 3.500 kg que vayan anormalmente lentos por emergencia deben circular por el arcén. Si no puedes alcanzar la mínima y hay peligro, pon la señal de emergencia. Específica: fijada por la autoridad (señales, ciertos conductores o vehículos); prevalece sobre la genérica.",
   "VELOCIDADES MÁXIMAS (km/h): Motocicletas, turismos, triciclos asimilados, autocaravanas ≤3.500 kg, pick-up → autopista/autovía 120 (mínima 60), convencional 90 (mínima 45). Autobuses, mixtos adaptables, derivados de turismo → 100 / 90. Camiones, furgonetas, autocaravanas >3.500, articulados, con remolque → 90 / 80 (mínima 40). Vehículos de 3 ruedas y cuadriciclos → 70. Especiales >60 km/h → 70. Resto especiales → 70 (convencional). Especiales sin luz de freno o con remolque, motocultores → 40. Ciclos, ciclomotores, VPMR → 45 (ciclos solo en autovía) y 45 en convencional; ciclomotores 45. Urbanas: 20 en plataforma única de calzada y acera; 30 en vías de un solo carril por sentido; 50 en vías de dos o más carriles por sentido y travesías. El Ayuntamiento puede subir a 50 vías de un carril con señalización; en travesías la genérica es 50 (rebajable).",
   "En convencionales con separación física de los dos sentidos, el titular de la vía puede fijar 100 km/h para turismos y motos. Fuera de poblado, autobuses con viajeros de pie (con autorización) o sin cinturones: 80 km/h. Los carriles reservados no se contabilizan como carril. Vehículos con permiso especial para ensayos pueden rebasar los límites en su itinerario.",
   "El conductor debe respetar los límites y adecuar la velocidad para poder detenerse dentro de su campo de visión, según sus condiciones, el vehículo, la vía, la circulación y la meteorología.",
   "Moderar la velocidad: con peatones en la vía (sobre todo niños, ancianos, discapacitados), tramos con edificios con acceso inmediato a la vía, al acercarse a un autobús parado (sobre todo escolar), ciclos en la vía, intersecciones y vías ciclistas, pasos de peatones no regulados, mercados y colegios, animales en la vía, fuera de poblado al acercarse a vehículos inmovilizados o ciclos. También en intersecciones sin prioridad (si están señalizadas con P-2, R-1 o R-2 y la visibilidad es casi nula, no más de 50 km/h), pasos a nivel, glorietas, estrechamientos, cruce con otro vehículo, deslumbramiento, niebla, lluvia, nieve, humo o polvo, pavimento deslizante, y cuando se pueda salpicar agua o gravilla a otros.",
   "Distancia de reacción: lo que recorre el vehículo desde que el conductor percibe un peligro hasta que acciona el freno. Tiempo de reacción de un conductor atento: 0,75-1 s. Atento (0,75 s) a 120 km/h recorre 25 m; distraído (1,75 s) recorre 58,3 m. Tabla de distancia de reacción: 50 km/h → 10,4 m (0,75 s) / 13,8 m (1 s); 80 km/h → 16,7 m / 22,2 m; 120 km/h → 25 m / 33,3 m. Aumentan el tiempo de reacción: somnolencia, fatiga (muchos km sin descanso, velocidad elevada, mala ergonomía), estado del vehículo (mala amortiguación, iluminación...), estado de la vía (vías monótonas, pavimento malo, meteorología adversa, de noche), alcohol, drogas y medicamentos.",
   "Distancia de frenado: desde que se accionan los frenos hasta que se detiene. Si se duplica la velocidad, la distancia de frenado se multiplica por 4 (energía cinética: cuadrado de la velocidad). La aumentan: estado del conductor (fatiga, alcohol, drogas → no actúa correctamente sobre los frenos), mal estado de frenos, neumáticos y suspensión; carga mal colocada; estado del pavimento (mojado → puede necesitar el doble; con hielo se puede multiplicar por 10 respecto al seco); tipo de vehículo y tamaño; coeficiente de rozamiento; la carga (un vehículo cargado necesita más metros).",
   "Distancia de seguridad: espacio libre que permita detenerse en caso de frenado brusco sin colisionar. Se permite a los ciclistas en grupo ir sin esa separación. Si quieres adelantar, la separación debe permitir que te adelanten con seguridad (no obligatoria donde está prohibido adelantar, con más de un carril por sentido, o con circulación saturada). Cálculo: contar \"1.101, 1.102\" (2 segundos) desde que el de delante pasa un punto fijo; marcas \"galones\": dejar 2 galones. En túneles y pasos inferiores: 100 m o 4 s (vehículos ≤3.500 kg), 150 m o 6 s (>3.500 kg)."
  ]
 },
 {
  "t": "Luces y señales del vehículo",
  "g": "comun",
  "res": [
   [
    "B",
    "luz"
   ]
  ],
  "pr": [
   [
    "B",
    "luz"
   ]
  ],
  "b": [
   "Es obligatorio llevar luces: de noche (del ocaso a la salida del sol), en túneles, con mal tiempo que quite visibilidad, y en carriles reversibles, adicionales o en sentido contrario. Las motos, siempre.",
   "Vía insuficientemente iluminada: en algún punto no se lee una matrícula a 10 m o no se distingue un coche oscuro a 50 m.",
   "De noche fuera de poblado, sin iluminación suficiente: largas (carretera) si vas a más de 40 km/h y no deslumbras. A 40 o menos, las largas son opcionales.",
   "De noche en poblado, o fuera en vía bien iluminada: cortas (cruce). Las largas están prohibidas en poblado y con el coche parado, salvo ráfagas para avisar.",
   "La luz de posición se enciende siempre junto con las de cruce, las de carretera o las antiniebla. No basta sola para circular.",
   "Luces de posición: blancas delante y rojas detrás.",
   "Parado o estacionado de noche en el arcén o la calzada de una vía interurbana: luz de posición. Estacionado en ciudad con buena iluminación (no travesía): no hace falta.",
   "En una travesía, estacionado en línea, se puede usar la luz de estacionamiento o solo las dos de posición del lado de la calzada.",
   "Luz de gálibo: obligatoria si el vehículo mide más de 2,10 m de ancho.",
   "Antiniebla TRASERA (obligatoria en el coche): solo con niebla ESPESA, lluvia MUY intensa, FUERTE nevada o nubes DENSAS de polvo o humo.",
   "Si se te estropea una luz y solo tienes otra menos potente: baja la velocidad hasta poder parar dentro de la zona iluminada.",
   "Intermitentes: avisan antes de cambiar de dirección o de carril y se apagan al acabar la maniobra.",
   "Luces de emergencia: vehículo detenido por emergencia, peligro de alcance en autopista, túnel o sitio sin visibilidad, servicio de urgencia en coche particular, transporte escolar al subir o bajar niños, y si no llegas a la velocidad mínima.",
   "Luz de freno: roja, más intensa que la de posición. La tercera luz de freno es opcional.",
   "Luz de marcha atrás: blanca, una o dos. La luz de la matrícula se enciende con las de posición.",
   "V-5: vehículo lento, no pasa de 40 km/h. V-6: vehículo largo, de más de 12 m. V-10: transporte escolar. V-11: mercancías peligrosas. V-15: movilidad reducida.",
   "V-13: placa L del novel, un año, detrás a la izquierda. V-12: vehículo en pruebas (F.V.), puede pasar 30 km/h del límite fuera de poblado.",
   "V-16: luz amarilla con geolocalización que se pone en la parte más alta del coche averiado. Desde el 1 de enero de 2026 es la única válida; ya no se usan los triángulos."
  ],
  "a": [
   "Alumbrado: posición (de noche, con mala visibilidad, en túneles y tramos con señal \"Túnel\"; también vehículo inmovilizado de noche o con mala visibilidad en calzada o arcén). Cruce: obligatorio de noche en vías interurbanas suficientemente iluminadas a más de 40 km/h y en urbanas; de día en túneles y carriles reversibles/adicionales/contrarios. Si se avería en ruta el alumbrado: reducir velocidad hasta poder detenerse en la zona iluminada. Carretera: de noche fuera de poblado en vías insuficientemente iluminadas a más de 40 km/h y en túneles mal iluminados; testigo azul; sustituirla por la de cruce cuando se pueda deslumbrar; en poblado solo ráfagas. Antiniebla trasera: obligatoria en automóviles salvo motos y vehículos de 3 ruedas (opcional); solo con niebla densa, lluvia muy intensa, fuerte nevada, nubes de polvo o humo. Antiniebla delantera: opcional con condiciones adversas o de noche en tramos con muchas curvas y estrechos (≤6,5 m, P-14). Las motos de día deben llevar siempre la luz de cruce (las luces diurnas salvan vidas).",
   "Luz de frenado: obligatoria para automóviles, remolques y ciclomotores; tercera luz opcional; 1 o 2 en motocicletas; deben encenderse al accionar cualquiera de los frenos. Intermitentes: obligatorios para vehículos de motor (salvo motos? no: en motos 2 delante y 2 detrás), ámbar. Señal de emergencia (todos los intermitentes): obligatoria para vehículos de motor (opcional en motos); puede usarse con el vehículo en movimiento o detenido.",
   "Señales V: V-1 vehículo prioritario (luz azul; con señales acústicas especiales simultáneas), V-3 policía, V-7 distintivo de nacionalidad española (E; no necesario en la UE si la matrícula lo lleva), V-8 extranjera, V-9 servicio público (SP), V-10 transporte escolar, V-11 mercancías peligrosas (número de peligro arriba y materia abajo), V-12 ensayo, V-15 discapacidad, V-17 taxi libre (verde), V-18 taxímetro.",
   "Señales con el brazo: hacia la derecha = brazo derecho extendido horizontal con la palma hacia abajo, o brazo izquierdo doblado hacia arriba con la palma extendida; hacia la izquierda = brazo izquierdo extendido horizontal, palma hacia abajo; reducir velocidad = mover el brazo extendido de arriba abajo.",
   "V-2 vehículo obstáculo en la vía: luces amarillo auto visibles a 100 m; obligatoria para vehículos de servicio o que circulan a menos de 40 km/h (limpieza, conservación, agrícolas), transporte especial y piloto, acompañamiento de pruebas deportivas, columnas militares; en avería puede usarse con la de cruce y emergencia. V-4 limitación de velocidad (no puede superar la cifra), V-5 vehículo lento (no puede pasar de 40 km/h), V-6 vehículo largo (>12 m), V-13 conductor novel (L verde, menos de un año de permiso), V-14 aprendizaje (L azul \"prácticas\"; L roja licencia de aprendizaje), V-16 dispositivo de preseñalización de peligro: luz amarilla auto en la parte más alta del vehículo inmovilizado, visible 360°; desde el 1 de enero de 2026 solo vale la señal luminosa con geolocalización (los triángulos dejaron de valer). V-19 distintivo ITV (color según año), V-20 carga que sobresale (panel rayas rojas y blancas), V-21/22 carteles de acompañamiento de transporte especial / ciclistas, V-23 marcas reflectantes de mercancías, V-24 vehículo de auxilio en vía pública (preferencia de paso cuando actúa con señal acústica), V-25 distintivo ambiental (0 emisiones, ECO, C, B; en el ángulo inferior derecho del parabrisas), V-26 uso compartido, V-27 triángulo virtual (vehículos conectados a la DGT), señal de ángulo muerto (vehículos grandes: el 80 % de los fallecidos en ciudad en 2020 eran usuarios vulnerables)."
  ]
 },
 {
  "t": "Maniobras, parada y estacionamiento",
  "g": "comun",
  "res": [
   [
    "B",
    "man"
   ],
   [
    "B",
    "par"
   ]
  ],
  "pr": [
   [
    "B",
    "man"
   ],
   [
    "B",
    "par"
   ]
  ],
  "b": [
   "Toda maniobra se hace en este orden: retrovisor (observar), señal (avisar) y maniobra. Señalizar no te da prioridad.",
   "Si el intermitente y el brazo se contradicen, manda el brazo.",
   "Señales con el brazo: horizontal con la palma hacia abajo = izquierda o cambio de sentido. Doblado hacia arriba = derecha. Horizontal con la palma hacia atrás = marcha atrás. Moverlo arriba y abajo = voy a frenar.",
   "Claxon: para evitar un accidente, en un servicio de urgencia y en vías estrechas con muchas curvas. Para avisar de que adelantas, solo fuera de poblado; dentro se avisa con ráfagas.",
   "Incorporarse: cede el paso a los que ya circulan y señaliza siempre. Volver a moverte tras una detención no es incorporarse.",
   "Carril de aceleración: mira al principio si puedes entrar; si no, espera al principio. Luego acelera hasta tener la velocidad adecuada al final del carril.",
   "Deja salir al autobús de su parada señalizada dentro de poblado: muévete de carril, frena o para si hace falta.",
   "Se adelanta por la izquierda. Por la derecha solo: si el otro va a girar o parar a la izquierda, a los tranvías que van por el centro, y en poblado cuando hay varios carriles marcados en tu sentido.",
   "A bicis y ciclomotores: deja 1,5 m como mínimo y ocupa parte o todo el carril de al lado. Si hay más de un carril por sentido, cambia de carril por completo.",
   "Adelantar poniendo en peligro a ciclistas: 6 puntos. Adelantar con peligro o sin visibilidad: 4 puntos.",
   "Si te adelantan: pégate a la derecha y no aceleres. Si hay peligro, frena, salvo que el otro desista: entonces ayúdale a volver a su carril.",
   "Prohibido adelantar: curvas y cambios de rasante sin visibilidad, detrás de otro que ya adelanta y te tapa la vista, pasos a nivel, pasos de peatones, cruces con vías ciclistas y túneles con un solo carril por sentido.",
   "Aunque esté prohibido adelantar, puedes pasar a peatones, bicis, ciclomotores, animales y carros si van tan lentos que no hay peligro.",
   "Calzada de doble sentido con tres carriles de línea discontinua: se adelanta solo por el central.",
   "Girar a la derecha: pégate al borde derecho. Girar a la izquierda: en sentido único, al borde izquierdo; en doble sentido, a la línea central; con tres carriles, desde el central.",
   "Las bicis y ciclomotores, fuera de poblado y sin carril especial, giran a la izquierda esperando en el lado derecho.",
   "Cambio de sentido prohibido: sin visibilidad, en pasos a nivel, túneles, autopistas y autovías, pasos de peatones, y donde no se puede adelantar. Hacerlo mal: 3 puntos.",
   "Si al esperar para cambiar de sentido estorbas, sal de la calzada por la derecha y espera en el arcén.",
   "Marcha atrás: prohibida en general. Se permite para aparcar o incorporarte, con un máximo de 15 m y sin invadir un cruce. En autopista o autovía: prohibida, 4 puntos.",
   "Fuera de poblado se para en el lado derecho, fuera de la calzada y del arcén. En una calle de sentido único se puede a los dos lados.",
   "Al dejar el coche: motor apagado y freno de mano. Cuesta arriba, en primera; cuesta abajo, en marcha atrás; si es automático, en P.",
   "Prohibido estacionar (parar sí): carga y descarga, zona azul sin ticket, vados, aceras y doble fila.",
   "Parada peligrosa: si dejas menos de 3 m entre tu coche y el otro lado de la calzada o una línea continua.",
   "Avería: saca el coche de la calzada y del arcén si puedes, pon las luces de emergencia (y las de posición si hay poca luz) y la V-16.",
   "Un coche averiado solo lo puede remolcar una grúa.",
   "Parado en un túnel por un atasco: no te bajes, apaga el motor, luces de emergencia y de posición encendidas, y lejos del de delante.",
   "Incendio en un túnel: arrima el coche a la derecha, apaga el motor, deja las llaves puestas y las puertas sin bloquear, y sal en dirección contraria al fuego.",
   "Coche parado en un paso a nivel: primero saca a los ocupantes, luego intenta dejar el paso libre y avisa.",
   "Puertas: se sube y se baja por el lado más cercano al borde de la vía. No abras hasta que el coche esté parado del todo, ni sin mirar antes que no viene nadie, sobre todo motos y bicis."
  ],
  "a": [
   "Maniobras: variaciones sensibles de la posición en la calzada por decisión propia. Reglas antes de maniobrar: Retrovisor, Señalización, Maniobra (RSM) / PVO (posición, velocidad, observación). Básicas: incorporación, desplazamiento lateral, adelantamiento, parada y estacionamiento, cambio de dirección, cambio de sentido. NO son maniobras básicas: detenerse por la vía (semáforo, agente), seguir una curva o glorieta, marcha atrás (es complementaria).",
   "Incorporación (desde propiedad colindante, parado/estacionado, vía de acceso, zona de servicio): retrovisor y observación directa, señalizar, ceder el paso. Quien cede el paso no debe obligar a modificar bruscamente la trayectoria o velocidad de otros y debe mostrar con antelación que va a ceder. En poblado, los demás deben facilitar la incorporación de los autobuses desde una parada señalizada.",
   "Desplazamiento lateral: observar, señalizar con antelación (intermitente o brazo) y maniobrar de forma progresiva respetando la prioridad del que circula por el carril que se quiere ocupar.",
   "Adelantamiento: sobrepasar a un vehículo más lento en movimiento (si está parado es rebasamiento). Se adelanta por la izquierda; por la derecha si el que va delante ha indicado que gira a la izquierda o se para en ese lado, a tranvías que van por la zona central en vías de dos sentidos, y en poblado con al menos dos carriles por sentido delimitados. No es adelantamiento circular más rápido por un carril en caso de circulación saturada ni por los carriles de aceleración/deceleración.",
   "Antes de adelantar comprobar: que no vienen vehículos de frente, que el que va delante no ha señalizado su intención de adelantar o girar a la izquierda, que nadie detrás ha iniciado ya un adelantamiento a ti (tiene prioridad), que hay espacio para volver al carril derecho, y que la señalización no lo prohíbe. En caso de duda NO adelantar.",
   "Señalizar el desplazamiento lateral; fuera de poblado se puede avisar con claxon o ráfagas, en poblado solo ráfagas. El adelantado debe facilitar el adelantamiento.",
   "Durante: velocidad notoriamente superior; separación lateral proporcional a velocidad y anchura; mínimo 1,5 m al adelantar fuera de poblado a peatones, vehículos de 2 ruedas, tracción animal o animales. Para adelantar a ciclos o ciclomotores en vías interurbanas hay que ocupar parte o todo el carril contiguo o contrario guardando 1,5 m; si hay más de un carril por sentido es obligatorio el cambio completo de carril. Prohibido adelantar poniendo en peligro a ciclistas de frente. El conductor de una moto que adelanta a otro vehículo fuera de poblado debe dejar entre él y las partes más salientes un espacio no inferior a 1,5 m. Volver gradualmente al carril derecho señalizando. Se puede adelantar a varios vehículos si hay espacio. En calzadas con 2 o más carriles por sentido se puede seguir en el carril izquierdo si se va a seguir adelantando y no viene nadie más rápido.",
   "Cambio de dirección: observar, señalizar con antelación, colocarse: a la derecha, arrimado al borde derecho; a la izquierda, arrimado al eje en vías de doble sentido (al borde izquierdo en vías de sentido único), dejando a la izquierda el centro de la intersección; respetar el acondicionamiento (carril de espera, glorieta partida). Hay que detenerse para girar a la izquierda si no hay carril especial y viene alguien de frente.",
   "Cambio de sentido: no obstaculizar, señalizarlo con el intermitente izquierdo. Prohibido: donde esté prohibido adelantar (salvo señalización que lo permita), con R-304, en pasos a nivel, autopistas y autovías (salvo en lugares habilitados), túneles y pasos inferiores, intersecciones sin prioridad... y en curvas y cambios de rasante sin visibilidad.",
   "Marcha atrás: prohibida salvo que no se pueda seguir hacia delante, cambiar de dirección o de sentido; como maniobra complementaria (recorrido máximo 15 m, sin invadir un cruce de vías); advertida con la luz de marcha atrás o con el brazo extendido horizontalmente con la palma hacia atrás. Prohibida en autopistas y autovías.",
   "El adelantado debe ceñirse al borde derecho y no aumentar la velocidad ni dificultar el adelantamiento.",
   "Prohibido adelantar: donde lo indique la señalización (línea continua, R-305, R-306); sin visibilidad suficiente (curvas, cambios de rasante; salvo carriles delimitados sin invadir el sentido contrario); en intersecciones con vías ciclistas; en túneles, pasos inferiores y tramos con señal \"Túnel\" si solo hay un carril por sentido; en intersecciones y proximidades (salvo glorietas, vía con prioridad señalizada, adelantar por la derecha según norma, o a vehículos de 2 ruedas); en pasos de peatones señalizados; en pasos a nivel (salvo a vehículos de 2 ruedas). Excepcionalmente, donde está prohibido, se puede adelantar a peatones, animales, ciclos, ciclomotores y vehículos de tracción animal si no hay riesgo.",
   "Detención: inmovilización por emergencia o para cumplir un precepto (semáforo, señal). Parada: inmovilización voluntaria de menos de 2 minutos sin abandonar el vehículo. Estacionamiento: inmovilización voluntaria que no es detención ni parada. Al estacionar hay que tomar medidas para impedir su uso sin autorización.",
   "Prohibido parar: curvas y cambios de rasante de poca visibilidad, túneles y tramos \"Túnel\", pasos a nivel, pasos de peatones y ciclistas, sobre raíles de tranvía o cerca, zonas para personas con discapacidad y pasos de peatones, donde impida ver la señalización, carriles reservados, intersecciones (si dificulta el giro o en interurbanas sin visibilidad), autopistas y autovías (salvo zonas habilitadas), carriles bus o bici, paradas de transporte público. Prohibido estacionar: donde esté prohibido parar, zonas señalizadas, de carga y descarga, reservadas a discapacidad, aceras y zonas peatonales, delante de vados, en doble fila (se puede parar si no hay sitio en las proximidades), en zonas de horario limitado sin distintivo o excediendo el tiempo."
  ]
 },
 {
  "t": "Prioridad de paso",
  "g": "comun",
  "res": [
   [
    "B",
    "prio"
   ]
  ],
  "pr": [
   [
    "B",
    "prio"
   ]
  ],
  "b": [
   "Si hay señales, mandan las señales. Saltarse la prioridad, un STOP, un ceda o un semáforo en rojo: 4 puntos.",
   "Aunque tengas prioridad o el semáforo en verde, no entres en un cruce o un paso de peatones si te puedes quedar parado dentro.",
   "Ceder el paso: se nota desde lejos, bajando la velocidad poco a poco. El otro no tiene que frenar ni apartarse por tu culpa.",
   "Cruce sin señales: pasa antes el que viene por tu DERECHA.",
   "Plaza de circulación giratoria sin ser glorieta: la prioridad es como en cualquier otro cruce.",
   "Paso estrecho sin señales: pasa antes el que entró primero. Si hay duda, el que tiene más difícil maniobrar.",
   "Orden en un paso estrecho: especiales que exceden masas y dimensiones, conjuntos de vehículos, carros con animales, turismos con remolque ligero y autocaravanas, autobuses, camiones y furgones, turismos, especiales normales y cuatriciclos, vehículos de tres ruedas y, al final, motos, ciclomotores y bicis.",
   "Si son del mismo tipo: pasa el que tendría que ir más distancia marcha atrás. Si hay empate, el de más anchura, longitud o MMA.",
   "Cede a los peatones: en su paso, en aceras y zonas peatonales, al girar si están cruzando (aunque no haya paso), al cruzar el arcén si van por él, al bajar o subir del autobús en una parada y cuando van en grupo organizado.",
   "Cede a los animales: en cañadas señalizadas, al girar si están cruzando y en el arcén si van por él.",
   "Pasos a nivel: no entres con las barreras cerradas o en movimiento. Sin barreras ni semáforo, entra solo si estás seguro de que no viene nadie y de que no te vas a quedar parado.",
   "Vehículos prioritarios: policía, bomberos, ambulancias y protección civil en servicio urgente, con luz y sirena. Pueden ir solo con la luz si no hay peligro.",
   "Los prioritarios pueden saltarse límites y señales bajo su responsabilidad, pero obedecen siempre a los agentes.",
   "Cuando oigas uno: facilita el paso, apártate normalmente a la derecha y párate si hace falta.",
   "Coche particular con una urgencia: claxon a toques y luces de emergencia (o un pañuelo). Tiene que respetar las normas, sobre todo en los cruces."
  ],
  "a": [
   "Prioridad de paso: fases aproximación, posición de entrada, franqueo. STOP: detenerse siempre. Ceder el paso: no iniciar o continuar la marcha si obliga al que tiene prioridad a modificar bruscamente su trayectoria o velocidad. Aunque se tenga prioridad (verde) está prohibido entrar en una intersección, paso de peatones o de ciclistas si previsiblemente vas a quedar detenido obstruyendo.",
   "Intersecciones sin señalizar: prioridad para el que viene por la derecha, salvo: vehículos que circulan sobre raíles; los que están dentro de una glorieta; los que van por vía pavimentada frente a los de vía sin pavimentar; los que van por autopista o autovía frente a los que se incorporan. La P-2 no modifica la prioridad, solo recuerda estas normas. Glorietas: la prioridad la marca la señalización; sin ella, prioridad de la derecha (en la práctica la glorieta R-402 suele llevar ceda el paso a la entrada).",
   "Glorietas: prioridad para los que están dentro (salvo señalización); salir desde el carril derecho (salvo acondicionamiento), señalizando con el intermitente derecho.",
   "Peatones tienen prioridad: en pasos para peatones; zonas a 30 y calles residenciales; al subir o bajar de un autobús en la parada; en formación, filas escolares o comitivas; cuando el vehículo gira y los peatones cruzan la vía (aunque no haya paso); si transitan por el arcén y lo cruza un vehículo. Ciclistas tienen prioridad: en carril bici, por arcén, en grupo (si el primero ha iniciado el cruce o entrado en la glorieta), cuando el vehículo gira y hay ciclistas cerca. Animales: en cañadas señalizadas, por el arcén cuando lo cruza un vehículo, cuando el vehículo gira y cruzan.",
   "Vehículos prioritarios (policía, extinción de incendios, protección civil y salvamento, asistencia sanitaria): prioridad si van en servicio urgente con señal luminosa y acústica; pueden no cumplir algunas normas salvo las órdenes de los agentes. También prioritarios los de mantenimiento de la vía y las grúas que van a auxiliar.",
   "Tramos estrechos: lo que diga la señalización (R-5/R-6); si no, pasa el que entró primero; en duda, orden de preferencia (el de menor preferencia da marcha atrás): 1 especiales que exceden masas/dimensiones, 2 conjuntos de vehículos, 3 tracción animal, 4 turismos con remolque >750 kg y autocaravanas, 5 autobuses, 6 camiones, tractocamiones y furgones, 7 turismos y derivados, 8 especiales que no exceden, 9 vehículos de 3 ruedas, motos con sidecar y ciclomotores de 3 ruedas, 10 motos sin sidecar, ciclomotores de 2 ruedas y bicicletas. Si son del mismo tipo, retrocede el que tenga que recorrer más distancia marcha atrás; si es igual, el de más anchura/longitud/MMA. En pendiente >7 % tiene preferencia el que sube, salvo que el que baja pueda llegar antes a un apartadero. En obras: indicaciones del personal con paleta (R-2 STOP = prohibido; R-400c = paso permitido)."
  ]
 },
 {
  "t": "Alcohol, drogas, fatiga y distracciones",
  "g": "comun",
  "res": [
   [
    "B",
    "alc"
   ]
  ],
  "pr": [
   [
    "B",
    "alc"
   ]
  ],
  "b": [
   "Tiempo de reacción: desde que percibes algo hasta que respondes. Lo normal es 0,75 segundos, pero sube con la edad, la fatiga, el sueño, los medicamentos, el alcohol y las drogas.",
   "Cuatro de cada diez accidentes se deben a distracciones. Suelen ser en carretera, de día y yendo acompañado.",
   "Móvil: solo con manos libres y mejor menos de un minuto. A partir de minuto y medio dejas de ver el 40 % de las señales.",
   "Móvil en la mano: 6 puntos. Auriculares, o tocar el navegador: 3 puntos.",
   "El GPS se programa antes de salir. Se coloca donde no tape la vista ni estorbe al airbag.",
   "Los fumadores tienen el doble de accidentes que los no fumadores.",
   "El sueño aparece más de madrugada, en vías monótonas y después de comer mucho. El café lo quita solo un rato y luego vuelve con más fuerza (efecto rebote).",
   "Fatiga: está relacionada con entre el 20 y el 30 % de los accidentes. Se nota en picor de ojos, parpadeo, dolor de cabeza y cambios continuos de postura.",
   "Temperatura ideal dentro del coche: entre 20 y 23 grados.",
   "Alergia: ventanillas cerradas, coche limpio, gafas de sol y aire acondicionado flojo.",
   "El estrés te vuelve más agresivo y competitivo. La depresión aumenta las distracciones, el sueño y la inseguridad.",
   "Conductores menores de edad: 0,0. La única tasa segura es 0,0.",
   "El pico de alcohol llega entre 30 y 90 minutos después de beber.",
   "La tasa es más alta en personas delgadas, en general en las mujeres, con el estómago vacío, si se bebe rápido y con bebidas destiladas, calientes o con gas.",
   "Durmiendo, el alcohol se elimina más despacio.",
   "DELITO: más de 1,2 g/l en sangre o 0,60 mg/l en aire.",
   "Drogas: prohibido conducir con cualquier presencia en el organismo. 6 puntos. Están en torno al 10 % de los accidentes más graves.",
   "Cannabis: da sueño y altera el tiempo y el espacio. Cocaína: agresividad y exceso de confianza. Anfetaminas: quitan la sensación de cansancio y de sueño.",
   "LSD: alucinaciones que duran hasta 10 o 12 horas. El éxtasis y el LSD pueden reaparecer horas después (flashbacks).",
   "Deben hacerse la prueba: cualquier usuario implicado en un accidente, quien comete una infracción, quien tiene síntomas y quien pase por un control preventivo. Negarse: 6 puntos.",
   "Alcohol: se sopla dos veces, con al menos 10 minutos entre las dos. Drogas: prueba de saliva, que dice si hay pero no cuánta.",
   "Puedes pedir un análisis de sangre para contrastar. Si sale positivo, lo pagas tú.",
   "Si das positivo o te niegas, pueden inmovilizar el coche, salvo que otra persona se haga cargo en el caso del positivo.",
   "El vehículo influye poco en los accidentes (entre un 4 y un 13 %, sobre todo por mal mantenimiento). Lo que más cuenta es el factor humano.",
   "Las distracciones son el riesgo que más ha crecido: están detrás de uno de cada tres accidentes mortales, sobre todo en jóvenes de 18 a 25 años. Usar el móvil en la mano: 6 puntos y 200 €, también parado en un semáforo."
  ],
  "a": [
   "La moto exige más preparación física y psíquica. Factores que afectan al estado psicofísico: distracciones, fatiga y somnolencia, enfermedades y medicamentos, alcohol y drogas. Aumentan el tiempo de reacción.",
   "Distracciones: perfil del accidente: jóvenes 18-25 y mayores de 70; un conductor acompañado tiene más probabilidad de accidente que solo (sobre todo jóvenes); en verano, trayectos de ocio, fines de semana y de día; más en carretera, especialmente autopista y autovía.",
   "Causas externas: carreteras muy familiares, baja luminosidad, señales escondidas, tráfico muy complejo. Del conductor: fatiga y sueño, estrés, edad avanzada, alcohol y drogas, personalidad, conductas interferentes.",
   "Conductas interferentes: móvil, buscar el móvil, consultar mapas o carteles, manipular GPS o radio, fumar, conversar por intercomunicador.",
   "Móvil: la atención baja un 40 % a partir del minuto y medio de conversación; se deja de percibir hasta el 50 % de las señales; la velocidad baja un 10-12 % y hay desviaciones de trayectoria; se pierde la noción del tiempo. Marcar o mandar un SMS: 5-10 segundos; a 120 km/h son 170-330 m sin control visual. Si la llamada es urgente: parar fuera de la calzada. GPS: programar antes de salir.",
   "Sueño: causa directa o indirecta del 15-30 % de los accidentes. Aumenta el tiempo de reacción (alcances), las distracciones y el riesgo aceptado. Microsueños: segundos dormido.",
   "Horas de mayor riesgo: 03:00-05:00 y 14:00-16:00. Hay que dormir 7-9 horas; un déficit de 1-2 h varias noches da fuerte somnolencia. Monotonía (autopistas de noche, poco tráfico) favorece el sueño. Mejor remedio: parar e inmovilizar el vehículo y descansar.",
   "Café o bebidas energéticas retrasan el sueño a corto plazo pero luego vuelve con más fuerza (efecto rebote). Alcohol y medicamentos (antihistamínicos, antidepresivos, ansiolíticos, para el insomnio) y comidas copiosas favorecen la somnolencia. Trastornos: insomnio, narcolepsia.",
   "Fatiga: genera somnolencia; altera sensaciones (visión borrosa, menor sensibilidad auditiva, reacciones bruscas, dolores de nuca y espalda) y disminuye la atención.",
   "Si estás cansado, para: 20-30 min de sueño pueden bastar. Descansar al menos 20-30 min cada 2 horas (o cada 200 km); más a menudo con mal tiempo o si eres novel. Factores de fatiga: meteorología adversa, noche, mucho tráfico, vías en mal estado; muchos km sin descanso, conducir ya fatigado, cambiar hábitos (vacaciones), ser novel, posturas inadecuadas, velocidad elevada mucho tiempo; vehículo en mal estado, poco ergonómico, mala ventilación. Temperatura ideal 20-23 °C.",
   "Calor: aumenta tiempo de reacción, somnolencia e irritabilidad; disminuye reflejos y atención. Conducir a más de 35 °C es similar a una alcoholemia de 0,5-0,8 g/l. Ropa clara, beber mucho líquido (nunca alcohol), evitar horas calurosas, abrir ventilación.",
   "Enfermedades y medicamentos: los medicamentos causan un 10 % de los accidentes; en España el 17 % de conductores son consumidores crónicos. Depresión: más distracciones, más inseguridad y errores, somnolencia y fatiga, irritabilidad → pedir ayuda profesional. Alergias: estornudos (al estornudar se cierran los ojos ~1 s; a 90 km/h son 25 m sin ver; 5 estornudos = 125 m), ojos llorosos, fatiga; conducir con visera bajada y gafas de sol, no automedicarse (antihistamínicos dan somnolencia). Estrés: agresividad, conductas de riesgo, decisiones erróneas; no automedicarse; conducir como válvula de escape es muy peligroso.",
   "Enfermedad crónica: conocerla, reconocer síntomas, evitar situaciones de crisis, no mezclar medicamentos sin control médico, consultar siempre al médico o farmacéutico, no alcohol durante la medicación.",
   "Medicamentos que afectan: analgésicos, antitusivos (derivados del opio), antihistamínicos (algunos sin receta; los de primera generación producen efectos como 0,5-0,8 g/l), ansiolíticos (aumentan el tiempo de reacción, visión borrosa), antidepresivos (somnolencia, cansancio, mareos), neurolépticos/antipsicóticos, barbitúricos (relajación, sueño), psicoestimulantes (efecto activador, impulsividad, efecto rebote de somnolencia). Leer el prospecto; pictograma de un coche en triángulo rojo = afecta a la conducción. No tomar con café o té. Con alcohol se amplifican los efectos.",
   "Alcohol: psicodepresor del SNC (al principio desinhibe). De cada 100 accidentes, entre 30 y 50 están causados directa o indirectamente por el alcohol. Riesgo: 0,3-0,5 g/l ×2; 0,5-0,8 ×5; 0,8-1,5 ×9; 1,5-2,5 ×20; más de 3 ×40.",
   "Efectos: asume más riesgos (falsa seguridad), más infracciones, más impulsivo; se distrae y fatiga antes; percibe peor señales y distancias, más sensible a deslumbramientos, efecto \"visión túnel\"; peor coordinación; más tiempo de reacción y decisiones erróneas.",
   "Alcoholemia: cantidad de alcohol en sangre. Tasa: g/l en sangre o mg/l en aire espirado. Factores: cantidad y graduación, peso (más peso tarda más), hora (de noche se metaboliza más despacio), tiempo desde la ingesta (medible a los 5 min; se eliminan 0,12-0,20 g/l por hora; tasa máxima a los 30-90 min de la última copa), rapidez, sexo (los hombres tardan más en emborracharse), estómago vacío (pasa antes), edad (menores de 18 y mayores de 65 más sensibles), fatiga y estrés. Fermentadas (5-15 %) se absorben más lento que destiladas (25-45 %); calientes y gaseosas pasan antes.",
   "Tasas máximas: general 0,5 g/l sangre / 0,25 mg/l aire (también bicicletas). Profesionales (mercancías >3.500 kg, viajeros >9 plazas, servicio público, escolar, menores, mercancías peligrosas, urgencias, transportes especiales) y noveles (2 primeros años): 0,3 g/l / 0,15 mg/l.",
   "Obligados a la prueba: todos los conductores (incluidos bicis y VMP), los denunciados, con síntomas, en controles preventivos, y los usuarios implicados en un accidente. Si da positivo o hay síntomas: segunda prueba con al menos 10 minutos entre ambas (sin fumar ni beber). Se puede contrastar con análisis de sangre u orina (lo paga el interesado; se devuelve si da negativo). No hay ningún método para engañar al etilómetro. Se puede inmovilizar el vehículo.",
   "Sanción: superar la tasa = 500 € y 4 o 6 puntos; 1.000 € si duplica la tasa o reincide en un año.",
   "Drogas: prohibido conducir con presencia de drogas en el organismo (salvo medicamentos prescritos si se está en condiciones). Un 10 % de los accidentes más graves se relacionan con drogas ilegales. Más consumidas: cocaína, cannabis, anfetaminas, éxtasis, LSD. Anfetaminas: impaciencia, violencia, movilidad limitada, ocultan la fatiga (efecto rebote). Cocaína: agresividad, competitividad, más infracciones, menos concentración. Cannabis: altera percepción, menos atención, más tiempo de reacción, fuerte somnolencia. LSD: distorsiones y alucinaciones hasta 10-12 horas, flashbacks. Éxtasis: ilusiones ópticas, sensibilidad a la luz (deslumbramiento), visión borrosa.",
   "Prueba de drogas: test de saliva con dispositivo autorizado y análisis de una segunda muestra salival. Contraste con análisis de sangre (lo paga el interesado si da positivo). Positivo: 1.000 € y 6 puntos; inmovilización. Aunque dé negativo, con síntomas evidentes los agentes los comunican al juzgado."
  ]
 },
 {
  "t": "Seguridad activa y pasiva",
  "g": "comun",
  "res": [
   [
    "B",
    "pas"
   ]
  ],
  "pr": [
   [
    "B",
    "pas"
   ]
  ],
  "b": [
   "Asiento: las piernas un poco flexionadas al pisar los pedales, y ver bien por encima del volante. Respaldo: los brazos un poco flexionados.",
   "Manos en el volante: posición de las \"tres menos cuarto\" o las \"dos menos diez\", por fuera y sin cruzarlas.",
   "Retrovisores: el interior y el exterior izquierdo son obligatorios. El derecho es obligatorio si por el interior no se ve. Se ajustan con el coche parado.",
   "Láminas o cortinillas en los cristales traseros: solo si llevas los dos retrovisores exteriores.",
   "Seguridad ACTIVA: evita el accidente (luces, neumáticos, frenos, suspensión, dirección, ABS, ESP). Seguridad PASIVA: reduce las consecuencias (carrocería, cinturón, reposacabezas, airbag, sillitas).",
   "El mal estado de los neumáticos es la principal causa de accidente por fallo mecánico.",
   "Neumáticos: dibujo mínimo de 1,6 mm. Se recomienda cambiarlos a los 5 años aunque no estén gastados.",
   "Neumático 225/40 ZR 18 92: 225 mm de ancho, perfil del 40 %, Z velocidad máxima, R radial, 18 pulgadas de llanta, 92 índice de carga. 1307 = semana 13 de 2007.",
   "Los neumáticos radiales dan más confort y agarre y gastan menos. Los que van sin cámara son más seguros: no revientan al pinchar.",
   "Freno de servicio: con el pie, en las cuatro ruedas. Freno de socorro: en dos ruedas como mínimo. Freno de estacionamiento: normalmente en las traseras.",
   "Freno de disco: suave, progresivo y se calienta poco. Tambor: más brusco y se calienta más.",
   "Freno motor: al soltar el acelerador, el motor retiene el coche. Retiene más cuanto más corta es la marcha. Úsalo en bajadas largas.",
   "Frenada de emergencia CON ABS: pisa a fondo hasta parar; si el pedal tiembla, es normal. SIN ABS: pisa fuerte y afloja poco a poco si se bloquean las ruedas.",
   "Amortiguadores malos: menos estabilidad en curva, más distancia de frenado y neumáticos gastados de forma irregular.",
   "Siglas: ABS evita que se bloqueen las ruedas. ESP mantiene la trayectoria. ASR evita que patinen al arrancar. BAS aumenta la presión de frenado.",
   "Subviraje: el coche abre la curva. Sobreviraje: la cierra.",
   "ADAS obligatorios en coches nuevos desde julio de 2024: ISA (avisa del límite de velocidad), DDR (fatiga), ESS (luces que parpadean al frenar de golpe), RCTA (tráfico cruzado al salir marcha atrás), LDW (cambio involuntario de carril), aviso de cinturón, preinstalación de alcoholímetro y caja negra (EDR).",
   "Otros ADAS: BSM vigila los ángulos muertos. AEB frena solo. LKA te devuelve al carril. TSR lee las señales. Hill Holder evita que el coche se vaya hacia atrás en cuesta.",
   "LDW solo avisa; LKA además mueve la dirección. Si pones el intermitente, no actúan.",
   "La caja negra guarda los 30 segundos antes del accidente y los 5 de después.",
   "El cinturón reduce casi a la mitad la probabilidad de morir. Es obligatorio en todas las vías, delante y detrás. No llevarlo o llevarlo mal: 4 puntos.",
   "No usan cinturón: cualquiera al hacer marcha atrás o estacionar, y quien tenga un certificado médico. Solo en poblado: taxistas de servicio, repartidores con paradas seguidas, urgencias y el profesor de autoescuela.",
   "Colocación del cinturón: por la clavícula y el centro del pecho, y por la cadera. Bien ceñido, sin pinzas ni abrigos. Las embarazadas también lo llevan.",
   "Efecto submarino: el cuerpo se desliza por debajo del cinturón. Se evita llevándolo ajustado y sin poner nada sobre el asiento.",
   "Reposacabezas: la parte de arriba entre la parte alta de la cabeza y los ojos, a 4 cm o menos. Evita lesiones de cuello en los alcances.",
   "Airbag: no sirve sin cinturón. Deja entre 10 y 25 cm entre el volante y tú.",
   "Menores de 1,35 m o menos: en los asientos traseros y con sillita (SRI).",
   "Pueden ir delante, con sillita: si el coche no tiene asientos traseros, si ya están ocupados por otros niños con sillita, o si no caben todas detrás.",
   "Sillita delante mirando hacia atrás: hay que desconectar el airbag.",
   "i-Size (R129): la sillita se elige por la altura y el niño va en sentido contrario a la marcha hasta los 15 meses. ISOFIX es el anclaje.",
   "Conducción preventiva: visión, anticipación y control del espacio. Mira hasta donde estarás dentro de 20 segundos.",
   "Espejos: cada 5 a 10 segundos en ciudad o con tráfico denso, y cada 10 a 15 segundos en autopista o sin tráfico.",
   "Distancia con el de delante: mínimo 2 segundos en ciudad y 3 en carretera. Añade segundos si llueve o hay poca visibilidad. Al detenerte en un atasco, deja 2 o 3 metros.",
   "La mayoría de los ADAS se pueden desconectar a mano. La caja negra (EDR), que guarda los datos de un choque, no se puede desconectar. El ISA no frena: avisa o quita potencia al motor.",
   "Más ayudas: alerta de tráfico cruzado (RCTA), que al salir marcha atrás avisa de lo que viene por los lados (hasta unos 30 m); aviso de salida del vehículo, que avisa si vas a abrir la puerta y se acerca una bici; eCall, que llama solo al 112 si saltan los airbags o pulsas SOS. Los vehículos profesionales y de transporte público llevan alcoholímetro antiarranque."
  ],
  "a": []
 },
 {
  "t": "Pasajeros, carga, grupo y remolque",
  "g": "comun",
  "res": [
   [
    "A1",
    "pasaj"
   ]
  ],
  "pr": [
   [
    "A1",
    "pasaj"
   ]
  ],
  "b": [
   "No puedes llevar más personas que plazas autorizadas ni pasar de la MMA del vehículo.",
   "Los pasajeros y la carga no pueden estorbar los movimientos ni la visión del conductor. Los niños nunca van en brazos y los animales van sujetos.",
   "En moto o ciclomotor cabe un pasajero si consta en el permiso de circulación: mayor de 12 años, o mayor de 7 si conduce su padre, madre, tutor o un adulto autorizado. Va detrás, a horcajadas, con los pies en los reposapiés y con casco.",
   "En bici, un adulto puede llevar a un menor de hasta 7 años en un asiento homologado y con casco.",
   "La carga empeora la estabilidad y la aceleración y aumenta el consumo y la distancia de frenado.",
   "La carga no puede pasar de la MMA, arrastrar, caerse, hacer ruido o polvo, ni tapar las luces, la matrícula o las señales.",
   "En un turismo, los bultos van en el maletero. Si no caben, en portamaletas, remolque pequeño o baca, con la menor altura posible.",
   "Motos, ciclomotores y bicis pueden llevar un remolque de hasta el 50 % de su masa en vacío: solo de día y con buena visibilidad, un 10 % más despacio y sin personas dentro.",
   "Medidas máximas con la carga: 2,55 m de ancho, 4 m de alto y 12 m de largo.",
   "En un turismo la carga solo puede sobresalir por detrás: un 10 % de la longitud del vehículo, o un 15 % si es indivisible.",
   "Vehículos solo para mercancías con cargas indivisibles (vigas, tubos): si miden más de 5 m, 2 m por delante y 3 m por detrás. Si miden 5 m o menos, un tercio de su longitud por cada extremo. A los lados, 0,40 m como máximo.",
   "Vehículos de menos de 1 m de ancho (motos): 0,50 m a cada lado del eje, 0,25 m por detrás y nada por delante.",
   "Carga que sobresale por detrás: panel V-20 (rayas rojas y blancas) y, de noche, también luz roja. Por delante, de noche, luz blanca.",
   "Si la carga ocupa todo el ancho por detrás, se ponen dos paneles V-20 formando una V invertida.",
   "Cargar y descargar: fuera de la vía. Si no se puede, por el lado más cercano al borde, sin molestar y sin dejar nada en la calzada, el arcén o la acera."
  ],
  "a": [
   "Carga: bien colocada y sujeta (no superar la MMA). Portaequipajes trasero: demasiado peso detrás hace bascular la moto y la luz deslumbra. Maletas laterales: repartir el mismo peso. Bolsa sobre el depósito: sitio más adecuado para objetos pesados. Remolque. Si hay demasiada carga en un lado o está suelta, aumenta la distancia de frenado y en una frenada fuerte puedes no mantener la trayectoria. La carga no debe sobresalir de la proyección en planta del vehículo (salvo excepciones).",
   "Pasajero: altera la posición del conductor (incomodidad) y en la frenada el pasajero empuja. Más peso → más agarre en la rueda trasera y más difícil bloquearla. Sube primero el conductor y quita el apoyo; el pasajero sube por el lado más cómodo; al bajar, baja primero el pasajero. Prohibido llevar menores de 12 años en moto o sidecar en cualquier vía; excepcionalmente mayores de 7 años si el conductor es su padre, madre, tutor o persona mayor autorizada y ambos llevan casco homologado. El pasajero debe ir con postura relajada, agarrarse a las asas o al conductor, no usar al conductor como tope al frenar, imitar los movimientos del conductor en las curvas (no intentar levantar la moto). En una detención: pies en los apoyapiés y sujeto. Conductor con pasajero: ajustar suspensión, presión (según fabricante), regular la luz de cruce, frenar con antelación, acelerar y frenar suavemente, sin sobresaltos; iniciar la marcha en pendiente requiere pericia.",
   "Conducción en grupo: se hace por diversión (no competición). No confundir con pelotón: prohibido circular en grupo como los pelotones ciclistas. Anteponer la seguridad a la pertenencia al grupo. Si es numeroso, dividirlo en subgrupos.",
   "En grupo: ritmo colectivo (ni muy rápido ni muy lento); cada uno decide su ritmo sin ir forzado; la moto de menor cilindrada delante. Cada integrante es responsable como conductor. Mantener las distancias de seguridad frontales y laterales (no circular en paralelo ni en el mismo carril). Debe haber un líder que marque la pauta e informe de peligros con brazos o piernas; detrás del guía los de menos experiencia; un integrante que cierre el grupo. El que abre y el que cierra, con prenda reflectante. Si alguien se queda descolgado, no hacer maniobras peligrosas para alcanzarlo (el grupo esperará).",
   "Sidecar: requiere dominio y experiencia. Centro de gravedad junto a la moto. El sidecar pesa 35-60 kg más el maletero (~50 l). Con 2 personas, el pasajero y el equipaje van en el sidecar (si va vacío hay gran riesgo de vuelco en curvas a la derecha). Con 3 personas (si lo permite el permiso de circulación), el de más peso y el equipaje en el sidecar. Frenar antes de la curva (puede volcar). No es posible contramanillar; se gira el manillar hacia el giro e inclinar el cuerpo. Curvas a la derecha más peligrosas (vuelco). El sidecar va en el lado derecho (en España) y lleva luces de posición y freno. Practicar en circuito cerrado.",
   "Remolque en moto: posible si se cumplen las condiciones: el remolque no debe superar el 50 % de la tara del vehículo tractor; circular de día (o buena visibilidad); velocidad reducida en un 10 % respecto a la genérica. No se pueden transportar personas en el remolque."
  ]
 },
 {
  "t": "Conducción segura y mal tiempo",
  "g": "comun",
  "res": [
   [
    "A1",
    "adv"
   ]
  ],
  "pr": [
   [
    "A1",
    "adv"
   ]
  ],
  "b": [
   "La conducción eficiente ahorra entre un 10 y un 25 % de combustible.",
   "Para gastar menos: marchas largas a pocas vueltas, anticípate y mantén la velocidad, reduce con la marcha metida (al soltar el acelerador no gasta), apaga el motor si vas a estar parado más de un minuto, lleva bien la presión de los neumáticos y quita la baca o el cofre si no los usas.",
   "Arranca sin pisar el acelerador. Con gasolina sal enseguida; con diésel espera unos segundos.",
   "Usa la primera lo mínimo: cambia a segunda a los 2 segundos o 6 metros. Tercera desde 30 km/h, cuarta desde 40 y quinta desde 50 o 60.",
   "Cambia de marcha entre 2.000 y 2.500 rpm en gasolina y entre 1.500 y 2.000 en diésel. Ve con la marcha más larga posible.",
   "Si sueltas el acelerador con una marcha metida, el consumo es cero. Bajar en punto muerto gasta más y es peligroso.",
   "Si vas a estar parado más de 60 segundos, apaga el motor.",
   "Gastan más: la baca aunque vaya vacía, las ventanillas bajadas, el aire acondicionado, el peso y el mal mantenimiento.",
   "Distintivo ambiental: 0 emisiones, ECO, C y B, del que menos contamina al que más. Los más viejos no tienen. Ponerlo es voluntario, salvo que lo pida la norma del municipio.",
   "Entrar en una zona de bajas emisiones sin poder es infracción grave.",
   "Con sol de frente: gafas de sol. Si te deslumbran, baja la velocidad poco a poco sin cambiar de trayectoria.",
   "Lluvia: las primeras gotas son las más peligrosas y la distancia de frenado se puede duplicar. Después de pasar un charco grande, prueba los frenos.",
   "Aquaplaning: el neumático no puede echar el agua y pierdes el agarre. Pasa a velocidad alta o con neumáticos gastados.",
   "Niebla: luces encendidas, más distancia, velocidad según lo que ves, y no adelantes.",
   "Viento lateral: baja la velocidad y sujeta firme el volante. Cuidado al adelantar a un camión o al salir de un túnel.",
   "Nieve: arranca en segunda o tercera, baja las cuestas con marcha corta, sin movimientos bruscos y con el freno motor. Con nieve blanda, sigue las huellas de otros.",
   "Hielo: la dirección se queda muy ligera y la distancia de frenado se multiplica hasta por 10. Aparece más a primera hora, en sombra y en puentes.",
   "Cadenas: al menos en una rueda motriz de cada lado. Sirven también los neumáticos especiales con la marca M+S, MS o M&S.",
   "Si derrapa el eje trasero: no frenes y gira el volante hacia el lado al que se va la parte de atrás. En un coche de tracción, además, acelera suave.",
   "La fuerza centrífuga te saca hacia fuera de la curva. Aumenta con la velocidad, el peso y lo cerrada que sea la curva.",
   "Curvas: frena antes de entrar, gira suave y acelera poco a poco hasta la salida.",
   "La causa principal de los accidentes es el factor humano. Hay más en rectas que en curvas, y las carreteras convencionales son más peligrosas que las autopistas."
  ],
  "a": [
   "Los accidentes de tráfico son una de las principales causas de mortalidad; el grupo de más riesgo son los de 29 a 39 años. La mayoría son evitables. La OMS lo considera un problema de primer orden mundial. Los \"pequeños gestos\" (móvil, unas copas, mantenimiento deficiente) acumulan riesgo.",
   "Costes: humanos (vidas, sufrimiento psíquico y físico de heridos y familiares), sanitarios (auxilio, asistencia, tratamiento), materiales (daños a vehículos, carga, vía, entorno, medio ambiente), administrativos (policía, bomberos, abogados, seguros) y económicos (pérdida de capacidad productiva, adaptaciones de vivienda, ayudas técnicas).",
   "Causas: factor humano entre el 70 y el 90 %; factor vía y entorno entre el 10 y el 35 %; factor vehículo entre el 4 y el 13 %. Influyen en las decisiones: estado psicofísico (fatiga, sueño, enfermedad, alcohol, drogas, medicamentos), distracciones, conocimiento, predisposición a percibir riesgos, velocidad y distancia (más velocidad y menos distancia = menos tiempo para decidir).",
   "Infracciones de motoristas que más accidentes causan: falta de atención (distracciones), giros y cambios de carril indebidos, desobedecer señales verticales, no respetar semáforos (de las de consecuencias más graves), no ceder el paso, adelantamientos prohibidos. De los turistas: no respetar la prioridad, invadir el sentido contrario, falta de atención.",
   "Tipos de accidente: en solitario (1 vehículo; causa habitual la distracción; el más común es la salida de vía y es el que más fallecidos causa en moto); colisión frontal o frontolateral entre 2 vehículos (sentidos opuestos o perpendiculares); colisión trasera o alcance; múltiple; atropello. La mayoría de siniestros de moto son colisiones entre 2 vehículos, seguidas de los accidentes en solitario. La moto es potencialmente peligrosa por mortalidad por nº de vehículos y km.",
   "Dónde: la mayoría de heridos y fallecidos en vías interurbanas; más accidentes en rectas que en curvas; dentro de las curvas, en las de visibilidad reducida. Autovías y autopistas son más seguras que las convencionales. Cuándo: periodos vacacionales (Semana Santa, Navidad, verano), fines de semana y festivos, horas de madrugada; entre semana, en horas de entrada y salida del trabajo (accidentes in itinere, sobre todo por la tarde al acabar la jornada).",
   "Lesiones: directas (contra vehículos, obstáculos, suelo), indirectas (por aceleración y deceleración bruscas: los órganos sufren desgarro), mixtas (lo más común en motoristas). En caso de caída, soltar la moto (más masa del conjunto = más metros deslizando y más riesgo de atropello); deslizarse por el suelo hasta detenerse mejor que rodar. Lesiones habituales en moto de gran cilindrada: cabeza (fracturas; menos en la cara si el casco es integral), columna (hiperflexión e hiperextensión), tórax, cadera, abdomen (bazo, hígado, riñones), miembros inferiores (fémur, tibia y peroné; las más frecuentes) y superiores (clavícula, húmero, radio, escafoides).",
   "Conducción preventiva y segura: reconocer y evitar factores de riesgo (estado psicofísico adecuado, normas, mantenimiento), técnicas de conducción preventiva, equipamiento de protección. Un motorista tendrá un accidente casi garantizado si no conoce las normas o no las respeta, no usa el equipamiento o no mantiene el vehículo.",
   "Factores de riesgo de la moto: menor tamaño (menos visible: circular siempre con luz de cruce de día y de noche y prenda reflectante; un solo faro = menos visibilidad de noche); estabilidad (2 ruedas: cualquier problema puede provocar una caída); sin carrocería (impactos y climatología).",
   "Factores de riesgo de la vía: pérdida de adherencia por marcas viales (pintura deslizante, sobre todo en pasos de peatones: pasarlas sin acelerar ni frenar bruscamente, moto vertical y lo más perpendicular posible), arenilla o grava; barreras de protección semirrígidas (duplican el riesgo de accidente mortal por salida de vía; presentes en el 20 % de los accidentes mortales de motoristas; se instalan protecciones para que no actúen como cuchilla); manchas de aceite (gasolineras, garajes: frenar con antelación, pasar despacio y vertical); marcas viales y tapas mojadas en invierno con lluvia (sujetar firme el manillar, velocidad moderada y atravesarlas lo más recto posible).",
   "En vía urbana: peatones (anticípate; personas mayores son más propensas a verse implicadas), zigzagueo entre vehículos (evitarlo), intersecciones (atención a la señalización; no cruzar hasta estar seguro), tapas de alcantarilla y baches (si es grande y no se puede evitar, reducir velocidad y pasar con la moto vertical).",
   "Condiciones meteorológicas adversas: suponen riesgo y fatiga extra. Planificar (adelantar o posponer el viaje); consultar el estado de las carreteras (www.dgt.es). Ver y ser visto: alumbrado correspondiente, antiniebla si se dispone, casco de colores llamativos y retrorreflectantes, vehículo limpio. Velocidad que permita detenerse dentro de la zona de visión. Atención a indicios (hielo, charcos, placas de viento). Aumentar la separación frontal.",
   "Lluvia: lo más peligroso es al comenzar a caer las primeras gotas (película de barrillo muy deslizante). Paso de seco a mojado = cambio repentino de adherencia; los neumáticos se enfrían. Aquaplaning: el neumático no evacua el agua y pierde contacto (mayor riesgo a más velocidad); si llueve mucho reduce la velocidad. Ropa impermeable. Secar los frenos accionándolos suavemente. Evitar las marcas viales (más deslizantes). Con lluvia torrencial, parar en un lugar resguardado fuera de la calzada con las luces de posición encendidas.",
   "Nieve y hielo: los primeros copos son tan peligrosos como las primeras gotas de lluvia. Con barro o nieve, usar la marcha más alta posible, sin acelerones ni frenazos; en pendiente ascendente con nieve, también marcha larga y evitar cambios. Controlar una moto sobre hielo es casi imposible: evitar las placas de hielo (sin invadir sentido contrario, arcenes ni zonas peatonales). Si te sorprende el frío, reducir notablemente la velocidad. La adherencia mejora con neumáticos especiales o cadenas. Hielo más probable en zonas sombrías, puentes, pasos inferiores; con temperatura bajo cero o pocos grados sobre cero; de noche.",
   "Niebla: reduce la visibilidad y moja la calzada (más deslizante que con lluvia aunque no haya charcos). Reducir velocidad, guiarse por las marcas viales, evitar adelantamientos y maniobras arriesgadas, aumentar la separación frontal. Si no se puede seguir con seguridad, parar fuera de la calzada con luces de posición. No usar la luz de carretera (se refleja y deslumbra).",
   "Viento: el lateral (transversal) y racheado es el más peligroso para las motos; especialmente al adelantar a vehículos voluminosos (camiones, autobuses). Longitudinal (a favor o en contra) desestabiliza poco. Con viento lateral: reducir velocidad, elevar la atención, aumentar la distancia frontal y lateral, sujetar el manillar con firmeza (sin rigidez). Las mangas de viento indican dirección e intensidad. Señal de peligro de viento transversal.",
   "Conducción nocturna: ver y ser visto. De noche la agudeza visual se reduce un 70 % y la percepción de profundidad es 7 veces menor. Reducir la velocidad según la zona iluminada. El adelantamiento es más peligroso (visibilidad limitada y deslumbramiento). A los demás les cuesta identificar una moto (en ciudad puede quedar oculta entre luces).",
   "Deslumbramientos: si es por las luces largas de otro vehículo, no responder con las tuyas (puedes dar ráfagas para avisar). Si te deslumbran: reducir la velocidad, mirar hacia la derecha (borde de la calzada) y guiarse por la línea; el deslumbramiento puede durar hasta 60 s; si persiste, inmovilizar el vehículo. En curvas a la izquierda extremar la precaución (te pueden deslumbrar); en curvas a la derecha no retrases el cambio a cruce. De día, el sol de frente al amanecer o atardecer deslumbra y da somnolencia: gafas de sol o visera tintada. La visera sucia o rayada aumenta el deslumbramiento.",
   "Preparar un viaje: planificar itinerario y descansos; evitar horas y días punta; mejor de día (menos fatiga y somnolencia); evitar primera hora y atardecer si te da el sol de frente. Descansar al menos 20 minutos cada 2 horas o cada 200 km. Al repostar: parar el motor, apagar luces y el móvil, prohibido fumar. Revisión previa: presión y dibujo de neumáticos, pastillas y discos, luces, niveles (aceite, refrigerante, hidráulico, electrolito). Documentación: DNI, permiso, permiso de circulación, tarjeta ITV; al extranjero (no UE) pasaporte, permiso internacional y certificado internacional de seguro (carta verde)."
  ]
 },
 {
  "t": "Accidentes y primeros auxilios",
  "g": "comun",
  "res": [
   [
    "B",
    "acc"
   ]
  ],
  "pr": [
   [
    "B",
    "acc"
   ]
  ],
  "b": [
   "Accidente: conducta PAS, en este orden: Proteger, Avisar y Socorrer.",
   "Proteger: para en un lugar seguro, ponte el chaleco antes de bajar, señaliza, apaga el motor del coche accidentado, no fumes y no uses agua si hay fuego.",
   "Si hay muertos o heridos graves, no muevas las cosas ni borres huellas, salvo que haya peligro.",
   "Avisar: llama al 112 y da toda la información posible. El eCall avisa solo al 112 con la posición GPS.",
   "No hace falta avisar a la autoridad si solo hay heridos leves, la seguridad está restablecida y nadie lo pide.",
   "No socorrer es delito. Abandonar el lugar del accidente también.",
   "Socorrer: primero los inconscientes y quienes respiran mal o sangran mucho. No los muevas, no les des comida, bebida ni medicinas, y no los dejes andar. Ante la duda, no actúes.",
   "Se valora en este orden: consciencia, respiración y circulación. ABC: vía aérea, respiración y circulación.",
   "Respiración: ver, oír y sentir durante 10 segundos. Un adulto respira de 15 a 20 veces por minuto y tiene de 60 a 80 pulsaciones.",
   "Inconsciente que no respira: reanimación, 30 compresiones en el centro del pecho hundiendo de 4 a 5 cm, y 2 insuflaciones. En niños se empieza con 5 insuflaciones.",
   "No pares la reanimación hasta que llegue la ayuda, respire o estés agotado.",
   "Hemorragia externa: presiona sin quitar la gasa y levanta el miembro. El torniquete, solo como último recurso, y una vez puesto no se afloja.",
   "Sangre por la nariz, la boca o el oído tras un golpe: no tapones. Si sale por el oído, túmbalo sobre ese lado.",
   "Sangre rojo vivo: arteria. Rojo oscuro: vena.",
   "Quemaduras: enfría con agua fría, tapa con apósitos limpios y húmedos, y no pongas pomadas ni toques la zona.",
   "Sospecha lesión de columna si no siente o no mueve una parte del cuerpo, o si iba en moto. No lo muevas.",
   "Espera a la ambulancia. Solo se traslada a un herido en un caso extremo: sitio aislado, sin poder pedir ayuda, o si tarda más de 30 minutos y está muy grave.",
   "El botiquín no es obligatorio en un turismo, pero se recomienda."
  ],
  "a": [
   "Deber de socorro: los usuarios implicados en un accidente, que lo presencien o tengan conocimiento de él están obligados a auxiliar o pedir ayuda, colaborar para restablecer la seguridad, evitar mayores peligros y esclarecer los hechos. Si la ayuda ya está organizada y no estás implicado, continúa la marcha para no entorpecer. No cumplirlo (omisión del deber de socorro) es delito del Código Penal (prisión hasta 2 años). El conductor no implicado no debe exponerse a ningún peligro al auxiliar.",
   "Abandono del lugar del accidente: el conductor que voluntariamente y sin riesgo propio o de terceros abandone el lugar tras causar un accidente con fallecidos o heridos (no constitutivo de delito por imprudencia) es castigado como autor de un delito.",
   "Proteger (autoprotección): detenerse en cuanto sea posible sin crear nuevo peligro; inmovilizar el vehículo en lugar seguro fuera de la calzada y del arcén; quitar la llave de contacto (fugas de combustible); acercarse caminando por el arcén (no invadir la calzada); cortar el encendido de los vehículos accidentados. Al salir del vehículo en vías interurbanas, chaleco reflectante obligatorio para conductores de turismos, autobuses, mercancías, mixtos y conjuntos no agrícolas, y vehículos piloto; en moto no es obligatorio pero se recomienda.",
   "Proteger el lugar (implicados o cualquier usuario si no pueden): 1º restablecer o mantener la seguridad de la circulación; 2º apagar el motor; 3º señalizar: señal de emergencia de día y de noche, luces de posición (de noche o con mala visibilidad), triángulos a 50 m como mínimo y visibles a 100 m (uno delante y otro detrás; en sentido único o 3+ carriles, solo uno detrás). Desde el 1 de enero de 2026 solo vale la señal luminosa V-16 con geolocalización (los triángulos se podían usar hasta esa fecha); 4º iluminar la escena si hace falta; 5º retirar obstáculos sin modificar las pruebas si hay heridos graves o fallecidos; 6º evaluar riesgo de incendio, gasolina, mercancías peligrosas (no fumar ni hacer fuego). El remolque de un vehículo accidentado o averiado solo con grúa; excepcionalmente se permite arrastrar hasta el lugar más próximo donde no entorpezca (no aplicable en autopistas y autovías).",
   "Proteger a las víctimas: acceder para conocer su estado, ambiente de seguridad, tranquilizarlos y permanecer con ellos; evitar conductas de otros que pongan en peligro a los heridos. No sacar a los heridos del vehículo ni moverlos salvo necesidad (incendio); si hay que moverlos, mantener alineado el eje cabeza-tronco-cuello. El transporte de heridos debe hacerse en vehículos especiales y por personal profesional salvo casos excepcionales.",
   "Avisar: al 112 (gratuito, funciona en casi toda Europa, desde cualquier móvil aunque no tenga cobertura ni saldo). La llamada al 112 es lo más importante que pueden hacer los testigos e inicia la cadena asistencial (aviso → primeros auxilios → ayuda sanitaria in situ → transporte → atención hospitalaria → rehabilitación). Dar: nombre, lugar, tipo de accidente, nº de heridos y gravedad, vehículos implicados, meteorología, circunstancias especiales (atrapados, mercancías peligrosas con los números del panel naranja, riesgo de caída del vehículo). Avisar a la Autoridad si hay muertos o heridos y permanecer hasta su llegada; a los agentes: DNI, permiso, permiso de circulación, ITV, seguro; cómo ocurrió; someterse a alcoholemia. No es necesario avisar a la Autoridad si solo hay heridos leves, la circulación está restablecida y nadie lo solicita. Solo daños materiales: parte amistoso (declaración amistosa) a la aseguradora; si no hay acuerdo, avisar a la policía para un atestado.",
   "Socorrer: valorar primero al más grave. Si no sabes, apoyo emocional. Qué hacer: hacerse una composición del lugar, actuar con rapidez y serenidad, maniobras prioritarias, auxiliar por gravedad (inconscientes, dificultad respiratoria, hemorragias masivas), proteger el cuello, tapar a los heridos (pérdida de calor), aflojar la ropa, evitar que anden. Qué NO hacer: moverlos (salvo incendio o reanimación; entre varios como bloque rígido; si respiran inconscientes, PLS), dar de comer o beber, quitar el casco al motorista (lesiones cervicales; salvo reanimación y conociendo la técnica), dar medicamentos, pomadas o cremas, opinar sobre su estado, dejar que se acerquen curiosos, sustituir al médico.",
   "\"Hora dorada\": la primera hora tras el accidente es vital (se pueden reducir las secuelas en un 30 %). De los fallecidos: 10 % en los primeros minutos, 75 % en la primera hora, 15 % en días o semanas.",
   "Valoración de heridos: 3 funciones vitales: consciencia (sistema nervioso), respiración (aparato respiratorio), circulación (aparato circulatorio). Consciente: responde a estímulos; observarlo, no hacer nada salvo hemorragias abundantes. Inconsciente: regla ABC (A vía Aérea, B ventilación o Boca/Breathing, C Circulación y hemorragias).",
   "Abrir la vía aérea: maniobra frente-mentón (mano en la frente, dedos bajo el mentón tirando hacia arriba, sin hiperextender el cuello); comprobar que no hay cuerpos extraños. Asfixia por obstrucción (sangre, vómito, dientes, chicles) o caída de la lengua. Respiración: comprobar durante no más de 10 segundos (ver el pecho, oír y sentir el aire en la mejilla). Circulación: pulso carotídeo (cuello) y hemorragias.",
   "Posición lateral de seguridad (PLS) o de defensa: para un herido inconsciente que respira; favorece que salgan las secreciones y evita la asfixia por la lengua. Mejor entre 2 auxiliadores, manteniendo alineado el eje cabeza-cuello-tronco.",
   "RCP (reanimación cardiopulmonar): si tras 2 insuflaciones de rescate el herido inconsciente no respira, tose ni se mueve, está en parada. Superficie dura, auxiliador de rodillas a la altura del pecho; talón de una mano en el centro del tórax (altura del esternón) y la otra encima entrelazando los dedos; brazos estirados y perpendiculares. 30 compresiones (hundir el esternón 4-5 cm; mismo tiempo compresión/descompresión) + 2 ventilaciones boca a boca (abriendo la vía con frente-mentón y tapando la nariz; boca-nariz si hay fracturas o en niños). Frecuencia de unas 100 compresiones por minuto hasta que respire o llegue la asistencia. No presionar costillas ni la parte superior del abdomen. En niños: 5 ventilaciones de rescate al inicio, 30 compresiones con una o dos manos (menores de 1 año, 2 dedos) y 2 ventilaciones.",
   "Hemorragias: internas (no sale la sangre; pueden ser muy graves); internas exteriorizadas (sale por oído, nariz, boca: extrema gravedad, nunca taponarlas); externas (por una herida; muy graves si sale a chorro). Tratamiento externas: 1) tapar con gasa o prenda limpia y presión directa (no cambiar la gasa aunque se empape; si no hay, con la mano; guantes si es posible); 2) si no cede, elevar la extremidad; 3) si no, presionar sobre la arteria responsable (humeral en el brazo, femoral en la pierna). Torniquete solo como último recurso (amputación): banda de 5-10 cm por encima de la herida, con un objeto rígido para apretar; anotar la hora en lugar visible y trasladar cuanto antes; puede poner en peligro la vida.",
   "Shock: respiración rápida y superficial, palidez, sudor frío, inquietud y confusión, pulso rápido y débil. Posición antishock (cabeza más baja que el resto del cuerpo) si está consciente y no vomita.",
   "Lesiones más frecuentes por orden: región cráneo-encefálica, extremidades inferiores, región torácico-abdominal, extremidades superiores, columna. Más graves por orden: cráneo-encefálica (más del 70 % de los fallecidos), columna, torácico-abdominal, extremidades inferiores, superiores. Características de los motoristas: fracturas de extremidades superiores (clavícula, húmero, radio, escafoides) al protegerse con las manos; lesiones de médula espinal; traumatismo cerebral (el casco integral lo minimiza); quemaduras por rozamiento con el asfalto; amputaciones por guardarraíles (se sustituyen los más peligrosos con forma de T).",
   "Sospechar lesión medular: golpes o heridas en cuello o cabeza, conductor o pasajero de vehículo de 2 ruedas, si dice no sentir o no poder mover alguna parte. Signos: parálisis, ausencia o cambio de reflejos o sensibilidad.",
   "Fracturas: cerradas (piel intacta, posible hematoma), abiertas (rotura de la piel: riesgo de infección), complicadas (lesionan vasos, nervios, articulaciones o vísceras). Síntomas: dolor intenso, no se puede mover la zona, a veces chasquido. Signos: edema y hematoma, acortamiento y deformidad, imposibilidad de movimiento, crepitación. Actuación: no manipularlas nunca (no reducirlas), tapar la herida, cortar la hemorragia si es abundante, inmovilizar los huesos por los extremos.",
   "Heridas: tapar con apósito y vendaje; cortar la hemorragia; no retirar objetos clavados. Quemaduras: si arde una persona, nunca agua para apagar las llamas: manta o tierra encima (extintor sin apuntar a partes desnudas). No tocar las zonas quemadas ni quitar la ropa pegada; refrigerar con agua y cubrir con apósitos limpios y húmedos; no pinchar ampollas ni poner pomadas; elevar las partes quemadas; vigilar el shock. A quemados graves conscientes sin hemorragias ni vómitos se les puede dar agua a sorbos.",
   "Botiquín (no obligatorio, muy recomendable): guantes, compresas, vendas y gasas estériles, tira de goma elástica de 5-10 cm, mascarilla, esparadrapo, tijeras, pinzas. Revisar caducidades."
  ]
 },
 {
  "t": "Mantenimiento",
  "g": "comun",
  "res": [
   [
    "A1",
    "mmant"
   ]
  ],
  "pr": [
   [
    "A1",
    "mmant"
   ],
   [
    "B",
    "veh"
   ]
  ],
  "b": [
   "Filtro de aire sucio: más consumo y humo negro. Humo blanco azulado: quema aceite. Humo blanco al arrancar con frío: vapor de agua, es normal.",
   "El silenciador reduce el ruido. El catalizador reduce los gases tóxicos.",
   "Nivel de aceite: con la varilla, en llano, con el motor parado y frío. Tiene que estar entre el mínimo y el máximo.",
   "Cambio de aceite: en llano, con el motor caliente y parado. El aceite que añadas debe ser como el que lleva.",
   "Si se enciende el testigo de presión del aceite, para el motor cuanto antes.",
   "Colores de los testigos del cuadro: rojo = peligro o avería grave, para en cuanto sea seguro; amarillo o naranja = aviso, llévalo pronto al taller; verde o azul = un sistema está funcionando (el azul, la luz de carretera). Temperatura en rojo: para y no abras el radiador en caliente. Batería: el alternador no carga. Neumático con «!»: presión baja. ABS: frenas, pero sin antibloqueo.",
   "Líquido refrigerante: míralo en el vaso de expansión con el motor parado y frío. Se cambia cada 2 años más o menos.",
   "Batería: bornes limpios y apretados. Las que llevan mantenimiento se rellenan con agua destilada; las precintadas, no.",
   "Ruedas motrices: las que reciben la fuerza del motor. Delanteras = tracción, traseras = propulsión, las cuatro = tracción total (4WD).",
   "El coche se va hacia un lado: presión desigual o mala alineación. La dirección está dura: poca presión o falta líquido.",
   "El volante vibra a cierta velocidad: ruedas sin equilibrar.",
   "Suspensión mala: cabecea al frenar, se inclina mucho en las curvas y las luces deslumbran. El desgaste es lento y casi no se nota.",
   "Presión de los neumáticos: cada 15 días y en frío. Si vas muy cargado o rápido, la más alta que recomiende el fabricante. La de repuesto, también.",
   "Poca presión: se gastan los bordes, se calientan, hay más riesgo de reventón y más consumo. Mucha presión: se gasta el centro y agarran menos.",
   "Rueda de uso temporal (galleta): máximo 80 km/h y unos 200 km, hasta el taller.",
   "Si solo cambias dos neumáticos, pon los nuevos en el eje trasero.",
   "Freno duro (hay que pisar más): pastillas gastadas. Pedal blando o esponjoso: aire en el circuito. Pedal que llega al fondo: pérdida de líquido.",
   "Si al frenar se va a un lado: presión desigual o frenos gastados de forma distinta. Después de un charco pierden eficacia porque están mojados.",
   "Obligatorio llevar en un turismo: señal V-16, un chaleco reflectante y rueda de repuesto (o de uso temporal) con herramientas, o un sistema alternativo como el kit.",
   "Neumáticos: el mínimo legal de dibujo es 1,6 mm, pero conviene cambiarlos hacia los 2 mm."
  ],
  "a": [
   "Mantenimiento periódico según el fabricante y una comprobación visual siempre antes de salir (en 5 minutos: estado general, neumáticos, niveles). Sustituir líquidos y lubricantes (freno, hidráulico, refrigerante, aceite) cuando lo diga el manual. Si los niveles están bajo el mínimo, no circular: reponer y localizar la pérdida. Tras una caída, revisar la moto antes de seguir. El nivel de refrigerante se comprueba con la moto en horizontal (caballete central) y el motor completamente frío y parado.",
   "Motor: influyen carburador/inyección, lubricación, encendido (bujías), filtros, niveles de aceite y refrigerante. Un motor bien mantenido consume menos, es más fiable y contamina menos. Las motos pueden tener motores de 2 o 4 tiempos (explosión) y funcionan a un régimen de giro superior al de los turismos.",
   "Frenos: de tambor (zapatas; en motos de baja gama, hasta 125 cc y scooters) o de disco (pastillas que rozan el disco; el más extendido por ligereza, dosificación, potencia y refrigeración). El líquido de frenos se sustituye cada 2 o 3 años porque absorbe la humedad y pierde propiedades. El nivel baja poco a poco con el desgaste de las pastillas; si baja rápido de un día para otro hay una fuga: no circular hasta repararla. Si la maneta o el pedal se notan blandos: obstrucción, pérdida de líquido o aire en el circuito. Si la moto está a la intemperie con tiempo húmedo varios días, la humedad puede afectar a los frenos.",
   "Transmisión: por cadena, cardán o correa (cardán y correa casi sin mantenimiento). La cadena debe tensarse y engrasarse regularmente (spray); cambiarla si tiene holgura o está dañada (vida útil unos 30.000 km). En motos la rueda motriz es normalmente la trasera.",
   "Neumáticos: único punto de contacto con el pavimento. Necesitan estar a buena temperatura (tras unos km) para rendir. Comprobar la presión cada 15 días o mensualmente, siempre en frío (manómetro), con la presión recomendada por el fabricante (manual o pegatina). Mal estado o presión incorrecta pueden causar accidentes graves.",
   "Suspensión y amortiguadores: dan estabilidad en curvas e irregularidades y confort. Con pasajero, regular la dureza de la suspensión (algunas motos lo hacen solas o con un botón: solo, equipaje, pasajero). Manchas de aceite en la horquilla = amortiguadores averiados. Amortiguadores en mal estado vuelven la moto inestable.",
   "Dirección: si el manillar vibra, posiblemente esté floja la abrazadera; holguras → revisar rodamientos de la tija; manillar duro al girar → presión de la rueda delantera baja; si tira hacia un lado → rueda delantera desalineada.",
   "Luces: comprobar faro, piloto, intermitentes, freno, cruce. Con pasajero o carga, regular la luz de cruce (no deslumbrar). Para un motorista es vital ver y ser visto (normalmente un solo faro).",
   "Sistema eléctrico: la bujía genera la chispa (motores de explosión). Motos con encendido \"por magneto\" no necesitan batería. Baterías sin mantenimiento: indicador de electrolito (verde = OK); no tocar ni derramar el electrolito (agua + ácido sulfúrico). Baterías con mantenimiento: nivel ≈1 cm sobre las placas, rellenar solo con agua destilada; bornes apretados y engrasados con vaselina. Vida útil de la batería: unos 2 años. En frío, recargarla regularmente. Testigo de batería en el cuadro: rojo. Los fusibles protegen ante cortocircuitos: sustituir por otro de iguales características.",
   "Manchas bajo la moto pueden indicar una avería: averiguar qué líquido es. No conducir con un elemento que no permita el buen funcionamiento del freno, embrague o dirección (maneta doblada...).",
   "ARAS (Advanced Rider Assistance Systems): sensores e IMU (Unidad de Medición Inercial: acelerómetros, giroscopios, radares, cámaras; mide velocidad, inclinación, aceleración); ECU (Unidad de Control Electrónico, el cerebro: procesa los datos y da órdenes a frenos, motor, control de tracción); software y mandos en el manillar. Ejemplos: control de tracción (TCS), control de crucero, frenada de emergencia asistida, asistente de cambio de carril, ABS en curva, anti-caballito (anti-wheelie). Frenado combinado (CBS): al accionar un freno actúan delantero y trasero a la vez, repartiendo la potencia: mejora la frenada, reduce la distancia de detención y aumenta la estabilidad.",
   "Más ARAS: ABS doble canal (actúa sobre ambos frenos evitando el bloqueo; reduce la distancia de detención y mantiene la dirección); ABS en curva (c-ABS: usa la inclinación de la IMU para ajustar la frenada en curva); frenado de emergencia (radar frontal: si detecta un objeto con el que es posible colisionar, activa los frenos); control de tracción TCS (evita que patine la rueda trasera al acelerar); anticaballito / anti-wheelie (evita que la rueda delantera se levante al arrancar); suspensión adaptativa (ajusta la rigidez según el tráfico); sistema anti levantamiento / anti lift up (evita que la rueda trasera se levante en una frenada intensa).",
   "Modos de conducción (ECO, Rain, Tour, Sport: cambian entrega de potencia, frenos y suspensión). Embrague antirrebote: evita el bloqueo de la rueda trasera en reducciones fuertes. Control de crucero (mantiene la velocidad fijada) y control de crucero adaptativo (con radar: mantiene además la distancia con el de delante, frenando y acelerando solo)."
  ]
 },
 {
  "t": "La moto: tipos, mandos y primeros pasos",
  "g": "moto",
  "res": [
   [
    "A1",
    "mand"
   ],
   [
    "A1",
    "mnorm"
   ]
  ],
  "pr": [
   [
    "A1",
    "mand"
   ],
   [
    "A1",
    "mnorm"
   ]
  ],
  "b": [
   "Mano derecha: freno delantero y acelerador. Mano izquierda: embrague, luces e intermitentes.",
   "Retrovisores de moto: si pasa de 100 km/h, uno a cada lado. Si no, el izquierdo es obligatorio y el derecho opcional.",
   "Los golpes en la cabeza son la principal causa de muerte en moto. El casco absorbe parte del golpe.",
   "Casco recomendado: integral, homologado, de talla ajustada, claro y con buena ventilación. No se pinta ni se le ponen pegatinas.",
   "Cambia el casco si se cae desde 1,5 m o si has tenido un accidente, aunque no se vea roto.",
   "Traje resistente a la abrasión, con protecciones y color llamativo. Botas de caña alta. Guantes de piel, también en verano.",
   "Las motos llevan siempre encendida la luz de cruce, de día y de noche.",
   "Frena con los dos frenos a la vez. El delantero frena más, pero sin golpes: al frenar, el peso va hacia delante y la rueda de atrás se puede bloquear.",
   "Si se bloquea una rueda: afloja el freno y vuelve a frenar."
  ],
  "a": [
   "Gran turismo (touring): grandes motores, carenado y cúpula altos, depósitos grandes, para viajes largos; pesadas y caras.",
   "Mandos (cambio manual): EMBRAGUE = maneta izquierda (accionada = desembragado; sin accionar = embragado). ACELERADOR girando el puño derecho y FRENO DELANTERO con la maneta derecha. PALANCA DE CAMBIO = pie izquierdo: desde punto muerto, hacia abajo 1ª; hacia arriba sube marchas y hacia abajo las reduce. FRENO TRASERO = pedal derecho (pisón) hacia abajo.",
   "Manillar: ajustar a la condición física; lo más bajo y corto posible = menos resistencia aerodinámica.",
   "Tablero: tacómetro (revoluciones del motor), velocímetro (km/h), cuentakilómetros (distancia). Pedal kick starter = arranque a patada. Llave de paso entre depósito y motor. Carenado: protege del viento, influye en aerodinámica, consumo y estabilidad.",
   "Ejercicios con motor apagado: moverla, ponerla en caballete lateral y central (usar peso corporal, superficie firme).",
   "Equilibrio: el efecto giroscópico se manifiesta a partir de unos 30 km/h. A 10 km/h el equilibrio depende del conductor (embrague, movimientos rápidos y cortos de manillar y cuerpo).",
   "Curvas a baja velocidad: mirar hacia dónde se quiere ir (si miras abajo no controlas la moto); no usar freno delantero girando. Las trayectorias curvas predominan en la conducción de motos.",
   "Frenado: manetas de freno y embrague ligeramente por debajo de la horizontal. Practicar: primero freno trasero y luego delantero. El freno delantero es más eficaz pero más peligroso (si bloquea la rueda delantera pierdes el control). Usar ambos para parar a máx. 20 km/h. Bajar 2-3 marchas de golpe puede bloquear la rueda trasera: modular el embrague. Mejor frenada: moderada, progresiva y con antelación.",
   "Slalom: conos en línea recta, pasar sin poner los pies; giros entre conos con ángulo próximo a 45 grados.",
   "Tipos de moto: naked (sin carenado, postura erguida), deportiva (posición encorvada, carenado), custom (personalizable, cómoda, pesada), maxi scooter (carenado, suelo plano, mucha carga), trail (derivada de enduro, carretera y campo, alta), eléctrica, supermotard (híbrido carretera-cross, postura erguida, ágil en curvas). Gran turismo (touring): ver arriba. Scooter de pequeña cilindrada: la más económica en ciudad."
  ]
 },
 {
  "t": "Equipamiento del motorista",
  "g": "moto",
  "res": [
   [
    "A1",
    "equip"
   ]
  ],
  "pr": [
   [
    "A1",
    "equip"
   ]
  ],
  "b": [],
  "a": [
   "Seguridad activa o primaria: evita el accidente (alumbrado, frenos, ABS, neumáticos) y depende del conductor. Pasiva o secundaria: reduce consecuencias (casco, equipamiento, airbag) y actúa automáticamente.",
   "Una caída a 15 km/h puede producir lesiones graves en cabeza, fracturas de extremidades (escafoides, tibia, peroné, las más frecuentes), articulaciones y arañazos profundos.",
   "Casco: principal medida de seguridad pasiva. Bien puesto reduce lesiones en casi un 70 % y la mortalidad en un 42 %. Llevarlo desabrochado o con la visera levantada reduce mucho su eficacia.",
   "Obligatorio (homologado) en vías urbanas e interurbanas para conductor y ocupantes de motos, vehículos de 3 ruedas, cuadriciclos, ciclomotores y quads. Exentos: vehículos con estructura de autoprotección y cinturones (si consta en ITV) y certificados médicos.",
   "Si el pasajero no lleva casco, la responsabilidad es del conductor (si es menor de 18, de sus padres o tutores). Los agentes pueden inmovilizar el vehículo.",
   "No usar el casco: infracción grave, 200 € y 4 puntos.",
   "Elegir casco según tipo de moto, vías y velocidades, y la cabeza. Sustituirlo tras un accidente, tras un golpe (incluso desde 1,5-2 m) o al caducar. No comprar de segunda mano.",
   "Tipos de casco: INTEGRAL (el más seguro: protege de traumatismos faciales y craneales, viento, insectos y objetos; aísla mejor del ruido; pesa menos que el modular), MODULAR (el más cómodo, mentonera abatible, bueno con gafas), ABIERTO o jet (pequeño y ligero, menos seguro: no protege barbilla ni mandíbula; para trayectos cortos y urbanos).",
   "Materiales: policarbonato/resina termoplástica (bajo; vida útil 2-5 años, poco fiable a alta velocidad), fibra de vidrio (medio), fibra de carbono (alto, ligero y resistente), kevlar (alto, muy resistente a la abrasión). La mezcla carbono+vidrio+kevlar es la mejor opción.",
   "Pruebas de homologación: absorción de impactos (golpes a +50 y -20 °C), proyección o retención (que no salga despedido), resistencia de la pantalla.",
   "Etiqueta de homologación (UE): E + número de país (E3 Italia, E9 España); 05 = norma vigente; letra J = jet o abierto, P = protector (integrales), NP = no protector.",
   "El casco debe cubrir la frente por encima de las cejas, quedar ajustado sin holguras; NO debe moverse, caer sobre los ojos, presionar la frente ni reducir la visión periférica. En un 20 % de los accidentes graves sale despedido por talla o sujeción inadecuada. Talla: medir la cabeza 2 cm por encima de las cejas.",
   "Cierres: apertura automática (los más cómodos), dos botones, doble anilla (el más seguro y el más incómodo). Debe ir perfectamente abrochado.",
   "Peso ideal: no más de 1.400 gramos. Colores claros y llamativos, mejor con pintura reflectante.",
   "Sotocasco o verdugo: protección adicional (impide que entre aire por el cuello, ignífugo) y reduce el deterioro del interior del casco; no debe quedar demasiado ceñido.",
   "Visera: cerrada a gran velocidad; de noche no usar pantallas oscuras ni gafas de sol; una visera muy rayada reduce la visibilidad. Gafas: visión amplia, de vidrio mejor que plástico, antivaho; protegen los ojos pero no la cara.",
   "Vestimenta: traje integral ideal (cuero, cordura u otros sintéticos). Para el día a día al menos cazadora con protecciones en espalda y codos, pantalones; los vaqueros solo protegen de quemaduras. Con frío intenso los mandos se accionan con más lentitud.",
   "Protectores con marca CE: de brazo, hombrera, espaldera (omóplatos a cintura), faja (frío, vibraciones), rodilleras y coderas, peto (caja torácica), muslera, pernera (espinilla), collarín (evita compresión de la columna por el casco).",
   "Prendas: resistentes a la abrasión, que resistan golpes (protecciones en codos, rodillas, espalda), que protejan del aire y transpiren, impermeables, cómodas. Colores claros y vivos y material retrorreflectante (chaleco). Nivel de protección: algodón fino ≈40 %; vaquero, piel fina o nylon 60-70 %; kevlar, imitación piel o piel gruesa ≈90 %.",
   "Guantes: parte del equipamiento básico, incluso en verano. Protegen de roces, cortes y frío; flexibles para no restar maniobrabilidad. Materiales: cuero (0,6-0,8 mm, los de más protección), neopreno, cordura, kevlar, titanio. Con protecciones en nudillos y palma. En caída, los textiles producen quemaduras. Tipos: invierno (gruesos, caña larga, pueden restar sensibilidad), entretiempo (caña media), verano (finos, sin relleno), urbanos (ligeros, caña corta, escasa protección). El calor no es excusa para ir sin guantes.",
   "Botas: altas y ajustadas (sin cordones), protegen tobillo y tibia; impermeables; con protección en la bota izquierda por la palanca de cambio. Zapatillas: cordones peligrosos, poca protección. Chanclas y calzado que deja el pie al aire: totalmente desaconsejados.",
   "Equipamiento: cabeza (casco y sotocasco), ojos (visera, gafas), cuerpo (chaqueta y pantalón o traje, impermeables, térmicos, antiviento), manos (guantes), pies (botas), otras protecciones (espaldera, rodilleras, collarín)."
  ]
 },
 {
  "t": "Técnicas de conducción en moto",
  "g": "moto",
  "res": [
   [
    "A1",
    "tec"
   ]
  ],
  "pr": [
   [
    "A1",
    "tec"
   ]
  ],
  "b": [],
  "a": [
   "El motorista necesita actitud responsable y aptitudes para decidir y manejar con destreza. No todo el mundo puede manejar una moto de gran cubicaje: hay que formar un tándem adecuado con la moto (llegar a todos los mandos, mantener el equilibrio parado, quitar el caballete, sujetarla y caminar con ella). Empujando la moto con el motor parado, frenar bruscamente con el delantero al girar puede hacerla caer. Una posición incómoda causa fatiga, falta de precisión con los mandos y problemas de visibilidad.",
   "Postura centrada y relajada, muslos pegados al depósito. Una postura demasiado erguida eleva el centro de gravedad (peligroso en curvas) y aumenta la resistencia al avance y el consumo. Antes de arrancar: moto en caballete central, pies en las estriberas, comprobar que llegas a manetas, pisón de freno, etc.",
   "Conducción preventiva = visión, anticipación y control del espacio. Visión: mirar lejos, a los lados y por los retrovisores, regular los espejos, girar la cabeza para los ángulos muertos. Anticipación: desconfiar de los demás, adaptar la velocidad, estar preparado, hacerse ver y entender. Control del espacio: delantero, trasero, lateral, detención.",
   "Mirar a lo lejos: zona de visión de unos 20 segundos: a 40 km/h ≈ 220 m (vía urbana), a 80 km/h ≈ 440 m (convencional), a 120 km/h ≈ 660 m (autopista). A 50 km/h se recorren 14 m/s. A más velocidad, ampliar el campo de visión.",
   "Lo que pasa en la periferia se percibe más tarde (+0,3 s de reacción). Los retrovisores de las motos suelen ser convexos: amplían el ángulo de visión y reducen el ángulo muerto, pero los objetos se ven más pequeños (parecen más lejos). Mirar los retrovisores cada 5-10 s en vía urbana o con tráfico denso, cada 10-15 s en carretera con poco tráfico o autopista.",
   "Hacerse ver: las motos deben circular siempre con la luz de cruce encendida (también de día). Las señales de advertencia no otorgan prioridad. Extremar la prudencia al amanecer y atardecer.",
   "Espacio delantero: separación de al menos 2 segundos en vía urbana y 3 segundos en carretera; aumentarla con mal tiempo, fatiga o medicación. Lateral: controlar puertas que se abren, ciclomotores entre filas... Prohibido zigzaguear entre vehículos en vías saturadas y circular por el arcén.",
   "Espacio trasero: si te siguen muy pegados, aumentar tu distancia de seguridad (al menos un segundo más), señalizar con antelación y frenar progresivamente. Al detenerte ante un paso de peatones o semáforo, deja 2-3 m con el de delante (vía de escape). Si eres el último de la fila: aumentar la distancia frontal (al menos 5-6 m), encender la señal de emergencia, mantener el freno pisado (luz de freno), vigilar los retrovisores. Si prevés un alcance: escapar si se puede (1ª y acelerar) o mantener la moto frenada para reducir la aceleración.",
   "Retrovisores: reglarlos con el vehículo parado, en terreno llano y recto; a una altura que muestre el máximo de vía hacia atrás (≈50 % carretera y 50 % cielo) y abiertos hasta justo dejar de ver el lateral propio. Siempre hay ángulos muertos: en desplazamientos laterales girar la cabeza (no más de 45°).",
   "Desconfiar de los demás: estar más preparado para reaccionar y menos veces sorprendido (alguien puede saltarse un ceda el paso o STOP). Situar el pie sobre el pisón o la mano en la maneta sin presionar reduce el tiempo de reacción: a 90 km/h en 1 s de reacción se recorren 25 m; con 2/3 de s, 16,6 m (se ganan 8,5 m). Aunque tengas prioridad, puedes evitar un accidente. En intersecciones donde se desconfíe: reducir velocidad (incluso marcha inferior) y usar el claxon si hace falta.",
   "Adaptar la velocidad: la vía nunca es igual (no conducir \"de memoria\"); según cansancio, lluvia, neumáticos, pavimento...",
   "Transferencias de masas: la moto es estable a partir de unos 30 km/h por efecto giroscópico. Al acelerar el peso se desplaza hacia atrás (la rueda trasera agarra más, la delantera pierde; acelerar suave e inclinar el cuerpo hacia delante); al frenar el peso va hacia delante (la delantera agarra más y la trasera pierde; hacer fuerza con brazos y piernas contra el depósito). Una aceleración fuerte puede levantar la rueda delantera (\"caballito\"); una frenada muy fuerte puede levantar la trasera.",
   "Se bloquea más fácilmente la rueda trasera (el peso va hacia delante); bloquear la delantera es más difícil pero la caída está casi garantizada.",
   "En curva el neumático tiene un límite de adherencia (círculo de Kamm: fuerzas longitudinales —acelerar/frenar—, laterales —curva— y verticales —peso—). Si la suma de longitudinales y laterales se sale del círculo, el neumático patina y la moto cae. Abrir demasiado gas en curva puede hacer perder adherencia a la rueda trasera; acelerar y frenar dentro de unos límites.",
   "Con la moto muy tumbada y a gran velocidad la fuerza lateral es grande y apenas queda margen para acelerar o frenar. A menos velocidad se puede acelerar algo más. Frenando o acelerando fuerte no hay margen para tumbar y girar. La mejor forma de frenar en curva: combinando delantero (menos presión) y trasero (más). Si es una emergencia, intentar enderezar y frenar en línea recta antes de frenar bruscamente en curva. El coeficiente de rozamiento depende del compuesto, temperatura, desgaste y presión del neumático.",
   "Gestión electrónica: ABS (Antilock Brake System) evita el bloqueo de las ruedas al frenar (sensor de revoluciones; reduce la presión en la rueda que va a bloquearse); mejora la estabilidad, el control de la dirección y permite maniobrar (la distancia de frenado es un poco mayor). ASC (control automático de estabilidad): evita la pérdida de tracción de la rueda motriz (trasera) al acelerar sobre suelos deslizantes, salir de curvas...; calcula el deslizamiento por la diferencia de velocidad de giro entre ruedas y limita el par motor; se puede desactivar (campo).",
   "Cómo frenar: el freno delantero tiene más capacidad de frenado que el trasero (el peso va hacia delante): reparto aconsejado 70 % delantero / 30 % trasero. Primero se pisa el freno trasero e inmediatamente después la maneta del delantero, con suavidad y siempre. Si la trasera se bloquea se pierde el control; si la delantera está a punto de bloquearse, liberar presión (con ABS se evitan caídas). Con pasajero el reparto varía: la trasera agarra más, se puede pisar con más fuerza el trasero. En pendientes largas, freno motor con marchas cortas. Si hay que frenar fuerte en curva por un imprevisto: enderezar la moto si se puede y frenar en recta. Frenada no urgente: retención del motor con una marcha engranada; al reducir de marcha dar un golpe de gas intermedio. Con firme deslizante (gravilla) frenar con ambos frenos con suavidad. Frenar en línea recta apretando las rodillas contra el depósito.",
   "Curvas: de radio constante, creciente o decreciente (las más peligrosas). Si entras con radio menor del previsto o velocidad excesiva, dejar de acelerar sin frenar bruscamente. Fuerza centrípeta (hacia el interior, mantiene la trayectoria) y centrífuga (hacia el exterior); se equilibran inclinando la moto. Cuanto mayor es el radio, menor fuerza centrífuga: buscar el mayor radio posible; no hacer \"trazadas de circuito\".",
   "Inclinación: se puede ayudar cargando peso en el estribo del lado del giro. Las motos pesadas necesitan el contramanillar: empujar ligeramente el manillar en dirección contraria al giro (para girar a la derecha, empujar con el brazo derecho hacia delante) y la moto se inclina hacia el interior. La inclinación debe aumentar si la curva es cerrada. El peso de la moto puede afectar a la trayectoria.",
   "Mirada en el final de la curva para anticiparse y que la trazada sea homogénea. Velocidad de paso: la señalizada, no la que crees que puedes llevar. Llegar a la curva a velocidad adecuada, frenado y con la marcha apropiada; durante la curva acelerar suavemente para mantener una velocidad constante; acelerar al salir.",
   "ADAS en motos: detección de ángulo muerto (radar, aviso óptico), ACC control de crucero adaptativo, advertencia de colisión frontal."
  ]
 }
];

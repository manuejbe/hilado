// data.js — Datos de proyectos de Hilado
// Todos los datos son ilustrativos para la demo

window.PROYECTOS = [
  {
    id: 1,
    nombre: "Gasoducto Presidente Néstor Kirchner",
    area: "energia",
    areaNombre: "Energía",
    provincia: "Neuquén / Buenos Aires",
    estado: "en-curso",
    progreso: 72,
    inicio: "Enero 2022",
    finEstimado: "Mediados 2025",
    moneda: "USD",
    inversionPresupuestada: 1500,
    inversionAcumulada: 1080,
    resumen: "Gasoducto troncal de 573 km que conecta Vaca Muerta con el sistema nacional de gas, reduciendo importaciones de GNL.",
    descripcion: "El Gasoducto Presidente Néstor Kirchner (GPNK) es la infraestructura energética más importante construida en Argentina en décadas. Con 573 km de extensión entre Tratayén (Neuquén) y Salliqueló (Buenos Aires), tiene capacidad para transportar 11 millones de metros cúbicos diarios de gas natural desde la formación de Vaca Muerta. Su objetivo central es reducir la importación de gas natural licuado (GNL) que genera un déficit de miles de millones de dólares anuales en la balanza comercial.",
    alcance: "Abarca las provincias de Neuquén, Río Negro, La Pampa y Buenos Aires. Capacidad inicial: 11 MMm³/día, ampliable a 22 MMm³/día en segunda etapa. El proyecto forma parte del Plan Gas.Ar 2020–2024 y es declarado obra de interés público nacional.",
    timeline: [
      { fecha: "Marzo 2021", tipo: "ley", titulo: "Ley 27.637 — Interés público nacional", descripcion: "El Congreso declara la obra prioritaria y autoriza al Ejecutivo a contratarla por mecanismo de urgencia.", gobierno: "Alberto Fernández" },
      { fecha: "Diciembre 2021", tipo: "inversion", titulo: "Licitación adjudicada: USD 1.500 M", descripcion: "Consorcio BTU (Techint + Sacde) gana la licitación internacional. Inicio oficial de obras en Tratayén, Neuquén.", gobierno: "Alberto Fernández" },
      { fecha: "Julio 2022", tipo: "hito", titulo: "Tendido supera los 100 km", descripcion: "La obra alcanza el primer hito físico: 100 km de caño tendidos en el tramo neuquino.", gobierno: "Alberto Fernández" },
      { fecha: "Junio 2023", tipo: "hito", titulo: "Primer tramo habilitado (240 km)", descripcion: "Se habilita el tramo Tratayén–Salliqueló. El Ejecutivo anuncia reducción del 30% en importaciones de GNL para el invierno 2023.", gobierno: "Alberto Fernández" },
      { fecha: "Diciembre 2023", tipo: "gobierno", titulo: "Cambio de gobierno — Asume Javier Milei", descripcion: "El nuevo gobierno revisa contratos de obra pública. El GPNK recibe continuidad por su rol estratégico en la reducción del déficit energético.", gobierno: "Javier Milei" },
      { fecha: "Enero 2024", tipo: "discurso", titulo: "Milei menciona el gasoducto en Davos", descripcion: "\"Vaca Muerta es la reserva más grande del mundo fuera de Rusia e Irán, y el gasoducto nos permitirá convertirla en dólares reales.\" — Javier Milei, WEF Davos, 17/01/2024.", gobierno: "Javier Milei" },
      { fecha: "Agosto 2024", tipo: "inversion", titulo: "Recorte del 30% a obra pública — excepción parcial", descripcion: "El GPNK recibe excepción parcial por Decreto 527/24. Liberación de cuotas postergada 60 días.", gobierno: "Javier Milei" },
      { fecha: "Enero 2025", tipo: "hito", titulo: "Avance físico: 72% — 413 km tendidos", descripcion: "Con 413 km tendidos de 573 totales, la obra avanza al 72%. Nueva proyección de finalización: segundo trimestre 2025.", gobierno: "Javier Milei" }
    ],
    comparable: {
      pais: "Estados Unidos",
      bandera: "🇺🇸",
      nombre: "Mountain Valley Pipeline (Virginia, 2024)",
      descripcion: "Gasoducto de 500 km en Virginia Occidental y Virginia (EE.UU.) para transportar gas de la formación Marcellus. Completado en 2024 tras 7 años y múltiples paralizaciones judiciales. Costo final: USD 6.600 millones —más de 4 veces lo presupuestado. El MVP ilustra cómo la judicialización puede multiplicar costos y plazos aun cuando hay voluntad política de avanzar."
    },
    fuentes: [
      "Ministerio de Economía — Informe de Seguimiento de Obra Pública, Q4 2024",
      "Enargas — Resolución RESFC-2022-125-APN-ENRG",
      "BTU SA — Informe de Avance Trimestral, enero 2025",
      "La Nación — 'El gasoducto que cambió el balance energético', 15/06/2023",
      "WEF — Transcripción sesión Milei, Davos, 17/01/2024"
    ]
  },
  {
    id: 2,
    nombre: "Represas Cóndor Cliff y La Barrancosa",
    area: "energia",
    areaNombre: "Energía",
    provincia: "Santa Cruz",
    estado: "paralizado",
    progreso: 15,
    inicio: "Diciembre 2015",
    finEstimado: "Indefinido",
    moneda: "USD",
    inversionPresupuestada: 4700,
    inversionAcumulada: 620,
    resumen: "Las dos represas hidroeléctricas sobre el río Santa Cruz fueron frenadas en 2019 por fallo ambiental de la CSJN y llevan más de 5 años sin reanudar obras.",
    descripcion: "El proyecto consiste en la construcción de dos represas hidroeléctricas sobre el río Santa Cruz: Cóndor Cliff (1.140 MW) y La Barrancosa (600 MW). Juntas generarían el 15% del consumo eléctrico nacional. El contrato fue adjudicado al consorcio sino-argentino CBI-GEZHOUBA por USD 4.700 millones, con financiamiento del China Development Bank al 85%.",
    alcance: "Río Santa Cruz, provincia homónima. Potencia instalada total: 1.740 MW. Generación anual estimada: 5.400 GWh. Horizonte original: 2015–2020. A la fecha el proyecto lleva 10 años de contrato sin finalizar.",
    timeline: [
      { fecha: "Marzo 2012", tipo: "ley", titulo: "Acuerdo marco Argentina–China (Kirchner–Hu Jintao)", descripcion: "Argentina y China firman memorándum de entendimiento para infraestructura energética, incluyendo las represas santacruceñas.", gobierno: "Cristina Kirchner" },
      { fecha: "Diciembre 2015", tipo: "inversion", titulo: "Contrato firmado: USD 4.700 M — consorcio CBI-GEZHOUBA", descripcion: "Se firma el contrato. Financiamiento: 85% China Development Bank, 15% Argentina. Inicio de obras planificado para 2016.", gobierno: "Cristina Kirchner" },
      { fecha: "Diciembre 2015", tipo: "gobierno", titulo: "Cambio de gobierno — Asume Mauricio Macri", descripcion: "El nuevo gobierno detecta cláusulas problemáticas de jurisdicción arbitral en el contrato chino. Renegociación de 8 meses.", gobierno: "Mauricio Macri" },
      { fecha: "Agosto 2016", tipo: "hito", titulo: "Contrato renegociado y relanzado", descripcion: "Macri renegocia condiciones con China. Se retiran cláusulas que cedían jurisdicción a tribunales chinos. Obras relanzadas con nueva ingeniería ambiental.", gobierno: "Mauricio Macri" },
      { fecha: "Febrero 2019", tipo: "ley", titulo: "CSJN ordena paralización por impacto ambiental", descripcion: "La Corte Suprema frena las obras hasta completar el estudio de impacto sobre el cóndor de cuello blanco (Vultur gryphus), especie en peligro crítico.", gobierno: "Mauricio Macri" },
      { fecha: "Diciembre 2019", tipo: "gobierno", titulo: "Cambio de gobierno — Asume Alberto Fernández", descripcion: "El gobierno retoma gestiones con China. El proyecto se mantiene en pausa técnica mientras se completan estudios ambientales exigidos por la CSJN.", gobierno: "Alberto Fernández" },
      { fecha: "Junio 2021", tipo: "discurso", titulo: "Fernández anuncia retomada 'inminente'", descripcion: "\"Las represas de Santa Cruz son una prioridad energética irrenunciable. Vamos a retomar las obras en el segundo semestre de 2021.\" — Alberto Fernández, Casa Rosada, junio 2021. Las obras no se retomaron.", gobierno: "Alberto Fernández" },
      { fecha: "Diciembre 2023", tipo: "gobierno", titulo: "Cambio de gobierno — Asume Javier Milei", descripcion: "La nueva administración no hace anuncios sobre las represas. El contrato con GEZHOUBA está técnicamente vigente pero sin financiamiento activo ni cronograma de obras.", gobierno: "Javier Milei" },
      { fecha: "Enero 2025", tipo: "hito", titulo: "5 años paralizado — Sin fecha de reanudación", descripcion: "Último informe del ENRE: las obras no registran avance desde el fallo de la CSJN de 2019. El 15% ejecutado corresponde a movimientos de suelo preliminares.", gobierno: "Javier Milei" }
    ],
    comparable: {
      pais: "Brasil",
      bandera: "🇧🇷",
      nombre: "Belo Monte (Pará, 2011–2019)",
      descripcion: "La cuarta represa más grande del mundo fue paralizada varias veces por conflictos con pueblos originarios y demandas ambientales. Norte Energía debió relocalizar 20.000 personas y compensar comunidades indígenas por más de USD 800 millones en litigios. Lección aplicable: los estudios ambientales completos antes de la firma del contrato habrían evitado 4 años de parálisis en Santa Cruz."
    },
    fuentes: [
      "CSJN — Causa 'Asociación Argentina de Abogados Ambientalistas c/ Santa Cruz', Fallo 04/02/2019",
      "ENRE — Informe de Seguimiento Represas Santa Cruz, Q3 2024",
      "Ministerio de Energía — Nota Técnica sobre Estado de Proyectos Hidroeléctricos, 2024",
      "Infobae — 'Las represas de Santa Cruz: una obra que lleva 10 años sin terminar', 22/01/2025"
    ]
  },
  {
    id: 3,
    nombre: "Hospital El Cruce Dr. Néstor C. Kirchner",
    area: "salud",
    areaNombre: "Salud",
    provincia: "Buenos Aires",
    estado: "finalizado",
    progreso: 100,
    inicio: "Enero 2007",
    finEstimado: "Noviembre 2009",
    moneda: "ARS",
    inversionPresupuestada: 195,
    inversionAcumulada: 210,
    resumen: "Hospital público de alta complejidad en Florencio Varela que sirve al Conurbano Sur. Inaugurado en 2009, opera sin interrupciones a través de 4 cambios de gobierno.",
    descripcion: "El Hospital El Cruce es el primer hospital público de gestión asociada intermunicipal de Argentina. Creado por convenio entre seis municipios del Conurbano Sur (Florencio Varela, Berazategui, Quilmes, Almirante Brown, Presidente Perón y San Vicente) y la Provincia de Buenos Aires. Es referencia regional en trasplante de órganos, cirugía cardíaca y oncología.",
    alcance: "Área de influencia directa: 3 millones de habitantes sin cobertura de obra social. Capacidad: 250 camas, 10 quirófanos, UCI de 40 camas. Especialidades: trasplante hepático y renal, cirugía cardíaca, neonatología, oncología. Atención 100% gratuita.",
    timeline: [
      { fecha: "Diciembre 2006", tipo: "ley", titulo: "Ley Provincial 13.655 — Creación del SAMIC", descripcion: "La Provincia de Buenos Aires crea el Sistema de Atención Médica de la Comunidad como marco legal para la gestión intermunicipal.", gobierno: "Felipe Solá (PBA)" },
      { fecha: "Enero 2007", tipo: "inversion", titulo: "Inicio de obras — $195 millones ARS", descripcion: "Licitación adjudicada. Financiamiento: Provincia de Buenos Aires con cofinanciamiento de los 6 municipios adheridos.", gobierno: "Daniel Scioli (PBA)" },
      { fecha: "Noviembre 2009", tipo: "hito", titulo: "Inauguración — Primer trasplante hepático del Conurbano", descripcion: "El hospital abre sus puertas. En sus primeras semanas realiza el primer trasplante hepático en un hospital público del Conurbano Sur.", gobierno: "Daniel Scioli (PBA)" },
      { fecha: "Diciembre 2015", tipo: "gobierno", titulo: "Cambio de gobierno nacional — Asume Macri", descripcion: "Por ser un hospital de gestión provincial y municipal, el El Cruce no sufre modificaciones. Recibe incremento presupuestario de la Provincia.", gobierno: "Mauricio Macri (nacional)" },
      { fecha: "Marzo 2017", tipo: "hito", titulo: "Premio OPS a la Innovación en Salud Pública", descripcion: "La Organización Panamericana de la Salud distingue al modelo de gestión del El Cruce como referencia regional para Latinoamérica.", gobierno: "Mauricio Macri (nacional)" },
      { fecha: "2020–2021", tipo: "hito", titulo: "Centro de referencia COVID-19 del Conurbano Sur", descripcion: "Durante la pandemia, el El Cruce opera como centro de derivación de alta complejidad. Atiende más de 2.800 pacientes críticos COVID.", gobierno: "Alberto Fernández" },
      { fecha: "2025", tipo: "hito", titulo: "16 años — 900.000 consultas y 4.200 trasplantes acumulados", descripcion: "El hospital opera sin interrupciones políticas a través de 4 cambios de gobierno. Es el caso de continuidad institucional más exitoso de la última década en salud pública argentina.", gobierno: "Javier Milei" }
    ],
    comparable: {
      pais: "Brasil",
      bandera: "🇧🇷",
      nombre: "Hospital das Clínicas de São Paulo (1944–presente)",
      descripcion: "El mayor complejo hospitalario de Latinoamérica lleva 80 años de operación continua como hospital universitario público. Su estabilidad se debe a la vinculación orgánica con la Universidad de São Paulo, lo que lo protege del ciclo político. El modelo asociativo del El Cruce (municipios + provincia) es más innovador regionalmente, pero más expuesto a voluntades políticas que un hospital universitario."
    },
    fuentes: [
      "Hospital El Cruce — Memoria Anual 2024",
      "OPS — 'Mejores Prácticas en Gestión Hospitalaria Pública', 2017",
      "Ministerio de Salud PBA — Informe SAMIC 2024",
      "Página 12 — 'El hospital que seis municipios construyeron juntos', 11/11/2019"
    ]
  },
  {
    id: 4,
    nombre: "Conectar Igualdad",
    area: "educacion",
    areaNombre: "Educación",
    provincia: "Nacional",
    estado: "desfinanciado",
    progreso: 45,
    inicio: "Abril 2010",
    finEstimado: "2020 (suspendido en 2018)",
    moneda: "USD",
    inversionPresupuestada: 1850,
    inversionAcumulada: 832,
    resumen: "El mayor programa de inclusión digital de la historia argentina: 5,3 millones de netbooks distribuidas en escuelas públicas. Desfinanciado totalmente en 2018.",
    descripcion: "Conectar Igualdad fue creado por decreto en 2010 con el objetivo de entregar una netbook a cada estudiante y docente de escuelas secundarias, especiales y de formación docente del sector público nacional. En su punto máximo distribuyó 1 millón de dispositivos por año. Al momento de su desfinanciamiento había cubierto el 45% de la meta extendida de 10 millones de equipos.",
    alcance: "Meta original: 3 millones para 2012 (superada). Meta extendida: 10 millones para 2020. Cobertura: todas las provincias. Alcance logrado: 5,3 millones de equipos. El programa fue desfinanciado en 2018 y relanzado como 'Juana Manso' en 2020 con menor escala.",
    timeline: [
      { fecha: "Abril 2010", tipo: "ley", titulo: "Decreto 459/10 — Creación del programa", descripcion: "La presidenta CFK crea el programa. Se establece Unidad Ejecutora entre ANSES, Ministerio de Educación y Casa de la Moneda.", gobierno: "Cristina Kirchner" },
      { fecha: "Septiembre 2010", tipo: "inversion", titulo: "Primera licitación: 250.000 netbooks", descripcion: "Adjudicadas a fabricantes nacionales (Exo, BGH, Noblex) bajo normativa de industria nacional. Costo unitario promedio: USD 350.", gobierno: "Cristina Kirchner" },
      { fecha: "Octubre 2013", tipo: "hito", titulo: "Hito: 3 millones de equipos entregados", descripcion: "Argentina alcanza el mayor ratio de netbooks por alumno de Latinoamérica. La UNESCO la cita como referencia continental de inclusión digital.", gobierno: "Cristina Kirchner" },
      { fecha: "Diciembre 2015", tipo: "gobierno", titulo: "Cambio de gobierno — Asume Macri", descripcion: "El presupuesto del programa se reduce 40% en 2016 y 50% adicional en 2017. Las entregas masivas se detienen.", gobierno: "Mauricio Macri" },
      { fecha: "Diciembre 2017", tipo: "hito", titulo: "Último lote entregado: acumulado 5,3 millones", descripcion: "Con el presupuesto residual de 2017, se completan 5,3 millones de entregas. Es la última entrega masiva del programa original.", gobierno: "Mauricio Macri" },
      { fecha: "Enero 2018", tipo: "inversion", titulo: "Desfinanciamiento total — sin partida presupuestaria", descripcion: "El Presupuesto 2018 no incluye partida para Conectar Igualdad. El programa queda suspendido sin derogación formal.", gobierno: "Mauricio Macri" },
      { fecha: "Agosto 2020", tipo: "hito", titulo: "Relanzamiento como 'Juana Manso': 500.000 tablets", descripcion: "El gobierno Fernández relanza el programa con nuevo nombre y menor escala: 500.000 tablets vs. 1 millón/año del programa original.", gobierno: "Alberto Fernández" },
      { fecha: "Diciembre 2023", tipo: "gobierno", titulo: "Cambio de gobierno — Asume Milei", descripcion: "El programa Juana Manso queda incluido en la revisión de gasto público. A enero 2025, no se anunciaron nuevas licitaciones de dispositivos.", gobierno: "Javier Milei" }
    ],
    comparable: {
      pais: "Uruguay",
      bandera: "🇺🇾",
      nombre: "Plan Ceibal (2007–presente)",
      descripcion: "El Plan Ceibal uruguayo distribuyó dispositivos 1-a-1 desde 2007 a todos los alumnos de primaria y luego secundaria. La diferencia fundamental: Ceibal es una fundación con autonomía legal del gobierno de turno, financiamiento mixto garantizado y continuidad blindada. 18 años después sigue activo sin interrupciones. El Conectar Igualdad careció de ese escudo institucional."
    },
    fuentes: [
      "ANSES — Informe Final de Ejecución Conectar Igualdad, 2019",
      "UNESCO — 'Políticas TIC en educación de América Latina', 2016",
      "Ministerio de Educación — Nota de Prensa Programa Juana Manso, agosto 2020",
      "CIPPEC — 'Continuidad de las políticas educativas en Argentina 2003–2023', 2024"
    ]
  },
  {
    id: 5,
    nombre: "Soterramiento del Ferrocarril Sarmiento",
    area: "infraestructura",
    areaNombre: "Infraestructura",
    provincia: "Buenos Aires",
    estado: "paralizado",
    progreso: 8,
    inicio: "Diciembre 2007",
    finEstimado: "Indefinido",
    moneda: "USD",
    inversionPresupuestada: 1200,
    inversionAcumulada: 95,
    resumen: "El proyecto más demorado de la historia urbana argentina: 18 años, 4 gobiernos, USD 95 millones gastados y 12 km de vías todavía en superficie.",
    descripcion: "El Soterramiento del Ferrocarril Sarmiento consiste en el entubamiento subterráneo de 12 km de vías del ramal Palermo–Caballito en la Ciudad de Buenos Aires. Permitiría la supresión de 8 pasos a nivel peligrosos y la creación de espacio público verde sobre el corredor ferroviario actual. Es considerado unánimemente urgente y permanece en estado de promesa desde 2007.",
    alcance: "Trazo: Palermo (Av. Juan B. Justo) – Caballito (Av. La Plata), 12 km. Estaciones subterráneas: 8. Beneficiarios directos: 300.000 usuarios diarios del Sarmiento. Costo actualizado 2024: USD 1.200 millones.",
    timeline: [
      { fecha: "Diciembre 2007", tipo: "ley", titulo: "Decreto 1377/07 — Inicio del proyecto", descripcion: "El presidente Néstor Kirchner firma el decreto que inicia el proceso licitatorio para el soterramiento.", gobierno: "Néstor Kirchner" },
      { fecha: "Febrero 2010", tipo: "inversion", titulo: "Licitación adjudicada: consorcio UTE Ghella-Iecsa", descripcion: "Se firma el contrato por USD 800 millones. Fecha estimada de finalización: 2014.", gobierno: "Cristina Kirchner" },
      { fecha: "Octubre 2012", tipo: "hito", titulo: "Primera paralización — conflicto por certificados impagos", descripcion: "UTE paraliza obras alegando que ADIF adeuda 3 meses de certificaciones. El Estado alega incumplimientos de plazos por parte de la empresa.", gobierno: "Cristina Kirchner" },
      { fecha: "Diciembre 2015", tipo: "gobierno", titulo: "Cambio de gobierno — Asume Macri", descripcion: "Macri anuncia relanzamiento del soterramiento 'de manera definitiva'. Nuevas obras preliminares en Palermo con fecha objetivo 2019.", gobierno: "Mauricio Macri" },
      { fecha: "Marzo 2016", tipo: "discurso", titulo: "Macri: \"Esto va a empezar pronto\"", descripcion: "\"El soterramiento del Sarmiento es una obra que debería haberse hecho hace 40 años. Esto va a empezar pronto.\" — Mauricio Macri, acto en Palermo, marzo 2016.", gobierno: "Mauricio Macri" },
      { fecha: "Diciembre 2017", tipo: "inversion", titulo: "Renegociación — nuevo costo: USD 1.200 M", descripcion: "Se renegocia el contrato con costos actualizados. Un contrato complementario es adjudicado a Odebrecht, luego implicada en el caso Lava Jato.", gobierno: "Mauricio Macri" },
      { fecha: "Diciembre 2019", tipo: "gobierno", titulo: "Cambio de gobierno — Asume Fernández", descripcion: "Se asignan USD 25 millones para trabajos preliminares. Sin avance visible en los 4 años de gestión.", gobierno: "Alberto Fernández" },
      { fecha: "Diciembre 2023", tipo: "gobierno", titulo: "Cambio de gobierno — Asume Milei", descripcion: "Suspensión del financiamiento de infraestructura urbana. El soterramiento queda sin asignación presupuestaria por cuarto período consecutivo.", gobierno: "Javier Milei" },
      { fecha: "Enero 2025", tipo: "hito", titulo: "18 años — un récord negativo", descripcion: "El 8% de avance corresponde a estudios geotécnicos y movimientos de tierra en Palermo (2016). Ninguna vía ha sido soterranda.", gobierno: "Javier Milei" }
    ],
    comparable: {
      pais: "España",
      bandera: "🇪🇸",
      nombre: "Soterramiento Cercanías Murcia (2016–2024)",
      descripcion: "El soterramiento de 3,8 km de la línea de Cercanías en Murcia capital tardó 8 años desde inicio de obras hasta inauguración en 2024. Costo: €400 millones. La diferencia con Buenos Aires: financiamiento garantizado por fondos europeos FEDER desde el primer día, sin renegociaciones contractuales. Lección: sin mecanismo de financiamiento blindado, los proyectos se congelan entre cambios de gobierno."
    },
    fuentes: [
      "ADIF — Informe de Estado de Contratos de Infraestructura Ferroviaria 2024",
      "Auditoría General de la Nación — Informe especial Soterramiento Sarmiento, 2022",
      "La Nación — 'El soterramiento: 15 años de promesas', 10/02/2022",
      "Clarín — 'Sin fecha ni presupuesto: el Sarmiento sigue en la superficie', 08/01/2025"
    ]
  },
  {
    id: 6,
    nombre: "Parque Solar Cauchari",
    area: "energia",
    areaNombre: "Energía",
    provincia: "Jujuy",
    estado: "finalizado",
    progreso: 100,
    inicio: "Octubre 2017",
    finEstimado: "Julio 2020",
    moneda: "USD",
    inversionPresupuestada: 390,
    inversionAcumulada: 390,
    resumen: "El parque solar más grande de Latinoamérica al momento de su inauguración. 300 MW instalados en la Puna jujeña a 4.000 metros de altura, con financiamiento del Eximbank de China.",
    descripcion: "El Parque Solar de Cauchari-Olaroz está ubicado en la Puna jujeña a 4.000 metros sobre el nivel del mar. Con 300 MW de potencia instalada y más de 1,2 millones de paneles fotovoltaicos, genera energía para abastecer a 240.000 hogares. El nivel de irradiación solar del sitio está entre los más altos del mundo.",
    alcance: "Superficie: 800 hectáreas en los municipios de Susques y Cauchari, Jujuy. Potencia: 300 MW. Generación anual: 780 GWh. Financiamiento: 85% Eximbank de China, 15% Jujuy Energía y Minería (JEMSE). Energía vendida a CAMMESA por contrato de 20 años.",
    timeline: [
      { fecha: "Mayo 2016", tipo: "ley", titulo: "Ley 27.191 RenovAr — marco para energías renovables", descripcion: "El Congreso aprueba el régimen de fomento. Cauchari concursa exitosamente en la ronda RenovAr 1.", gobierno: "Mauricio Macri" },
      { fecha: "Octubre 2017", tipo: "inversion", titulo: "Contrato firmado — USD 390 M (Eximbank China)", descripcion: "Se firma el PPA con CAMMESA y el contrato de financiamiento con el Eximbank de China. EPC: JINKOSOLAR-GEZHOUBA.", gobierno: "Mauricio Macri" },
      { fecha: "Marzo 2019", tipo: "hito", titulo: "Inicio de instalación de paneles — 1,2 millones de unidades", descripcion: "Tras completar la ingeniería civil, comienza la instalación de los 1.200.000 paneles fotovoltaicos Jinko Solar de 260W.", gobierno: "Mauricio Macri" },
      { fecha: "Diciembre 2019", tipo: "gobierno", titulo: "Cambio de gobierno — Asume Fernández", descripcion: "Las obras no se interrumpen. El financiamiento chino garantiza continuidad independiente del presupuesto nacional.", gobierno: "Alberto Fernández" },
      { fecha: "Julio 2020", tipo: "hito", titulo: "Inauguración — primera inyección al SADI", descripcion: "El parque se conecta al Sistema Argentino de Interconexión (SADI). Primera energía renovable desde la Puna al sistema nacional.", gobierno: "Alberto Fernández" },
      { fecha: "Agosto 2020", tipo: "discurso", titulo: "Gobernador Morales: \"Jujuy es potencia energética\"", descripcion: "\"Jujuy pasó de consumir energía a producirla y exportarla. Eso cambia nuestra historia para siempre.\" — Gerardo Morales, inauguración Cauchari, agosto 2020.", gobierno: "Alberto Fernández" },
      { fecha: "2025", tipo: "hito", titulo: "5 años — 3.900 GWh generados, 2,1 Mt CO2 evitadas", descripcion: "En sus 5 años de operación el parque acumula 3.900 GWh generados. Opera sin interrupciones a través de 3 cambios de gobierno nacional.", gobierno: "Javier Milei" }
    ],
    comparable: {
      pais: "Chile",
      bandera: "🇨🇱",
      nombre: "Parque Solar El Romero, Atacama (2016)",
      descripcion: "Parque solar de 246 MW en el desierto de Atacama, inaugurado 4 años antes que Cauchari. Operado por Acciona Energía, genera 650 GWh anuales. El Romero y Cauchari son los dos mejores sitios del planeta para solar fotovoltaica (irradiación: 8,5 kWh/m²/día). Cauchari superó a El Romero en capacidad instalada y sirve como prueba de concepto de que la Puna argentina puede ser potencia energética exportadora."
    },
    fuentes: [
      "JEMSE — Informe de Operación Parque Solar Cauchari 2024",
      "CAMMESA — Registro de Generación Renovable, 2024",
      "Eximbank China — Comunicado de financiamiento, octubre 2017",
      "Renewable Energy World — 'Argentina's Cauchari: 5 Years After Launch', enero 2025"
    ]
  },
  {
    id: 7,
    nombre: "Autopista Córdoba–Rosario (Ruta Nacional 9)",
    area: "infraestructura",
    areaNombre: "Infraestructura",
    provincia: "Córdoba / Santa Fe",
    estado: "en-curso",
    progreso: 55,
    inicio: "Marzo 2019",
    finEstimado: "2027",
    moneda: "USD",
    inversionPresupuestada: 850,
    inversionAcumulada: 467,
    resumen: "Ampliación a autopista de doble calzada de los 398 km de la RN9 entre Córdoba y Rosario, el corredor de cargas más transitado del país. Avanza con discontinuidades presupuestarias.",
    descripcion: "La ampliación de la Ruta Nacional 9 entre Córdoba capital y Rosario consiste en la habilitación de doble calzada en los 398 km del corredor, con 2 carriles en cada sentido. Este corredor transporta el 35% del tráfico pesado del país y conecta el principal polo agroindustrial con el puerto de exportación del Gran Rosario.",
    alcance: "398 km en 12 tramos. Obras: doble calzada, banquinas, defensas metálicas, iluminación LED, 3 nuevos viaductos, mejora de accesos a 7 localidades. Meta: reducción del 40% en siniestros viales y del 15% en tiempos de viaje para cargas pesadas.",
    timeline: [
      { fecha: "Marzo 2019", tipo: "inversion", titulo: "Licitación adjudicada — USD 850 M con financiamiento BID", descripcion: "Se adjudican 12 tramos a 4 consorcios constructores. Financiamiento: Banco Interamericano de Desarrollo (BID) + Vialidad Nacional.", gobierno: "Mauricio Macri" },
      { fecha: "Diciembre 2019", tipo: "gobierno", titulo: "Cambio de gobierno — Asume Fernández", descripcion: "El corredor se mantiene como obra prioritaria por impacto en exportaciones agropecuarias. Revisión de certificaciones pendientes.", gobierno: "Alberto Fernández" },
      { fecha: "Marzo 2020", tipo: "hito", titulo: "Paralización de 3 meses por COVID-19", descripcion: "Las restricciones de circulación paralizan obras entre marzo y junio 2020. Se pierde una temporada completa de trabajo.", gobierno: "Alberto Fernández" },
      { fecha: "Octubre 2021", tipo: "hito", titulo: "4 tramos habilitados — 130 km con doble calzada", descripcion: "Los tramos Rosario–Villa María son habilitados. Los 130 km habilitados reducen accidentes un 38% según Vialidad Nacional.", gobierno: "Alberto Fernández" },
      { fecha: "Diciembre 2023", tipo: "gobierno", titulo: "Cambio de gobierno — Asume Milei", descripcion: "La Secretaría de Obras Públicas suspende certificaciones. Tres tramos paralizan 45 días hasta que el BID garantiza desembolsos directos.", gobierno: "Javier Milei" },
      { fecha: "Agosto 2024", tipo: "inversion", titulo: "BID desembolsa USD 180 M para tramos 5–9", descripcion: "El financiamiento internacional garantiza la continuidad de los tramos centrales. La obra retoma ritmo previo al cambio de gobierno.", gobierno: "Javier Milei" },
      { fecha: "Enero 2025", tipo: "hito", titulo: "55% completado — 6 de 12 tramos habilitados", descripcion: "Con 6 tramos habilitados y 6 en construcción activa, se proyecta finalización para el segundo semestre de 2027.", gobierno: "Javier Milei" }
    ],
    comparable: {
      pais: "Brasil",
      bandera: "🇧🇷",
      nombre: "Duplicación BR-163 (Cuiabá–Santarém)",
      descripcion: "El corredor brasileño BR-163, que conecta el Mato Grosso con el Puerto de Santarém en el Amazonas, comenzó su duplicación en 2014 para facilitar las exportaciones de soja. A 2025, sólo el 40% está completo, también con discontinuidades de financiamiento entre gobiernos. La lección regional: los corredores de exportación agroindustrial son estratégicos en toda la región pero sufren demoras similares cuando el financiamiento no está estructuralmente garantizado."
    },
    fuentes: [
      "Vialidad Nacional — Informe de Avance RN9, Q4 2024",
      "BID — Proyecto AR-L1243: Mejoramiento RN9, 2024",
      "CESVI Argentina — Informe de Siniestralidad Vial Córdoba-Rosario, 2023",
      "El Cronista — 'La autopista Córdoba-Rosario: cuándo termina y qué falta', 15/01/2025"
    ]
  },
  {
    id: 8,
    nombre: "Sistema Metrobús Ciudad de Buenos Aires",
    area: "transporte",
    areaNombre: "Transporte",
    provincia: "Buenos Aires",
    estado: "en-curso",
    progreso: 85,
    inicio: "Junio 2011",
    finEstimado: "2026",
    moneda: "USD",
    inversionPresupuestada: 210,
    inversionAcumulada: 178,
    resumen: "Red de carriles exclusivos para colectivos en CABA: 7 corredores, 74 km y 630.000 pasajeros diarios. El BRT de mayor éxito de expansión en América del Sur.",
    descripcion: "El Metrobús de Buenos Aires es un sistema de Bus de Tránsito Rápido (BRT) basado en carriles exclusivos, estaciones definidas y semáforos priorizados. Inaugurado en 2011 con el primer corredor, se expandió a 7 corredores en 12 años. Es el sistema de transporte urbano con mayor ratio costo-beneficio construido en Argentina desde la privatización del subte.",
    alcance: "7 corredores: Juan B. Justo, 9 de Julio, Norte, Sur, Cabildo-Maipú, Del Bajo y Constitución-Retiro. Total: 74 km de carriles exclusivos. Reducción promedio de tiempos de viaje: 32%. Capacidad máxima: 630.000 pasajeros/día.",
    timeline: [
      { fecha: "Junio 2011", tipo: "hito", titulo: "Inauguración — Corredor Juan B. Justo (12 km)", descripcion: "El Jefe de Gobierno Macri inaugura el primer corredor. Tiempo de viaje promedio baja de 42 a 28 minutos en el corredor.", gobierno: "Mauricio Macri (GCBA)" },
      { fecha: "Mayo 2013", tipo: "hito", titulo: "Corredor 9 de Julio — 3 km en el eje central", descripcion: "El segundo corredor atraviesa la Av. 9 de Julio. Conflicto inicial con comerciantes resuelto mediante mesas de diálogo.", gobierno: "Mauricio Macri (GCBA)" },
      { fecha: "Diciembre 2015", tipo: "gobierno", titulo: "Macri pasa a la Presidencia — Rodríguez Larreta asume en CABA", descripcion: "Continuidad institucional: el modelo Metrobús no se interrumpe. Rodríguez Larreta amplía la red como política propia.", gobierno: "Horacio Rodríguez Larreta (GCBA)" },
      { fecha: "Octubre 2019", tipo: "hito", titulo: "Red alcanza 74 km — Corredor Norte habilitado", descripcion: "El corredor Cabildo-Maipú completa la red actual. Buenos Aires tiene el BRT más extenso de Argentina y el tercero de América del Sur.", gobierno: "Horacio Rodríguez Larreta (GCBA)" },
      { fecha: "Diciembre 2023", tipo: "gobierno", titulo: "Cambio de gobierno nacional — Asume Milei", descripcion: "El GCBA opera el Metrobús con fondos propios (coparticipación + tarifas). No hay impacto del cambio nacional sobre la red.", gobierno: "Jorge Macri (GCBA)" },
      { fecha: "2024–2026", tipo: "hito", titulo: "Corredor Rivadavia en licitación — 18 km pendientes", descripcion: "El corredor más largo proyectado (Rivadavia: Plaza de Mayo–Liniers, 18 km) está en etapa de licitación. Finalizaría en 2026.", gobierno: "Jorge Macri (GCBA)" }
    ],
    comparable: {
      pais: "Colombia",
      bandera: "🇨🇴",
      nombre: "TransMilenio (Bogotá, 2000–presente)",
      descripcion: "El TransMilenio es el BRT de referencia mundial: 114 km de corredores troncales y 2 millones de pasajeros/día desde el año 2000. El Metrobús porteño tiene menos masividad pero mayor velocidad de implementación y mejor integración urbana. TransMilenio sufrió episodios de vandalismo masivo en 2021 que destruyeron 28 estaciones. La escala más contenida del Metrobús lo hace menos vulnerable pero también menos transformador."
    },
    fuentes: [
      "GCBA — Ente de Movilidad — Informe Anual Metrobús 2024",
      "ITDP — 'Buenos Aires Metrobús: A BRT Success Story', 2018",
      "BID — 'Urban Mobility in Buenos Aires: Lessons Learned', 2023",
      "Ministerio de Transporte GCBA — Extensiones programadas 2025–2026"
    ]
  },
  {
    id: 9,
    nombre: "Acueducto del Noreste Argentino (AENA)",
    area: "infraestructura",
    areaNombre: "Infraestructura",
    provincia: "Chaco / Corrientes / Formosa",
    estado: "paralizado",
    progreso: 30,
    inicio: "Agosto 2005",
    finEstimado: "Indefinido",
    moneda: "USD",
    inversionPresupuestada: 2100,
    inversionAcumulada: 630,
    resumen: "El mayor proyecto de agua potable de la historia argentina lleva 20 años paralizado. Busca llevar agua del río Paraná a 1,5 millones de personas del NEA que hoy consumen agua no apta.",
    descripcion: "El Acueducto del Noreste Argentino (AENA) es el proyecto de infraestructura hídrica más ambicioso de la historia del país. Consiste en una red de 1.400 km de cañerías que tomaría agua del río Paraná para llevarla —potabilizada— a comunidades rurales e indígenas del NEA que hoy carecen de acceso a agua segura. El derecho al agua potable está reconocido constitucionalmente desde 1994.",
    alcance: "Cubre Chaco, Corrientes, Formosa y Misiones. Beneficiarios: 1,5 millones de personas (90% en situación de vulnerabilidad). Incluye 2 plantas potabilizadoras (Resistencia y Corrientes) y 1.400 km de red de distribución. Costo actualizado 2024: USD 2.100 millones.",
    timeline: [
      { fecha: "Agosto 2005", tipo: "ley", titulo: "Ley 26.026 — Creación del AENA", descripcion: "El Congreso declara el AENA obra de interés nacional. Se crea un fideicomiso con financiamiento del BID y el BIRF.", gobierno: "Néstor Kirchner" },
      { fecha: "Noviembre 2008", tipo: "inversion", titulo: "Primera licitación — USD 480 M (Tramos 1–4)", descripcion: "Se adjudican los primeros 4 tramos. Financiamiento: 60% BID, 40% Nación Argentina.", gobierno: "Cristina Kirchner" },
      { fecha: "Diciembre 2015", tipo: "gobierno", titulo: "Cambio de gobierno — Asume Macri", descripcion: "Auditoría de contratos. Se detectan sobreprecios en tramos 2 y 3. La Oficina Anticorrupción investiga.", gobierno: "Mauricio Macri" },
      { fecha: "Marzo 2017", tipo: "hito", titulo: "Segunda paralización — investigación por irregularidades", descripcion: "La OA investiga licitaciones del AENA (2008-2015). Las obras se paralizan 14 meses.", gobierno: "Mauricio Macri" },
      { fecha: "Diciembre 2019", tipo: "gobierno", titulo: "Cambio de gobierno — Asume Fernández", descripcion: "Se anuncia relanzamiento del AENA con financiamiento del CAF (Banco de Desarrollo de América Latina).", gobierno: "Alberto Fernández" },
      { fecha: "Octubre 2021", tipo: "discurso", titulo: "Fernández: \"El AENA es una deuda histórica con el NEA\"", descripcion: "\"El Acueducto del Noreste es la obra de inclusión social más importante que podemos hacer. Es agua, es vida, es dignidad.\" — Alberto Fernández, Resistencia, octubre 2021.", gobierno: "Alberto Fernández" },
      { fecha: "Junio 2022", tipo: "hito", titulo: "Avance al 30% — tramos 1–6 retoman obras", descripcion: "Con fondos del CAF, los primeros 6 tramos retoman actividad. Avance físico acumulado: 30% de la longitud total.", gobierno: "Alberto Fernández" },
      { fecha: "Diciembre 2023", tipo: "gobierno", titulo: "Cambio de gobierno — Asume Milei", descripcion: "Corte de la contraparte nacional. Sin aportes argentinos, el financiamiento del BID y el CAF no puede desembolsar según términos contractuales.", gobierno: "Javier Milei" },
      { fecha: "Enero 2025", tipo: "hito", titulo: "Nueva paralización — 1,5 millones sin agua potable", descripcion: "Sin contraparte nacional desde marzo 2024, las obras se detuvieron. La Defensoría del Pueblo presentó amparo ante la CSJN.", gobierno: "Javier Milei" }
    ],
    comparable: {
      pais: "India",
      bandera: "🇮🇳",
      nombre: "Jal Jeevan Mission (2019–presente)",
      descripcion: "India lanzó en 2019 el mayor programa de agua potable rural de la historia: llevar agua corriente a los 192 millones de hogares rurales que carecían de ella. Inversión: USD 50.000 millones en 5 años. A 2024, 150 millones de hogares conectados. La diferencia clave: financiamiento federal garantizado por ley con contraparte estadual obligatoria constitucional. Ningún cambio de gobierno puede suspender los aportes."
    },
    fuentes: [
      "ENOHSA — Informe de Estado del AENA, Q4 2024",
      "BID — Proyecto AR-L1056: Acueducto del Noreste Argentino, 2024",
      "Defensoría del Pueblo de la Nación — Informe 'Derecho al Agua en el NEA', 2023",
      "UNICEF Argentina — 'Agua segura y saneamiento en el Norte Grande', 2024"
    ]
  },
  {
    id: 10,
    nombre: "ProCreAr — Créditos del Bicentenario",
    area: "infraestructura",
    areaNombre: "Infraestructura",
    provincia: "Nacional",
    estado: "desfinanciado",
    progreso: 38,
    inicio: "Junio 2012",
    finEstimado: "2020 (desfinanciado en 2018)",
    moneda: "ARS",
    inversionPresupuestada: 14000,
    inversionAcumulada: 5320,
    resumen: "Programa de créditos hipotecarios subsidiados que otorgó 196.000 créditos para primera vivienda. Desfinanciado en 2018 y reformulado en 2019 con un alcance 15 veces menor.",
    descripcion: "ProCreAr fue el mayor programa de crédito hipotecario accesible de la historia argentina. Utilizó el Fondo de Sustentabilidad de la ANSES como fuente de financiamiento, otorgando créditos a tasas de entre el 2% y el 14% anual (frente al 25-35% del mercado). Fue diseñado para el segmento de ingresos medios-bajos excluidos del crédito bancario tradicional.",
    alcance: "196.000 familias beneficiadas (2012–2016). Destinos: construcción en terreno propio, ampliación, compra+construcción. Financiamiento: Fondo de Sustentabilidad ANSES. Impacto en empleo: 45.000 puestos directos en la construcción (INDEC, 2016).",
    timeline: [
      { fecha: "Junio 2012", tipo: "ley", titulo: "Decreto 902/12 — Creación de ProCreAr", descripcion: "La presidenta CFK crea el programa. Fondo inicial: $7.000 millones del Fondo de Sustentabilidad de ANSES.", gobierno: "Cristina Kirchner" },
      { fecha: "Noviembre 2012", tipo: "hito", titulo: "Primer sorteo: 15.000 créditos a tasa 2–14%", descripcion: "La sobredemanda supera 10 veces la oferta inicial. Se implementa sistema de sorteo público.", gobierno: "Cristina Kirchner" },
      { fecha: "Octubre 2015", tipo: "hito", titulo: "Hito: 196.000 créditos otorgados — meta cumplida", descripcion: "ProCreAr alcanza la meta. Impacto: 45.000 empleos directos en la construcción. Cuota más baja: $1.200/mes.", gobierno: "Cristina Kirchner" },
      { fecha: "Diciembre 2015", tipo: "gobierno", titulo: "Cambio de gobierno — Asume Macri", descripcion: "El programa se transforma: se elimina el sorteo, la tasa pasa a UVA (ajustada por inflación). El crédito se encarece progresivamente.", gobierno: "Mauricio Macri" },
      { fecha: "Enero 2018", tipo: "inversion", titulo: "Crisis del crédito UVA — cuotas aumentan 200% en un año", descripcion: "Devaluación e inflación disparan las cuotas de ProCreAr II (versión UVA). Deudores protestan. El Congreso debate congelamientos.", gobierno: "Mauricio Macri" },
      { fecha: "Diciembre 2019", tipo: "gobierno", titulo: "Cambio de gobierno — Asume Fernández", descripcion: "Se congelan cuotas UVA y se lanza 'ProCreAr 2.0': 13.000 créditos (el 7% de la escala original).", gobierno: "Alberto Fernández" },
      { fecha: "Diciembre 2023", tipo: "gobierno", titulo: "Cambio de gobierno — Asume Milei", descripcion: "El crédito hipotecario se relanza desde el sector privado a tasas de mercado. ProCreAr como programa subsidiado queda suspendido indefinidamente.", gobierno: "Javier Milei" }
    ],
    comparable: {
      pais: "México",
      bandera: "🇲🇽",
      nombre: "INFONAVIT (1972–presente)",
      descripcion: "El Instituto del Fondo Nacional de la Vivienda para los Trabajadores de México es el mayor originador de créditos hipotecarios de Latinoamérica. Administra un fondo tripartito (aportaciones de trabajadores, empresas y gobierno) con independencia del ciclo político garantizada por ley. Desde 1972 ha otorgado 12 millones de créditos a través de 15 presidentes sin interrupción. La diferencia con ProCreAr: el financiamiento estructural blindado permite continuidad sin importar el signo político del gobierno."
    },
    fuentes: [
      "ANSES — Informe de Rendición ProCreAr, 2016",
      "Banco Hipotecario — Balance ProCreAr 2019–2023",
      "INDEC — 'Impacto en el empleo de la construcción, ProCreAr', 2016",
      "CIPPEC — 'Política habitacional y continuidad: el caso ProCreAr', 2024"
    ]
  },
  {
    id: 11,
    nombre: "Ferrocarril Belgrano Cargas — Rehabilitación",
    area: "transporte",
    areaNombre: "Transporte",
    provincia: "Nacional",
    estado: "en-curso",
    progreso: 60,
    inicio: "Enero 2014",
    finEstimado: "2026",
    moneda: "USD",
    inversionPresupuestada: 1800,
    inversionAcumulada: 1080,
    resumen: "Rehabilitación de los 7.200 km de la red de trocha angosta del Belgrano Cargas para mover granos y minerales del interior. Avanza con tensiones entre financiamiento chino y auditorías locales.",
    descripcion: "El Ferrocarril Belgrano Cargas es la red ferroviaria más extensa de Argentina con 7.254 km de vías de trocha angosta (1.000 mm). Conecta el NOA, Cuyo y el Litoral con los puertos de Rosario y Buenos Aires. Su rehabilitación busca recuperar la capacidad de transporte de carga previa a las privatizaciones de los '90.",
    alcance: "7.254 km en 5 regiones operativas. Obras: renovación de vías, durmientes, puentes, locomotoras, vagones y señalización. Meta: 10 millones de toneladas anuales transportadas (vs. 2 millones actuales).",
    timeline: [
      { fecha: "Enero 2014", tipo: "inversion", titulo: "Contrato firmado — USD 1.800 M con China Machinery (CMEC)", descripcion: "Se firma el contrato con financiamiento del China Development Bank. EPC: China Machinery Engineering Corporation.", gobierno: "Cristina Kirchner" },
      { fecha: "Diciembre 2015", tipo: "gobierno", titulo: "Cambio de gobierno — Asume Macri", descripcion: "Revisión del contrato con CMEC. Se detectan sobreprecios en material rodante chino. Renegociación reduce scope y ajusta costos.", gobierno: "Mauricio Macri" },
      { fecha: "Julio 2016", tipo: "hito", titulo: "Primer ramal rehabilitado: Rosario–Tostado (260 km)", descripcion: "La velocidad media de carga sube de 18 a 40 km/h en el ramal rehabilitado.", gobierno: "Mauricio Macri" },
      { fecha: "Diciembre 2019", tipo: "gobierno", titulo: "Cambio de gobierno — Asume Fernández", descripcion: "Relanzamiento con fondos del presupuesto nacional y nuevo financiamiento del BID para señalización digital.", gobierno: "Alberto Fernández" },
      { fecha: "Marzo 2022", tipo: "hito", titulo: "Temporada récord: 4,5 millones de toneladas", descripcion: "Campaña agrícola 2021-22: mayor volumen de granos transportados por ferrocarril en 30 años.", gobierno: "Alberto Fernández" },
      { fecha: "Diciembre 2023", tipo: "gobierno", titulo: "Cambio de gobierno — Asume Milei", descripcion: "Se anuncia privatización del Belgrano Cargas. Obras de rehabilitación de ADIF se suspenden en 17 ramales secundarios.", gobierno: "Javier Milei" },
      { fecha: "Enero 2025", tipo: "hito", titulo: "60% completado — 6 ramales troncales habilitados al 80%", descripcion: "Los 6 ramales principales (4.300 km) están al 80% de rehabilitación. Los 17 ramales secundarios (2.900 km) promedia 30% de avance.", gobierno: "Javier Milei" }
    ],
    comparable: {
      pais: "Australia",
      bandera: "🇦🇺",
      nombre: "Inland Rail Melbourne–Brisbane (2017–2027)",
      descripcion: "Australia construye un corredor ferroviario de carga de 1.700 km por el interior del continente. Inversión: AUD 10.000 millones (USD 6.500 millones). El proyecto tiene financiamiento federal garantizado por ley de infraestructura, independiente del gobierno de turno. Lección: las redes de carga requieren horizontes de 10+ años que sólo se garantizan con mecanismos de financiamiento estructural, no presupuestario."
    },
    fuentes: [
      "ADIF — Informe de Rehabilitación Belgrano Cargas Q4 2024",
      "Secretaría de Transporte — Estadísticas de carga ferroviaria 2024",
      "CNRT — Informe de Material Rodante Belgrano Cargas, 2024",
      "FADEEAC — 'El rol del ferrocarril en la logística argentina', 2024"
    ]
  },
  {
    id: 12,
    nombre: "Plan Sumar — Cobertura de Salud Universal",
    area: "salud",
    areaNombre: "Salud",
    provincia: "Nacional",
    estado: "en-curso",
    progreso: 78,
    inicio: "Mayo 2012",
    finEstimado: "En curso — renovación permanente",
    moneda: "USD",
    inversionPresupuestada: 890,
    inversionAcumulada: 694,
    resumen: "El programa de salud con mayor continuidad de los últimos 15 años: sobrevivió sin modificaciones a 4 cambios de gobierno. Cubre 14 millones de argentinos sin obra social.",
    descripcion: "El Plan Sumar es la política de salud pública con mayor continuidad institucional de los últimos 15 años. Surgió como expansión del Plan Nacer (2004). Sumar amplió la cobertura a toda la población sin seguro de salud, priorizando prestaciones de alta carga de enfermedad. Financia 80 prestaciones mediante un mecanismo de pago por desempeño a las provincias.",
    alcance: "14 millones de personas sin obra social ni prepaga, en las 24 provincias. 80 prestaciones priorizadas en centros de atención primaria. Mecanismo: el Estado nacional transfiere fondos a provincias en función de prestaciones realizadas y resultados sanitarios. Financiamiento: Banco Mundial (60%) + Nación (40%).",
    timeline: [
      { fecha: "Mayo 2012", tipo: "ley", titulo: "Resolución 1127/12 — Creación del Plan Sumar", descripcion: "El Ministerio de Salud crea el Sumar como sucesor del Plan Nacer. El Banco Mundial aprueba un préstamo de USD 400 millones.", gobierno: "Cristina Kirchner" },
      { fecha: "Diciembre 2015", tipo: "gobierno", titulo: "Cambio de gobierno — Asume Macri — sin modificaciones", descripcion: "Por primera vez en la historia argentina moderna, un programa de salud social sobrevive sin modificaciones un cambio de gobierno. El BM garantiza continuidad por contrato de préstamo.", gobierno: "Mauricio Macri" },
      { fecha: "Agosto 2017", tipo: "hito", titulo: "8 millones de beneficiarios activos — mortalidad infantil baja 24%", descripcion: "El Sumar alcanza 8 millones de beneficiarios. El modelo de pago por resultados reduce la mortalidad infantil un 24% en provincias con mayor cobertura.", gobierno: "Mauricio Macri" },
      { fecha: "Diciembre 2019", tipo: "gobierno", titulo: "Cambio de gobierno — Asume Fernández — sin modificaciones", descripcion: "Segundo cambio de gobierno sin interrupción. Se amplían prestaciones a salud mental y diabetes tipo 2.", gobierno: "Alberto Fernández" },
      { fecha: "Marzo 2021", tipo: "inversion", titulo: "BM aprueba USD 490 M adicionales — SUMAR III", descripcion: "El Banco Mundial aprueba SUMAR III hasta 2026, con énfasis en cobertura post-COVID y adultos mayores.", gobierno: "Alberto Fernández" },
      { fecha: "Diciembre 2023", tipo: "gobierno", titulo: "Cambio de gobierno — Asume Milei — sin modificaciones", descripcion: "Tercer cambio de gobierno. El Plan Sumar continúa por mandato del Banco Mundial. El nuevo gobierno lo incluye como parte del programa social mínimo.", gobierno: "Javier Milei" },
      { fecha: "Enero 2025", tipo: "hito", titulo: "13 años — caso de estudio publicado por el Banco Mundial", descripcion: "El BM publica al Sumar como referencia mundial de continuidad de política de salud en economías emergentes. Es el único programa argentino que sobrevivió sin modificación sustancial a 4 cambios de gobierno consecutivos.", gobierno: "Javier Milei" }
    ],
    comparable: {
      pais: "Brasil",
      bandera: "🇧🇷",
      nombre: "Estratégia Saúde da Família (1994–presente)",
      descripcion: "La Estrategia de Salud de la Familia de Brasil lleva 30 años y cubre 135 millones de personas. Su continuidad se debe a la institucionalización constitucional en el SUS (Sistema Único de Salud, 1988). El Plan Sumar no tiene ese blindaje constitucional pero logró continuidad equivalente gracias al condicionamiento del Banco Mundial. Ambos casos demuestran que la continuidad de las políticas de salud depende de mecanismos institucionales, no de voluntades políticas."
    },
    fuentes: [
      "Ministerio de Salud — Informe de Gestión Plan Sumar 2024",
      "Banco Mundial — 'Argentina: Proyecto de Salud Materno Infantil III (SUMAR)', 2024",
      "The Lancet — 'Continuity of conditional cash transfer health programs in Argentina', 2023",
      "UNICEF — 'Monitoreo de salud infantil Argentina 2012–2024', 2024"
    ]
  }
];

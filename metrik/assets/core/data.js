
window.METRIK = {
  name: 'Metrik Consultores',
  short: 'Metrik',
  logo: 'brand/metrik-logo.svg',
  logoWhite: 'brand/metrik-logo-white.svg',
  mark: 'brand/metrik-mark.svg',
  location: 'Puebla, México · atención 100% en línea',
  whatsapp: '522224178453',            // ⚠️ número personal de Manuel — VALIDAR
  phone: '222 600 1048',
  phoneHref: 'tel:+522226001048',
  email: 'contacto@metrikconsultores.com',
  contact: { whatsapp: '522224178453', phone: '2226001048', email: 'contacto@metrikconsultores.com' },
  calendly: '',                        // native scheduler; Metrik uses a Google Calendar link (see NEEDS)
  hours: { 1: ['09:00', '18:00'], 2: ['09:00', '18:00'], 3: ['09:00', '18:00'], 4: ['09:00', '18:00'], 5: ['09:00', '18:00'] }, // weekday → [open, close], format lead.js expects
  centers: [],
  socials: {
    instagram: 'https://www.instagram.com/metrik_consultores/',
    facebook: 'https://www.facebook.com/metrikconsultores',
    youtube: 'https://www.youtube.com/@MetrikConsultores'
  },
  motivos: [
    'Saber si mi empresa gana o pierde dinero',
    'Que la empresa no dependa de mí',
    'Ordenar procesos y roles del equipo',
    'Planear metas y presupuesto 2027',
    'Otro'
  ],

  hero: {
    h1: 'Haz que tu empresa familiar gane más y dependa menos de ti.',
    sub: 'Consultoría uno a uno, 100% en línea, para dueños de empresas familiares en México y Latinoamérica.',
    alt: 'Ordenamos los números, los roles y los procesos de tu empresa familiar para que sepas cuánto ganas de verdad.',
    proof: 'Más de 100 empresas acompañadas, principalmente en México.',
    pain: '¿Tu empresa crece conforme Dios le da a entender?',
    cta: 'Agenda tu diagnóstico gratis',
    ctaShort: 'Diagnóstico gratis'
  },

  program: {
    name: 'Programa de Aceleración',
    rhythm: 'Dos sesiones en línea por semana: una con la dirección y otra con tu equipo.',
    duration: 'Programa recomendado de 6 meses.',
    steps: [
      { n: 1, t: 'Diagnóstico gratis', d: 'Agenda una llamada. Te hacemos unas preguntas sobre tu empresa y en una segunda reunión te presentamos el diagnóstico: dónde estás perdiendo dinero, tiempo y control.' },
      { n: 2, t: 'Claridad en tus números', d: 'Armamos un panel de indicadores para que la dirección sepa, cada mes, si la empresa gana o pierde y cuánto.' },
      { n: 3, t: 'Roles y funciones claros', d: 'Con tu equipo definimos quién hace qué y estandarizamos las funciones clave, para que no todo dependa de ti.' },
      { n: 4, t: 'Metas mensuales y calendario de hitos', d: 'Cada persona clave se compromete a algo concreto cada semana; nosotros revisamos avances y compromisos contigo.' }
    ],
    deliverables: [
      'Panel de indicadores para la dirección (utilidad real, gana/pierde).',
      'Organigrama de roles y funciones estandarizadas.',
      'Objetivos mensuales.',
      'Calendario de hitos con compromisos semanales por persona clave.',
      'Seguimiento: 2 sesiones por semana (dirección + equipo).'
    ],
    pillars: [
      { t: 'Utilidad real', d: 'Identifica dónde se pierde margen y ejecuta un plan medible de seis meses.' },
      { t: 'Control del negocio', d: 'Recupera tiempo para dirigir y reduce la dependencia del dueño.' },
      { t: 'Equipo que responde', d: 'Define responsabilidades y mide avances cada semana.' }
    ],
    tiers: [ // sizes from current site; no prices
      { t: 'Pequeña empresa', d: '5 a 10 colaboradores' },
      { t: 'Mediana empresa', d: '11 a 30 colaboradores' },
      { t: 'Gran empresa', d: 'Más de 30 colaboradores' }
    ]
  },

  guarantee: { // ⚠️ needs Metrik's final OK
    short: 'Garantía: si en 6 meses no aumentamos al menos 20% tu utilidad real, te devolvemos tu dinero.',
    long: 'Si al terminar los 6 meses no logramos aumentar al menos 20% tu utilidad real, empezamos a devolverte tu dinero hasta el último peso, o seguimos trabajando contigo hasta lograrlo.',
    fine: 'Utilidad real = lo que le queda a tu empresa después de todos los gastos; el cálculo se define en el contrato. No prometemos ventas ni facturación: prometemos utilidad. Aplica completando los 6 meses, asistiendo a las sesiones e implementando los acuerdos.'
  },

  diagnostico: {
    block: 'Descubre qué está frenando a tu empresa. En una llamada revisamos tus números, tu equipo y tus procesos, y en una segunda reunión te mostramos el diagnóstico. Sin costo.',
    filter: 'Es para ti si tu empresa factura al menos $100,000 al mes y tiene al menos 5 años operando.',
    micro: 'Mira si tu negocio aplica',
    forWho: 'Dueños, socios directores o directores generales de empresas establecidas —de preferencia familiares— con equipo activo, más de 5 años operando, ventas de más de $100,000 al mes y 5 horas a la semana para implementar.',
    notFor: ['Negocios en fase de idea.', 'Quien busca resultados inmediatos sin dedicar tiempo a ejecutar.']
  },

  useCases: [
    { slug: 'utilidad-estancada', kicker: 'Utilidad estancada', t: 'Vendes, pero no sabes si ganas',
      d: 'Tu empresa vende, pero a fin de mes no sabes si ganaste o perdiste. Sin controles financieros ni medición de utilidad, el dinero se va sin que lo veas. Armamos tu panel de indicadores para que sepas cuánto ganas cada día y dónde se fuga el dinero.',
      line: 'Sabe cada mes si tu empresa gana o pierde, con un panel de indicadores hecho para tu negocio.' },
    { slug: 'empresa-que-depende-de-ti', kicker: 'Empresa que depende del dueño', t: 'Todo pasa por ti',
      d: 'Si sin ti no se toma ninguna decisión, tu empresa no puede crecer y tú no puedes descansar. Definimos roles, estandarizamos funciones y armamos un calendario de compromisos para que tu equipo avance sin que estés encima.',
      line: 'Haz que tu empresa familiar funcione sin depender de ti: roles, procesos y metas claras.',
      quote: { who: 'Manuel Benítez, fundador de Metrik', q: 'Pasé más de una década cuidando celosamente mi negocio, sin vacaciones de más de una semana. Hoy viajo al menos un mes al año y, cuando regreso, las cosas están mejor que cuando me fui.' } },
    { slug: 'planea-tu-2027', kicker: 'Planeación anual', t: 'Planea tu 2027',
      d: 'Un taller en línea para dueños de empresa: define tus metas de 2027, aterrízalas en objetivos medibles y sal con un plan.',
      line: 'Planea tu 2027 en un taller en línea y sal con un plan de utilidades listo para ejecutar.',
      taller: { date: '7 de enero de 2027', dateNote: 'Fecha tentativa', mode: 'En línea', cta: 'Reserva tu lugar', yearly: 'Lo hacemos cada año.',
        topics: ['Objetivos medibles (SMART) para tu empresa', 'IA para desglosar y priorizar tus metas', 'Balance entre vida personal y trabajo'] } }
  ],

  services: [
    { slug: 'eficiencia-operativa', t: 'Eficiencia operativa', d: 'Menos tiempo en tareas operativas, procesos automatizados y decisiones más rápidas.' },
    { slug: 'costos-y-finanzas', t: 'Costos y análisis financiero', d: 'Reduce gastos, maximiza utilidad, controla tu presupuesto y da seguimiento a tus indicadores.' },
    { slug: 'desarrollo-organizacional', t: 'Desarrollo organizacional', d: 'Liderazgo, gestión del cambio y capacitación continua para tu equipo.' },
    { slug: 'crecimiento-sostenible', t: 'Crecimiento sostenible', d: 'Planeación estratégica de largo plazo y adaptación a los cambios del mercado.' },
    { slug: 'satisfaccion-del-cliente', t: 'Satisfacción del cliente', d: 'Retención, fidelización y feedback para entender qué necesitan tus clientes.' },
    { slug: 'marketing-y-ventas', t: 'Medición de marketing y ventas', d: 'Mide lo que de verdad importa en marketing y ventas.' }
  ],
  servicesExtra: [
    { t: 'Diseño de KPIs', d: 'Indicadores por empresa, área y puesto, con fórmulas, metas, responsables, tableros y capacitación.' },
    { t: 'Reclutamiento especializado', d: 'Definimos el perfil, filtramos y evaluamos candidatos, entregamos una lista final y damos seguimiento tras la contratación.' }
  ],

  faq: [
    { q: '¿Para quién es?', a: 'Para dueños y directores de empresas familiares con al menos 5 años operando y que ya facturan (desde unos $100,000 al mes). Manufactura, comercio, alimentos, logística y servicios.' },
    { q: '¿Es presencial?', a: 'No. Todo es en línea, así que trabajamos con empresas de todo México y Latinoamérica.' },
    { q: '¿Cómo es el acompañamiento?', a: 'Dos sesiones por semana: una con la dirección y otra con tu equipo, con metas mensuales y revisión semanal de compromisos.' },
    { q: '¿Cuánto dura?', a: 'Recomendamos 6 meses; es el plazo de la garantía.' },
    { q: '¿Qué pasa en el diagnóstico?', a: 'Una llamada con preguntas sobre tu empresa y una segunda reunión donde te presentamos el diagnóstico. Es gratis.' },
    { q: '¿Cómo van a saber más de mi negocio que yo?', a: 'Tú conoces tu negocio; nosotros te damos los números y el sistema para verlo claro.' },
    { q: '¿Qué garantía tienen?', a: 'Si al terminar los 6 meses no logramos aumentar al menos 20% tu utilidad real, empezamos a devolverte tu dinero o seguimos trabajando contigo hasta lograrlo. Aplica completando los 6 meses, asistiendo a las sesiones e implementando los acuerdos; el cálculo de utilidad real se define en el contrato.' },
    { q: '¿Cómo se maneja la comunicación?', a: 'Por WhatsApp, para que sea rápida entre todos.' },
    { q: '¿Venden cursos?', a: 'No. Damos asesoría uno a uno.' },
    { q: '¿Cómo se gestionan los datos?', a: 'Organizamos y concentramos tus datos para que tomes mejores decisiones.' }
  ],

  testimonials: [ // real (from Metrik ads) — ⚠️ names/permission VALIDAR
    { name: 'Juan Jesús García', role: 'Cliente Metrik', video: true,
      q: 'El primer cambio y mejora que tuve en la empresa fue el poder saber cuánto nos ganábamos al día.',
      q2: 'Que aprendan a dominar el negocio y sobre todo su vida y sus tiempos.' },
    { name: 'Roberto Carlos Vargas', role: 'Cliente Metrik', video: true,
      q: 'Le estamos dando estabilidad financiera al negocio, estamos metiendo procesos, KPIs…',
      q2: 'Estar cara a cara con todas estas personas tan profesionales me ha abierto los ojos y la mente.' }
  ],

  founder: {
    name: 'Manuel Benítez',
    role: 'Fundador y director',
    bio: 'Manuel Benítez fundó Metrik Consultores para ayudar a otros dueños a poner orden en sus negocios y recuperar su tiempo. Es maestro en Innovación y Emprendimiento por la Universidad de Barcelona y mentor en programas de emprendimiento como Startup Weekend, MakeSense y Catapulta. Ha quebrado y levantado negocios — y lo cuenta: fue ponente en FuckUp Nights Puebla.',
    origin: 'Fue una de las razones por las que me volví consultor: ayudar a que más personas puedan poner orden en sus negocios y disfrutar de su tiempo.'
  },
  team: [
    { name: 'Manuel Benítez', role: 'Fundador y director' },
    { name: 'Alejandro Macip', role: 'Ventas' },
    { name: 'Chío', role: 'Imagen y campañas' }
  ]
};

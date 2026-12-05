
(function () {
  var P = '/assets/mock/p/';
  function photo(id) {
    return { sq: P + id + '-sq.jpg', portrait: P + id + '-45.jpg', cut: P + id + '-cut.png' };
  }

  window.METRIK_REVIEWS = [
    {
      id: 'r01', name: 'Roberto G.', gender: 'm', role: 'Dueño · ferretería', city: 'Guadalajara, Jal.',
      platform: 'google', stars: 5, date: 'hace 2 meses', photo: photo('p07'),
      quote: 'Llevaba toda la vida en la ferretería y nunca supe bien qué línea me dejaba dinero. Con el panel de indicadores por fin sé si gano o pierdo cada mes, sin esperar al contador.'
    },
    {
      id: 'r02', name: 'Laura M.', gender: 'f', role: 'Dueña · distribuidora de productos de limpieza', city: 'Ciudad de México',
      platform: 'google', stars: 5, date: 'hace 3 semanas', photo: photo('p13'),
      quote: 'Yo era el cuello de botella de todo. Definimos roles claros y cada quien sabe qué le toca y a quién reporta. Ya puedo salir de la oficina sin que se detenga la operación.'
    },
    {
      id: 'r03', name: 'Jorge L.', gender: 'm', role: 'Director general · distribuidora de abarrotes', city: 'Monterrey, N.L.',
      platform: 'linkedin', stars: 5, date: 'hace 1 mes', photo: photo('p05'),
      quote: 'Las sesiones semanales nos cambiaron la forma de dirigir. Revisamos los mismos indicadores cada lunes, acordamos pendientes y les damos seguimiento. Dejamos de apagar fuegos y empezamos a planear.'
    },
    {
      id: 'r04', name: 'Patricia H.', gender: 'f', role: 'Dueña · dulcería mayorista', city: 'Toluca, Edo. Méx.',
      platform: 'facebook', stars: 5, date: 'hace 2 meses', photo: photo('p14'),
      quote: 'Vendíamos mucho pero no veíamos la utilidad. Metrik nos ayudó a ordenar costos y precios por producto. Hoy tomo decisiones con números en la mano y no con corazonadas.'
    },
    {
      id: 'r05', name: 'Ernesto V.', gender: 'm', role: 'Director · empresa agrícola familiar', city: 'Culiacán, Sin.',
      platform: 'google', stars: 5, date: 'hace 4 meses', photo: photo('p03'),
      quote: 'Somos tres hermanos en el negocio y cada quien jalaba para su lado. Con la planeación anual nos pusimos de acuerdo en hacia dónde vamos y quién responde por cada área.'
    },
    {
      id: 'r06', name: 'Mariana C.', gender: 'f', role: 'Directora general · transporte de carga', city: 'Monterrey, N.L.',
      platform: 'linkedin', stars: 5, date: 'hace 3 meses', photo: photo('p18'),
      quote: 'Heredé la empresa de mi papá y todo estaba en su cabeza. Documentamos los procesos clave, armamos el organigrama y ahora el equipo puede operar sin depender de una sola persona.'
    },
    {
      id: 'r07', name: 'Daniel R.', gender: 'm', role: 'Socio · restaurantes familiares', city: 'Puebla, Pue.',
      platform: 'instagram', stars: 5, date: 'hace 5 semanas', photo: photo('p08'),
      quote: 'Cada sucursal trabajaba a su manera. Estandarizamos procesos y medimos lo mismo en todas. Ahora en la junta semanal vemos rápido dónde está el problema y quién lo resuelve.'
    },
    {
      id: 'r08', name: 'Rosa E.', gender: 'f', role: 'Fundadora · panadería familiar', city: 'Oaxaca, Oax.',
      platform: 'facebook', stars: 5, date: 'hace 2 meses', photo: photo('p17'),
      quote: 'Pensaba que esto de los indicadores era para empresas grandes. Me lo explicaron sencillo y hoy reviso mi tablero cada semana. Por primera vez sé cuánto me cuesta hacer cada pan.'
    },
    {
      id: 'r09', name: 'Andrés P.', gender: 'm', role: 'Director comercial · fábrica de muebles', city: 'León, Gto.',
      platform: 'linkedin', stars: 5, date: 'hace 6 semanas', photo: photo('p11'),
      quote: 'Lo que más valoro es la disciplina. No nos dieron un reporte bonito para guardarlo en un cajón; nos acompañaron cada semana hasta que el equipo adoptó la forma de trabajar.'
    },
    {
      id: 'r10', name: 'Verónica D.', gender: 'f', role: 'Directora de operaciones · planta de plásticos', city: 'San Luis Potosí, S.L.P.',
      platform: 'google', stars: 5, date: 'hace 1 mes', photo: photo('p21'),
      quote: 'En la planta todo era urgente. Con indicadores de producción y responsables claros, los supervisores resuelven sin escalar todo a dirección. Yo por fin tengo tiempo para pensar en crecer.'
    },
    {
      id: 'r11', name: 'Miguel T.', gender: 'm', role: 'Dueño · refaccionaria', city: 'Mérida, Yuc.',
      platform: 'google', stars: 5, date: 'hace 3 meses', photo: photo('p09'),
      quote: 'Tenía inventario de sobra y caja apretada, y no entendía por qué. El panel mensual me mostró qué productos no rotaban. Ahora compro con información y duermo más tranquilo.'
    },
    {
      id: 'r12', name: 'Guadalupe R.', gender: 'f', role: 'Dueña · farmacias familiares', city: 'Morelia, Mich.',
      platform: 'facebook', stars: 5, date: 'hace 2 meses', photo: photo('p23'),
      quote: 'Mis hijos ya trabajan conmigo y no sabíamos cómo repartir responsabilidades sin pelearnos. Definimos roles, reglas y una junta semanal. La familia y el negocio están mucho más en paz.'
    },
    {
      id: 'r13', name: 'Héctor S.', gender: 'm', role: 'Dueño · taller de maquinados', city: 'Saltillo, Coah.',
      platform: 'google', stars: 5, date: 'hace 7 semanas', photo: photo('p04'),
      quote: 'Cotizaba al tanteo y en algunos trabajos perdía sin darme cuenta. Ahora tengo claro el costo real de cada pedido y sé cuáles conviene aceptar. Es otra forma de llevar el taller.'
    },
    {
      id: 'r14', name: 'Teresa J.', gender: 'f', role: 'Dueña · comercializadora de frutas y verduras', city: 'Iztapalapa, CDMX',
      platform: 'instagram', stars: 5, date: 'hace 1 mes', photo: photo('p16'),
      quote: 'Antes todo lo llevaba en libretas. Hoy tengo mis números en un tablero sencillo que reviso desde el celular, y mi equipo sabe exactamente qué tiene que reportar cada día.'
    },
    {
      id: 'r15', name: 'Luis A.', gender: 'm', role: 'Segunda generación · tiendas de materiales', city: 'Querétaro, Qro.',
      platform: 'google', stars: 5, date: 'hace 2 semanas', photo: photo('p10'),
      quote: 'Recibir el negocio de mi papá daba miedo. Metrik nos ayudó a poner por escrito cómo se hacen las cosas y a medir lo importante. La transición fue ordenada y sin sustos.'
    },
    {
      id: 'r16', name: 'Claudia N.', gender: 'f', role: 'Directora · constructora familiar', city: 'Chihuahua, Chih.',
      platform: 'google', stars: 5, date: 'hace 4 meses', photo: photo('p22'),
      quote: 'Cada obra parecía un mundo aparte. Con la planeación anual y el seguimiento semanal sabemos qué obra deja utilidad y cuál nos está costando. Dirigimos con datos, no con intuición.'
    }
  ];

  window.METRIK_OUTCOMES = [
    {
      id: 'o01', company: 'Distribuidora de abarrotes · Monterrey', headline: 'Panel de indicadores mensual',
      result: 'El dueño sabe cada mes si la empresa gana o pierde, sin esperar el cierre contable.', scene: '/assets/mock/scenes/s06-mostrador-abarrotes.jpg'
    },
    {
      id: 'o02', company: 'Planta de plásticos · San Luis Potosí', headline: 'Roles y responsables por área',
      result: 'Los supervisores resuelven en piso y dirección deja de ser el cuello de botella.', scene: '/assets/mock/scenes/s05-planta-produccion.jpg'
    },
    {
      id: 'o03', company: 'Restaurantes familiares · Puebla', headline: 'Procesos estandarizados por sucursal',
      result: 'Todas las sucursales operan y se miden igual, y los problemas se detectan a tiempo.', scene: '/assets/mock/scenes/s03-sesion-equipo.jpg'
    },
    {
      id: 'o04', company: 'Empresa agrícola familiar · Culiacán', headline: 'Planeación anual entre socios',
      result: 'Los hermanos socios comparten un mismo plan y cada área tiene un responsable claro.', scene: '/assets/mock/scenes/s02-planeacion-mesa.jpg'
    },
    {
      id: 'o05', company: 'Transporte de carga · Monterrey', headline: 'Manual de procesos clave',
      result: 'La operación ya no depende de la memoria del fundador y el equipo trabaja con autonomía.', scene: '/assets/mock/scenes/s01-reunion-direccion.jpg'
    },
    {
      id: 'o06', company: 'Taller de maquinados · Saltillo', headline: 'Costeo real por pedido',
      result: 'Cada cotización parte del costo real y se dejan de aceptar trabajos que no convienen.', scene: '/assets/mock/scenes/s08-taller.jpg'
    },
    {
      id: 'o07', company: 'Comercializadora de frutas · CDMX', headline: 'Sesiones semanales de dirección',
      result: 'Una junta corta cada semana con los mismos indicadores y acuerdos con seguimiento.', scene: '/assets/mock/scenes/s07-sesion-escritorio.jpg'
    },
    {
      id: 'o08', company: 'Tiendas de materiales · Querétaro', headline: 'Sucesión ordenada a la segunda generación',
      result: 'La nueva generación recibe el negocio con procesos escritos y números claros.', scene: '/assets/mock/scenes/s04-almacen-equipo.jpg'
    }
  ];
})();

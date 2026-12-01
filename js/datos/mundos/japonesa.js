// === MUNDO CULTURAL: JAPONESA (MAPA EXPANDIDO 36x24 + 2 SUBZONAS) ===
(function () {
  'use strict';
  const d = window.Juego.datos;
  const C = d._constructorMundo;
  const sp = C.clonarSpriteNpc;

  // Carta rara exclusiva de puzzle: tsukuyomi
  // 12 cartas restantes
  C.construirCulturaEstandar({
    prefijo: 'japonesa',
    mapaId: 'mapa_japonesa',
    nombre: 'Bosque de Inari y Jardines',
    cultura: 'Japonesa',
    variante: 'rio',
    bordeHub: 'oeste',
    spawnInicio: { x: 3, y: 11 },
    spawnsExtra: { desde_yoruba: { x: 28, y: 20 }, desde_china: { x: 33, y: 16 } },
    tema: {
      suelo: '#d1d5db', pasto: '#15803d', agua: '#0369a1', muro: '#7f1d1d',
      muroSecretoGrieta: '#fda4af', portal: '#f43f5e', atajo: '#f472b6',
      puerta: '#eab308', ambiente: 'petalos', colorAmbiente: '#f9a8d4', estiloArbol: 'sakura'
    },
    zonas: [
      { id: 'zj_aldea', nombre: 'Sendero de Faroles y Cerezos', tipoZona: 'poblado', x: 0, y: 0, w: 12, h: 24, paleta: { suelo: '#e5e7eb', pasto: '#166534', agua: '#0284c7', muro: '#991b1b' } },
      { id: 'zj_bambu', nombre: 'Bosque de Bambú y Carpas', tipoZona: 'bosque', x: 12, y: 0, w: 13, h: 24, paleta: { suelo: '#cbd5e1', pasto: '#15803d', agua: '#0369a1', muro: '#7f1d1d' } },
      { id: 'zj_santuario', nombre: 'Santuario Torii y Jardín Zen', tipoZona: 'santuario', x: 25, y: 0, w: 11, h: 24, paleta: { suelo: '#f1f5f9', pasto: '#3f6212', agua: '#1e40af', muro: '#b91c1c' } }
    ],
    nombreMuroSecreto: 'Biombo de Piedra Musgosa',
    nombreZonaSecreta: 'Jardín Secreto de Amaterasu',
    nombreCueva: 'Gruta de las Cuerdas Sagradas',
    nombreCamara: 'Cámara del Espejo Nocturno',
    tesoroCamara: { tipo: 'reliquia', id: 'rel_reloj_arena', cantidad: 1 },
    conexiones: [
      { x: 0, y: 11, tipo: 'borde', etiqueta: 'Oeste: Encrucijada de los Mitos', destinoMapa: 'hub_encrucijada', destinoSpawn: 'desde_japonesa' }
    ],
    objetosExtra: [
      { id: 'atj_japonesa_yoruba', tipo: 'atajo', x: 3, y: 18, nombre: 'Senda oculta a Osogbo', destinoMapa: 'mapa_yoruba', destinoSpawn: 'desde_japonesa' },
      { id: 'atj_japonesa_china', tipo: 'atajo', x: 33, y: 16, nombre: 'Travesía marítima a Kunlun', destinoMapa: 'mapa_china', destinoSpawn: 'desde_japonesa' }
    ],
    sitiosTextos: {
      vestigio1: { nombre: 'Pabellón del Té y Tatami', detalle: 'Esteras tejidas con teteras cerámicas junto al puente rojo.', lore: 'El camino del té cultivaba serenidad, hospitalidad y atención al detalle estacional.' },
      vestigio2: { nombre: 'Campana de Bronce del Bosque', detalle: 'Gran campana suspendida entre cañas de bambú verde.', lore: 'Su resonancia marcaba el cambio entre el crepúsculo y las horas nocturnas.' },
      runa1: { nombre: 'Tablilla Ema del Sendero', detalle: '', texto: 'Símbolos votivos tradicionales: "El bambú se inclina ante el vendaval y permanece en pie."' },
      runa2: { nombre: 'Estela del Jardín Seco', detalle: '', texto: 'Inscripción serena: "Quien ordena los astros de la noche calma las mareas del este."' }
    },
    puzzle: {
      tipo: 'secuencia',
      nombre: 'Jardín de la Grulla y la Luna',
      descripcion: 'Ordena las etapas del ciclo lunar que preside Tsukuyomi.',
      elementos: ['Cuarto Creciente', 'Luna Llena', 'Cuarto Menguante', 'Tormenta Solar'],
      solucion: ['Cuarto Creciente', 'Luna Llena', 'Cuarto Menguante'],
      pistas: [
        'Excluye el fenómeno solar; solo intervienen las fases lunares.',
        'Comienza cuando la luna crece y termina cuando mengua.',
        'Secuencia: Cuarto Creciente, Luna Llena, Cuarto Menguante.'
      ],
      loreExito: 'Un reflejo plateado reposa sobre el estanque y despierta a Tsukuyomi.'
    },
    cartaPuzzleRaraId: 'tsukuyomi',
    cartasMapaPrincipal: ['kitsune', 'benzaiten', 'inari_okami', 'raijin', 'fujin', 'bishamonten', 'kagutsuchi', 'susanoo', 'hachiman', 'amaterasu'],
    cartasCueva: ['izanami'],
    cartasCamara: ['izanagi'],
    indiceCartaSecreta: 9,
    decoracionesTipos: ['arco_torii', 'cerezo_sakura', 'bambu_verde', 'farol', 'puente_rojo', 'jardin_zen', 'campana_templo', 'grulla', 'carpa'],
    npcs: [
      {
        id: 'npc_japonesa_guia', nombre: 'Haruka, Cuidadora de Faroles', tipo: 'guia_local', rol: 'guia_local', cultura: 'Japonesa',
        mapa: 'mapa_japonesa', posicion: { x: 5, y: 10 }, sprite: sp({}, { pelo: '#0f172a', tunica: '#be123c', detalle: '#fbcfe8' }),
        dialogos: [{ id: 'dlg_jp_g', lineas: ['Por el sendero de cerezos llegarás al bosque de bambú y al Santuario Torii. El camino este enlaza por mar con China.'] }]
      },
      {
        id: 'npc_japonesa_erudito', nombre: 'Kenji el Calígrafo', tipo: 'erudito', rol: 'erudito', cultura: 'Japonesa',
        mapa: 'mapa_japonesa', posicion: { x: 20, y: 10 }, sprite: sp({}, { pelo: '#475569', tunica: '#1e3a8a', detalle: '#e2e8f0' }),
        dialogos: [{ id: 'dlg_jp_e', lineas: ['El Jardín de la Grulla sigue el ciclo exacto de la luna: creciente, llena y menguante.'] }]
      },
      {
        id: 'npc_japonesa_viajero', nombre: 'Sora, Mensajera del Bosque', tipo: 'viajero', rol: 'viajero', cultura: 'Japonesa',
        mapa: 'mapa_japonesa', posicion: { x: 27, y: 14 }, sprite: sp({}, { pelo: '#1e293b', tunica: '#0f766e', detalle: '#f9a8d4' }),
        dialogos: [{ id: 'dlg_jp_v', lineas: ['Las hojas de cerezo señalan el muro oculto al noreste del santuario.'] }]
      },
      {
        id: 'npc_japonesa_estratega', nombre: 'Takeda, Estratega del Santuario', tipo: 'estratega', rol: 'estratega', cultura: 'Japonesa',
        mapa: 'mapa_japonesa', posicion: { x: 30, y: 14 }, jefesQueAconseja: ['jefe_ao_guang', 'jefe_surtr'],
        sprite: sp({}, { pelo: '#0f172a', tunica: '#1d4ed8', detalle: '#facc15' }),
        dialogos: [{ id: 'dlg_jp_est', lineas: ['Rayo y Aire de estas tierras rompen con facilidad defensas de agua y tormenta.'] }]
      }
    ]
  });
})();

// === MUNDO CULTURAL: INCA (MAPA PROPIO 36x24 + 2 SUBZONAS) ===
(function () {
  'use strict';
  const d = window.Juego.datos;
  const C = d._constructorMundo;
  const sp = C.clonarSpriteNpc;

  // 10 cartas: mama_quilla (rara -> puzzle exclusivo), mama_cocha, chaska, kon, urcuchillay, viracocha, inti, illapa, pachamama, supay
  C.construirCulturaEstandar({
    prefijo: 'inca',
    mapaId: 'mapa_inca',
    nombre: 'Andenes del Qhapaq Ñan e Intihuatana',
    cultura: 'Inca',
    variante: 'rio',
    bordeHub: null,
    limpiarDeHub: true,
    spawnInicio: { x: 4, y: 11 },
    spawnsExtra: { desde_mexica: { x: 32, y: 15 } },
    portalHub: {
      destinoMapa: 'mapa_inca',
      spawnName: 'desde_inca',
      spawnPos: { x: 21, y: 13 },
      conexion: { x: 22, y: 13, tipo: 'puerta', etiqueta: 'Portal: Andenes del Qhapaq Ñan (Inca)', destinoMapa: 'mapa_inca', destinoSpawn: 'desde_hub' }
    },
    tema: {
      suelo: '#a8a29e', pasto: '#4d7c0f', agua: '#0284c7', muro: '#57534e',
      muroSecretoGrieta: '#fde047', portal: '#eab308', atajo: '#38bdf8',
      puerta: '#f59e0b', ambiente: 'polvo', colorAmbiente: '#fef08a', estiloArbol: 'pino'
    },
    zonas: [
      { id: 'zi_andenes', nombre: 'Andenes Agrícolas y Qollqas', tipoZona: 'poblado', x: 0, y: 0, w: 12, h: 24, paleta: { suelo: '#d6d3d1', pasto: '#65a30d', agua: '#0284c7', muro: '#78716c' } },
      { id: 'zi_valle', nombre: 'Acueductos y Pajonales de Ichu', tipoZona: 'montana', x: 12, y: 0, w: 13, h: 24, paleta: { suelo: '#a8a29e', pasto: '#4d7c0f', agua: '#0369a1', muro: '#57534e' } },
      { id: 'zi_inti', nombre: 'Recinto del Intihuatana', tipoZona: 'santuario', x: 25, y: 0, w: 11, h: 24, paleta: { suelo: '#78716c', pasto: '#3f6212', agua: '#1e3a8a', muro: '#44403c' } }
    ],
    nombreMuroSecreto: 'Sillar Poligonal Desplazable',
    nombreZonaSecreta: 'Observatorio Secreto de los Astros',
    nombreCueva: 'Gruta del Uku Pacha',
    nombreCamara: 'Cámara del Quipu Dorado',
    tesoroCamara: { tipo: 'reliquia', id: 'rel_cetro_astral', cantidad: 1 },
    conexiones: [
      { x: 2, y: 11, tipo: 'puerta', etiqueta: 'Portal: Encrucijada de los Mitos', destinoMapa: 'hub_encrucijada', destinoSpawn: 'desde_inca' }
    ],
    objetosExtra: [
      { id: 'atj_inca_mexica', tipo: 'atajo', x: 33, y: 15, nombre: 'Ruta solar hacia Tenochtitlan', destinoMapa: 'mapa_mexica', destinoSpawn: 'desde_hub' }
    ],
    sitiosTextos: {
      vestigio1: { nombre: 'Registro de Quipus', detalle: 'Cuerdas anudadas de colores ordenadas bajo el techo de madera.', lore: 'Los quipucamayoc llevaban cuentas de cosechas, censos y calendarios mediante nudos decimales.' },
      vestigio2: { nombre: 'Cántaros Aríbalo del Valle', detalle: 'Vasijas de base cónica junto al acueducto de piedra ensamblada.', lore: 'La forma del aríbalo facilitaba transportarlo equilibrado por los senderos de montaña.' },
      runa1: { nombre: 'Reloj Solar Intihuatana', detalle: '', texto: 'Observación astronómica andina: "Cuando las sombras se acortan al mediodía, el ciclo del cultivo se renueva."' },
      runa2: { nombre: 'Losa del Observatorio Lunar', detalle: '', texto: 'Inscripción andina: "El manto plateado nocturno marca las mareas y los meses lunares."' }
    },
    puzzle: {
      tipo: 'alineacion',
      nombre: 'Observatorio del Manto Plateado',
      descripcion: 'Selecciona el cuerpo celeste asociado a Mama Quilla y el cómputo de los meses andinos.',
      elementos: ['Ciclo Lunar Plateado', 'Volcán Activo', 'Viento Costero', 'Caudal de Arena'],
      solucion: ['Ciclo Lunar Plateado'],
      pistas: [
        'La Losa del Observatorio habla del manto plateado nocturno.',
        'Busca la opción vinculada al calendario lunar.',
        'Selecciona: Ciclo Lunar Plateado.'
      ],
      loreExito: 'Un halo plateado ilumina la piedra poligonal y revela a Mama Quilla.'
    },
    cartaPuzzleRaraId: 'mama_quilla',
    cartasMapaPrincipal: ['mama_cocha', 'chaska', 'kon', 'urcuchillay', 'viracocha', 'inti', 'illapa'],
    cartasCueva: ['supay'],
    cartasCamara: ['pachamama'],
    indiceCartaSecreta: 4,
    decoracionesTipos: ['muro_poligonal', 'intihuatana_reloj', 'andenes_cultivo', 'ichu_andino', 'quenua_andina', 'flor_kantuta', 'quipu_colgante', 'cantaro_aribalo', 'acueducto_piedra', 'llama_andina'],
    npcs: [
      {
        id: 'npc_inca_guia', nombre: 'Tupac, Chasqui del Qhapaq Ñan', tipo: 'guia_local', rol: 'guia_local', cultura: 'Inca',
        mapa: 'mapa_inca', posicion: { x: 6, y: 10 }, sprite: sp({}, { pelo: '#0f172a', tunica: '#b91c1c', detalle: '#facc15' }),
        dialogos: [
          { id: 'dlg_in_gp', condicion: { tipo: 'puzzle', id: 'puzzle_inca' }, lineas: ['El observatorio refleja ahora el ciclo lunar completo gracias a tu hallazgo.'] },
          { id: 'dlg_in_g', lineas: ['La calzada conecta los andenes agrícolas con el valle de acueductos y el Recinto del Intihuatana.'] }
        ]
      },
      {
        id: 'npc_inca_erudito', nombre: 'Kori, Lectora de Quipus', tipo: 'erudito', rol: 'erudito', cultura: 'Inca',
        mapa: 'mapa_inca', posicion: { x: 20, y: 10 }, sprite: sp({}, { pelo: '#1c1917', tunica: '#0284c7', detalle: '#fef08a' }),
        dialogos: [{ id: 'dlg_in_e', lineas: ['El Observatorio del Manto Plateado honra el Ciclo Lunar Plateado de Mama Quilla.'] }]
      },
      {
        id: 'npc_inca_guardian', nombre: 'Sairi, Guardián del Intihuatana', tipo: 'guardian', rol: 'guardian', cultura: 'Inca',
        mapa: 'mapa_inca', posicion: { x: 29, y: 10 }, sprite: sp({}, { pelo: '#1e293b', tunica: '#57534e', detalle: '#eab308' }),
        dialogos: [{ id: 'dlg_in_gu', lineas: ['Un sillar poligonal desplazable en el muro noreste conduce al Observatorio Secreto de los Astros.'] }]
      },
      {
        id: 'npc_inca_mercader', nombre: 'Amaru, Mercader de la Sierra', tipo: 'mercader', rol: 'mercader', cultura: 'Inca',
        mapa: 'mapa_inca', posicion: { x: 9, y: 14 }, inventarioId: 'tienda_encrucijada',
        sprite: sp({}, { pelo: '#451a03', tunica: '#9333ea', detalle: '#facc15' }),
        dialogos: [{ id: 'dlg_in_m', lineas: ['Traigo reliquias de altura y compro cartas duplicadas para tu viaje.'] }]
      },
      {
        id: 'npc_inca_estratega', nombre: 'Manco, Estratega del Observatorio', tipo: 'estratega', rol: 'estratega', cultura: 'Inca',
        mapa: 'mapa_inca', posicion: { x: 28, y: 14 }, jefesQueAconseja: ['jefe_tezcatlipoca', 'jefe_ao_guang'],
        sprite: sp({}, { pelo: '#0f172a', tunica: '#1d4ed8', detalle: '#fde047' }),
        dialogos: [{ id: 'dlg_in_est', lineas: ['Cosmos, tierra, rayo y hielo de los Andes responden con eficacia ante Tezcatlipoca y Ao Guang.'] }]
      }
    ]
  });
})();

// === MUNDO CULTURAL: CELTA (MAPA PROPIO 36x24 + 2 SUBZONAS) ===
(function () {
  'use strict';
  const d = window.Juego.datos;
  const C = d._constructorMundo;
  const sp = C.clonarSpriteNpc;

  // 10 cartas: aengus (rara -> puzzle exclusivo), brigid, balor, the_dagda, morrigan, lugh, cernunnos, nuada, manannan_mac_lir, scathach
  C.construirCulturaEstandar({
    prefijo: 'celta',
    mapaId: 'mapa_celta',
    nombre: 'Bosque de Robles y Círculos Megalíticos',
    cultura: 'Celta',
    variante: 'islas',
    bordeHub: null,
    limpiarDeHub: true,
    spawnInicio: { x: 4, y: 11 },
    spawnsExtra: { desde_nordica: { x: 32, y: 15 } },
    portalHub: {
      destinoMapa: 'mapa_celta',
      spawnName: 'desde_celta',
      spawnPos: { x: 7, y: 14 },
      conexion: { x: 6, y: 14, tipo: 'puerta', etiqueta: 'Portal: Bosque de Robles (Celta)', destinoMapa: 'mapa_celta', destinoSpawn: 'desde_hub' }
    },
    tema: {
      suelo: '#94a3b8', pasto: '#14532d', agua: '#0369a1', muro: '#475569',
      muroSecretoGrieta: '#4ade80', portal: '#10b981', atajo: '#38bdf8',
      puerta: '#eab308', ambiente: 'hojas', colorAmbiente: '#86efac', estiloArbol: 'roble'
    },
    zonas: [
      { id: 'zc_aldea', nombre: 'Claro de Menhires y Herbolaria', tipoZona: 'poblado', x: 0, y: 0, w: 12, h: 24, paleta: { suelo: '#a8a29e', pasto: '#166534', agua: '#0284c7', muro: '#57534e' } },
      { id: 'zc_robledal', nombre: 'Robledal Esmeralda y Manantial', tipoZona: 'bosque', x: 12, y: 0, w: 13, h: 24, paleta: { suelo: '#94a3b8', pasto: '#14532d', agua: '#0369a1', muro: '#475569' } },
      { id: 'zc_dolmen', nombre: 'Santuario del Gran Dolmen', tipoZona: 'ruinas', x: 25, y: 0, w: 11, h: 24, paleta: { suelo: '#64748b', pasto: '#3f6212', agua: '#1e3a8a', muro: '#334155' } }
    ],
    nombreMuroSecreto: 'Losa Cubierta de Musgo',
    nombreZonaSecreta: 'Soto de los Tejos Sagrados',
    nombreCueva: 'Gruta de las Nieblas de Tir na nÓg',
    nombreCamara: 'Cámara del Caldero Antiguo',
    tesoroCamara: { tipo: 'moneda', cantidad: 42 },
    conexiones: [
      { x: 2, y: 11, tipo: 'puerta', etiqueta: 'Portal: Encrucijada de los Mitos', destinoMapa: 'hub_encrucijada', destinoSpawn: 'desde_celta' }
    ],
    objetosExtra: [
      { id: 'atj_celta_nordica', tipo: 'atajo', x: 33, y: 15, nombre: 'Travesía marítima a Midgard', destinoMapa: 'mapa_nordica', destinoSpawn: 'desde_hub' }
    ],
    sitiosTextos: {
      vestigio1: { nombre: 'Caldero de Bronce Repujado', detalle: 'Recipiente ceremonial apoyado junto a la mesa herbolaria.', lore: 'Los calderos de hierro y bronce representaban abundancia y hospitalidad comunitaria.' },
      vestigio2: { nombre: 'Arpa de Madera Tallada', detalle: 'Instrumento de cuerdas junto al manantial del robledal.', lore: 'La música de arpa acompañaba relatos épicos e historias genealógicas.' },
      runa1: { nombre: 'Menhir de los Entrelazos', detalle: '', texto: 'Motivo espiral triskelion ornamental: "Tres caminos confluyen en el claro sin principio ni fin."' },
      runa2: { nombre: 'Losa del Círculo Megalítico', detalle: '', texto: 'Inscripción del santuario: "El canto de las aves y el acorde del arpa llaman al joven de la armonía."' }
    },
    puzzle: {
      tipo: 'ofrenda',
      nombre: 'Dolmen de los Cuatro Dones',
      descripcion: 'Escoge el símbolo de concordia y poesía ligado a Aengus.',
      elementos: ['Arpa y Aves Blancas', 'Maza de Hierro', 'Yunque de Bronce', 'Remo Roto'],
      solucion: ['Arpa y Aves Blancas'],
      pistas: [
        'Aengus no se asocia con armas pesadas ni herramientas marítimas.',
        'La Losa del Círculo menciona aves y música de cuerdas.',
        'Selecciona: Arpa y Aves Blancas.'
      ],
      loreExito: 'Un acorde suave recorre el dolmen y aparece Aengus.'
    },
    cartaPuzzleRaraId: 'aengus',
    cartasMapaPrincipal: ['brigid', 'balor', 'the_dagda', 'morrigan', 'lugh', 'cernunnos', 'nuada'],
    cartasCueva: ['manannan_mac_lir'],
    cartasCamara: ['scathach'],
    indiceCartaSecreta: 3,
    decoracionesTipos: ['menhir_musgoso', 'dolmen_piedra', 'cruz_alta', 'roble_milenario', 'tejo_sagrado', 'helecho_esmeralda', 'caldero_bronce', 'arpa_madera', 'manantial_piedra', 'fauna'],
    npcs: [
      {
        id: 'npc_celta_guia', nombre: 'Maeve, Guardiana del Robledal', tipo: 'guia_local', rol: 'guia_local', cultura: 'Celta',
        mapa: 'mapa_celta', posicion: { x: 6, y: 10 }, sprite: sp({}, { pelo: '#9a3412', tunica: '#15803d', detalle: '#facc15' }),
        dialogos: [{ id: 'dlg_ce_g', lineas: ['El robledal une el claro de menhires con la Gruta de Tir na nÓg y el Santuario del Dolmen.'] }]
      },
      {
        id: 'npc_celta_erudito', nombre: 'Taliesin el Bardo', tipo: 'erudito', rol: 'erudito', cultura: 'Celta',
        mapa: 'mapa_celta', posicion: { x: 20, y: 10 }, sprite: sp({}, { pelo: '#cbd5e1', tunica: '#0f766e', detalle: '#fde047' }),
        dialogos: [{ id: 'dlg_ce_e', lineas: ['Para despertar el Dolmen de los Cuatro Dones ofrece el símbolo del Arpa y Aves Blancas.'] }]
      },
      {
        id: 'npc_celta_viajero', nombre: 'Cormac el Caminante', tipo: 'viajero', rol: 'viajero', cultura: 'Celta',
        mapa: 'mapa_celta', posicion: { x: 28, y: 14 }, sprite: sp({}, { pelo: '#78350f', tunica: '#475569', detalle: '#86efac' }),
        dialogos: [{ id: 'dlg_ce_v', lineas: ['Hacia el noreste crece el Soto de los Tejos Sagrados tras una losa cubierta de musgo.'] }]
      },
      {
        id: 'npc_celta_estratega', nombre: 'Fionn, Estratega del Círculo', tipo: 'estratega', rol: 'estratega', cultura: 'Celta',
        mapa: 'mapa_celta', posicion: { x: 10, y: 14 }, jefesQueAconseja: ['jefe_surtr', 'jefe_tezcatlipoca'],
        sprite: sp({}, { pelo: '#451a03', tunica: '#1d4ed8', detalle: '#4ade80' }),
        dialogos: [{ id: 'dlg_ce_est', lineas: ['Las fuerzas de naturaleza, aire y luz del panteón celta son clave contra Surtr y Tezcatlipoca.'] }]
      }
    ]
  });
})();

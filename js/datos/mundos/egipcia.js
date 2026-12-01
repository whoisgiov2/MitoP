// === MUNDO CULTURAL: EGIPCIA (MAPA EXPANDIDO 36x24 + 2 SUBZONAS) ===
(function () {
  'use strict';
  const d = window.Juego.datos;
  const C = d._constructorMundo;
  const sp = C.clonarSpriteNpc;

  // Carta rara exclusiva de puzzle: thoth
  // 12 cartas restantes
  C.construirCulturaEstandar({
    prefijo: 'egipcia',
    mapaId: 'mapa_egipcia',
    nombre: 'Ribera del Nilo y Necrópolis',
    cultura: 'Egipcia',
    variante: 'rio',
    bordeHub: null,
    spawnInicio: { x: 4, y: 11 },
    spawnsExtra: { desde_griega: { x: 32, y: 16 }, desde_mexica: { x: 32, y: 19 } },
    tema: {
      suelo: '#eab308', pasto: '#4d7c0f', agua: '#0284c7', muro: '#b45309',
      muroSecretoGrieta: '#fef08a', portal: '#f59e0b', atajo: '#38bdf8',
      puerta: '#facc15', ambiente: 'arena', colorAmbiente: '#fde68a', estiloArbol: 'palma'
    },
    zonas: [
      { id: 'ze_ribera', nombre: 'Canales de Riego y Palmares', tipoZona: 'costa', x: 0, y: 0, w: 12, h: 24, paleta: { suelo: '#d6b665', pasto: '#15803d', agua: '#0284c7', muro: '#92400e' } },
      { id: 'ze_dunas', nombre: 'Desierto de Arenisca y Pilonas', tipoZona: 'desierto', x: 12, y: 0, w: 13, h: 24, paleta: { suelo: '#eab308', pasto: '#65a30d', agua: '#0369a1', muro: '#b45309' } },
      { id: 'ze_necropoli', nombre: 'Avenida de Obeliscos', tipoZona: 'ruinas', x: 25, y: 0, w: 11, h: 24, paleta: { suelo: '#d6c39c', pasto: '#854d0e', agua: '#1e3a8a', muro: '#78350f' } }
    ],
    nombreMuroSecreto: 'Losa Sellada de Arenisca',
    nombreZonaSecreta: 'Cámara Interior de los Papiros',
    nombreCueva: 'Gruta del Escarabajo Dorado',
    nombreCamara: 'Cámara del Escriba',
    tesoroCamara: { tipo: 'esencia', cantidad: 3 },
    conexiones: [
      { x: 2, y: 11, tipo: 'puerta', etiqueta: 'Portal: Encrucijada de los Mitos', destinoMapa: 'hub_encrucijada', destinoSpawn: 'desde_egipcia' }
    ],
    objetosExtra: [
      { id: 'atj_egipcia_griega', tipo: 'atajo', x: 33, y: 16, nombre: 'Ruta marítima a Ítaca', destinoMapa: 'mapa_griega', destinoSpawn: 'desde_egipcia' }
    ],
    sitiosTextos: {
      vestigio1: { nombre: 'Ánforas de Alabastro del Nilo', detalle: 'Recipientes tallados en piedra blanca junto al canal de riego.', lore: 'El alabastro conservaba aceites aromáticos y granos de la crecida anual del Nilo.' },
      vestigio2: { nombre: 'Mesa de Ofrendas de Arenisca', detalle: 'Bloque liso con canales tallados para libaciones de agua.', lore: 'Las libaciones recordaban la continuidad entre las aguas del río y la vida agrícola.' },
      runa1: { nombre: 'Obelisco de la Ribera', detalle: '', texto: 'Signos ornamentales estilizados (disco solar y onda de agua): "Quien mide el río ordena la estación."' },
      runa2: { nombre: 'Estela del Escriba Real', detalle: '', texto: 'Grabado antiguo: "La balanza justa requiere verdad, calma y claridad de escritura."' }
    },
    puzzle: {
      tipo: 'ofrenda',
      nombre: 'Balanza del Escriba de Hermópolis',
      descripcion: 'Elige la ofrenda que corresponde a Thoth, patrón del conocimiento y los escribas.',
      elementos: ['Cálamo y Papiro', 'Lanza de Bronce', 'Remo de Mar', 'Antorcha de Hierro'],
      solucion: ['Cálamo y Papiro'],
      pistas: [
        'Descarta armas y herramientas náuticas.',
        'Busca los instrumentos usados para registrar leyes y astronomía.',
        'Selecciona: Cálamo y Papiro.'
      ],
      loreExito: 'Los platillos se equilibran con suavidad y revelan a Thoth.'
    },
    cartaPuzzleRaraId: 'thoth',
    cartasMapaPrincipal: ['isis', 'bastet', 'sobek', 'ptah', 'nephthys', 'ammit', 'ra', 'horus', 'set', 'sekhmet'],
    cartasCueva: ['anubis'],
    cartasCamara: ['osiris'],
    indiceCartaSecreta: 6,
    decoracionesTipos: ['obelisco', 'pilona_templo', 'columna_papiriforme', 'palmera_nilo', 'junco_papiro', 'loto_nilo', 'escarabajo_talla', 'anfora_alabastro', 'fauna'],
    npcs: [
      {
        id: 'npc_egipcia_guia', nombre: 'Neferu, Inspector de Canales', tipo: 'guia_local', rol: 'guia_local', cultura: 'Egipcia',
        mapa: 'mapa_egipcia', posicion: { x: 6, y: 10 }, sprite: sp({}, { pelo: '#0f172a', tunica: '#f8fafc', detalle: '#eab308' }),
        dialogos: [{ id: 'dlg_eg_g', lineas: ['La ribera del Nilo alimenta los palmares al oeste; hacia el este aguardan las pilonas y la Avenida de Obeliscos.'] }]
      },
      {
        id: 'npc_egipcia_erudito', nombre: 'Khaemweset el Escriba', tipo: 'erudito', rol: 'erudito', cultura: 'Egipcia',
        mapa: 'mapa_egipcia', posicion: { x: 20, y: 10 }, sprite: sp({}, { pelo: '#334155', tunica: '#0284c7', detalle: '#fef08a' }),
        dialogos: [{ id: 'dlg_eg_e', lineas: ['La Balanza del Escriba honra la sabiduría: ofrece el Cálamo y Papiro ante su altar.'] }]
      },
      {
        id: 'npc_egipcia_guardian', nombre: 'Merit, Custodia de los Obeliscos', tipo: 'guardian', rol: 'guardian', cultura: 'Egipcia',
        mapa: 'mapa_egipcia', posicion: { x: 27, y: 14 }, sprite: sp({}, { pelo: '#0f172a', tunica: '#b45309', detalle: '#38bdf8' }),
        dialogos: [{ id: 'dlg_eg_gu', lineas: ['Observa los obeliscos del noreste: una losa oculta da paso a la Cámara Interior de los Papiros.'] }]
      },
      {
        id: 'npc_egipcia_estratega', nombre: 'Imhotep, Estratega Arquitecto', tipo: 'estratega', rol: 'estratega', cultura: 'Egipcia',
        mapa: 'mapa_egipcia', posicion: { x: 10, y: 14 }, jefesQueAconseja: ['jefe_tezcatlipoca', 'jefe_surtr'],
        sprite: sp({}, { pelo: '#475569', tunica: '#1d4ed8', detalle: '#fde047' }),
        dialogos: [{ id: 'dlg_eg_est', lineas: ['La luz solar de Egipto y las aguas del Nilo equilibran combates contra Tezcatlipoca y Surtr.'] }]
      }
    ]
  });
})();

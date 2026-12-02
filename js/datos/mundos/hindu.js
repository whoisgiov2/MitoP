// === MUNDO CULTURAL: HINDU (MAPA PROPIO 36x24 + 2 SUBZONAS) ===
(function () {
  'use strict';
  const d = window.Juego.datos;
  const C = d._constructorMundo;
  const sp = C.clonarSpriteNpc;

  // 12 cartas: saraswati, lakshmi (comun), agni (rara -> puzzle exclusivo), brahma, vishnu, shiva, kali, durga, indra, ganesha, hanuman, yama
  C.construirCulturaEstandar({
    prefijo: 'hindu',
    mapaId: 'mapa_hindu',
    nombre: 'Ghats del Río Sagrado y Templos',
    cultura: 'Hindú',
    variante: 'rio',
    bordeHub: null,
    limpiarDeHub: true,
    spawnInicio: { x: 4, y: 11 },
    spawnsExtra: { desde_coreana: { x: 32, y: 15 }, desde_yoruba: { x: 32, y: 19 } },
    portalHub: {
      destinoMapa: 'mapa_hindu',
      spawnName: 'desde_hindu',
      spawnPos: { x: 5, y: 4 },
      conexion: { x: 4, y: 4, tipo: 'puerta', etiqueta: 'Portal: Ghats del Río Sagrado (Hindú)', destinoMapa: 'mapa_hindu', destinoSpawn: 'desde_hub' }
    },
    tema: {
      suelo: '#e7c697', pasto: '#166534', agua: '#0284c7', muro: '#9a3412',
      muroSecretoGrieta: '#fde047', portal: '#f59e0b', atajo: '#38bdf8',
      puerta: '#eab308', ambiente: 'luciernagas', colorAmbiente: '#fcd34d', estiloArbol: 'palma'
    },
    zonas: [
      { id: 'zh_bazar', nombre: 'Bazar de Alfombras y Lámparas', tipoZona: 'mercado', x: 0, y: 0, w: 12, h: 24, paleta: { suelo: '#f3d8b1', pasto: '#22c55e', agua: '#0284c7', muro: '#b45309' } },
      { id: 'zh_ghats', nombre: 'Ghats y Baniano del Río', tipoZona: 'bosque', x: 12, y: 0, w: 13, h: 24, paleta: { suelo: '#e2c091', pasto: '#15803d', agua: '#0369a1', muro: '#9a3412' } },
      { id: 'zh_santuario', nombre: 'Patio de Torres Gopuram', tipoZona: 'santuario', x: 25, y: 0, w: 11, h: 24, paleta: { suelo: '#d6d3d1', pasto: '#3f6212', agua: '#1d4ed8', muro: '#78350f' } }
    ],
    nombreMuroSecreto: 'Celosía de Arenisca Roja',
    nombreZonaSecreta: 'Jardín de los Lotos Ocultos',
    nombreCueva: 'Gruta de las Raíces de Baniano',
    nombreCamara: 'Cámara de las Lámparas Diya',
    tesoroCamara: { tipo: 'moneda', cantidad: 38 },
    conexiones: [
      { x: 2, y: 11, tipo: 'puerta', etiqueta: 'Portal: Encrucijada de los Mitos', destinoMapa: 'hub_encrucijada', destinoSpawn: 'desde_hindu' }
    ],
    objetosExtra: [
      { id: 'atj_hindu_yoruba', tipo: 'atajo', x: 33, y: 15, nombre: 'Atajo hacia Riberas de Osogbo', destinoMapa: 'mapa_yoruba', destinoSpawn: 'desde_hindu' }
    ],
    sitiosTextos: {
      vestigio1: { nombre: 'Escalinata de los Ghats', detalle: 'Peldaños de piedra clara descendiendo hacia el río de lotos.', lore: 'Los ghats sirven como punto de encuentro comunitario, lavado ritual y ofrenda de lámparas flotantes.' },
      vestigio2: { nombre: 'Lámparas Diya de Bronce', detalle: 'Cuencos de aceite dispuestos bajo las ramas del baniano.', lore: 'Las lámparas diya simbolizan claridad interior y hospitalidad en festividades estacionales.' },
      runa1: { nombre: 'Pilar del Chakra de Ocho Radios', detalle: '', texto: 'Motivo geométrico de rueda (referente Pilar de Ashoka): "El movimiento justo une las ocho direcciones."' },
      runa2: { nombre: 'Inscripción del Fuego Doméstico', detalle: '', texto: 'Estela grabada: "La llama sagrada actúa como mensajera entre el hogar y el cielo."' }
    },
    puzzle: {
      tipo: 'ofrenda',
      nombre: 'Altar de las Cinco Ofrendas',
      descripcion: 'Elige el elemento que encarna a Agni, mensajero ígneo de los himnos védicos.',
      elementos: ['Llama Votiva', 'Concha Marina', 'Rama de Sauce', 'Piedra Lunar'],
      solucion: ['Llama Votiva'],
      pistas: [
        'Agni es conocido por su papel en las ofrendas de fuego.',
        'Busca entre las opciones el elemento encendido con luz y calor.',
        'Selecciona: Llama Votiva.'
      ],
      loreExito: 'Un destello cálido ilumina las lámparas y revela la carta de Agni.'
    },
    cartaPuzzleRaraId: 'agni',
    cartasMapaPrincipal: ['saraswati', 'vishnu', 'shiva', 'kali', 'durga', 'indra', 'ganesha', 'hanuman', 'yama'],
    cartasCueva: ['lakshmi'],
    cartasCamara: ['brahma'],
    indiceCartaSecreta: 4,
    decoracionesTipos: ['gopuram_torre', 'pilar_ashoka', 'baniano_sagrado', 'loto_rosa', 'lampara_diya', 'alfombra_bazar', 'campana_templo', 'pavo_real', 'ghat_escalinata'],
    npcs: [
      {
        id: 'npc_hindu_guia', nombre: 'Ananya, Guía de los Ghats', tipo: 'guia_local', rol: 'guia_local', cultura: 'Hindú',
        mapa: 'mapa_hindu', posicion: { x: 6, y: 10 }, sprite: sp({}, { pelo: '#0f172a', tunica: '#f59e0b', detalle: '#fef08a' }),
        dialogos: [
          { id: 'dlg_hi_gp', condicion: { tipo: 'puzzle', id: 'puzzle_hindu' }, lineas: ['Las lámparas del altar brillan con fuerza tras despertar a Agni.'] },
          { id: 'dlg_hi_g', lineas: ['Bienvenida a los Ghats del Río Sagrado. El bazar conduce hacia el baniano central y el Patio de Torres Gopuram.'] }
        ]
      },
      {
        id: 'npc_hindu_erudito', nombre: 'Rohan el Estudioso', tipo: 'erudito', rol: 'erudito', cultura: 'Hindú',
        mapa: 'mapa_hindu', posicion: { x: 20, y: 10 }, sprite: sp({}, { pelo: '#334155', tunica: '#0284c7', detalle: '#facc15' }),
        dialogos: [{ id: 'dlg_hi_e', lineas: ['Agni responde únicamente a la Llama Votiva en el Altar de las Cinco Ofrendas.'] }]
      },
      {
        id: 'npc_hindu_viajero', nombre: 'Kavita la Peregrina', tipo: 'viajero', rol: 'viajero', cultura: 'Hindú',
        mapa: 'mapa_hindu', posicion: { x: 29, y: 10 }, sprite: sp({}, { pelo: '#1e293b', tunica: '#15803d', detalle: '#fde047' }),
        dialogos: [{ id: 'dlg_hi_v', lineas: ['Tras la celosía de arenisca roja en el noreste descansa el Jardín de los Lotos Ocultos.'] }]
      },
      {
        id: 'npc_hindu_mercader', nombre: 'Meera, Mercader de Especias', tipo: 'mercader', rol: 'mercader', cultura: 'Hindú',
        mapa: 'mapa_hindu', posicion: { x: 9, y: 14 }, inventarioId: 'tienda_encrucijada',
        sprite: sp({}, { pelo: '#1c1917', tunica: '#9333ea', detalle: '#fde047' }),
        dialogos: [{ id: 'dlg_hi_m', lineas: ['Traigo reliquias de rutas lejanas y compro cartas duplicadas.'] }]
      },
      {
        id: 'npc_hindu_estratega', nombre: 'Arjun, Estratega del Chakra', tipo: 'estratega', rol: 'estratega', cultura: 'Hindú',
        mapa: 'mapa_hindu', posicion: { x: 28, y: 14 }, jefesQueAconseja: ['jefe_surtr', 'jefe_tezcatlipoca', 'jefe_ao_guang'],
        sprite: sp({}, { pelo: '#0f172a', tunica: '#1d4ed8', detalle: '#fb923c' }),
        dialogos: [{ id: 'dlg_hi_est', lineas: ['Los mitos de estas tierras abarcan todos los elementos principales. Pregunta por cualquier jefe.'] }]
      }
    ]
  });
})();

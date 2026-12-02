// === MUNDO CULTURAL: COREANA (MAPA PROPIO 36x24 + 2 SUBZONAS) ===
(function () {
  'use strict';
  const d = window.Juego.datos;
  const C = d._constructorMundo;
  const sp = C.clonarSpriteNpc;

  // 6 cartas: mago (rara -> puzzle exclusivo), hwanin, hwanung, dangun, haemosu, sansin
  C.construirCulturaEstandar({
    prefijo: 'coreana',
    mapaId: 'mapa_coreana',
    nombre: 'Pabellones de Taebaek y Bosques de Pinos',
    cultura: 'Coreana',
    variante: 'rio',
    bordeHub: null,
    limpiarDeHub: true,
    spawnInicio: { x: 4, y: 11 },
    spawnsExtra: { desde_china: { x: 32, y: 15 }, desde_hindu: { x: 32, y: 19 } },
    portalHub: {
      destinoMapa: 'mapa_coreana',
      spawnName: 'desde_coreana',
      spawnPos: { x: 23, y: 4 },
      conexion: { x: 24, y: 4, tipo: 'puerta', etiqueta: 'Portal: Pabellones de Taebaek (Coreana)', destinoMapa: 'mapa_coreana', destinoSpawn: 'desde_hub' }
    },
    tema: {
      suelo: '#cbd5e1', pasto: '#15803d', agua: '#0284c7', muro: '#475569',
      muroSecretoGrieta: '#fde047', portal: '#38bdf8', atajo: '#facc15',
      puerta: '#eab308', ambiente: 'hojas', colorAmbiente: '#fde047', estiloArbol: 'pino'
    },
    zonas: [
      { id: 'zk_aldea', nombre: 'Aldea Hanok y Tinajas Onggi', tipoZona: 'poblado', x: 0, y: 0, w: 12, h: 24, paleta: { suelo: '#e2e8f0', pasto: '#4d7c0f', agua: '#0284c7', muro: '#78350f' } },
      { id: 'zk_montana', nombre: 'Sendero de Pinos y Ginkgo', tipoZona: 'montana', x: 12, y: 0, w: 13, h: 24, paleta: { suelo: '#cbd5e1', pasto: '#15803d', agua: '#0369a1', muro: '#475569' } },
      { id: 'zk_pagoda', nombre: 'Recinto de la Pagoda Granítica', tipoZona: 'santuario', x: 25, y: 0, w: 11, h: 24, paleta: { suelo: '#94a3b8', pasto: '#166534', agua: '#1e3a8a', muro: '#334155' } }
    ],
    nombreMuroSecreto: 'Tapia de Granito de Taebaek',
    nombreZonaSecreta: 'Claro de los Ginkgos Antiguos',
    nombreCueva: 'Gruta de la Osa y el Tigre',
    nombreCamara: 'Cámara del Pabellón de Madera',
    tesoroCamara: { tipo: 'esencia', cantidad: 3 },
    conexiones: [
      { x: 2, y: 11, tipo: 'puerta', etiqueta: 'Portal: Encrucijada de los Mitos', destinoMapa: 'hub_encrucijada', destinoSpawn: 'desde_coreana' }
    ],
    objetosExtra: [
      { id: 'atj_coreana_china', tipo: 'atajo', x: 33, y: 15, nombre: 'Atajo por mar hacia Kunlun', destinoMapa: 'mapa_china', destinoSpawn: 'desde_hub' }
    ],
    sitiosTextos: {
      vestigio1: { nombre: 'Tinajas Onggi del Patio', detalle: 'Tinajas de barro cocido dispuestas sobre terrazas soleadas.', lore: 'Las onggi conservaban alimentos durante todo el año gracias a su porosidad natural.' },
      vestigio2: { nombre: 'Tambor Buk de la Montaña', detalle: 'Tambor de madera tallada junto a los postes jangseung.', lore: 'Los tambores marcaban ritmos ceremoniales y encuentros estacionales.' },
      runa1: { nombre: 'Poste Protector Jangseung', detalle: '', texto: 'Motivo tallado tradicional: "Las montañas protegen la aldea y sus fuentes limpias."' },
      runa2: { nombre: 'Estela del Sándalo Sagrado', detalle: '', texto: 'Inscripción del monte Taebaek: "Tres elementos armonizan la tierra: viento, nube y lluvia."' }
    },
    puzzle: {
      tipo: 'secuencia',
      nombre: 'Pagoda de las Tres Estelas',
      descripcion: 'Ordena los dones atmosféricos asociados a la tradición fundacional de Taebaek.',
      elementos: ['Viento', 'Nube', 'Lluvia', 'Ceniza'],
      solucion: ['Viento', 'Nube', 'Lluvia'],
      pistas: [
        'Excluye la ceniza; los tres dones acompañaron el descenso a la montaña sagrada.',
        'Primero sopla el viento, luego se reúnen las nubes y finalmente cae la lluvia.',
        'Secuencia: Viento, Nube, Lluvia.'
      ],
      loreExito: 'Un acorde claro resuena en la pagoda y revela la carta de Mago.'
    },
    cartaPuzzleRaraId: 'mago',
    cartasMapaPrincipal: ['hwanin', 'hwanung', 'dangun'],
    cartasCueva: ['haemosu'],
    cartasCamara: ['sansin'],
    indiceCartaSecreta: 1,
    decoracionesTipos: ['tejado_hanok', 'pagoda_piedra', 'puerta_iljumun', 'pino_coreano', 'ginkgo_otonal', 'onggi_tinajas', 'tambor_buk', 'jangseung_poste', 'farol', 'fauna'],
    npcs: [
      {
        id: 'npc_coreana_guia', nombre: 'Minho, Guardabosques de Taebaek', tipo: 'guia_local', rol: 'guia_local', cultura: 'Coreana',
        mapa: 'mapa_coreana', posicion: { x: 6, y: 10 }, sprite: sp({}, { pelo: '#0f172a', tunica: '#0284c7', detalle: '#f8fafc' }),
        dialogos: [{ id: 'dlg_ko_g', lineas: ['La aldea hanok al oeste conduce por el sendero de ginkgos hacia la Pagoda Granítica.'] }]
      },
      {
        id: 'npc_coreana_erudito', nombre: 'Soo-jin, Cronista de la Montaña', tipo: 'erudito', rol: 'erudito', cultura: 'Coreana',
        mapa: 'mapa_coreana', posicion: { x: 20, y: 10 }, sprite: sp({}, { pelo: '#1e293b', tunica: '#15803d', detalle: '#fde047' }),
        dialogos: [{ id: 'dlg_ko_e', lineas: ['La Pagoda de las Tres Estelas responde a Viento, Nube y Lluvia.'] }]
      },
      {
        id: 'npc_coreana_cartografo', nombre: 'Jae-hyun el Topógrafo', tipo: 'cartografo', rol: 'cartografo', cultura: 'Coreana',
        mapa: 'mapa_coreana', posicion: { x: 28, y: 14 }, sprite: sp({}, { pelo: '#334155', tunica: '#7c2d12', detalle: '#38bdf8' }),
        dialogos: [{ id: 'dlg_ko_c', lineas: ['Un atajo conecta el recinto este con China y la tapia norte oculta el Claro de los Ginkgos.'] }]
      },
      {
        id: 'npc_coreana_estratega', nombre: 'Yi, Estratega de la Pagoda', tipo: 'estratega', rol: 'estratega', cultura: 'Coreana',
        mapa: 'mapa_coreana', posicion: { x: 10, y: 14 }, jefesQueAconseja: ['jefe_ao_guang', 'jefe_surtr'],
        sprite: sp({}, { pelo: '#0f172a', tunica: '#1d4ed8', detalle: '#facc15' }),
        dialogos: [{ id: 'dlg_ko_est', lineas: ['Las figuras de Taebaek dominan cosmos, luz y aire contra los grandes guardianes.'] }]
      }
    ]
  });
})();

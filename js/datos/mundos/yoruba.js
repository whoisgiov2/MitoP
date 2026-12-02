// === MUNDO CULTURAL: YORUBA (MAPA EXPANDIDO 36x24 + 2 SUBZONAS) ===
(function () {
  'use strict';
  const d = window.Juego.datos;
  const C = d._constructorMundo;
  const sp = C.clonarSpriteNpc;

  // Carta rara exclusiva de puzzle: oshun
  // 11 cartas restantes en mapa_yoruba + cueva + camara
  C.construirCulturaEstandar({
    prefijo: 'yoruba',
    mapaId: 'mapa_yoruba',
    nombre: 'Riberas de Osogbo y Bosque Sagrado',
    cultura: 'Yoruba',
    variante: 'rio',
    bordeHub: null,
    spawnInicio: { x: 4, y: 11 },
    spawnsExtra: { desde_japonesa: { x: 32, y: 15 }, desde_hindu: { x: 32, y: 19 } },
    tema: {
      suelo: '#c4a47c', pasto: '#15803d', agua: '#0369a1', muro: '#7c2d12',
      muroSecretoGrieta: '#fcd34d', portal: '#facc15', atajo: '#38bdf8',
      puerta: '#eab308', ambiente: 'luciernagas', colorAmbiente: '#fde047', estiloArbol: 'palma'
    },
    zonas: [
      { id: 'zy_mercado', nombre: 'Plaza del Mercado y Telares', tipoZona: 'mercado', x: 0, y: 0, w: 12, h: 24, paleta: { suelo: '#d6b48a', pasto: '#22c55e', agua: '#0284c7', muro: '#9a3412' } },
      { id: 'zy_arboleda', nombre: 'Arboleda de Iroko y Manantial', tipoZona: 'bosque', x: 12, y: 0, w: 13, h: 24, paleta: { suelo: '#b59268', pasto: '#14532d', agua: '#0369a1', muro: '#7c2d12' } },
      { id: 'zy_recinto', nombre: 'Recinto de Pilares Tallados', tipoZona: 'santuario', x: 25, y: 0, w: 11, h: 24, paleta: { suelo: '#a87d56', pasto: '#166534', agua: '#1e3a8a', muro: '#451a03' } }
    ],
    nombreMuroSecreto: 'Tabique de Laterita Tallado',
    nombreZonaSecreta: 'Manantial Interior de Osogbo',
    nombreCueva: 'Gruta de los Tambores Antiguos',
    nombreCamara: 'Cámara del Consejo de Ifá',
    tesoroCamara: { tipo: 'moneda', cantidad: 40 },
    conexiones: [
      { x: 2, y: 11, tipo: 'puerta', etiqueta: 'Portal: Encrucijada de los Mitos', destinoMapa: 'hub_encrucijada', destinoSpawn: 'desde_yoruba' }
    ],
    objetosExtra: [
      { id: 'atj_yoruba_japonesa', tipo: 'atajo', x: 33, y: 15, nombre: 'Senda oculta a Inari', destinoMapa: 'mapa_japonesa', destinoSpawn: 'desde_yoruba' }
    ],
    sitiosTextos: {
      vestigio1: { nombre: 'Telar de Telas Àdìrẹ', detalle: 'Bastidor de madera con telas teñidas en índigo natural.', lore: 'El teñido àdìrẹ conserva patrones simbólicos transmitidos entre generaciones en tierra yoruba.' },
      vestigio2: { nombre: 'Tambores Dùndún del Claro', detalle: 'Tambores parlantes de reloj de arena junto al árbol iroko.', lore: 'Su tensión variable permite modular tonos parecidos al habla tradicional.' },
      runa1: { nombre: 'Pilar Tallado del Mercado', detalle: '', texto: 'Motivo geométrico tradicional (sin falsa traducción): "La paciencia abre todos los caminos del cruce."' },
      runa2: { nombre: 'Estela del Manantial', detalle: '', texto: 'Inscripción del claro boscoso: "Quien respeta el fluir del río halla el equilibrio de los elementos."' }
    },
    puzzle: {
      tipo: 'secuencia',
      nombre: 'Fuente del Manantial Sagrado',
      descripcion: 'Ordena los dones del río según la tradición de las aguas claras.',
      elementos: ['Agua Clara', 'Oro de Río', 'Miel Silvestre', 'Ceniza Seca'],
      solucion: ['Agua Clara', 'Oro de Río', 'Miel Silvestre'],
      pistas: [
        'Ningún elemento árido pertenece al manantial.',
        'Primero fluye el agua, luego brilla el metal y al final endulza la miel.',
        'Orden exacto: Agua Clara, Oro de Río, Miel Silvestre.'
      ],
      loreExito: 'Las ondas del manantial reflejan la presencia de Oshun.'
    },
    cartaPuzzleRaraId: 'oshun',
    cartasMapaPrincipal: ['elegua', 'oshosi', 'babalu_aye', 'agayu_sola', 'obatala', 'shango', 'oggun', 'yemaya', 'oya'],
    cartasCueva: ['orunmila'],
    cartasCamara: ['olodumare'],
    indiceCartaSecreta: 5,
    decoracionesTipos: ['pilar_tallado', 'recinto_adobe', 'palma_aceitera', 'baobab_sabana', 'iroko_sagrado', 'tambor_dundun', 'telar_adire', 'cesta_mercado', 'fuente_osogbo', 'fauna'],
    npcs: [
      {
        id: 'npc_yoruba_guia', nombre: 'Babatunde el Narrador', tipo: 'guia_local', rol: 'guia_local', cultura: 'Yoruba',
        mapa: 'mapa_yoruba', posicion: { x: 6, y: 10 }, sprite: sp({}, { pelo: '#0f172a', tunica: '#0284c7', detalle: '#facc15' }),
        dialogos: [
          { id: 'dlg_yo_gp', condicion: { tipo: 'puzzle', id: 'puzzle_yoruba' }, lineas: ['Las aguas del manantial responden ahora con serenidad tras resolver la ofrenda.'] },
          { id: 'dlg_yo_g', lineas: ['En las riberas de Osogbo el mercado de telas índigo comunica con el bosque de iroko y la gruta de tambores.'] }
        ]
      },
      {
        id: 'npc_yoruba_erudito', nombre: 'Yejide, Maestra de Proverbios', tipo: 'erudito', rol: 'erudito', cultura: 'Yoruba',
        mapa: 'mapa_yoruba', posicion: { x: 20, y: 10 }, sprite: sp({}, { pelo: '#1c1917', tunica: '#b45309', detalle: '#f8fafc' }),
        dialogos: [{ id: 'dlg_yo_e', lineas: ['La Fuente del Manantial rechaza la ceniza seca: ofrécele Agua Clara, Oro de Río y Miel Silvestre.'] }]
      },
      {
        id: 'npc_yoruba_cartografo', nombre: 'Segun el Cartógrafo', tipo: 'cartografo', rol: 'cartografo', cultura: 'Yoruba',
        mapa: 'mapa_yoruba', posicion: { x: 29, y: 10 }, sprite: sp({}, { pelo: '#0f172a', tunica: '#0f766e', detalle: '#fde047' }),
        dialogos: [{ id: 'dlg_yo_c', lineas: ['El tabique de laterita al noreste del recinto oculta el Manantial Interior, y al sureste parte la senda hacia Japón.'] }]
      },
      {
        id: 'npc_yoruba_mercader', nombre: 'Adebayo, Mercader de Índigo', tipo: 'mercader', rol: 'mercader', cultura: 'Yoruba',
        mapa: 'mapa_yoruba', posicion: { x: 9, y: 14 }, inventarioId: 'tienda_encrucijada',
        sprite: sp({}, { pelo: '#1e293b', tunica: '#7c3aed', detalle: '#fde047' }),
        dialogos: [{ id: 'dlg_yo_m', lineas: ['Intercambio reliquias antiguas y adquiero tus cartas repetidas.'] }]
      },
      {
        id: 'npc_yoruba_estratega', nombre: 'Kunle, Estratega del Bosque', tipo: 'estratega', rol: 'estratega', cultura: 'Yoruba',
        mapa: 'mapa_yoruba', posicion: { x: 27, y: 14 }, jefesQueAconseja: ['jefe_ao_guang', 'jefe_tezcatlipoca'],
        sprite: sp({}, { pelo: '#0f172a', tunica: '#1d4ed8', detalle: '#38bdf8' }),
        dialogos: [{ id: 'dlg_yo_est', lineas: ['Las fuerzas del rayo, fuego y agua del panteón yoruba ofrecen grandes coberturas elementales.'] }]
      }
    ]
  });
})();

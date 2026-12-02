// === MUNDO CULTURAL: GRIEGA (MAPA EXPANDIDO 36x24 + 2 SUBZONAS) ===
(function () {
  'use strict';
  const d = window.Juego.datos;
  const C = d._constructorMundo;
  const sp = C.clonarSpriteNpc;

  // Carta rara exclusiva de puzzle: hecate
  // 14 cartas restantes en mapa_griega + cueva/camara
  C.construirCulturaEstandar({
    prefijo: 'griega',
    mapaId: 'mapa_griega',
    nombre: 'Costas de Ítaca y Ágora',
    cultura: 'Griega',
    variante: 'islas',
    bordeHub: 'este',
    spawnInicio: { x: 32, y: 11 },
    spawnsExtra: {
      desde_egipcia: { x: 3, y: 18 },
      desde_nordica_fiordo: { x: 3, y: 5 }
    },
    tema: {
      suelo: '#e2e8f0', pasto: '#65a30d', agua: '#0284c7', muro: '#94a3b8',
      muroSecretoGrieta: '#bae6fd', portal: '#38bdf8', atajo: '#facc15',
      puerta: '#eab308', ambiente: 'luciernagas', colorAmbiente: '#fef08a', estiloArbol: 'roble'
    },
    zonas: [
      { id: 'zg_puerto', nombre: 'Puerto e Istmo de Mármol', tipoZona: 'costa', x: 0, y: 0, w: 12, h: 24, paleta: { suelo: '#e2e8f0', pasto: '#84cc16', agua: '#0284c7', muro: '#94a3b8' } },
      { id: 'zg_olivar', nombre: 'Olivar Sagrado del Valle', tipoZona: 'bosque', x: 12, y: 0, w: 13, h: 24, paleta: { suelo: '#cbd5e1', pasto: '#4d7c0f', agua: '#0369a1', muro: '#64748b' } },
      { id: 'zg_acropolis', nombre: 'Acrópolis de Columnas Dóricas', tipoZona: 'santuario', x: 25, y: 0, w: 11, h: 24, paleta: { suelo: '#f8fafc', pasto: '#65a30d', agua: '#0284c7', muro: '#cbd5e1' } }
    ],
    nombreMuroSecreto: 'Pórtico de Mármol Oculto',
    nombreZonaSecreta: 'Santuario del Oráculo',
    nombreCueva: 'Gruta de las Ninfas',
    nombreCamara: 'Cámara Subterránea de Delfos',
    tesoroCamara: { tipo: 'reliquia', id: 'rel_egida_olimpica', cantidad: 1 },
    conexiones: [
      { x: 35, y: 11, tipo: 'borde', etiqueta: 'Este: Encrucijada de los Mitos', destinoMapa: 'hub_encrucijada', destinoSpawn: 'desde_griega' }
    ],
    objetosExtra: [
      {
        id: 'pta_griega_egipto',
        tipo: 'puerta_condicional',
        x: 27,
        y: 19,
        nombre: 'Bóveda del Navegante',
        condicion: { tipo: 'carta', id: 'odiseo', mensajeBloqueo: 'Puerta cerrada: encuentra primero la carta de Odiseo en la costa.' }
      },
      { id: 'atj_griega_egipcia', tipo: 'atajo', x: 2, y: 19, nombre: 'Ruta marítima a Egipto', destinoMapa: 'mapa_egipcia', destinoSpawn: 'desde_griega' }
    ],
    sitiosTextos: {
      vestigio1: { nombre: 'Ánforas del Puerto', detalle: 'Ánforas de terracota de figuras rojas preparadas para embarque.', lore: 'Las ánforas griegas transportaban aceite de oliva y relatos pintados a través del Mediterráneo.' },
      vestigio2: { nombre: 'Trípode del Olivar', detalle: 'Trípode votivo de bronce bajo los olivos antiguos.', lore: 'Los trípodes broncíneos eran ofrendas habituales en santuarios oraculares.' },
      runa1: { nombre: 'Estela del Ágora', detalle: '', texto: 'Inscripción clásica ornamental (α · ω): "Quien conoce la prudencia y la medida navega seguro."' },
      runa2: { nombre: 'Inscripción del Pórtico', detalle: '', texto: 'Grabado antiguo en mármol: "La encrucijada de las tres antorchas pertenece a Hécate."' }
    },
    puzzle: {
      tipo: 'inscripcion',
      nombre: 'Altar de las Tres Antorchas',
      descripcion: 'Responde qué encrucijada ilumina la guardiana nocturna de los umbrales.',
      elementos: ['Encrucijada de las tres antorchas', 'Tridente marino', 'Forja subterránea', 'Vid festiva'],
      solucion: ['Encrucijada de las tres antorchas'],
      pistas: [
        'Lee la Inscripción del Pórtico en la zona este.',
        'Busca la frase asociada al símbolo de las antorchas en los cruces.',
        'Selecciona: Encrucijada de las tres antorchas.'
      ],
      loreExito: 'Las antorchas se encienden suavemente y revelan a Hécate.'
    },
    cartaPuzzleRaraId: 'hecate',
    cartasMapaPrincipal: ['odiseo', 'ares', 'apolo', 'artemisa', 'hermes', 'hefesto', 'hera', 'demeter', 'dioniso', 'zeus', 'poseidon', 'atenea'],
    cartasCueva: ['hades'],
    cartasCamara: ['cronos'],
    indiceCartaSecreta: 9,
    decoracionesTipos: ['columna_dorica', 'olivo_mediterraneo', 'cipres_alto', 'anfora_terracota', 'estatua_marmol', 'banco_marmol', 'tripode_delfico', 'fuente', 'pavimento_agora', 'fauna'],
    npcs: [
      {
        id: 'npc_griega_guia', nombre: 'Lisia, Maestra del Ágora', tipo: 'guia_local', rol: 'guia_local', cultura: 'Griega',
        mapa: 'mapa_griega', posicion: { x: 8, y: 10 }, sprite: sp({}, { pelo: '#78350f', tunica: '#f8fafc', detalle: '#0284c7' }),
        dialogos: [{ id: 'dlg_gr_g', lineas: ['Explora el puerto al oeste para hallar a Odiseo, atraviesa el olivar y sube hacia la acrópolis.'] }]
      },
      {
        id: 'npc_griega_erudito', nombre: 'Tales el Historiador', tipo: 'erudito', rol: 'erudito', cultura: 'Griega',
        mapa: 'mapa_griega', posicion: { x: 20, y: 10 }, sprite: sp({}, { pelo: '#e2e8f0', tunica: '#334155', detalle: '#facc15' }),
        dialogos: [{ id: 'dlg_gr_e', lineas: ['En las encrucijadas griegas ardían antorchas dedicadas a Hécate; revisa el Pórtico para descifrar su altar.'] }]
      },
      {
        id: 'npc_griega_cartografo', nombre: 'Helena la Navegante', tipo: 'cartografo', rol: 'cartografo', cultura: 'Griega',
        mapa: 'mapa_griega', posicion: { x: 4, y: 14 }, sprite: sp({}, { pelo: '#9a3412', tunica: '#0f766e', detalle: '#fde047' }),
        dialogos: [{ id: 'dlg_gr_c', lineas: ['Desde el muelle sur sale nuestra ruta marítima directa hacia las arenas de Egipto.'] }]
      },
      {
        id: 'npc_griega_estratega', nombre: 'Néstor, Estratega del Peloponeso', tipo: 'estratega', rol: 'estratega', cultura: 'Griega',
        mapa: 'mapa_griega', posicion: { x: 28, y: 14 }, jefesQueAconseja: ['jefe_surtr', 'jefe_tezcatlipoca'],
        sprite: sp({}, { pelo: '#475569', tunica: '#1d4ed8', detalle: '#e2e8f0' }),
        dialogos: [{ id: 'dlg_gr_est', lineas: ['La versatilidad elemental del panteón griego ayuda a contrarrestar a Surtr y Tezcatlipoca.'] }]
      }
    ]
  });
})();

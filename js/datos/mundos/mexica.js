// === MUNDO CULTURAL: MEXICA (2 MAPAS PRINCIPALES + 2 SUBZONAS) ===
(function () {
  'use strict';
  const d = window.Juego.datos;
  const C = d._constructorMundo;
  const sp = C.clonarSpriteNpc;

  // Carta rara exclusiva de puzzle: xiuhtecuhtli
  // 22 cartas distribuibles (23 - tezcatlipoca jefe):
  // mapa_mexica (11): quetzalcoatl, huitzilopochtli, paynal, huehuecoyotl, itztlacoliuhqui, coyolxauhqui, mixcoatl, tlaloc, xipe_totec, coatlicue, ometeotl
  // mapa_mexica_volcan (9): xochiquetzal, xochipilli, tlazolteotl, centeotl, mayahuel, tonatiuh, chalchiuhtlicue, tepeyollotl, cihuacoatl
  // subzona_cueva_mexica (1): mictlantecuhtli (como carta en caverna)  |  puzzle_mexica -> xiuhtecuhtli
  C.construirCulturaEstandar({
    prefijo: 'mexica',
    mapaId: 'mapa_mexica',
    nombre: 'Calzada de Tenochtitlan',
    cultura: 'Mexica',
    variante: 'rio',
    bordeHub: 'norte',
    spawnInicio: { x: 18, y: 3 },
    spawnsExtra: {
      desde_volcan: { x: 33, y: 12 },
      desde_atajo_interno: { x: 29, y: 14 }
    },
    tema: {
      suelo: '#d6c39c', pasto: '#15803d', agua: '#0e7490', muro: '#78350f',
      muroSecretoGrieta: '#fca5a5', portal: '#fb923c', atajo: '#facc15',
      puerta: '#eab308', ambiente: 'luciernagas', colorAmbiente: '#fdba74', estiloArbol: 'palma'
    },
    zonas: [
      { id: 'zm_tianquiz', nombre: 'Tianquiztli y Chinampas', tipoZona: 'mercado', x: 0, y: 0, w: 12, h: 24, paleta: { suelo: '#e7d7b8', pasto: '#16a34a', agua: '#0284c7', muro: '#9a3412' } },
      { id: 'zm_lago', nombre: 'Canales de Xochimilco', tipoZona: 'bosque', x: 12, y: 0, w: 13, h: 24, paleta: { suelo: '#d6c39c', pasto: '#15803d', agua: '#0e7490', muro: '#78350f' } },
      { id: 'zm_recinto', nombre: 'Recinto Ceremonial Mayor', tipoZona: 'santuario', x: 25, y: 0, w: 11, h: 24, paleta: { suelo: '#a8a29e', pasto: '#3f6212', agua: '#0369a1', muro: '#57534e' } }
    ],
    nombreMuroSecreto: 'Tablero de Obsidiana Oculto',
    nombreZonaSecreta: 'Aposento del Espejo',
    nombreCueva: 'Gruta de Teotihuacan',
    nombreCamara: 'Cámara del Basamento',
    tesoroCamara: { tipo: 'reliquia', id: 'rel_obsidiana_mexica', cantidad: 1 },
    conexiones: [
      { x: 18, y: 0, tipo: 'borde', etiqueta: 'Norte: Encrucijada de los Mitos', destinoMapa: 'hub_encrucijada', destinoSpawn: 'desde_mexica' },
      { x: 34, y: 11, tipo: 'puerta', etiqueta: 'Este: Laderas del Popocatépetl', destinoMapa: 'mapa_mexica_volcan', destinoSpawn: 'desde_tenochtitlan' }
    ],
    objetosExtra: [
      { id: 'atj_mexica_interno', tipo: 'atajo', x: 2, y: 18, nombre: 'Atajo hacia el Recinto Este', destinoMapa: 'mapa_mexica', destinoSpawn: 'desde_atajo_interno' },
      { id: 'atj_mexica_hub', tipo: 'atajo', x: 32, y: 15, nombre: 'Atajo a Encrucijada', destinoMapa: 'hub_encrucijada', destinoSpawn: 'desde_mexica' },
      { id: 'atj_mexica_inca', tipo: 'atajo', x: 3, y: 5, nombre: 'Ruta austral hacia los Andes', destinoMapa: 'mapa_inca', destinoSpawn: 'desde_hub' },
      {
        id: 'pta_mexica_jefe',
        tipo: 'puerta_condicional',
        x: 27,
        y: 19,
        nombre: 'Umbral de Obsidiana',
        condicion: { tipo: 'jefe', id: 'jefe_tezcatlipoca', mensajeBloqueo: 'Umbral sellado: derrota primero a Tezcatlipoca.' }
      },
      { id: 'acceso_jefe_tezcatlipoca', tipo: 'jefe', x: 32, y: 13, jefeId: 'jefe_tezcatlipoca' }
    ],
    sitiosTextos: {
      vestigio1: { nombre: 'Puesto del Tianquiztli', detalle: 'Esteras tejidas con vasijas de barro rojo y metate basáltico.', lore: 'Los mercados lacustres intercambiaban cacao, obsidiana y plumas de quetzal mediante calzadas elevadas.' },
      vestigio2: { nombre: 'Chinampa Antigua', detalle: 'Parcela flotante cercada por ahuehuetes en la orilla.', lore: 'Las chinampas aprovecharon la humedad del lago para sostener múltiples cosechas anuales.' },
      runa1: { nombre: 'Estela del Sol Naciente', detalle: '', texto: 'Motivo ceremonial mexica: "La luz del alba quiebra el humo del espejo; el viento limpia la penumbra."' },
      runa2: { nombre: 'Monolito del Recinto', detalle: '', texto: 'Inscripción de tradición del Altiplano: "Solo los astros y la tierra firme detienen la trama nocturna."' }
    },
    revelaRasgos: [
      { jefeId: 'jefe_tezcatlipoca', rasgoId: 'rasgo_tezca_espejo', nivel: 'pista' },
      { jefeId: 'jefe_tezcatlipoca', rasgoId: 'rasgo_tezca_bruma', nivel: 'pista' }
    ],
    puzzle: {
      tipo: 'alineacion',
      nombre: 'Brasero de los Cuatro Rumbos',
      descripcion: 'Enciende el rumbo correcto que custodia el Fuego Nuevo en el centro ceremonial.',
      elementos: ['Rumbo del Centro', 'Bruma del Norte', 'Océano del Oeste', 'Sombra'],
      solucion: ['Rumbo del Centro'],
      pistas: [
        'Xiuhtecuhtli representa el eje central del hogar y el tiempo.',
        'Busca la opción vinculada al punto cardinal que une todos los rumbos.',
        'Selecciona: Rumbo del Centro.'
      ],
      loreExito: 'Una llama serena ilumina el brasero y revela la carta de Xiuhtecuhtli.'
    },
    cartaPuzzleRaraId: 'xiuhtecuhtli',
    cartasMapaPrincipal: ['paynal', 'huehuecoyotl', 'itztlacoliuhqui', 'coyolxauhqui', 'mixcoatl', 'tlaloc', 'xipe_totec', 'coatlicue', 'quetzalcoatl', 'tezcatlipoca', 'ometeotl'],
    cartasCueva: ['mictlantecuhtli'],
    cartasCamara: [],
    indiceCartaSecreta: 7,
    decoracionesTipos: ['basamento_escalonado', 'templo_estela', 'maguey_agave', 'nopal_tunas', 'flor_cempasuchil', 'tapete_mercado', 'vasija_barro', 'brasero', 'fauna'],
    npcs: [
      {
        id: 'npc_mexica_guia', nombre: 'Tlacaelel el Cronista', tipo: 'guia_local', rol: 'guia_local', cultura: 'Mexica',
        mapa: 'mapa_mexica', posicion: { x: 5, y: 10 }, sprite: sp({}, { pelo: '#1e293b', tunica: '#0f766e', detalle: '#facc15' }),
        dialogos: [{ id: 'dlg_mex_g0', lineas: ['Las chinampas y calzadas de Tenochtitlan conducen al oeste al mercado, al centro al lago y al este hacia el Volcán.'] }]
      },
      {
        id: 'npc_mexica_erudito', nombre: 'Itzel, Lectora de Códices', tipo: 'erudito', rol: 'erudito', cultura: 'Mexica',
        mapa: 'mapa_mexica', posicion: { x: 20, y: 13 }, sprite: sp({}, { pelo: '#0f172a', tunica: '#b91c1c', detalle: '#fde047' }),
        dialogos: [{ id: 'dlg_mex_e0', lineas: ['El Señor del Fuego Nuevo preside el centro del mundo. Recuérdalo ante el Brasero de los Cuatro Rumbos.'] }]
      },
      {
        id: 'npc_mexica_mercader', nombre: 'Pochtli, Mercader Lacustre', tipo: 'mercader', rol: 'mercader', cultura: 'Mexica',
        mapa: 'mapa_mexica', posicion: { x: 8, y: 13 }, inventarioId: 'tienda_encrucijada',
        sprite: sp({}, { pelo: '#451a03', tunica: '#9333ea', detalle: '#fbbf24' }),
        dialogos: [{ id: 'dlg_mex_m', lineas: ['Por las calzadas traigo reliquias y compro copias repetidas de tus cartas.'] }]
      },
      {
        id: 'npc_mexica_estratega', nombre: 'Cuauhtli, Estratega Solar', tipo: 'estratega', rol: 'estratega', cultura: 'Mexica',
        mapa: 'mapa_mexica', posicion: { x: 26, y: 10 }, jefesQueAconseja: ['jefe_tezcatlipoca', 'jefe_ao_guang'],
        sprite: sp({}, { pelo: '#1e293b', tunica: '#1d4ed8', detalle: '#fb923c' }),
        dialogos: [{ id: 'dlg_mex_est', lineas: ['Tezcatlipoca oculta sus puntos débiles en la bruma. Puedo analizar tu trío cuando lo necesites.'] }]
      }
    ]
  });

  // 2do mapa principal obligatorio de Mexica (>12 cartas no épicas)
  const gridV = C.construirGrilla36x24('rio');
  gridV[11][0] = '.';
  const mapaVolcan = {
    id: 'mapa_mexica_volcan',
    nombre: 'Laderas del Valle y Volcán',
    cultura: 'Mexica',
    ancho: 36,
    alto: 24,
    tema: {
      suelo: '#78716c', pasto: '#3f6212', agua: '#0369a1', muro: '#44403c',
      muroSecretoGrieta: '#fb923c', portal: '#f59e0b', atajo: '#facc15',
      puerta: '#eab308', ambiente: 'luciernagas', colorAmbiente: '#fb923c', estiloArbol: 'pino'
    },
    zonas: [
      { id: 'zmv_ladera', nombre: 'Terrazas de Maguey', tipoZona: 'cantera', x: 0, y: 0, w: 12, h: 24, paleta: { suelo: '#a8a29e', pasto: '#4d7c0f', agua: '#0284c7', muro: '#57534e' } },
      { id: 'zmv_bosque', nombre: 'Bosque de Ahuehuetes', tipoZona: 'bosque', x: 12, y: 0, w: 13, h: 24, paleta: { suelo: '#847463', pasto: '#15803d', agua: '#0e7490', muro: '#44403c' } },
      { id: 'zmv_cumbre', nombre: 'Observatorio de la Cumbre', tipoZona: 'santuario', x: 25, y: 0, w: 11, h: 24, paleta: { suelo: '#57534e', pasto: '#365314', agua: '#1e3a8a', muro: '#292524' } }
    ],
    decoraciones: [],
    spawns: { inicio: { x: 2, y: 11 }, desde_tenochtitlan: { x: 2, y: 11 } },
    tiles: gridV.map((r) => r.join('')),
    conexiones: [
      { x: 0, y: 11, tipo: 'borde', etiqueta: 'Oeste: Calzada de Tenochtitlan', destinoMapa: 'mapa_mexica', destinoSpawn: 'desde_volcan' },
      { x: 18, y: 22, tipo: 'puerta', etiqueta: 'Portal: Encrucijada de los Mitos', destinoMapa: 'hub_encrucijada', destinoSpawn: 'desde_mexica' }
    ],
    objetos: [
      { id: 'sec_muro_mexica_v', tipo: 'muro_secreto', x: 28, y: 6, nombre: 'Pasaje Basáltico' },
      { id: 'zsec_mexica_v', tipo: 'zona_secreta', x: 30, y: 3, nombre: 'Mirador del Astro' },
      { id: 'atj_mexica_v_egipcia', tipo: 'atajo', x: 33, y: 14, nombre: 'Atajo astral hacia Egipto', destinoMapa: 'mapa_egipcia', destinoSpawn: 'desde_hub' },
      { id: 'carta_xochiquetzal', tipo: 'carta', x: 4, y: 5, cartaId: 'xochiquetzal' },
      { id: 'carta_xochipilli', tipo: 'carta', x: 8, y: 16, cartaId: 'xochipilli' },
      { id: 'carta_tlazolteotl', tipo: 'carta', x: 13, y: 4, cartaId: 'tlazolteotl' },
      { id: 'carta_centeotl', tipo: 'carta', x: 19, y: 5, cartaId: 'centeotl' },
      { id: 'carta_mayahuel', tipo: 'carta', x: 13, y: 18, cartaId: 'mayahuel' },
      { id: 'carta_tonatiuh', tipo: 'carta', x: 21, y: 16, cartaId: 'tonatiuh' },
      { id: 'carta_chalchiuhtlicue', tipo: 'carta', x: 27, y: 9, cartaId: 'chalchiuhtlicue' },
      { id: 'carta_tepeyollotl', tipo: 'carta', x: 33, y: 9, cartaId: 'tepeyollotl' },
      { id: 'carta_cihuacoatl', tipo: 'carta', x: 31, y: 3, cartaId: 'cihuacoatl' }
    ]
  };
  C.reemplazarOAgregarMapa(mapaVolcan);

  const viajeroM = {
    id: 'npc_mexica_viajero', nombre: 'Yolotl, Viajera de las Cumbres', tipo: 'viajero', rol: 'viajero', cultura: 'Mexica',
    mapa: 'mapa_mexica_volcan', posicion: { x: 8, y: 10 }, sprite: sp({}, { pelo: '#1c1917', tunica: '#0d9488', detalle: '#fde047' }),
    dialogos: [{ id: 'dlg_mv_v', lineas: ['En las terrazas altas del valle crecen los agaves y se conservan linajes antiguos de la tierra y las flores.'] }]
  };
  C.registrarNpc(viajeroM);
  C.poblarDecoracionesMapa(mapaVolcan, 'mexica', ['maguey_agave', 'ahuehuete', 'nopal_tunas', 'flor_cempasuchil', 'basamento_escalonado', 'brasero', 'calzada_piedra'], [], [viajeroM]);
})();

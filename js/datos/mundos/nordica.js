// === MUNDO CULTURAL: NORDICA (2 MAPAS PRINCIPALES + 2 SUBZONAS) ===
(function () {
  'use strict';
  const d = window.Juego.datos;
  const C = d._constructorMundo;
  const sp = C.clonarSpriteNpc;

  // Carta rara exclusiva de puzzle: baldr
  // 18 cartas distribuibles (19 - surtr jefe):
  // mapa_nordica (10): thor, odin, idunn, bragi, skadi, njordr, heimdall, freyr, freyja, loki
  // mapa_nordica_fiordo (6): tyr, fenrir, frigg, ullr, vidarr, hel
  // subzona_cueva_nordica (1): forseti  |  subzona_camara_nordica (0) + baldr via puzzle_nordica
  C.construirCulturaEstandar({
    prefijo: 'nordica',
    mapaId: 'mapa_nordica',
    nombre: 'Fiordos de Midgard',
    cultura: 'Nórdica',
    variante: 'rio',
    bordeHub: 'sur',
    spawnInicio: { x: 18, y: 21 },
    spawnsExtra: {
      desde_fiordo: { x: 33, y: 12 },
      desde_atajo_interno: { x: 29, y: 14 }
    },
    tema: {
      suelo: '#94a3b8', pasto: '#3f6212', agua: '#1d4ed8', muro: '#334155',
      muroSecretoGrieta: '#cbd5e1', portal: '#38bdf8', atajo: '#22d3ee',
      puerta: '#f97316', ambiente: 'nieve', colorAmbiente: '#e2e8f0', estiloArbol: 'pino'
    },
    zonas: [
      { id: 'zn_aldea', nombre: 'Aldea del Salón Largo', tipoZona: 'poblado', x: 0, y: 0, w: 12, h: 24, paleta: { suelo: '#a89f91', pasto: '#4d7c0f', agua: '#0284c7', muro: '#57534e' } },
      { id: 'zn_bosque', nombre: 'Arroyo y Bosque Boreal', tipoZona: 'bosque', x: 12, y: 0, w: 13, h: 24, paleta: { suelo: '#94a3b8', pasto: '#166534', agua: '#1d4ed8', muro: '#334155' } },
      { id: 'zn_santuario', nombre: 'Acantilado Rúnico de Muspel', tipoZona: 'santuario', x: 25, y: 0, w: 11, h: 24, paleta: { suelo: '#64748b', pasto: '#365314', agua: '#1e3a8a', muro: '#1e293b' } }
    ],
    nombreMuroSecreto: 'Losa Rúnica Oculta',
    nombreZonaSecreta: 'Salón de las Runas Antiguas',
    nombreCueva: 'Gruta Helada de Niflheim',
    nombreCamara: 'Cámara del Roble Boreal',
    tesoroCamara: { tipo: 'reliquia', id: 'rel_estandarte_nordico', cantidad: 1 },
    conexiones: [
      { x: 18, y: 23, tipo: 'borde', etiqueta: 'Sur: Encrucijada de los Mitos', destinoMapa: 'hub_encrucijada', destinoSpawn: 'desde_nordica' },
      { x: 34, y: 11, tipo: 'puerta', etiqueta: 'Este: Paso del Fiordo Helado', destinoMapa: 'mapa_nordica_fiordo', destinoSpawn: 'desde_midgard' }
    ],
    objetosExtra: [
      { id: 'atj_nordica_interno', tipo: 'atajo', x: 3, y: 6, nombre: 'Atajo hacia el Santuario Este', destinoMapa: 'mapa_nordica', destinoSpawn: 'desde_atajo_interno' },
      { id: 'atj_nordica_hub', tipo: 'atajo', x: 32, y: 15, nombre: 'Atajo a Encrucijada', destinoMapa: 'hub_encrucijada', destinoSpawn: 'desde_nordica' },
      { id: 'atj_nordica_celta', tipo: 'atajo', x: 2, y: 18, nombre: 'Travesía marítima hacia Tierras Celtas', destinoMapa: 'mapa_celta', destinoSpawn: 'desde_hub' },
      {
        id: 'pta_nordica_jefe',
        tipo: 'puerta_condicional',
        x: 27,
        y: 19,
        nombre: 'Portón de Ceniza de Surtr',
        condicion: { tipo: 'jefe', id: 'jefe_surtr', mensajeBloqueo: 'Portón sellado: derrota a Surtr para reclamar el tesoro de esta bóveda.' }
      },
      { id: 'acceso_jefe_surtr', tipo: 'jefe', x: 32, y: 13, jefeId: 'jefe_surtr' }
    ],
    sitiosTextos: {
      vestigio1: { nombre: 'Escudo del Salón Comunal', detalle: 'Escudo de madera pintada colgado tras la asamblea del thing.', lore: 'Los escudos de tilo mostraban emblemas geométricos para identificar cada linaje en las travesías.' },
      vestigio2: { nombre: 'Muelle de Drakkar del Arroyo', detalle: 'Postes de amarre tallados en roble junto a la corriente glaciar.', lore: 'Las naves de quilla ligera permitían remontar ríos y fiordos con facilidad.' },
      runa1: { nombre: 'Piedra Rúnica de la Ribera', detalle: '', texto: 'Inscripción Futhark antiguo (referente epigráfico escandinavo): "ᚠᚢᚦᚨᚱᚲ — Quien lee los signos prepara la defensa contra el fuego."' },
      runa2: { nombre: 'Estela del Viento Boreal', detalle: '', texto: 'Inscripción rúnica: "El hielo frena la llama de Muspelheim; el viento corta su espada."' }
    },
    revelaRasgos: [
      { jefeId: 'jefe_surtr', rasgoId: 'rasgo_surtr_muspell', nivel: 'pista' },
      { jefeId: 'jefe_surtr', rasgoId: 'rasgo_surtr_espada', nivel: 'pista' }
    ],
    puzzle: {
      tipo: 'secuencia',
      nombre: 'Altar de los Tres Signos Boreales',
      descripcion: 'Alinea los tres elementos del ciclo invernal nórdico según la Estela del Viento.',
      elementos: ['Escarcha', 'Viento', 'Luz del Alba', 'Ceniza'],
      solucion: ['Escarcha', 'Viento', 'Luz del Alba'],
      pistas: [
        'Solo participan los tres elementos que apagan o disipan el fuego en los relatos del norte.',
        'Empieza por el frío de Niflheim, sigue con la ráfaga y cierra con el amanecer.',
        'Secuencia exacta: Escarcha, Viento, Luz del Alba.'
      ],
      loreExito: 'Al alinearse las tres losas, emerge la figura radiante de Baldr entre destellos invernales.'
    },
    cartaPuzzleRaraId: 'baldr',
    cartasMapaPrincipal: ['idunn', 'skadi', 'njordr', 'heimdall', 'freyr', 'freyja', 'loki', 'thor', 'surtr'],
    cartasCueva: ['bragi'],
    cartasCamara: ['forseti'],
    indiceCartaSecreta: 5,
    decoracionesTipos: ['pino_nevado', 'pilar_runico', 'casa_salon', 'escudo_colgado', 'barril_hidromiel', 'mesa_banquete', 'brasero', 'losa_piedra', 'fauna'],
    npcs: [
      {
        id: 'npc_nordica_guia', nombre: 'Astrid, Vigía del Salón', tipo: 'guia_local', rol: 'guia_local', cultura: 'Nórdica',
        mapa: 'mapa_nordica', posicion: { x: 5, y: 10 }, sprite: sp({}, { pelo: '#eab308', tunica: '#1e3a8a', detalle: '#93c5fd' }),
        dialogos: [
          { id: 'dlg_nor_g1', condicion: { tipo: 'jefe', id: 'jefe_surtr' }, lineas: ['¡Has vencido a Surtr! La ruta hacia el Fiordo Helado al este guarda aún más linajes antiguos.'] },
          { id: 'dlg_nor_g0', lineas: ['Bienvenida a los Fiordos de Midgard. En la aldea hallarás la Piedra Rúnica junto al camino y al este se abre el Paso del Fiordo Helado.'] }
        ]
      },
      {
        id: 'npc_nordica_erudito', nombre: 'Snorri el Escaldar', tipo: 'erudito', rol: 'erudito', cultura: 'Nórdica',
        mapa: 'mapa_nordica', posicion: { x: 20, y: 13 }, sprite: sp({}, { pelo: '#cbd5e1', tunica: '#475569', detalle: '#facc15' }),
        dialogos: [
          { id: 'dlg_nor_e0', lineas: ['El Altar de los Tres Signos requiere los elementos que enfrían la fragua del sur: Escarcha, Viento y Luz del Alba.'] }
        ]
      },
      {
        id: 'npc_nordica_cartografo', nombre: 'Eirik el Navegante', tipo: 'cartografo', rol: 'cartografo', cultura: 'Nórdica',
        mapa: 'mapa_nordica', posicion: { x: 9, y: 14 }, sprite: sp({}, { pelo: '#9a3412', tunica: '#0f766e', detalle: '#38bdf8' }),
        dialogos: [
          {
            id: 'dlg_nor_c0',
            lineas: ['Trazando las corrientes he marcado el paso secreto del muro noreste y la entrada a la Gruta de Niflheim.'],
            opciones: [{
              texto: 'Anotar coordenadas en mi Diario',
              respuesta: ['Mira la esquina noreste de la muralla: una losa suelta esconde el Salón de las Runas Antiguas.'],
              registraDiario: { id: 'pista_nor_secreto', tipo: 'pista', titulo: 'Losa secreta de Midgard', texto: 'Examina la pared noreste (28,6) del Acantilado Rúnico para abrir el sagrario oculto.' }
            }]
          }
        ]
      },
      {
        id: 'npc_nordica_estratega', nombre: 'Ragnar, Estratega Rúnico', tipo: 'estratega', rol: 'estratega', cultura: 'Nórdica',
        mapa: 'mapa_nordica', posicion: { x: 26, y: 10 }, jefesQueAconseja: ['jefe_surtr', 'jefe_tezcatlipoca'],
        sprite: sp({}, { pelo: '#64748b', tunica: '#1d4ed8', detalle: '#facc15' }),
        dialogos: [{ id: 'dlg_nor_est', lineas: ['Analizo los rasgos de Surtr y otros guardianes. Pregunta cuando estés lista.'] }]
      }
    ]
  });

  // 2do mapa principal obligatorio de Nórdica (>12 cartas no épicas)
  const gridF = C.construirGrilla36x24('islas');
  gridF[11][0] = '.';
  const mapaFiordo = {
    id: 'mapa_nordica_fiordo',
    nombre: 'Fiordo Helado del Norte',
    cultura: 'Nórdica',
    ancho: 36,
    alto: 24,
    tema: {
      suelo: '#cbd5e1', pasto: '#1e3a8a', agua: '#0284c7', muro: '#1e293b',
      muroSecretoGrieta: '#f8fafc', portal: '#38bdf8', atajo: '#22d3ee',
      puerta: '#facc15', ambiente: 'nieve', colorAmbiente: '#f8fafc', estiloArbol: 'pino'
    },
    zonas: [
      { id: 'znf_costa', nombre: 'Desembarco del Glaciar', tipoZona: 'costa', x: 0, y: 0, w: 12, h: 24, paleta: { suelo: '#cbd5e1', pasto: '#334155', agua: '#0284c7', muro: '#1e293b' } },
      { id: 'znf_bosque', nombre: 'Pinar Escarchado', tipoZona: 'bosque', x: 12, y: 0, w: 13, h: 24, paleta: { suelo: '#94a3b8', pasto: '#14532d', agua: '#0369a1', muro: '#334155' } },
      { id: 'znf_ruinas', nombre: 'Círculo de Piedras Altas', tipoZona: 'ruinas', x: 25, y: 0, w: 11, h: 24, paleta: { suelo: '#64748b', pasto: '#1e293b', agua: '#1d4ed8', muro: '#0f172a' } }
    ],
    decoraciones: [],
    spawns: { inicio: { x: 2, y: 11 }, desde_midgard: { x: 2, y: 11 }, desde_griega: { x: 32, y: 14 } },
    tiles: gridF.map((r) => r.join('')),
    conexiones: [
      { x: 0, y: 11, tipo: 'borde', etiqueta: 'Oeste: Fiordos de Midgard', destinoMapa: 'mapa_nordica', destinoSpawn: 'desde_fiordo' },
      { x: 18, y: 22, tipo: 'puerta', etiqueta: 'Portal: Encrucijada de los Mitos', destinoMapa: 'hub_encrucijada', destinoSpawn: 'desde_nordica' }
    ],
    objetos: [
      { id: 'sec_muro_nordica_f', tipo: 'muro_secreto', x: 28, y: 6, nombre: 'Grieta de Escarcha' },
      { id: 'zsec_nordica_f', tipo: 'zona_secreta', x: 30, y: 3, nombre: 'Santuario del Lobezno' },
      { id: 'atj_nordica_f_griega', tipo: 'atajo', x: 33, y: 14, nombre: 'Ruta boreal hacia Grecia', destinoMapa: 'mapa_griega', destinoSpawn: 'desde_nordica_fiordo' },
      { id: 'carta_tyr', tipo: 'carta', x: 5, y: 5, cartaId: 'tyr' },
      { id: 'carta_frigg', tipo: 'carta', x: 9, y: 15, cartaId: 'frigg' },
      { id: 'carta_ullr', tipo: 'carta', x: 12, y: 4, cartaId: 'ullr' },
      { id: 'carta_vidarr', tipo: 'carta', x: 21, y: 15, cartaId: 'vidarr' },
      { id: 'carta_hel', tipo: 'carta', x: 29, y: 14, cartaId: 'hel' },
      { id: 'carta_fenrir', tipo: 'carta', x: 31, y: 3, cartaId: 'fenrir' }
    ]
  };
  C.reemplazarOAgregarMapa(mapaFiordo);

  const guardF = {
    id: 'npc_nordica_guardian', nombre: 'Sigurd, Guardián del Fiordo', tipo: 'guardian', rol: 'guardian', cultura: 'Nórdica',
    mapa: 'mapa_nordica_fiordo', posicion: { x: 8, y: 10 }, sprite: sp({}, { pelo: '#475569', tunica: '#1e293b', detalle: '#e2e8f0' }),
    dialogos: [{ id: 'dlg_nf_g', lineas: ['Este fiordo protege antiguos linajes nórdicos y guarda una senda hacia los mares griegos.'] }]
  };
  C.registrarNpc(guardF);
  C.poblarDecoracionesMapa(mapaFiordo, 'nordica', ['pino_nevado', 'roca_fiordo', 'abedul_boreal', 'pilar_runico', 'puente_madera', 'cuervo_posado'], [], [guardF]);
})();

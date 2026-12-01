// === DEFINICION DE MAPAS, CONEXIONES Y DECORACIONES ===
(function () {
  'use strict';
  window.Juego.datos.MAPAS = [
      {
        id: 'hub_encrucijada',
        nombre: 'Encrucijada de los Mitos',
        cultura: null,
        ancho: 28,
        alto: 20,
        tema: {
          suelo: '#c4a876',
          pasto: '#4d8c4a',
          agua: '#2b6cb0',
          muro: '#4a5568',
          muroSecretoGrieta: '#a0aec0',
          portal: '#a855f7',
          atajo: '#38bdf8',
          puerta: '#f59e0b',
          ambiente: 'luciernagas',
          colorAmbiente: '#fde047',
          estiloArbol: 'roble'
        },
        decoraciones: [
          { tipo: 'antorcha', x: 11, y: 7 },
          { tipo: 'antorcha', x: 17, y: 7 },
          { tipo: 'antorcha', x: 11, y: 13 },
          { tipo: 'antorcha', x: 17, y: 13 },
          { tipo: 'arbol', x: 3, y: 5 },
          { tipo: 'arbol', x: 24, y: 5 },
          { tipo: 'ruina', x: 12, y: 4 },
          { tipo: 'roca', x: 4, y: 14 },
          { tipo: 'estatua', x: 24, y: 13 },
          { tipo: 'roca', x: 16, y: 15 }
        ],
        spawns: {
          inicio: { x: 14, y: 10 },
          desde_cueva_hub: { x: 18, y: 6 },
          desde_china: { x: 20, y: 6 },
          desde_nordica: { x: 14, y: 1 },
          desde_mexica: { x: 14, y: 18 },
          desde_griega: { x: 1, y: 10 },
          desde_japonesa: { x: 26, y: 10 },
          desde_yoruba: { x: 8, y: 6 },
          desde_egipcia: { x: 20, y: 14 }
        },
        tiles: [
          '##############.#############',
          '#,,,,,,,,,,,,...,,,,,,,,,,,#',
          '#,,,~~~~,,,,,...,,,,,~~~~,,#',
          '#,,,~~~~,,,,,...,,,,,~~~~,,#',
          '#,,,,,,,,,,,,...,,,,,,,,,,,#',
          '#,,,,,,......,,,......,,,,,#',
          '#,,,,,,......,,,......,,,,,#',
          '#,,,,,,#,,,,,...,,,,,#,,,,,#',
          '#,,,,,,#,,,,,...,,,,,#,,,,,#',
          '#...............,..........#',
          '............................',
          '#........................,,#',
          '#,,,,,,#,,,,,...,,,,,#,,,,,#',
          '#,,,,,,#,,,,,...,,,,,#,,,,,#',
          '#,,,,,,......,,,......,,,,,#',
          '#,,,,,,......,,,......,,,,,#',
          '######,,,,,,,...,,,,###.##,#',
          '#....#,,,,,,,...,,,,#....#,#',
          '#....#,,,,,,,...,,,,######,#',
          '##############.#############'
        ],
        conexiones: [
          { x: 14, y: 0, tipo: 'borde', etiqueta: 'Norte: Fiordos de Midgard', destinoMapa: 'mapa_nordica', destinoSpawn: 'desde_hub' },
          { x: 14, y: 19, tipo: 'borde', etiqueta: 'Sur: Calzada de Tenochtitlan', destinoMapa: 'mapa_mexica', destinoSpawn: 'desde_hub' },
          { x: 0, y: 10, tipo: 'borde', etiqueta: 'Oeste: Costas de Ítaca', destinoMapa: 'mapa_griega', destinoSpawn: 'desde_hub' },
          { x: 27, y: 10, tipo: 'borde', etiqueta: 'Este: Bosque de Inari', destinoMapa: 'mapa_japonesa', destinoSpawn: 'desde_hub' },
          { x: 7, y: 5, tipo: 'puerta', etiqueta: 'Portal: Riberas de Osogbo', destinoMapa: 'mapa_yoruba', destinoSpawn: 'desde_hub' },
          { x: 21, y: 14, tipo: 'puerta', etiqueta: 'Portal: Arenas de la Necrópolis', destinoMapa: 'mapa_egipcia', destinoSpawn: 'desde_hub' },
          { x: 21, y: 5, tipo: 'puerta', etiqueta: 'Portal: Montañas de Kunlun', destinoMapa: 'mapa_china', destinoSpawn: 'desde_hub' }
        ],
        objetos: [
          { id: 'sec_muro_hub', tipo: 'muro_secreto', x: 3, y: 16, nombre: 'Grieta del Sótano Antiguo' },
          { id: 'zsec_hub', tipo: 'zona_secreta', x: 2, y: 17, nombre: 'Bóveda de la Encrucijada' },
          { id: 'atj_hub_nordica', tipo: 'atajo', x: 4, y: 17, nombre: 'Atajo rúnico a Midgard', destinoMapa: 'mapa_nordica', destinoSpawn: 'desde_atajo_hub' },
          {
            id: 'pta_hub_atajo',
            tipo: 'puerta_condicional',
            x: 23,
            y: 16,
            nombre: 'Sello del Zorro',
            condicion: { tipo: 'carta', id: 'kitsune', mensajeBloqueo: 'Puerta sellada: necesitas la carta Kitsune para abrir el atajo a Tenochtitlan.' }
          },
          { id: 'atj_hub_mexica', tipo: 'atajo', x: 22, y: 17, nombre: 'Atajo solar a Tenochtitlan', destinoMapa: 'mapa_mexica', destinoSpawn: 'desde_atajo_hub' }
        ]
      },
      {
        id: 'mapa_nordica',
        nombre: 'Fiordos de Midgard',
        cultura: 'Nórdica',
        ancho: 28,
        alto: 20,
        tema: {
          suelo: '#94a3b8',
          pasto: '#3f6212',
          agua: '#1d4ed8',
          muro: '#334155',
          muroSecretoGrieta: '#cbd5e1',
          portal: '#38bdf8',
          atajo: '#22d3ee',
          puerta: '#f97316',
          ambiente: 'nieve',
          colorAmbiente: '#e2e8f0',
          estiloArbol: 'pino'
        },
        decoraciones: [
          { tipo: 'brasero', x: 11, y: 4 },
          { tipo: 'brasero', x: 16, y: 4 },
          { tipo: 'arbol', x: 3, y: 14 },
          { tipo: 'arbol', x: 24, y: 14 },
          { tipo: 'arbol', x: 8, y: 8 },
          { tipo: 'estatua', x: 19, y: 8 },
          { tipo: 'ruina', x: 8, y: 16 },
          { tipo: 'roca', x: 19, y: 16 },
          { tipo: 'estatua', x: 6, y: 18 },
          { tipo: 'roca', x: 21, y: 18 }
        ],
        spawns: {
          inicio: { x: 14, y: 18 },
          desde_hub: { x: 14, y: 18 },
          desde_atajo_hub: { x: 4, y: 4 },
          desde_atajo_interno: { x: 24, y: 3 }
        },
        tiles: [
          '############################',
          '#....#,,,,,,,..,,,,,#......#',
          '#....#,,,,,,,..,,,,,#......#',
          '#....#,,,,,,....,,,,#......#',
          '#....#,,,,,,....,,,,#......#',
          '#....#,,,,,,,..,,,,,#......#',
          '######,,,~~,,..,,,,,#......#',
          '#,,,,,,,,~~,,..,,,,,###.####',
          '#,,,,,,,,,,,,..,,,,,,,,,,,,#',
          '#,,,..,,,,,,,..,,,,,,..,,,,#',
          '#,,,..,,,,,,,..,,,,,,..,,,,#',
          '#,,,,~~~~,,,,..,,,,,~~~~,,,#',
          '#,,,,~~~~,,,,..,,,,,~~~~,,,#',
          '#,,,,,,,,,,,,..,,,,,,,,,,,,#',
          '#,,,,,,......,,......,,,,,,#',
          '#,,,,,,......,,......,,,,,,#',
          '#,,,,,,,,,,,,..,,,,,,,,,,,,#',
          '#,,,,,,,,,,,,..,,,,,,,,,,,,#',
          '#,,,,,,,,,,,,..,,,,,,,,,,,,#',
          '##############.#############'
        ],
        conexiones: [
          { x: 14, y: 19, tipo: 'borde', etiqueta: 'Sur: Encrucijada de los Mitos', destinoMapa: 'hub_encrucijada', destinoSpawn: 'desde_nordica' }
        ],
        objetos: [
          { id: 'carta_idunn', tipo: 'carta', x: 9, y: 15, cartaId: 'idunn' },
          { id: 'carta_bragi', tipo: 'carta', x: 19, y: 15, cartaId: 'bragi' },
          { id: 'carta_skadi', tipo: 'carta', x: 5, y: 10, cartaId: 'skadi' },
          { id: 'carta_njordr', tipo: 'carta', x: 11, y: 9, cartaId: 'njordr' },
          { id: 'carta_heimdall', tipo: 'carta', x: 17, y: 9, cartaId: 'heimdall' },
          { id: 'carta_freyr', tipo: 'carta', x: 22, y: 13, cartaId: 'freyr' },
          { id: 'obj_jefe_surtr', tipo: 'jefe', x: 14, y: 3, jefeId: 'jefe_surtr' },
          { id: 'sec_muro_nordica', tipo: 'muro_secreto', x: 3, y: 6, nombre: 'Muro Helado de Hliðskjálf' },
          { id: 'zsec_nordica', tipo: 'zona_secreta', x: 2, y: 2, nombre: 'Cámara Secreta de Hliðskjálf' },
          { id: 'carta_thor', tipo: 'carta', x: 4, y: 2, cartaId: 'thor' },
          { id: 'atj_nordica_interno', tipo: 'atajo', x: 2, y: 4, nombre: 'Atajo hacia el Santuario Este', destinoMapa: 'mapa_nordica', destinoSpawn: 'desde_atajo_interno' },
          {
            id: 'pta_nordica_surtr',
            tipo: 'puerta_condicional',
            x: 23,
            y: 7,
            nombre: 'Portón de Muspelheim',
            condicion: { tipo: 'jefe', id: 'jefe_surtr', mensajeBloqueo: 'Portón sellado: derrota a Surtr para reclamar la reliquia de esta cámara.' }
          },
          { id: 'carta_surtr', tipo: 'carta', x: 23, y: 2, cartaId: 'surtr' },
          { id: 'atj_nordica_hub', tipo: 'atajo', x: 25, y: 5, nombre: 'Atajo a Encrucijada', destinoMapa: 'hub_encrucijada', destinoSpawn: 'desde_nordica' }
        ]
      },
      {
        id: 'mapa_mexica',
        nombre: 'Calzada de Tenochtitlan',
        cultura: 'Mexica',
        ancho: 28,
        alto: 20,
        tema: {
          suelo: '#d6b47c',
          pasto: '#3f7d45',
          agua: '#0f766e',
          muro: '#57534e',
          muroSecretoGrieta: '#d6d3d1',
          portal: '#14b8a6',
          atajo: '#f59e0b',
          puerta: '#f43f5e',
          ambiente: 'brasas',
          colorAmbiente: '#fb923c',
          estiloArbol: 'palma'
        },
        decoraciones: [
          { tipo: 'brasero', x: 11, y: 14 },
          { tipo: 'brasero', x: 16, y: 14 },
          { tipo: 'arbol', x: 4, y: 5 },
          { tipo: 'arbol', x: 23, y: 5 },
          { tipo: 'estatua', x: 3, y: 6 },
          { tipo: 'roca', x: 24, y: 6 },
          { tipo: 'ruina', x: 9, y: 9 },
          { tipo: 'ruina', x: 18, y: 9 }
        ],
        spawns: {
          inicio: { x: 14, y: 1 },
          desde_hub: { x: 14, y: 1 },
          desde_atajo_hub: { x: 14, y: 15 },
          desde_atajo_interno: { x: 10, y: 15 }
        },
        tiles: [
          '##############.#############',
          '#,,,,,,,,,,,,..,,,,,,,,,,,,#',
          '#,,,~~~~,,,,,..,,,,,~~~~,,,#',
          '#,,,~~~~,,,,,..,,,,,~~~~,,,#',
          '#,,,,,,,,,,,,..,,,,,,,,,,,,#',
          '#,,,,,.......,,.......,,,,,#',
          '#,,,,,,,,,,,,..,,,,,,,,,,,,#',
          '#,,~~~~,,,,,,..,,,,,,~~~~,,#',
          '#,,,,,,,,,,,,..,,,,,,,,,,,,#',
          '#,,,,,,,,,,,,..,,,,,,,,,,,,#',
          '#,,,,,.......,,.......,,,,,#',
          '#,,,,,,,,,,,,..,,,,,,,,,,,,#',
          '####.####,,,,..,,,,,,,,,,,,#',
          '#.......#,,,,..,,,,,,#######',
          '#.......#,,,,..,,,,,,#.....#',
          '#.......#,,,....,,,,,#.....#',
          '#.......#,,,....,,,,,#.....#',
          '#.......#,,,,..,,,,,,#.....#',
          '#.......#,,,,..,,,,,,#.....#',
          '############################'
        ],
        conexiones: [
          { x: 14, y: 0, tipo: 'borde', etiqueta: 'Norte: Encrucijada de los Mitos', destinoMapa: 'hub_encrucijada', destinoSpawn: 'desde_mexica' }
        ],
        objetos: [
          { id: 'carta_paynal', tipo: 'carta', x: 8, y: 4, cartaId: 'paynal' },
          { id: 'carta_huehuecoyotl', tipo: 'carta', x: 20, y: 4, cartaId: 'huehuecoyotl' },
          { id: 'carta_itztlacoliuhqui', tipo: 'carta', x: 6, y: 8, cartaId: 'itztlacoliuhqui' },
          { id: 'carta_coyolxauhqui', tipo: 'carta', x: 22, y: 8, cartaId: 'coyolxauhqui' },
          { id: 'carta_xiuhtecuhtli', tipo: 'carta', x: 11, y: 11, cartaId: 'xiuhtecuhtli' },
          { id: 'carta_mixcoatl', tipo: 'carta', x: 17, y: 11, cartaId: 'mixcoatl' },
          { id: 'obj_jefe_tezcatlipoca', tipo: 'jefe', x: 14, y: 16, jefeId: 'jefe_tezcatlipoca' },
          { id: 'sec_muro_mexica', tipo: 'muro_secreto', x: 24, y: 13, nombre: 'Losa Oculta de Coatepec' },
          { id: 'zsec_mexica', tipo: 'zona_secreta', x: 25, y: 17, nombre: 'Templo Subterráneo de Coatepec' },
          { id: 'carta_quetzalcoatl', tipo: 'carta', x: 23, y: 16, cartaId: 'quetzalcoatl' },
          { id: 'atj_mexica_interno', tipo: 'atajo', x: 25, y: 15, nombre: 'Atajo hacia la Plaza del Jefe', destinoMapa: 'mapa_mexica', destinoSpawn: 'desde_atajo_interno' },
          {
            id: 'pta_mexica_tezca',
            tipo: 'puerta_condicional',
            x: 4,
            y: 12,
            nombre: 'Umbral del Espejo Nocturno',
            condicion: { tipo: 'jefe', id: 'jefe_tezcatlipoca', mensajeBloqueo: 'Umbral sellado: derrota a Tezcatlipoca para acceder a su cámara.' }
          },
          { id: 'carta_tezcatlipoca', tipo: 'carta', x: 3, y: 17, cartaId: 'tezcatlipoca' },
          { id: 'atj_mexica_hub', tipo: 'atajo', x: 2, y: 14, nombre: 'Atajo a Encrucijada', destinoMapa: 'hub_encrucijada', destinoSpawn: 'desde_mexica' }
        ]
      },
      {
        id: 'mapa_griega',
        nombre: 'Costas de Ítaca',
        cultura: 'Griega',
        ancho: 24,
        alto: 18,
        tema: {
          suelo: '#e2d9c8',
          pasto: '#658b52',
          agua: '#0284c7',
          muro: '#64748b',
          muroSecretoGrieta: '#f1f5f9',
          portal: '#38bdf8',
          atajo: '#f59e0b',
          puerta: '#eab308',
          ambiente: 'hojas',
          colorAmbiente: '#a3e635',
          estiloArbol: 'olivo'
        },
        decoraciones: [
          { tipo: 'arbol', x: 9, y: 1 },
          { tipo: 'ruina', x: 20, y: 1 },
          { tipo: 'estatua', x: 18, y: 4 },
          { tipo: 'ruina', x: 6, y: 8 },
          { tipo: 'antorcha', x: 15, y: 8 },
          { tipo: 'arbol', x: 11, y: 14 },
          { tipo: 'roca', x: 19, y: 14 }
        ],
        spawns: {
          inicio: { x: 22, y: 9 },
          desde_hub: { x: 22, y: 9 },
          desde_egipcia: { x: 4, y: 14 }
        },
        tiles: [
          '########################',
          '#.....#,,,,,,,,,,,,,,,,#',
          '#.....#,,,,~~~~,,,,,,,,#',
          '#.....#,,,,~~~~,,,,,,,,#',
          '#.....#,,,,,,,,,,,,,,,,#',
          '#.....#,,,,,,,,,,,,,,,,#',
          '#######,,,,,,,,~~~,,,,,#',
          '#,,,,,,,,,,,,,,~~~,,,,,#',
          '#,,,,,,,,,,,,,,,,,,,,,,#',
          '#.......................',
          '#,,,,,,,,,,,,,,,,,,,,,,#',
          '#,,,,,,,,~~~~,,,,,,,,,,#',
          '####.####~~~~,,,,,,,,,,#',
          '#.......#,,,,,,,,,,,,,,#',
          '#.......#,,,,,,,,,,,,,,#',
          '#.......#,,,,,,,,,,,,,,#',
          '#.......#,,,,,,,,,,,,,,#',
          '########################'
        ],
        conexiones: [
          { x: 23, y: 9, tipo: 'borde', etiqueta: 'Este: Encrucijada de los Mitos', destinoMapa: 'hub_encrucijada', destinoSpawn: 'desde_griega' }
        ],
        objetos: [
          { id: 'sec_muro_griega', tipo: 'muro_secreto', x: 3, y: 6, nombre: 'Muro de Mármol Agrietado' },
          { id: 'zsec_griega', tipo: 'zona_secreta', x: 2, y: 2, nombre: 'Gruta de las Náyades' },
          { id: 'carta_odiseo', tipo: 'carta', x: 4, y: 3, cartaId: 'odiseo' },
          {
            id: 'pta_griega_med',
            tipo: 'puerta_condicional',
            x: 4,
            y: 12,
            nombre: 'Embarcadero del Egeo',
            condicion: { tipo: 'carta', id: 'odiseo', mensajeBloqueo: 'Puerta cerrada: encuentra la carta de Odiseo para zarpar hacia Egipto.' }
          },
          { id: 'atj_griega_egipcia', tipo: 'atajo', x: 2, y: 15, nombre: 'Ruta marítima a Egipto', destinoMapa: 'mapa_egipcia', destinoSpawn: 'desde_griega' }
        ]
      },
      {
        id: 'mapa_japonesa',
        nombre: 'Bosque de Inari',
        cultura: 'Japonesa',
        ancho: 24,
        alto: 18,
        tema: {
          suelo: '#c2b29b',
          pasto: '#3b6e4c',
          agua: '#2563eb',
          muro: '#7f1d1d',
          muroSecretoGrieta: '#fca5a5',
          portal: '#ef4444',
          atajo: '#facc15',
          puerta: '#f59e0b',
          ambiente: 'petalos',
          colorAmbiente: '#fbcfe8',
          estiloArbol: 'sakura'
        },
        decoraciones: [
          { tipo: 'antorcha', x: 12, y: 2 },
          { tipo: 'arbol', x: 3, y: 6 },
          { tipo: 'estatua', x: 10, y: 6 },
          { tipo: 'antorcha', x: 5, y: 10 },
          { tipo: 'arbol', x: 18, y: 10 },
          { tipo: 'estatua', x: 12, y: 13 },
          { tipo: 'roca', x: 20, y: 13 }
        ],
        spawns: {
          inicio: { x: 1, y: 9 },
          desde_hub: { x: 1, y: 9 },
          desde_yoruba: { x: 4, y: 15 },
          desde_china: { x: 20, y: 15 }
        },
        tiles: [
          '########################',
          '#,,,,,,,,,,,,,,,,#######',
          '#,,,,~~~~,,,,,,,,#.....#',
          '#,,,,~~~~,,,,,,,,#.....#',
          '#,,,,,,,,,,,,,,,,#.....#',
          '#,,,,,,,,,,,,,,,,#.....#',
          '#,,,,,,,,,,,,,,,,#.....#',
          '#,,,,,,,,,,,,,,,,#######',
          '#,,,,,,,,,,,,,,,,,,,,,,#',
          '.......................#',
          '#,,,,,,,,,,,,,,,,,,,,,,#',
          '#,,,,,,~~~~~~,,,,,,,,,,#',
          '#,,,,,,~~~~~~,,,,,,,,,,#',
          '#,,,,,,,,,,,,,,,,,,,,,,#',
          '#......................#',
          '#......................#',
          '#,,,,,,,,,,,,,,,,,,,,,,#',
          '########################'
        ],
        conexiones: [
          { x: 0, y: 9, tipo: 'borde', etiqueta: 'Oeste: Encrucijada de los Mitos', destinoMapa: 'hub_encrucijada', destinoSpawn: 'desde_japonesa' }
        ],
        objetos: [
          { id: 'sec_muro_japonesa', tipo: 'muro_secreto', x: 17, y: 4, nombre: 'Tablero Torii Oculto' },
          { id: 'zsec_japonesa', tipo: 'zona_secreta', x: 20, y: 3, nombre: 'Altar Oculto de Inari' },
          { id: 'carta_kitsune', tipo: 'carta', x: 20, y: 5, cartaId: 'kitsune' },
          { id: 'atj_japonesa_yoruba', tipo: 'atajo', x: 2, y: 15, nombre: 'Senda oculta a Osogbo', destinoMapa: 'mapa_yoruba', destinoSpawn: 'desde_japonesa' },
          { id: 'atj_japonesa_china', tipo: 'atajo', x: 21, y: 15, nombre: 'Travesía marítima a Kunlun', destinoMapa: 'mapa_china', destinoSpawn: 'desde_japonesa' }
        ]
      },
      {
        id: 'mapa_yoruba',
        nombre: 'Riberas de Osogbo',
        cultura: 'Yoruba',
        ancho: 24,
        alto: 18,
        tema: {
          suelo: '#c9a66b',
          pasto: '#2e6f40',
          agua: '#0e7490',
          muro: '#5c4033',
          muroSecretoGrieta: '#eab308',
          portal: '#eab308',
          atajo: '#38bdf8',
          puerta: '#f59e0b',
          ambiente: 'luciernagas',
          colorAmbiente: '#bef264',
          estiloArbol: 'acacia'
        },
        decoraciones: [
          { tipo: 'arbol', x: 3, y: 2 },
          { tipo: 'arbol', x: 20, y: 2 },
          { tipo: 'antorcha', x: 6, y: 10 },
          { tipo: 'estatua', x: 17, y: 10 },
          { tipo: 'ruina', x: 11, y: 12 },
          { tipo: 'roca', x: 20, y: 12 },
          { tipo: 'arbol', x: 5, y: 15 },
          { tipo: 'antorcha', x: 14, y: 15 }
        ],
        spawns: {
          inicio: { x: 3, y: 9 },
          desde_hub: { x: 3, y: 9 },
          desde_japonesa: { x: 19, y: 14 }
        },
        tiles: [
          '########################',
          '#,,,,,,,#......#,,,,,,,#',
          '#,,,,,,,#......#,,,,,,,#',
          '#,,,,,,,#......#,,,,,,,#',
          '#,,,,,,,#......#,,,,,,,#',
          '#,,,,,,,########,,,,,,,#',
          '#,,,,,,,,,,,,,,,,,,,,,,#',
          '#,,,,~~~~~~..~~~~~~,,,,#',
          '#,,,,~~~~~~..~~~~~~,,,,#',
          '#......................#',
          '#,,,,,,,,,,,,,,,,,,,,,,#',
          '#,,,,,,,,,,,,,,,,,,,,,,#',
          '#,,,,,,,,,,,,,,,,,,,,,,#',
          '#,,,,,,,,,,,,,,,,,,,,,,#',
          '#..................,...#',
          '#,,,,,,,,,,,,,,,,,,,,,,#',
          '#,,,,,,,,,,,,,,,,,,,,,,#',
          '########################'
        ],
        conexiones: [
          { x: 2, y: 9, tipo: 'puerta', etiqueta: 'Portal: Encrucijada de los Mitos', destinoMapa: 'hub_encrucijada', destinoSpawn: 'desde_yoruba' }
        ],
        objetos: [
          { id: 'sec_muro_yoruba', tipo: 'muro_secreto', x: 11, y: 5, nombre: 'Maleza del Manantial' },
          { id: 'zsec_yoruba', tipo: 'zona_secreta', x: 10, y: 2, nombre: 'Manantial Sagrado de Osogbo' },
          { id: 'carta_oshun', tipo: 'carta', x: 13, y: 2, cartaId: 'oshun' },
          { id: 'atj_yoruba_japonesa', tipo: 'atajo', x: 21, y: 14, nombre: 'Senda oculta a Inari', destinoMapa: 'mapa_japonesa', destinoSpawn: 'desde_yoruba' }
        ]
      },
      {
        id: 'mapa_egipcia',
        nombre: 'Arenas de la Necrópolis',
        cultura: 'Egipcia',
        ancho: 24,
        alto: 18,
        tema: {
          suelo: '#d9b978',
          pasto: '#6b8e4e',
          agua: '#1d4ed8',
          muro: '#785a3c',
          muroSecretoGrieta: '#facc15',
          portal: '#8b5cf6',
          atajo: '#38bdf8',
          puerta: '#f59e0b',
          ambiente: 'arena',
          colorAmbiente: '#fde68a',
          estiloArbol: 'palma'
        },
        decoraciones: [
          { tipo: 'ruina', x: 4, y: 2 },
          { tipo: 'estatua', x: 20, y: 2 },
          { tipo: 'brasero', x: 7, y: 7 },
          { tipo: 'brasero', x: 16, y: 7 },
          { tipo: 'arbol', x: 5, y: 12 },
          { tipo: 'estatua', x: 12, y: 12 },
          { tipo: 'ruina', x: 19, y: 12 },
          { tipo: 'roca', x: 9, y: 15 },
          { tipo: 'antorcha', x: 15, y: 15 }
        ],
        spawns: {
          inicio: { x: 4, y: 9 },
          desde_hub: { x: 4, y: 9 },
          desde_griega: { x: 20, y: 14 }
        },
        tiles: [
          '########################',
          '#,,,,,,,,#......#,,,,,,#',
          '#,,,,,,,,#......#,,,,,,#',
          '#,,,,,,,,#......#,,,,,,#',
          '#,,,,,,,,#......#,,,,,,#',
          '#,,,,,,,,#......#,,,,,,#',
          '#,,,,,,,,########,,,,,,#',
          '#,,,,,,,,,,,,,,,,,,,,,,#',
          '#,,~~~,,,,,,,,,,,,~~~,,#',
          '#......................#',
          '#,,~~~,,,,,,,,,,,,~~~,,#',
          '#,,,,,,,,,,,,,,,,,,,,,,#',
          '#,,,,,,,,,,,,,,,,,,,,,,#',
          '#,,,,,,,,,,,,,,,,,,,,,,#',
          '#.....................,#',
          '#,,,,,,,,,,,,,,,,,,,,,,#',
          '#,,,,,,,,,,,,,,,,,,,,,,#',
          '########################'
        ],
        conexiones: [
          { x: 2, y: 9, tipo: 'puerta', etiqueta: 'Portal: Encrucijada de los Mitos', destinoMapa: 'hub_encrucijada', destinoSpawn: 'desde_egipcia' }
        ],
        objetos: [
          { id: 'sec_muro_egipcia', tipo: 'muro_secreto', x: 12, y: 6, nombre: 'Losa Sellada de la Pirámide' },
          { id: 'zsec_egipcia', tipo: 'zona_secreta', x: 11, y: 3, nombre: 'Cámara del Pesaje' },
          { id: 'carta_anubis', tipo: 'carta', x: 14, y: 3, cartaId: 'anubis' },
          { id: 'atj_egipcia_griega', tipo: 'atajo', x: 21, y: 14, nombre: 'Ruta marítima a Ítaca', destinoMapa: 'mapa_griega', destinoSpawn: 'desde_egipcia' }
        ]
      },
      {
        id: 'subzona_cueva_encrucijada',
        nombre: 'Gruta de los Tres Ecos',
        cultura: null,
        esSubzona: true,
        mapaPadre: 'hub_encrucijada',
        visionLimitada: true,
        radioLuzBase: 48,
        ancho: 18,
        alto: 14,
        tema: {
          suelo: '#475569',
          pasto: '#334155',
          agua: '#1e3a8a',
          muro: '#1e293b',
          muroSecretoGrieta: '#64748b',
          portal: '#f59e0b',
          atajo: '#38bdf8',
          puerta: '#eab308',
          ambiente: 'polvo',
          colorAmbiente: '#cbd5e1',
          estiloArbol: 'roble'
        },
        decoraciones: [
          { tipo: 'antorcha', x: 7, y: 10 },
          { tipo: 'antorcha', x: 11, y: 10 },
          { tipo: 'roca', x: 3, y: 4 },
          { tipo: 'roca', x: 14, y: 4 },
          { tipo: 'ruina', x: 13, y: 9 }
        ],
        spawns: {
          inicio: { x: 9, y: 11 },
          entrada: { x: 9, y: 11 }
        },
        tiles: [
          '##################',
          '#................#',
          '#..###......###..#',
          '#..#..........#..#',
          '#................#',
          '#......#..#......#',
          '#................#',
          '#..~~........~~..#',
          '#................#',
          '#....#......#....#',
          '#................#',
          '#................#',
          '#########.########',
          '##################'
        ],
        conexiones: [
          { x: 9, y: 12, tipo: 'puerta', etiqueta: 'Salida: Encrucijada de los Mitos', destinoMapa: 'hub_encrucijada', destinoSpawn: 'desde_cueva_hub' }
        ],
        objetos: []
      }
  ];
})();

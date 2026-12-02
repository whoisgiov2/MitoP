// === MAPA, SUBZONAS, SITIOS DE INTERES, PUZZLES Y NPCS (CULTURA CHINA) ===
(function () {
  'use strict';
  const datos = window.Juego.datos;

  datos.ITEMS_EXPLORACION.push({
    id: 'item_sello_kunlun',
    categoria: 'torso',
    nombre: 'Túnica del Sello de Kunlun',
    color: '#10b981',
    sprite: datos.sprites['item_sello_kunlun']
  });

  datos.MAPAS.push(
    {
      id: 'mapa_china',
      nombre: 'Montañas de Kunlun y Costa Oriental',
      cultura: 'China',
      ancho: 34,
      alto: 24,
      tema: {
        suelo: '#c8b698',
        pasto: '#3e6b48',
        agua: '#0e7490',
        muro: '#6b2d2c',
        muroSecretoGrieta: '#fca5a5',
        portal: '#f59e0b',
        atajo: '#38bdf8',
        puerta: '#eab308',
        ambiente: 'hojas',
        colorAmbiente: '#fde68a',
        estiloArbol: 'sakura'
      },
      decoraciones: [
        { tipo: 'antorcha', x: 4, y: 10 },
        { tipo: 'antorcha', x: 4, y: 14 },
        { tipo: 'arbol', x: 8, y: 8 },
        { tipo: 'arbol', x: 20, y: 14 },
        { tipo: 'estatua', x: 15, y: 11 },
        { tipo: 'ruina', x: 10, y: 16 },
        { tipo: 'roca', x: 25, y: 9 },
        { tipo: 'brasero', x: 27, y: 11 },
        { tipo: 'brasero', x: 27, y: 13 }
      ],
      spawns: {
        inicio: { x: 3, y: 12 },
        desde_hub: { x: 3, y: 12 },
        desde_japonesa: { x: 30, y: 16 },
        desde_cueva_china: { x: 12, y: 4 },
        desde_camara_china: { x: 22, y: 8 }
      },
      tiles: [
        '##################################',
        '#......#................#........#',
        '#......#................#........#',
        '#......#................#........#',
        '#......#................#........#',
        '#......#................#........#',
        '########................##.#######',
        '#,,,,,,,~~~~,,,,,,~~~~,,,,,,,,,,,#',
        '#,,,,,,,~~~~,,,,,,~~~~,,,,,,,,,,,#',
        '#,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,#',
        '#,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,#',
        '#................................#',
        '.................................#',
        '#................................#',
        '#,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,#',
        '#,,,,,,~~~~,,,,,,,,,,,,,~~~~,,,,,#',
        '#,,,,,,~~~~,,,,,,,,,,,,,~~~~,,,,,#',
        '#,,,,,,,,,,,,,,,,,,,##############',
        '#,,,,,,,,,,,,,,,,,,,#.....#......#',
        '#,,,,,,,,,,,,,,,,................#',
        '#,,,,,,,,,,,,,,,,,,,#.....#......#',
        '#,,,,,,,,,,,,,,,,,,,#.....#......#',
        '#,,,,,,,,,,,,,,,,,,,##############',
        '##################################'
      ],
      conexiones: [
        { x: 0, y: 12, tipo: 'borde', etiqueta: 'Oeste: Encrucijada de los Mitos', destinoMapa: 'hub_encrucijada', destinoSpawn: 'desde_china' }
      ],
      objetos: [
        { id: 'sec_muro_china', tipo: 'muro_secreto', x: 5, y: 6, nombre: 'Panel Grabado de Guanghan' },
        { id: 'zsec_china_luna', tipo: 'zona_secreta', x: 3, y: 3, nombre: 'Alcoba Lunar de Guanghan' },
        { id: 'carta_change', tipo: 'carta', x: 4, y: 3, cartaId: 'change' },
        { id: 'carta_hou_yi', tipo: 'carta', x: 16, y: 17, cartaId: 'hou_yi' },
        {
          id: 'pta_china_este',
          tipo: 'puerta_condicional',
          x: 20,
          y: 19,
          nombre: 'Pórtico del Arquero',
          condicion: { tipo: 'carta', id: 'hou_yi', mensajeBloqueo: 'Pórtico cerrado: requiere la carta Hou Yi.' }
        },
        { id: 'carta_nezha', tipo: 'carta', x: 23, y: 19, cartaId: 'nezha' },
        {
          id: 'pta_china_kunlun',
          tipo: 'puerta_condicional',
          x: 26,
          y: 6,
          nombre: 'Umbral de las Cinco Piedras',
          condicion: { tipo: 'carta', id: 'pangu', mensajeBloqueo: 'Umbral sellado: requiere la carta Pangu de la Gruta de Kunlun.' }
        },
        { id: 'carta_nuwa', tipo: 'carta', x: 29, y: 3, cartaId: 'nuwa' },
        {
          id: 'pta_china_mar',
          tipo: 'puerta_condicional',
          x: 26,
          y: 19,
          nombre: 'Bóveda del Rey Dragón',
          condicion: { tipo: 'jefe', id: 'jefe_ao_guang', mensajeBloqueo: 'Bóveda sellada: derrota primero a Ao Guang en el Muelle Oriental.' }
        },
        { id: 'zsec_china_mar', tipo: 'zona_secreta', x: 29, y: 20, nombre: 'Sagrario Marino del Este' },
        { id: 'carta_ao_guang', tipo: 'carta', x: 29, y: 21, cartaId: 'ao_guang' },
        { id: 'atj_china_japonesa', tipo: 'atajo', x: 31, y: 16, nombre: 'Travesía marítima a Inari', destinoMapa: 'mapa_japonesa', destinoSpawn: 'desde_china' },
        { id: 'acceso_jefe_ao_guang', tipo: 'jefe', x: 29, y: 12, jefeId: 'jefe_ao_guang' }
      ]
    },
    {
      id: 'subzona_cueva_kunlun',
      nombre: 'Gruta de las Cinco Piedras',
      cultura: 'China',
      esSubzona: true,
      mapaPadre: 'mapa_china',
      visionLimitada: true,
      radioLuzBase: 48,
      ancho: 18,
      alto: 14,
      tema: {
        suelo: '#475569',
        pasto: '#334155',
        agua: '#0e7490',
        muro: '#1e293b',
        muroSecretoGrieta: '#94a3b8',
        portal: '#f59e0b',
        atajo: '#38bdf8',
        puerta: '#eab308',
        ambiente: 'polvo',
        colorAmbiente: '#fde68a',
        estiloArbol: 'roble'
      },
      decoraciones: [
        { tipo: 'antorcha', x: 7, y: 10 },
        { tipo: 'antorcha', x: 10, y: 10 },
        { tipo: 'roca', x: 3, y: 3 },
        { tipo: 'roca', x: 14, y: 9 }
      ],
      spawns: {
        inicio: { x: 9, y: 11 },
        entrada: { x: 9, y: 11 }
      },
      tiles: [
        '##################',
        '#................#',
        '#..###......###..#',
        '#................#',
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
        { x: 9, y: 12, tipo: 'puerta', etiqueta: 'Salida: Montañas de Kunlun', destinoMapa: 'mapa_china', destinoSpawn: 'desde_cueva_china' }
      ],
      objetos: [
        { id: 'carta_pangu', tipo: 'carta', x: 14, y: 4, cartaId: 'pangu' }
      ]
    },
    {
      id: 'subzona_camara_cristal',
      nombre: 'Cámara del Pabellón de Jade',
      cultura: 'China',
      esSubzona: true,
      mapaPadre: 'mapa_china',
      visionLimitada: true,
      radioLuzBase: 46,
      ancho: 18,
      alto: 14,
      tema: {
        suelo: '#334155',
        pasto: '#1e293b',
        agua: '#0284c7',
        muro: '#0f172a',
        muroSecretoGrieta: '#7dd3fc',
        portal: '#38bdf8',
        atajo: '#22d3ee',
        puerta: '#eab308',
        ambiente: 'luciernagas',
        colorAmbiente: '#7dd3fc',
        estiloArbol: 'roble'
      },
      decoraciones: [
        { tipo: 'brasero', x: 6, y: 9 },
        { tipo: 'brasero', x: 11, y: 9 },
        { tipo: 'estatua', x: 4, y: 4 },
        { tipo: 'estatua', x: 13, y: 4 }
      ],
      spawns: {
        inicio: { x: 9, y: 11 },
        entrada: { x: 9, y: 11 }
      },
      tiles: [
        '##################',
        '#................#',
        '#...###....###...#',
        '#................#',
        '#................#',
        '#.....#....#.....#',
        '#................#',
        '#................#',
        '#................#',
        '#................#',
        '#................#',
        '#................#',
        '#########.########',
        '##################'
      ],
      conexiones: [
        { x: 9, y: 12, tipo: 'puerta', etiqueta: 'Salida: Montañas de Kunlun', destinoMapa: 'mapa_china', destinoSpawn: 'desde_camara_china' }
      ],
      objetos: []
    }
  );

  datos.PUZZLES.push(
    {
      id: 'puzzle_kunlun_piedras',
      tipo: 'alineacion',
      nombre: 'Altar de los Cuatro Puntos',
      descripcion: 'Alinea cada losa cardinal según el orden grabado en la Estela de las Cinco Fases.',
      inscripcionesRelacionadas: ['insc_china_1'],
      elementos: [
        { id: 'cielo', etiqueta: 'Sello del Cielo', estados: ['Norte', 'Sur', 'Este', 'Oeste'] },
        { id: 'fuego', etiqueta: 'Sello de la Llama', estados: ['Norte', 'Sur', 'Este', 'Oeste'] },
        { id: 'madera', etiqueta: 'Sello de la Madera', estados: ['Norte', 'Sur', 'Este', 'Oeste'] },
        { id: 'metal', etiqueta: 'Sello del Metal', estados: ['Norte', 'Sur', 'Este', 'Oeste'] }
      ],
      solucion: ['Norte', 'Sur', 'Este', 'Oeste'],
      pistas: [
        'Nivel 1: La Estela de las Cinco Fases en Kunlun guarda la correspondencia de cada elemento.',
        'Nivel 2: Empieza con el Cielo al Norte y su opuesto la Llama al Sur.',
        'Nivel 3: Cielo -> Norte, Llama -> Sur, Madera -> Este, Metal -> Oeste.'
      ],
      recompensa: {
        tipo: 'item',
        itemId: 'item_sello_kunlun',
        lore: {
          id: 'lore_kunlun_cuatro_puntos',
          titulo: 'Armonía de Kunlun',
          texto: 'Las terrazas antiguas de Kunlun celebraban el equilibrio estacional orientando sus altares a los cuatro rumbos.'
        }
      }
    },
    {
      id: 'puzzle_camara_jade',
      tipo: 'inscripcion',
      nombre: 'Pedestal del Ojo Claro',
      descripcion: 'Combina en orden los tres principios descifrados en la Estela del Ojo Claro.',
      inscripcionesRelacionadas: ['insc_china_2'],
      elementos: [
        { id: 'verdad', etiqueta: 'Verdad que disipa la bruma', color: '#38bdf8' },
        { id: 'firmeza', etiqueta: 'Firmeza de los tres filos', color: '#eab308' },
        { id: 'agua', etiqueta: 'Agua quieta que refleja el cielo', color: '#2dd4bf' }
      ],
      solucion: ['verdad', 'firmeza', 'agua'],
      pistas: [
        'Nivel 1: Examina la Estela del Ojo Claro al este del río antes de intentar el pedestal.',
        'Nivel 2: Primero se disipa la ilusión, luego se sostiene la lanza de tres puntas.',
        'Nivel 3: Secuencia exacta: 1.º Verdad -> 2.º Firmeza -> 3.º Agua quieta.'
      ],
      recompensa: {
        tipo: 'carta',
        cartaId: 'erlang_shen',
        lore: {
          id: 'lore_ojo_claro',
          titulo: 'Inscripción del Pabellón de Jade',
          texto: 'El pedestal custodia el recuerdo de Erlang Shen y su lanza de tres puntas, revelando la carta solo ante quien lee sus tres principios.'
        }
      }
    }
  );

  datos.SITIOS.push(
    {
      id: 'sitio_vestigio_china_1',
      mapa: 'mapa_china',
      tipo: 'vestigio',
      posicion: { x: 11, y: 8 },
      nombre: 'Terraza Antigua de Kunlun',
      aspecto: { color: '#94a3b8', borde: '#451a03', icono: '#fde047' },
      condicion: null,
      interaccion: {
        etiqueta: 'Examinar terraza (E)',
        textoTitulo: 'Vestigio: Terraza de Kunlun',
        textoDetalle: 'Arcos antiguos recuerdan el mito de Nüwa reparando el firmamento tras las tempestades.'
      },
      recompensa: {
        tipo: 'lore',
        lore: {
          id: 'lore_terraza_kunlun',
          titulo: 'Crónica de Kunlun',
          texto: 'Según el Huainanzi, las montañas de Kunlun sostienen los pilares celestes donde Nüwa fundió las cinco piedras.'
        }
      }
    },
    {
      id: 'sitio_vestigio_china_2',
      mapa: 'mapa_china',
      tipo: 'vestigio',
      posicion: { x: 25, y: 12 },
      nombre: 'Muelle del Mar del Este',
      aspecto: { color: '#2dd4bf', borde: '#0f172a', icono: '#fef08a' },
      condicion: null,
      interaccion: {
        etiqueta: 'Examinar muelle (E)',
        textoTitulo: 'Vestigio: Muelle Oriental',
        textoDetalle: 'Relatos de navegantes describen cómo Nezha, Hou Yi y Erlang Shen pusieron a prueba la defensa del Rey Dragón.'
      },
      recompensa: {
        tipo: 'lore',
        lore: {
          id: 'lore_muelle_este',
          titulo: 'Anales del Mar del Este',
          texto: 'En Viaje al Oeste y Fengshen Yanyi, el Palacio de Cristal de Ao Guang resguarda tesoros marinos frente a los héroes.'
        }
      }
    },
    {
      id: 'sitio_piedra_china_1',
      mapa: 'mapa_china',
      tipo: 'runa',
      posicion: { x: 15, y: 9 },
      nombre: 'Estela de las Cinco Fases',
      aspecto: { color: '#eab308', borde: '#451a03', icono: '#38bdf8' },
      condicion: null,
      interaccion: {
        etiqueta: 'Leer estela (E)',
        textoTitulo: 'Estela de las Cinco Fases',
        textoDetalle: 'Motivos decorativos grabados: "Cielo al Norte, Llama al Sur, Madera al Este, Metal al Oeste."',
        inscripcion: {
          id: 'insc_china_1',
          titulo: 'Inscripción de las Cinco Fases',
          texto: 'Correspondencia cardinal del altar: Cielo = Norte, Llama = Sur, Madera = Este, Metal = Oeste.'
        }
      },
      recompensa: null
    },
    {
      id: 'sitio_piedra_china_2',
      mapa: 'mapa_china',
      tipo: 'runa',
      posicion: { x: 21, y: 11 },
      nombre: 'Estela del Ojo Claro',
      aspecto: { color: '#38bdf8', borde: '#0f172a', icono: '#fef08a' },
      condicion: null,
      interaccion: {
        etiqueta: 'Leer estela (E)',
        textoTitulo: 'Estela del Ojo Claro',
        textoDetalle: 'Sentencia antigua: "Primero Verdad que disipa la bruma, luego Firmeza de tres filos, al fin Agua quieta."',
        inscripcion: {
          id: 'insc_china_2',
          titulo: 'Inscripción del Ojo Claro',
          texto: 'Orden del pedestal sellado: 1.º Verdad -> 2.º Firmeza de tres filos -> 3.º Agua quieta.'
        }
      },
      recompensa: null
    },
    {
      id: 'sitio_mirador_china',
      mapa: 'mapa_china',
      tipo: 'mirador',
      posicion: { x: 17, y: 4 },
      nombre: 'Pabellón Mirador de Kunlun',
      aspecto: { color: '#facc15', borde: '#78350f', icono: '#ffffff' },
      condicion: null,
      interaccion: {
        etiqueta: 'Otear Kunlun (E)',
        textoTitulo: 'Mirador de Kunlun',
        textoDetalle: 'Desde lo alto distingues la Gruta al oeste, la Cámara Sellada al este y el cruce marítimo hacia el Bosque de Inari.',
        marcadores: [
          { id: 'mk_cn_cueva', mapa: 'mapa_china', x: 12, y: 3, etiqueta: 'Gruta de las Cinco Piedras', color: '#f97316' },
          { id: 'mk_cn_camara', mapa: 'mapa_china', x: 22, y: 7, etiqueta: 'Cámara del Pabellón de Jade', color: '#38bdf8' },
          { id: 'mk_cn_atj', mapa: 'mapa_china', x: 31, y: 16, etiqueta: 'Travesía a Bosque de Inari', color: '#4ade80' }
        ],
        pistaDiario: {
          id: 'pista_mirador_china',
          titulo: 'Panorama desde el Mirador de Kunlun',
          texto: 'Se avistan la gruta en (12,3), la cámara sellada en (22,7) y el atajo hacia Japón en la costa este (31,16).'
        }
      },
      recompensa: null
    },
    {
      id: 'sitio_cueva_china',
      mapa: 'mapa_china',
      tipo: 'cueva',
      posicion: { x: 12, y: 3 },
      nombre: 'Gruta de las Cinco Piedras',
      aspecto: { color: '#475569', borde: '#0f172a', icono: '#f97316' },
      condicion: null,
      destinoMapa: 'subzona_cueva_kunlun',
      destinoSpawn: 'entrada',
      interaccion: {
        etiqueta: 'Entrar en gruta (E)',
        textoTitulo: 'Gruta de las Cinco Piedras',
        textoDetalle: 'Un paso sombrío desciende bajo Kunlun.'
      },
      recompensa: null
    },
    {
      id: 'sitio_camara_china',
      mapa: 'mapa_china',
      tipo: 'camara',
      posicion: { x: 22, y: 7 },
      nombre: 'Cámara del Pabellón de Jade',
      aspecto: { color: '#0284c7', borde: '#0f172a', icono: '#7dd3fc' },
      condicion: null,
      destinoMapa: 'subzona_camara_cristal',
      destinoSpawn: 'entrada',
      interaccion: {
        etiqueta: 'Entrar en cámara (E)',
        textoTitulo: 'Cámara Sellada de Jade',
        textoDetalle: 'Una antecámara subterránea guarda un pedestal grabado.'
      },
      recompensa: null
    },
    {
      id: 'sitio_monumento_china',
      mapa: 'mapa_china',
      tipo: 'monumento',
      posicion: { x: 17, y: 13 },
      nombre: 'Altar de los Cuatro Puntos',
      aspecto: { color: '#eab308', borde: '#78350f', icono: '#2dd4bf' },
      condicion: null,
      puzzleId: 'puzzle_kunlun_piedras',
      interaccion: {
        etiqueta: 'Examinar altar (E)',
        textoTitulo: 'Altar de los Cuatro Puntos',
        textoDetalle: 'Cuatro losas giratorias esperan orientarse según los rumbos clásicos.'
      },
      recompensa: null
    },
    {
      id: 'sitio_vestigio_kunlun_int',
      mapa: 'subzona_cueva_kunlun',
      tipo: 'vestigio',
      posicion: { x: 4, y: 8 },
      nombre: 'Relieve del Huevo Cósmico',
      aspecto: { color: '#94a3b8', borde: '#1e293b', icono: '#fef08a' },
      condicion: null,
      interaccion: {
        etiqueta: 'Examinar relieve (E)',
        textoTitulo: 'Vestigio: Relieve de Pangu',
        textoDetalle: 'Describe la separación primordial del cielo y la tierra recogida en el Sanwu Liji.'
      },
      recompensa: {
        tipo: 'lore',
        lore: {
          id: 'lore_pangu_gruta',
          titulo: 'Mito de Pangu',
          texto: 'De acuerdo con el Sanwu Liji, Pangu creció durante dieciocho mil años hasta separar la claridad celeste del peso terrestre.'
        }
      }
    },
    {
      id: 'sitio_altar_camara_china',
      mapa: 'subzona_camara_cristal',
      tipo: 'monumento',
      posicion: { x: 9, y: 4 },
      nombre: 'Pedestal del Ojo Claro',
      aspecto: { color: '#38bdf8', borde: '#0f172a', icono: '#fde047' },
      condicion: null,
      puzzleId: 'puzzle_camara_jade',
      interaccion: {
        etiqueta: 'Activar pedestal (E)',
        textoTitulo: 'Pedestal del Ojo Claro',
        textoDetalle: 'Un mecanismo de jade aguarda tres principios en orden.'
      },
      recompensa: null
    }
  );

  datos.NPCS.push(
    {
      id: 'npc_china_guia',
      nombre: 'Lin, Guía de la Calzada',
      rol: 'guia_local',
      mapa: 'mapa_china',
      posicion: { x: 6, y: 12 },
      sprite: {
        paleta: { o: '#111827', h: '#1e293b', p: '#f1c27d', v: '#15803d', g: '#eab308', z: '#334155' },
        matriz: [
          '................',
          '.....oooooo.....',
          '....ohhhhhho....',
          '...ohpppppppo...',
          '...opoppppopo...',
          '....oppppppo....',
          '...ooovvvvooo...',
          '..ovvvggggvvvo..',
          '..opvvggggvvpo..',
          '...oovvvvvvoo...',
          '....ovvvvvvo....',
          '....ovz..zvo....',
          '....ozz..zzo....',
          '................',
          '................',
          '................'
        ]
      },
      dialogos: [
        {
          id: 'dlg_lin_jefe',
          condicion: { tipo: 'jefe', id: 'jefe_ao_guang' },
          lineas: [
            '¡Has vencido a Ao Guang en el Muelle Oriental! La Bóveda del Rey Dragón al sureste ahora puede abrirse.',
            'Además, el Rey Mono Sun Wukong ya figura en tus crónicas.'
          ],
          opciones: []
        },
        {
          id: 'dlg_lin_pangu',
          condicion: { tipo: 'carta', id: 'pangu' },
          lineas: [
            'Llevas contigo la carta de Pangu recuperada en la Gruta de las Cinco Piedras.',
            'Ahora podrás abrir el Umbral de las Cinco Piedras al noreste para hallar a Nüwa.'
          ],
          opciones: []
        },
        {
          id: 'dlg_lin_base',
          condicion: null,
          lineas: [
            'Bienvenido a Kunlun, viajero. Soy Lin, guía de estos pasos montañosos.',
            'Si buscas abrirte paso por Kunlun, explora primero la Gruta al norte del camino o escucha al Maestro Shen.'
          ],
          opciones: [
            {
              texto: '¿Dónde encuentro pasadizos ocultos aquí?',
              respuesta: [
                'Fíjate en el muro norte del valle occidental: una grieta tenue conduce a la Alcoba Lunar.'
              ],
              registraDiario: {
                id: 'pista_lin_secreto',
                tipo: 'pista',
                titulo: 'Indicio de Lin sobre la Alcoba Lunar',
                texto: 'Lin señaló una grieta en el muro occidental de Kunlun que esconde el acceso a la Alcoba Lunar.'
              }
            }
          ]
        }
      ]
    },
    {
      id: 'npc_china_erudito',
      nombre: 'Maestro Shen, Erudito',
      rol: 'erudito',
      mapa: 'mapa_china',
      posicion: { x: 14, y: 11 },
      sprite: {
        paleta: { o: '#111827', h: '#cbd5e1', p: '#f1c27d', b: '#1e40af', g: '#eab308', z: '#1e293b' },
        matriz: [
          '................',
          '.....oooooo.....',
          '....ohhhhhho....',
          '...ohpppppppo...',
          '...opoppppopo...',
          '....opphhppo....',
          '...ooobbbbooo...',
          '..obbbggggbbbo..',
          '..opbbggggbbpo..',
          '...oobbbbbboo...',
          '....obbbbbbo....',
          '....obz..zbo....',
          '....ozz..zzo....',
          '................',
          '................',
          '................'
        ]
      },
      dialogos: [
        {
          id: 'dlg_shen_insc2',
          condicion: { tipo: 'sitio', id: 'sitio_piedra_china_2' },
          lineas: [
            'Ya leíste la Estela del Ojo Claro. Su sentido literal guía el pedestal dentro de la Cámara de Jade:',
            'Primero discernir la Verdad, luego afirmar la Lanza de Tres Filos y reflejar el Agua quieta.'
          ],
          opciones: [
            {
              texto: 'Anotar interpretación en el Diario',
              respuesta: ['Anotado. La carta de Erlang Shen aguarda al resolver esa cámara.'],
              registraDiario: {
                id: 'pista_shen_camara',
                tipo: 'pista',
                titulo: 'Traducción del Maestro Shen',
                texto: 'La Cámara del Pabellón de Jade se resuelve ordenando Verdad -> Firmeza -> Agua quieta.'
              }
            }
          ]
        },
        {
          id: 'dlg_shen_repetido',
          condicion: { tipo: 'conversacionesMin', cantidad: 2 },
          lineas: [
            'He estudiado las dos estelas de Kunlun: una enumera los cuatro rumbos y otra los tres principios del Ojo Claro.',
            'Lée ambas estelas antes de entrar en los santuarios o activar el Altar de los Cuatro Puntos.'
          ],
          opciones: []
        },
        {
          id: 'dlg_shen_inicial',
          condicion: null,
          lineas: [
            'Saludos, explorador. Soy Shen, recopilador de crónicas en Kunlun.',
            'Las figuras aquí registradas proceden de clásicos como el Huainanzi, el Shanhaijing, Fengshen Yanyi y Viaje al Oeste.'
          ],
          opciones: []
        }
      ]
    },
    {
      id: 'npc_china_cartografo',
      nombre: 'Mei, Cartógrafa',
      rol: 'cartografo',
      mapa: 'mapa_china',
      posicion: { x: 24, y: 14 },
      sprite: {
        paleta: { o: '#111827', h: '#78350f', p: '#f1c27d', r: '#991b1b', y: '#facc15', z: '#334155' },
        matriz: [
          '................',
          '.....oooooo.....',
          '....ohhhhhho....',
          '...ohpppppppo...',
          '...opoppppopo...',
          '....oppppppo....',
          '...ooorrrrooo...',
          '..orrrryyyrrro..',
          '..oprryyyyrrpo..',
          '...oorrrrrroo...',
          '....orrrrrro....',
          '....orz..zro....',
          '....ozz..zzo....',
          '................',
          '................',
          '................'
        ]
      },
      dialogos: [
        {
          id: 'dlg_mei_base',
          condicion: null,
          lineas: [
            'Soy Mei, cartógrafa de la costa oriental. Desde el muelle se vislumbra la ruta marítima hacia el Bosque de Inari.',
            'Puedo señalar en tu minimapa la gruta, la cámara sellada y el cruce hacia tierras japonesas.'
          ],
          opciones: [
            {
              texto: 'Marcar sitios y ruta a Japón en el minimapa',
              respuesta: [
                'Marcadores trazados. Busca la embarcación del este en (31, 16) para viajar al Bosque de Inari.'
              ],
              marcarMinimapa: [
                { id: 'mk_cn_cueva', mapa: 'mapa_china', x: 12, y: 3, etiqueta: 'Gruta de Kunlun', color: '#f97316' },
                { id: 'mk_cn_camara', mapa: 'mapa_china', x: 22, y: 7, etiqueta: 'Cámara de Jade', color: '#38bdf8' },
                { id: 'mk_cn_atj', mapa: 'mapa_china', x: 31, y: 16, etiqueta: 'Atajo a Bosque de Inari', color: '#4ade80' }
              ],
              registraDiario: {
                id: 'pista_mei_ruta_japon',
                tipo: 'pista',
                titulo: 'Carta náutica de Mei',
                texto: 'El embarcadero oriental (31, 16) conecta Kunlun directamente con el Bosque de Inari.'
              }
            }
          ]
        }
      ]
    },
    {
      id: 'npc_china_viajero',
      nombre: 'Jian, Viajero',
      rol: 'viajero',
      mapa: 'mapa_china',
      posicion: { x: 18, y: 11 },
      ubicacionesPorProgreso: [
        { condicion: { tipo: 'carta', id: 'hou_yi' }, mapa: 'mapa_japonesa', posicion: { x: 6, y: 14 } },
        { condicion: null, mapa: 'mapa_china', posicion: { x: 18, y: 11 } }
      ],
      sprite: {
        paleta: { o: '#111827', h: '#475569', p: '#eab676', t: '#0d9488', y: '#eab308', z: '#1e293b' },
        matriz: [
          '................',
          '.....oooooo.....',
          '....ohhhhhho....',
          '...ohpppppppo...',
          '...opoppppopo...',
          '....oppppppo....',
          '...ooottttooo...',
          '..otttyyyyttto..',
          '..opttyyyyttpo..',
          '...oottttttoo...',
          '....otttttto....',
          '....otz..zto....',
          '....ozz..zzo....',
          '................',
          '................',
          '................'
        ]
      },
      dialogos: [
        {
          id: 'dlg_jian_japon',
          condicion: { tipo: 'carta', id: 'hou_yi' },
          lineas: [
            '¡Volvemos a encontrarnos, esta vez en el Bosque de Inari! Llegué cruzando la ruta del Mar del Este desde Kunlun.',
            'Si ya dominas las cartas de Kunlun y Japón, regresa por la Encrucijada para medir fuerzas en Midgard o Tenochtitlan.'
          ],
          opciones: [
            {
              texto: '¿Qué conecta este bosque con el resto del mundo?',
              respuesta: [
                'Hacia el oeste vuelves a la Encrucijada; al suroeste hay una senda hacia Osogbo, y al sureste regresas a Kunlun.'
              ],
              registraDiario: {
                id: 'pista_jian_rutas',
                tipo: 'pista',
                titulo: 'Itinerario de Jian entre culturas',
                texto: 'Jian señala el enlace directo entre Montañas de Kunlun (China), Bosque de Inari (Japón) y Riberas de Osogbo (Yoruba).'
              }
            }
          ]
        },
        {
          id: 'dlg_jian_china',
          condicion: null,
          lineas: [
            'Soy Jian y recorro las rutas entre la Encrucijada, Kunlun y las islas del este.',
            'Cuando recojas la carta de Hou Yi en la terraza sur, partiré hacia el Bosque de Inari y nos veremos allí.'
          ],
          opciones: []
        }
      ]
    }
  );
})();

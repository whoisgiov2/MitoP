// === SITIOS DE INTERES, PUZZLES Y MEJORAS DE EXPLORACION ===
(function () {
  'use strict';
  const datos = window.Juego.datos;

  datos.MEJORAS_EXPLORACION = {
    antorcha_mejorada: {
      id: 'antorcha_mejorada',
      nombre: 'Antorcha de Obsidiana',
      descripcion: 'Amplía el radio de luz al explorar cuevas y cámaras subterráneas.',
      radioExtra: 40
    }
  };

  datos.ITEMS_EXPLORACION = [
    {
      id: 'item_farol_cronista',
      categoria: 'capa',
      nombre: 'Manto del Cronista',
      color: '#38bdf8',
      sprite: {
        paleta: {
          o: '#0f172a',
          b: '#1e3a8a',
          c: '#38bdf8',
          g: '#facc15'
        },
        matriz: [
          '................',
          '................',
          '................',
          '................',
          '................',
          '................',
          '................',
          '...oooooooooo...',
          '..obbbbbbbbbbo..',
          '..obbbgccgbbbo..',
          '..obbbggggbbbo..',
          '..obbbbbbbbbbo..',
          '...obbbbbbbo....',
          '....ooooooo.....',
          '................',
          '................'
        ]
      }
    }
  ];

  if (datos.ATRIBUTOS_ITEMS) {
    Object.assign(datos.ATRIBUTOS_ITEMS, {
      item_farol_cronista: {
        stats: { ataque: 1, defensa: 2, vida: 5 },
        habilidad: {
          id: 'hab_item_farol_cronista',
          nombre: 'Luz de Vigilia',
          tipo: 'pasiva',
          efecto: 'escudo',
          objetivo: 'jugador',
          valor: 2,
          duracion: 2,
          enfriamiento: 0,
          costoEnergia: 0,
          descripcion: 'Otorga Escudo +2 durante 2 turnos al iniciar el duelo.'
        }
      }
    });
  }

  datos.PUZZLES = [
    {
      id: 'puzzle_gruta_ecos',
      tipo: 'secuencia',
      nombre: 'Altar de los Tres Ecos',
      descripcion: 'Toca los tres pilares en el orden grabado en la piedra rúnica del Umbral.',
      inscripcionesRelacionadas: ['insc_umbral_1'],
      elementos: [
        { id: 'alba', etiqueta: 'Pilar del Alba (Este)', color: '#facc15' },
        { id: 'sombra', etiqueta: 'Pilar de la Sombra (Norte)', color: '#94a3b8' },
        { id: 'rio', etiqueta: 'Pilar del Río (Oeste)', color: '#38bdf8' }
      ],
      solucion: ['alba', 'sombra', 'rio'],
      pistas: [
        'Nivel 1: Observa los símbolos cardinales; la piedra rúnica de la Encrucijada guarda su orden.',
        'Nivel 2: Todo comienza donde nace la luz (Este), antes de cruzar la penumbra.',
        'Nivel 3: Secuencia exacta: 1.º Alba (Este) -> 2.º Sombra (Norte) -> 3.º Río (Oeste).'
      ],
      recompensa: {
        tipo: 'mejora',
        mejoraId: 'antorcha_mejorada',
        itemId: 'item_farol_cronista',
        lore: {
          id: 'lore_ecos_umbral',
          titulo: 'Crónica de los Tres Ecos',
          texto: 'Los primeros cartógrafos grabaron esta clave para proteger su antorcha de obsidiana y guiar a futuros viajeros por los pasadizos oscuros.'
        }
      }
    }
  ];

  datos.SITIOS = [
    {
      id: 'sitio_runa_encrucijada',
      mapa: 'hub_encrucijada',
      tipo: 'runa',
      posicion: { x: 16, y: 9 },
      nombre: 'Runa del Umbral',
      aspecto: { color: '#38bdf8', borde: '#0f172a', icono: '#fef08a' },
      condicion: null,
      interaccion: {
        etiqueta: 'Leer runa (E)',
        textoTitulo: 'Runa del Umbral descifrada',
        textoDetalle: 'Inscripción: "Primero el Alba (Este), luego la Sombra (Norte), al fin el Río (Oeste)."',
        inscripcion: {
          id: 'insc_umbral_1',
          titulo: 'Inscripción de los Tres Ecos',
          texto: 'Orden de los pilares en la Gruta del Umbral: 1.º Alba (Este) -> 2.º Sombra (Norte) -> 3.º Río (Oeste).'
        }
      },
      recompensa: {
        tipo: 'lore',
        lore: {
          id: 'lore_piedra_umbral',
          titulo: 'La Piedra del Umbral',
          texto: 'Tallada antes de abrirse los portales culturales, indica el ritmo de los pilares subterráneos al noreste de la Encrucijada.'
        }
      }
    },
    {
      id: 'sitio_mirador_encrucijada',
      mapa: 'hub_encrucijada',
      tipo: 'mirador',
      posicion: { x: 10, y: 5 },
      nombre: 'Mirador del Cronista',
      aspecto: { color: '#facc15', borde: '#744210', icono: '#fef9c3' },
      condicion: null,
      interaccion: {
        etiqueta: 'Otear desde mirador (E)',
        textoTitulo: 'Panorama de la Encrucijada',
        textoDetalle: 'Divisas la boca de una cueva al noreste y una piedra rúnica junto al sendero central.',
        marcadores: [
          { id: 'mk_runa_hub', mapa: 'hub_encrucijada', x: 16, y: 9, etiqueta: 'Runa del Umbral', color: '#38bdf8' },
          { id: 'mk_cueva_hub', mapa: 'hub_encrucijada', x: 18, y: 5, etiqueta: 'Gruta del Umbral', color: '#facc15' }
        ],
        pistaDiario: {
          id: 'pista_mirador_hub',
          titulo: 'Nota de mapa: Gruta del Umbral',
          texto: 'Desde el mirador se distingue la entrada de una cueva en (18, 5) y la runa guía en (16, 9).'
        }
      },
      recompensa: null
    },
    {
      id: 'sitio_cueva_encrucijada',
      mapa: 'hub_encrucijada',
      tipo: 'cueva',
      posicion: { x: 18, y: 5 },
      nombre: 'Gruta del Umbral',
      aspecto: { color: '#334155', borde: '#0f172a', icono: '#f97316' },
      condicion: null,
      destinoMapa: 'subzona_cueva_encrucijada',
      destinoSpawn: 'entrada',
      interaccion: {
        etiqueta: 'Entrar en gruta (E)',
        textoTitulo: 'Gruta del Umbral',
        textoDetalle: 'Desciendes hacia una cámara subterránea de visibilidad reducida.'
      },
      recompensa: null
    },
    {
      id: 'sitio_vestigio_gruta',
      mapa: 'subzona_cueva_encrucijada',
      tipo: 'vestigio',
      posicion: { x: 4, y: 8 },
      nombre: 'Relieve del Cartógrafo',
      aspecto: { color: '#94a3b8', borde: '#1e293b', icono: '#e2e8f0' },
      condicion: null,
      interaccion: {
        etiqueta: 'Examinar vestigio (E)',
        textoTitulo: 'Vestigio: Relieve del Cartógrafo',
        textoDetalle: 'Un mural tallado recuerda que la luz aumenta con la Antorcha de Obsidiana del altar norte.'
      },
      recompensa: {
        tipo: 'lore',
        lore: {
          id: 'lore_relieve_gruta',
          titulo: 'Relieve de la Gruta',
          texto: 'Las antorchas comunes apenas alcanzan unos pasos bajo tierra; el altar al norte custodia una llama de obsidiana.'
        }
      }
    },
    {
      id: 'sitio_puzzle_gruta',
      mapa: 'subzona_cueva_encrucijada',
      tipo: 'monumento',
      posicion: { x: 9, y: 4 },
      nombre: 'Altar de los Tres Ecos',
      aspecto: { color: '#eab308', borde: '#78350f', icono: '#38bdf8' },
      condicion: null,
      puzzleId: 'puzzle_gruta_ecos',
      interaccion: {
        etiqueta: 'Activar altar (E)',
        textoTitulo: 'Altar de los Tres Ecos',
        textoDetalle: 'Tres pilares grabados esperan ser activados en orden.'
      },
      recompensa: null
    }
  ];
})();

// === SISTEMA DE ESCRITURA ANCESTRAL Y GLIFOS DE CULTURAS Y DEIDADES (12x12 PIXEL ART) ===
(function () {
  'use strict';
  const Juego = window.Juego;

  const ALFABETOS = {};
  const DEIDADES = {};
  const CACHE_RECTS = new Map();

  function normalizarClave(txt) {
    if (!txt || typeof txt !== 'string') return 'central';
    return txt
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9_]/g, '_')
      .replace(/_+/g, '_')
      .replace(/^_|_$/g, '') || 'central';
  }

  function hashTexto(str) {
    let h = 2166136261;
    const s = String(str || '');
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  // Alfabetos culturales inspirados en escrituras históricas (12x12 ortogonal)
  const ALFABETOS_INICIALES = {
    central: {
      nombre: 'Astrolabio de la Encrucijada',
      escritura: 'Signos cardinales de piedra',
      epoca: 'Era de los portales',
      color: '#facc15',
      descripcion: 'Trazos de orientación empleados en los hitos del cruce central.',
      glifos: [
        ['.....##.....', '....####....', '...##..##...', '.....##.....', '..########..', '.....##.....', '.....##.....', '...##..##...', '....####....', '.....##.....', '............', '............'],
        ['..########..', '.##......##.', '.##..##..##.', '.##..##..##.', '.##......##.', '..########..', '............', '....####....', '...##..##...', '....####....', '............', '............'],
        ['.....##.....', '...######...', '..##....##..', '.##..##..##.', '.##.####.##.', '.##..##..##.', '..##....##..', '...######...', '.....##.....', '............', '............', '............'],
        ['.##......##.', '..##....##..', '...##..##...', '....####....', '...##..##...', '..##....##..', '.##......##.', '............', '..########..', '....####....', '............', '............'],
        ['..########..', '..##....##..', '..##....##..', '..########..', '.....##.....', '..########..', '..##....##..', '..##....##..', '.....##.....', '............', '............', '............'],
        ['....####....', '..##....##..', '.##..##..##.', '.##......##.', '.##..##..##.', '..##....##..', '....####....', '....####....', '...######...', '............', '............', '............']
      ]
    },
    nordica: {
      nombre: 'Futhark Antiguo',
      escritura: 'Runas angulares talladas',
      epoca: 'Siglos II – VIII d. C.',
      color: '#38bdf8',
      descripcion: 'Runas de trazos rectos y oblicuos diseñadas para tallar en piedra y fresno.',
      glifos: [
        ['...##....##.', '...##...##..', '...##..##...', '...#####....', '...##..##...', '...##...##..', '...##....##.', '...##.......', '...##.......', '............', '............', '............'],
        ['...##....##.', '...##...##..', '...####.....', '...##.......', '...####.....', '...##...##..', '...##....##.', '...##.......', '...##.......', '............', '............', '............'],
        ['.....##.....', '....####....', '...##..##...', '..##....##..', '..##....##..', '...##..##...', '....####....', '.....##.....', '....####....', '..##....##..', '............', '............'],
        ['...##.......', '...####.....', '...##..##...', '...##...##..', '...##..##...', '...####.....', '...##.......', '...##.......', '...##.......', '............', '............', '............'],
        ['..##....##..', '..###...##..', '..####..##..', '..##.##.##..', '..##..####..', '..##...###..', '..##....##..', '..##....##..', '............', '............', '............', '............'],
        ['.....##.....', '...######...', '..##.##.##..', '.....##.....', '.....##.....', '...##..##...', '..##....##..', '.....##.....', '.....##.....', '............', '............', '............']
      ]
    },
    mexica: {
      nombre: 'Tlacuilolli Nahua',
      escritura: 'Grecas escalonadas y códices',
      epoca: 'Posclásico Mesoamericano',
      color: '#34d399',
      descripcion: 'Sellos geométricos de templos solares, volutas y glifos de movimiento.',
      glifos: [
        ['..########..', '..##........', '..##..####..', '..##..##.#..', '..##..####..', '..##........', '..########..', '......##....', '..########..', '............', '............', '............'],
        ['....####....', '..##....##..', '.##..##..##.', '.##.####.##.', '.##..##..##.', '..##....##..', '....####....', '..##....##..', '.##......##.', '............', '............', '............'],
        ['..###..###..', '..###..###..', '....####....', '.##########.', '....####....', '..###..###..', '..###..###..', '.....##.....', '...######...', '............', '............', '............'],
        ['...######...', '..##....##..', '....####....', '..########..', '.##..##..##.', '..########..', '....####....', '..##....##..', '...######...', '............', '............', '............'],
        ['..##....##..', '..##.##.##..', '..########..', '....####....', '..########..', '..##.##.##..', '..##....##..', '....####....', '............', '............', '............', '............'],
        ['....####....', '...######...', '..##....##..', '..########..', '....####....', '..########..', '..##....##..', '...######...', '....####....', '............', '............', '............']
      ]
    },
    griega: {
      nombre: 'Lineal B e Jónico Arcaico',
      escritura: 'Trazos lapidarios mediterráneos',
      epoca: 'Bronce Tardío y Grecia Arcaica',
      color: '#60a5fa',
      descripcion: 'Signos silábicos y geométricos inscritos en mármol de santuarios y pórticos.',
      glifos: [
        ['.....##.....', '....####....', '...##..##...', '..##....##..', '..##....##..', '.##########.', '..##....##..', '..##....##..', '............', '............', '............', '............'],
        ['..########..', '..##....##..', '..##....##..', '....####....', '....####....', '..##....##..', '..##....##..', '..########..', '............', '............', '............', '............'],
        ['..##....##..', '..##.##.##..', '..##.##.##..', '..########..', '.....##.....', '.....##.....', '....####....', '...##..##...', '............', '............', '............', '............'],
        ['....####....', '..##....##..', '.##..##..##.', '.##..##..##.', '.##..##..##.', '..##....##..', '....####....', '....####....', '............', '............', '............', '............'],
        ['.##########.', '.....##.....', '..########..', '.....##.....', '..########..', '.....##.....', '.....##.....', '...######...', '............', '............', '............', '............'],
        ['..##....##..', '..##....##..', '..##....##..', '..########..', '.....##.....', '.....##.....', '.....##.....', '...######...', '............', '............', '............', '............']
      ]
    },
    japonesa: {
      nombre: 'Jindai Moji y Sellos',
      escritura: 'Trazos de pincel y torii antiguos',
      epoca: 'Periodo Asuka / Nara',
      color: '#f472b6',
      descripcion: 'Caligrafía ritual simétrica inspirada en sellos de madera y santuarios de montaña.',
      glifos: [
        ['.##########.', '.....##.....', '..########..', '...##..##...', '...##..##...', '..##....##..', '.##......##.', '............', '............', '............', '............', '............'],
        ['.....##.....', '..########..', '.....##.....', '..########..', '..##....##..', '..########..', '.....##.....', '..########..', '............', '............', '............', '............'],
        ['...######...', '..##....##..', '..##.##.##..', '..##....##..', '...######...', '.....##.....', '..########..', '....####....', '............', '............', '............', '............'],
        ['.....##.....', '....####....', '..###..###..', '.....##.....', '..########..', '...##..##...', '..##....##..', '.##......##.', '............', '............', '............', '............'],
        ['..##....##..', '.##########.', '..##....##..', '..########..', '..##....##..', '..##....##..', '..########..', '............', '............', '............', '............', '............'],
        ['....####....', '..##....##..', '.##......##.', '.##..##..##.', '.##..##..##.', '..##....##..', '....####....', '..########..', '............', '............', '............', '............']
      ]
    },
    yoruba: {
      nombre: 'Signos Ifá y Nsibidi',
      escritura: 'Trazos binarios y espirales',
      epoca: 'Tradición clásica de África Occidental',
      color: '#fbbf24',
      descripcion: 'Símbolos geométricos de encrucijada, arcos de equilibrio y columnas binarias de oráculo.',
      glifos: [
        ['..##....##..', '..##....##..', '............', '..##....##..', '..##....##..', '............', '..##....##..', '..##....##..', '....####....', '............', '............', '............'],
        ['....####....', '..##....##..', '.##..##..##.', '.##.####.##.', '.##..##..##.', '..##....##..', '....####....', '.....##.....', '..########..', '............', '............', '............'],
        ['..########..', '.....##.....', '..########..', '.....##.....', '..########..', '..##....##..', '..##....##..', '............', '............', '............', '............', '............'],
        ['.##......##.', '..##....##..', '...##..##...', '..########..', '...##..##...', '..##....##..', '.##......##.', '....####....', '............', '............', '............', '............'],
        ['....####....', '...##..##...', '..##....##..', '...##..##...', '....####....', '...##..##...', '..##....##..', '...##..##...', '....####....', '............', '............', '............'],
        ['..###..###..', '..###..###..', '............', '..########..', '....####....', '............', '..###..###..', '..###..###..', '............', '............', '............', '............']
      ]
    },
    egipcia: {
      nombre: 'Jeroglíficos Sagrados',
      escritura: 'Cartuchos y signos solares del Nilo',
      epoca: 'Imperio Antiguo y Nuevo',
      color: '#eab308',
      descripcion: 'Ideogramas de ankh, escarabeo solar, ojo vigilante y pilares de arenisca.',
      glifos: [
        ['....####....', '...##..##...', '...##..##...', '....####....', '..########..', '.....##.....', '.....##.....', '.....##.....', '....####....', '............', '............', '............'],
        ['.....##.....', '..##.##.##..', '.##########.', '..##.##.##..', '....####....', '..##....##..', '.##......##.', '..########..', '............', '............', '............', '............'],
        ['..########..', '.##..##..##.', '##..####..##', '.##..##..##.', '..########..', '....##......', '...##.......', '............', '............', '............', '............', '............'],
        ['.....##.....', '....####....', '...######...', '..########..', '.##########.', '....####....', '....####....', '..########..', '............', '............', '............', '............'],
        ['....####....', '..##....##..', '..########..', '..##....##..', '..##....##..', '..########..', '....####....', '..########..', '............', '............', '............', '............'],
        ['..##....##..', '..###..###..', '..########..', '....####....', '..##....##..', '..##....##..', '..########..', '.....##.....', '............', '............', '............', '............']
      ]
    },
    china: {
      nombre: 'Huesos Oraculares (Jiaguwen)',
      escritura: 'Pictogramas antiguos de bronce y jade',
      epoca: 'Dinastías Shang y Zhou',
      color: '#2dd4bf',
      descripcion: 'Caracteres arcaicos grabados en caparazones y vasijas rituales de agua y nube.',
      glifos: [
        ['.....##.....', '..########..', '.....##.....', '...######...', '..##....##..', '..##....##..', '...######...', '.....##.....', '..########..', '............', '............', '............'],
        ['..########..', '.....##.....', '....####....', '...##..##...', '..##....##..', '.##..##..##.', '..##....##..', '.....##.....', '............', '............', '............', '............'],
        ['....####....', '..##....##..', '.##..##..##.', '..########..', '....####....', '..##....##..', '.##......##.', '..########..', '............', '............', '............', '............'],
        ['..##....##..', '..##.##.##..', '..########..', '..##.##.##..', '..##....##..', '..########..', '.....##.....', '...######...', '............', '............', '............', '............'],
        ['...######...', '..##....##..', '..########..', '.....##.....', '..########..', '..##....##..', '..##....##..', '...######...', '............', '............', '............', '............'],
        ['.....##.....', '....####....', '..##.##.##..', '.....##.....', '..########..', '...##..##...', '..##....##..', '.###....###.', '............', '............', '............', '............']
      ]
    },
    hindu: {
      nombre: 'Brahmi y Yantra Sagrado',
      escritura: 'Sílabas brahmánicas y mandala geométrico',
      epoca: 'Siglos III a. C. – V d. C.',
      color: '#fb923c',
      descripcion: 'Caracteres circulares y triángulos entrelazados de observatorios astronómicos.',
      glifos: [
        ['.....##.....', '....####....', '...##..##...', '..########..', '...##..##...', '....####....', '.....##.....', '..########..', '............', '............', '............', '............'],
        ['.##########.', '.....##.....', '..##....##..', '..########..', '..##....##..', '.....##.....', '...######...', '.....##.....', '............', '............', '............', '............'],
        ['....####....', '..##....##..', '.##..##..##.', '.##......##.', '..##....##..', '....####....', '...##..##...', '..########..', '............', '............', '............', '............'],
        ['..########..', '..##........', '..######....', '..##........', '..##....##..', '..########..', '.....##.....', '....####....', '............', '............', '............', '............'],
        ['.....##.....', '..##.##.##..', '...######...', '..##.##.##..', '...######...', '.....##.....', '..########..', '............', '............', '............', '............', '............'],
        ['....####....', '...##..##...', '.....##.....', '..########..', '..##....##..', '..##....##..', '...######...', '.....##.....', '............', '............', '............', '............']
      ]
    },
    coreana: {
      nombre: 'Bloques Silábicos Arcaicos',
      escritura: 'Trazos celestes, terrestres y humanos',
      epoca: 'Tres Reinos / Joseon temprano',
      color: '#818cf8',
      descripcion: 'Glifos cuadrados de equilibrio entre cielo circular, tierra plana y trazo vertical.',
      glifos: [
        ['..########..', '..##....##..', '..##....##..', '..########..', '............', '..########..', '.....##.....', '.....##.....', '..########..', '............', '............', '............'],
        ['....####....', '..##....##..', '..##....##..', '....####....', '.....##.....', '..########..', '.....##.....', '.....##.....', '..########..', '............', '............', '............'],
        ['..########..', '..##........', '..######....', '..##........', '..########..', '............', '..##....##..', '..##....##..', '..########..', '............', '............', '............'],
        ['.....##.....', '....####....', '...##..##...', '..##....##..', '............', '....####....', '....####....', '..########..', '.....##.....', '............', '............', '............'],
        ['..########..', '.....##.....', '..########..', '.....##.....', '..########..', '....####....', '..##....##..', '..##....##..', '....####....', '............', '............', '............'],
        ['..##....##..', '..########..', '..##....##..', '..########..', '.....##.....', '.....##.....', '..########..', '............', '............', '............', '............', '............']
      ]
    },
    celta: {
      nombre: 'Ogham y Nudos Druídicos',
      escritura: 'Muescas lineales sobre arista',
      epoca: 'Siglos IV – IX d. C.',
      color: '#4ade80',
      descripcion: 'Ejes verticales cortados por muescas laterales y entrelazados espirales de menhir.',
      glifos: [
        ['.....##.....', '..#####.....', '.....##.....', '.....#####..', '.....##.....', '..#####.....', '.....##.....', '.....#####..', '.....##.....', '....####....', '............', '............'],
        ['.....##.....', '.##########.', '.....##.....', '...######...', '.....##.....', '.##########.', '.....##.....', '.....##.....', '............', '............', '............', '............'],
        ['....####....', '..##....##..', '.##..##..##.', '..##.##.##..', '...######...', '..##.##.##..', '.##..##..##.', '..##....##..', '....####....', '............', '............', '............'],
        ['.....##.....', '..###..###..', '...##..##...', '.....##.....', '..########..', '.....##.....', '...##..##...', '..###..###..', '.....##.....', '............', '............', '............'],
        ['..##....##..', '..###..###..', '..##.##.##..', '....####....', '..##.##.##..', '..###..###..', '..##....##..', '.....##.....', '............', '............', '............', '............'],
        ['.....##.....', '..########..', '.....##.....', '..##....##..', '.....##.....', '..########..', '.....##.....', '....####....', '............', '............', '............', '............']
      ]
    },
    inca: {
      nombre: 'Tokapu y Nudos de Quipu',
      escritura: 'Cuadrículas textiles y cuerdas anudadas',
      epoca: 'Tawantinsuyo',
      color: '#f59e0b',
      descripcion: 'Celdillas escalonadas con simetría andina e hilos verticales de registro.',
      glifos: [
        ['.##########.', '.#........#.', '.#.######.#.', '.#.#....#.#.', '.#.#.##.#.#.', '.#.#....#.#.', '.#.######.#.', '.#........#.', '.##########.', '............', '............', '............'],
        ['..########..', '.....##.....', '..##.##.##..', '....####....', '..########..', '..##.##.##..', '.....##.....', '..########..', '............', '............', '............', '............'],
        ['..##....##..', '..########..', '..##....##..', '....####....', '..##....##..', '..########..', '..##....##..', '....####....', '............', '............', '............', '............'],
        ['....####....', '...######...', '..########..', '..##.##.##..', '..########..', '...######...', '....####....', '..########..', '............', '............', '............', '............'],
        ['.##########.', '.....##.....', '..##.##.##..', '..##.##.##..', '.....##.....', '...######...', '..##....##..', '..##....##..', '............', '............', '............', '............'],
        ['....####....', '..##....##..', '..##.##.##..', '..########..', '..##.##.##..', '..##....##..', '....####....', '..########..', '............', '............', '............', '............']
      ]
    }
  };

  // Sellos propios de deidades y guardianes (jefes del juego + figuras míticas culturales)
  const DEIDADES_INICIALES = {
    jefe_surtr: {
      nombre: 'Surtr de Muspelheim',
      culturaId: 'nordica',
      titulo: 'Señor de la Llama Primordial',
      color: '#f97316',
      glifos: [
        ['.....##.....', '....####....', '...##..##...', '..##.##.##..', '..########..', '...######...', '..########..', '..##.##.##..', '.....##.....', '............', '............', '............'],
        ['..##....##..', '...##..##...', '..########..', '...##..##...', '....####....', '...######...', '..##....##..', '.....##.....', '............', '............', '............', '............']
      ]
    },
    jefe_tezcatlipoca: {
      nombre: 'Tezcatlipoca',
      culturaId: 'mexica',
      titulo: 'Espejo Humeante de Obsidiana',
      color: '#a855f7',
      glifos: [
        ['...######...', '..##....##..', '.##..##..##.', '.##.####.##.', '.##..##..##.', '..##....##..', '...######...', '....####....', '..########..', '............', '............', '............'],
        ['..###..###..', '...######...', '..##.##.##..', '..########..', '..##.##.##..', '...######...', '..##....##..', '.##......##.', '............', '............', '............', '............']
      ]
    },
    jefe_ao_guang: {
      nombre: 'Ao Guang',
      culturaId: 'china',
      titulo: 'Rey Dragón del Mar Oriental',
      color: '#06b6d4',
      glifos: [
        ['..###..###..', '...######...', '..##.##.##..', '..########..', '....####....', '..##....##..', '.###....###.', '..##....##..', '............', '............', '............', '............'],
        ['....####....', '..##....##..', '..########..', '..##....##..', '...######...', '..##....##..', '.##..##..##.', '..########..', '............', '............', '............', '............']
      ]
    },
    odin: {
      nombre: 'Odín',
      culturaId: 'nordica',
      titulo: 'Padre de las Runas',
      color: '#60a5fa',
      glifos: [
        ['...##..##...', '...######...', '..##.##.##..', '...##..##...', '.....##.....', '...######...', '..##....##..', '.....##.....', '............', '............', '............', '............']
      ]
    },
    quetzalcoatl: {
      nombre: 'Quetzalcóatl',
      culturaId: 'mexica',
      titulo: 'Serpiente Emplumada',
      color: '#10b981',
      glifos: [
        ['..########..', '.##......##.', '.##..##..##.', '..########..', '.....##.....', '..########..', '..##....##..', '...######...', '............', '............', '............', '............']
      ]
    },
    atenea: {
      nombre: 'Atenea',
      culturaId: 'griega',
      titulo: 'Patrona de la Sabiduría',
      color: '#93c5fd',
      glifos: [
        ['....####....', '..##....##..', '..###..###..', '..##.##.##..', '...######...', '....####....', '..########..', '............', '............', '............', '............', '............']
      ]
    },
    amaterasu: {
      nombre: 'Amaterasu',
      culturaId: 'japonesa',
      titulo: 'Espejo Solar Celestial',
      color: '#f472b6',
      glifos: [
        ['.....##.....', '..#..##..#..', '.##.####.##.', '..########..', '##.######.##', '..########..', '.##.####.##.', '..#..##..#..', '.....##.....', '............', '............', '............']
      ]
    },
    shango: {
      nombre: 'Shangó',
      culturaId: 'yoruba',
      titulo: 'Orisha del Trueno y el Tambor',
      color: '#f59e0b',
      glifos: [
        ['..###..###..', '.####..####.', '...######...', '....####....', '....####....', '...######...', '.####..####.', '..###..###..', '............', '............', '............', '............']
      ]
    },
    ra: {
      nombre: 'Ra',
      culturaId: 'egipcia',
      titulo: 'Disco Solar del Cenit',
      color: '#facc15',
      glifos: [
        ['....####....', '..##....##..', '.##..##..##.', '.##.####.##.', '.##..##..##.', '..##....##..', '....####....', '..########..', '............', '............', '............', '............']
      ]
    },
    shiva: {
      nombre: 'Shiva',
      culturaId: 'hindu',
      titulo: 'Portador del Tridente y la Luna',
      color: '#fb923c',
      glifos: [
        ['..##.##.##..', '..##.##.##..', '..##.##.##..', '..########..', '.....##.....', '....####....', '...##..##...', '.....##.....', '............', '............', '............', '............']
      ]
    },
    hwanung: {
      nombre: 'Hwanung',
      culturaId: 'coreana',
      titulo: 'Enviado del Cielo y la Montaña',
      color: '#818cf8',
      glifos: [
        ['....####....', '..##....##..', '..########..', '..##.##.##..', '..########..', '.....##.....', '.##########.', '............', '............', '............', '............', '............']
      ]
    },
    morrigan: {
      nombre: 'Morrígan',
      culturaId: 'celta',
      titulo: 'Tejedora de Tres Rostros',
      color: '#4ade80',
      glifos: [
        ['....####....', '...##..##...', '..##....##..', '..###..###..', '.##..##..##.', '..########..', '.....##.....', '............', '............', '............', '............', '............']
      ]
    },
    inti: {
      nombre: 'Inti',
      culturaId: 'inca',
      titulo: 'Padre Sol de los Andes',
      color: '#fbbf24',
      glifos: [
        ['.....##.....', '..#..##..#..', '..########..', '.##..##..##.', '.##.####.##.', '.##..##..##.', '..########..', '..#..##..#..', '.....##.....', '............', '............', '............']
      ]
    }
  };

  function compilarRects12(matriz) {
    const rects = [];
    for (let y = 0; y < matriz.length; y++) {
      const fila = matriz[y] || '';
      let ini = -1;
      for (let x = 0; x <= fila.length; x++) {
        const solid = x < fila.length && fila[x] === '#';
        if (solid && ini === -1) ini = x;
        else if (!solid && ini !== -1) {
          rects.push({ x: ini, y: y, w: x - ini, h: 1 });
          ini = -1;
        }
      }
    }
    return rects;
  }

  function registrarAlfabeto(culturaId, def) {
    if (!culturaId || !def || !Array.isArray(def.glifos) || def.glifos.length === 0) return false;
    const key = normalizarClave(culturaId);
    ALFABETOS[key] = {
      id: key,
      nombre: def.nombre || key,
      escritura: def.escritura || 'Signos arcaicos',
      epoca: def.epoca || 'Antigüedad',
      color: def.color || '#facc15',
      descripcion: def.descripcion || '',
      glifos: def.glifos.slice()
    };
    return true;
  }

  function registrarDeidad(deidadId, def) {
    if (!deidadId || !def || !Array.isArray(def.glifos) || def.glifos.length === 0) return false;
    const key = normalizarClave(deidadId);
    DEIDADES[key] = {
      id: key,
      nombre: def.nombre || key,
      culturaId: normalizarClave(def.culturaId || 'central'),
      titulo: def.titulo || 'Deidad antigua',
      color: def.color || '#fde047',
      glifos: def.glifos.slice()
    };
    return true;
  }

  for (const [k, v] of Object.entries(ALFABETOS_INICIALES)) registrarAlfabeto(k, v);
  for (const [k, v] of Object.entries(DEIDADES_INICIALES)) registrarDeidad(k, v);

  function resolverCulturaId(culturaId) {
    const key = normalizarClave(culturaId);
    if (ALFABETOS[key]) return key;
    for (const k of Object.keys(ALFABETOS)) {
      if (key.includes(k)) return k;
    }
    return 'central';
  }

  function resolverDeidadId(deidadId) {
    if (!deidadId) return null;
    const key = normalizarClave(deidadId);
    if (DEIDADES[key]) return key;
    for (const k of Object.keys(DEIDADES)) {
      if (key.includes(k)) return k;
    }
    return null;
  }

  function obtenerAlfabeto(culturaId, deidadId) {
    const dKey = resolverDeidadId(deidadId);
    if (dKey && DEIDADES[dKey]) {
      const deid = DEIDADES[dKey];
      const base = ALFABETOS[resolverCulturaId(culturaId || deid.culturaId)] || ALFABETOS.central;
      return {
        ...base,
        deidad: deid,
        glifosCombinados: deid.glifos.concat(base.glifos),
        color: deid.color || base.color
      };
    }
    const cKey = resolverCulturaId(culturaId);
    return ALFABETOS[cKey] || ALFABETOS.central;
  }

  function crearGlifoSVG(culturaId, indice, opciones) {
    const opts = opciones || {};
    const info = obtenerAlfabeto(culturaId, opts.deidadId);
    const pool = info.glifosCombinados || info.glifos || [];
    const idx = Math.abs(Math.floor(indice || 0)) % Math.max(1, pool.length);
    const mat = pool[idx];
    const tam = Math.max(8, Math.round(Number(opts.tamano) || 12));
    const color = opts.color || info.color || '#facc15';
    const cacheKey = (opts.deidadId || info.id) + ':' + idx;
    let rects = CACHE_RECTS.get(cacheKey);
    if (!rects) {
      rects = compilarRects12(mat);
      CACHE_RECTS.set(cacheKey, rects);
    }

    if (typeof document === 'undefined' || opts.comoTexto) {
      const body = rects
        .map((r) => '<rect x="' + r.x + '" y="' + r.y + '" width="' + r.w + '" height="' + r.h + '"/>')
        .join('');
      return (
        '<svg class="glifo-ancestral" data-cultura="' + info.id + '" xmlns="http://www.w3.org/2000/svg" ' +
        'viewBox="0 0 12 12" width="' + tam + '" height="' + tam + '" ' +
        'shape-rendering="crispEdges" fill="currentColor" style="color:' + color + '" aria-hidden="true">' +
        body +
        '</svg>'
      );
    }

    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('class', 'glifo-ancestral');
    svg.setAttribute('data-cultura', info.id);
    if (info.deidad) svg.setAttribute('data-deidad', info.deidad.id);
    svg.setAttribute('viewBox', '0 0 12 12');
    svg.setAttribute('width', String(tam));
    svg.setAttribute('height', String(tam));
    svg.setAttribute('shape-rendering', 'crispEdges');
    svg.setAttribute('fill', 'currentColor');
    svg.setAttribute('aria-hidden', 'true');
    svg.style.color = color;
    for (let i = 0; i < rects.length; i++) {
      const r = rects[i];
      const rect = document.createElementNS(ns, 'rect');
      rect.setAttribute('x', String(r.x));
      rect.setAttribute('y', String(r.y));
      rect.setAttribute('width', String(r.w));
      rect.setAttribute('height', String(r.h));
      svg.appendChild(rect);
    }
    return svg;
  }

  function calcularNivelDescifradoEfectivo(nivelBase, contexto) {
    const clampBase = Math.max(0, Math.min(1, Number(nivelBase) || 0));
    if (clampBase >= 1) return 1;
    if (Juego.pasivas && typeof Juego.pasivas.modificador === 'function') {
      const mod = Juego.pasivas.modificador('puzles', 'bono_descifrado_glifos', clampBase, contexto || {});
      return Math.max(clampBase, Math.min(1, Number(mod) || clampBase));
    }
    return clampBase;
  }

  // Contrato público: Juego.escrituraAncestral.renderizarTexto({ texto, culturaId, deidadId, nivelDescifrado })
  function renderizarTexto(opciones) {
    const opts = opciones || {};
    const texto = String(opts.texto || '');
    const info = obtenerAlfabeto(opts.culturaId, opts.deidadId);
    const nivelEf = calcularNivelDescifradoEfectivo(opts.nivelDescifrado, {
      personajeId: opts.personajeId
    });
    const semilla = opts.semilla || texto;
    const animar = Boolean(opts.animarNuevos);

    const cont = document.createElement('span');
    cont.className = 'texto-escritura-ancestral' + (animar ? ' recien-traducido' : '');
    cont.dataset.cultura = info.id;
    if (info.deidad) cont.dataset.deidad = info.deidad.id;
    cont.dataset.nivel = String(Math.round(nivelEf * 100));

    const tokens = texto.split(/(\s+)/);
    let idxPal = 0;

    for (let i = 0; i < tokens.length; i++) {
      const tok = tokens[i];
      if (!tok) continue;
      if (/^\s+$/.test(tok)) {
        cont.appendChild(document.createTextNode(tok));
        continue;
      }

      const limpia = tok.replace(/[^A-Za-zÁÉÍÓÚáéíóúÑñÜü0-9]/g, '');
      const cortaOConector = limpia.length <= 2;
      if (!limpia || nivelEf >= 1) {
        const spClear = document.createElement('span');
        spClear.className = 'palabra-descifrada' + (animar ? ' palabra-recien-descifrada' : '');
        spClear.textContent = tok;
        cont.appendChild(spClear);
        idxPal++;
        continue;
      }

      // Determinar de forma estable qué palabras ya fueron descifradas según nivelEf
      const h = hashTexto(semilla + ':' + idxPal + ':' + limpia);
      const umbral = (h % 1000) / 1000;
      const revelada = cortaOConector ? nivelEf >= 0.45 : umbral < nivelEf;

      if (revelada) {
        const spOk = document.createElement('span');
        spOk.className = 'palabra-descifrada' + (animar ? ' palabra-recien-descifrada' : '');
        spOk.textContent = tok;
        cont.appendChild(spOk);
      } else {
        const wEnc = document.createElement('span');
        wEnc.className = 'palabra-encriptada';
        wEnc.dataset.cultura = info.id;
        wEnc.title = 'Escritura sin descifrar (' + info.nombre + ')';
        const cantGlifos = Math.max(1, Math.min(3, Math.ceil(limpia.length / 4)));
        for (let g = 0; g < cantGlifos; g++) {
          const svg = crearGlifoSVG(info.id, h + g * 7, {
            deidadId: opts.deidadId,
            tamano: opts.tamano || 12,
            color: opts.color || info.color
          });
          if (svg && typeof svg === 'object') wEnc.appendChild(svg);
        }
        cont.appendChild(wEnc);
        // Conservar puntuación final legible si existe
        const punt = tok.match(/[.,;:!?)]+$/);
        if (punt) cont.appendChild(document.createTextNode(punt[0]));
      }
      idxPal++;
    }

    return cont;
  }

  function listarAlfabetos() {
    return Object.values(ALFABETOS);
  }

  function listarDeidades() {
    return Object.values(DEIDADES);
  }

  Juego.escrituraAncestral = {
    ALFABETOS: ALFABETOS,
    DEIDADES: DEIDADES,
    normalizarClave: normalizarClave,
    resolverCulturaId: resolverCulturaId,
    resolverDeidadId: resolverDeidadId,
    registrarAlfabeto: registrarAlfabeto,
    registrarDeidad: registrarDeidad,
    obtenerAlfabeto: obtenerAlfabeto,
    listarAlfabetos: listarAlfabetos,
    listarDeidades: listarDeidades,
    crearGlifoSVG: crearGlifoSVG,
    calcularNivelDescifradoEfectivo: calcularNivelDescifradoEfectivo,
    renderizarTexto: renderizarTexto
  };
})();

// === ELENCO DE PERSONAJES BASE (MUJERES Y HOMBRES POR OFICIO) (FASE 1 + DIFERENCIACION FASE 2) ===
(function () {
  'use strict';
  const Juego = window.Juego;
  const datos = Juego.datos;

  const OFICIOS_PERSONAJES = [
    {
      id: 'rastreador',
      nombre: 'Rastreador',
      pasivaId: 'pasiva_rastreador',
      lema: 'Atiende las huellas mínimas en el polvo y la maleza.'
    },
    {
      id: 'erudito',
      nombre: 'Erudito',
      pasivaId: 'pasiva_erudito',
      lema: 'Compara trazos y mecanismos antes de precipitarse.'
    },
    {
      id: 'mercader',
      nombre: 'Mercader',
      pasivaId: 'pasiva_mercader',
      lema: 'Conoce el valor justo de cada pieza y favor.'
    },
    {
      id: 'guardian',
      nombre: 'Guardián',
      pasivaId: 'pasiva_guardian',
      lema: 'Mantiene la guardia firme desde el primer instante.'
    },
    {
      id: 'curandero',
      nombre: 'Curandero',
      pasivaId: 'pasiva_curandero',
      lema: 'Dosifica el aliento y los bálsamos en largas jornadas.'
    },
    {
      id: 'cartografo',
      nombre: 'Cartógrafo',
      pasivaId: 'pasiva_cartografo',
      lema: 'Traza rutas orientativas apenas pisa terreno nuevo.'
    },
    {
      id: 'aventurero',
      nombre: 'Aventurero',
      pasivaId: 'pasiva_aventurero',
      lema: 'Lleva linterna firme y paso ágil entre grietas y senderos.'
    },
    {
      id: 'estratega',
      nombre: 'Estratega',
      pasivaId: 'pasiva_estratega',
      lema: 'Extrae lecciones duraderas de cada gran enfrentamiento.'
    }
  ];

  const PERSONAJE_GENERICO = {
    id: 'generico',
    oficio: 'viajero',
    oficioNombre: 'Viajero',
    genero: 'n',
    nombre: 'Viajero',
    descripcion: 'Explorador de partida previa sin especialidad fija asignada.',
    complexion: 'media',
    edadAparente: 'adulta',
    tonoPiel: 'oliva',
    peinadoBase: 'corto_taller',
    ropaBase: 'tunica_viajero',
    cuerpo: 'generico',
    pasivaId: null,
    pasiva: null,
    esGenerico: true,
    paleta: {
      pielLuz: '#fde68a',
      pielMedio: '#f1c27d',
      pielSombra: '#b87d4b',
      peloLuz: '#85583a',
      peloMedio: '#5a3a22',
      peloSombra: '#362112',
      tunicaClaro: '#3b82f6',
      tunicaOscuro: '#1e3a8a',
      ropaAcento: '#eab308',
      cinturon: '#78350f',
      pantalon: '#293548',
      metal: '#cbd5e1',
      botas: '#451a03'
    }
  };

  const personajesBase = [
    // 1. Rastreador/a
    {
      id: 'rastreador_f',
      oficio: 'rastreador',
      oficioNombre: 'Rastreadora',
      genero: 'f',
      nombre: 'Nira',
      descripcion: 'Observadora paciente capaz de distinguir brillos tenues entre muros y maleza.',
      complexion: 'esbelta',
      edadAparente: 'joven',
      tonoPiel: 'parda_oscura',
      peinadoBase: 'trenza_lateral',
      ropaBase: 'vest_rastreador',
      cuerpo: 'rastreador_f',
      pasiva: 'pasiva_rastreador',
      pasivaId: 'pasiva_rastreador',
      paleta: {
        pielLuz: '#ab7454',
        pielMedio: '#7d4c33',
        pielSombra: '#4c2918',
        peloLuz: '#52525b',
        peloMedio: '#27272a',
        peloSombra: '#09090b',
        tunicaClaro: '#2f855a',
        tunicaOscuro: '#1b4332',
        ropaAcento: '#a3e635',
        cinturon: '#6d4c2f',
        pantalon: '#263829',
        metal: '#cbd5e1',
        botas: '#3e2723'
      }
    },
    {
      id: 'rastreador_m',
      oficio: 'rastreador',
      oficioNombre: 'Rastreador',
      genero: 'm',
      nombre: 'Bram',
      descripcion: 'Caminante curtido que detecta indicios mínimos incluso en encrucijadas cubiertas.',
      complexion: 'atletica',
      edadAparente: 'madura',
      tonoPiel: 'clara',
      peinadoBase: 'corto_despuntado',
      ropaBase: 'vest_rastreador',
      cuerpo: 'rastreador_m',
      pasiva: 'pasiva_rastreador',
      pasivaId: 'pasiva_rastreador',
      paleta: {
        pielLuz: '#fde3d2',
        pielMedio: '#dfb195',
        pielSombra: '#ae775b',
        peloLuz: '#b45309',
        peloMedio: '#78350f',
        peloSombra: '#422006',
        tunicaClaro: '#3f7d58',
        tunicaOscuro: '#224732',
        ropaAcento: '#d97706',
        cinturon: '#5c3a21',
        pantalon: '#363b2d',
        metal: '#94a3b8',
        botas: '#451a03'
      }
    },

    // 2. Erudito/a
    {
      id: 'erudito_f',
      oficio: 'erudito',
      oficioNombre: 'Erudita',
      genero: 'f',
      nombre: 'Selin',
      descripcion: 'Archivista meticulosa que enlaza grabados dispersos con lógica clara.',
      complexion: 'compacta',
      edadAparente: 'veterana',
      tonoPiel: 'oliva',
      peinadoBase: 'mono_bajo',
      ropaBase: 'toga_erudito',
      cuerpo: 'erudito_f',
      pasiva: 'pasiva_erudito',
      pasivaId: 'pasiva_erudito',
      paleta: {
        pielLuz: '#f6ddb5',
        pielMedio: '#d2ac7c',
        pielSombra: '#976f43',
        peloLuz: '#f1f5f9',
        peloMedio: '#94a3b8',
        peloSombra: '#475569',
        tunicaClaro: '#4c51bf',
        tunicaOscuro: '#2c2f7a',
        ropaAcento: '#fde047',
        cinturon: '#a16207',
        pantalon: '#1e2645',
        metal: '#facc15',
        botas: '#2d3748'
      }
    },
    {
      id: 'erudito_m',
      oficio: 'erudito',
      oficioNombre: 'Erudito',
      genero: 'm',
      nombre: 'Toren',
      descripcion: 'Estudioso tranquilo que anota patrones geométricos antes de mover una pieza.',
      complexion: 'esbelta',
      edadAparente: 'adulta',
      tonoPiel: 'dorada',
      peinadoBase: 'pulcro_fino',
      ropaBase: 'toga_erudito',
      cuerpo: 'erudito_m',
      pasiva: 'pasiva_erudito',
      pasivaId: 'pasiva_erudito',
      paleta: {
        pielLuz: '#faddae',
        pielMedio: '#d7aa71',
        pielSombra: '#9e703b',
        peloLuz: '#475569',
        peloMedio: '#1e293b',
        peloSombra: '#090d16',
        tunicaClaro: '#5b5fc7',
        tunicaOscuro: '#312e81',
        ropaAcento: '#38bdf8',
        cinturon: '#854d0e',
        pantalon: '#1e293b',
        metal: '#e2e8f0',
        botas: '#1e293b'
      }
    },

    // 3. Mercader
    {
      id: 'mercader_f',
      oficio: 'mercader',
      oficioNombre: 'Mercader',
      genero: 'f',
      nombre: 'Dalia',
      descripcion: 'Negociante serena que calcula márgenes reales sin excederse en cada trato.',
      complexion: 'media',
      edadAparente: 'adulta',
      tonoPiel: 'triguena',
      peinadoBase: 'ondulado_medio',
      ropaBase: 'chaleco_mercader',
      cuerpo: 'mercader_f',
      pasiva: 'pasiva_mercader',
      pasivaId: 'pasiva_mercader',
      paleta: {
        pielLuz: '#ebc49e',
        pielMedio: '#c18e62',
        pielSombra: '#865631',
        peloLuz: '#9a3412',
        peloMedio: '#581c0c',
        peloSombra: '#290d05',
        tunicaClaro: '#d97706',
        tunicaOscuro: '#78350f',
        ropaAcento: '#fef3c7',
        cinturon: '#5c2d16',
        pantalon: '#442b1c',
        metal: '#facc15',
        botas: '#3b2416'
      }
    },
    {
      id: 'mercader_m',
      oficio: 'mercader',
      oficioNombre: 'Mercader',
      genero: 'm',
      nombre: 'Kaelo',
      descripcion: 'Viajero acostumbrado a regatear reliquias y provisiones en cualquier plaza.',
      complexion: 'robusta',
      edadAparente: 'madura',
      tonoPiel: 'ebano',
      peinadoBase: 'rizado_corto',
      ropaBase: 'chaleco_mercader',
      cuerpo: 'mercader_m',
      pasiva: 'pasiva_mercader',
      pasivaId: 'pasiva_mercader',
      paleta: {
        pielLuz: '#8c6047',
        pielMedio: '#5b3927',
        pielSombra: '#331b10',
        peloLuz: '#52525b',
        peloMedio: '#18181b',
        peloSombra: '#09090b',
        tunicaClaro: '#ca8a04',
        tunicaOscuro: '#713f12',
        ropaAcento: '#f59e0b',
        cinturon: '#451a03',
        pantalon: '#36271d',
        metal: '#fde047',
        botas: '#27170d'
      }
    },

    // 4. Guardián/a
    {
      id: 'guardian_f',
      oficio: 'guardian',
      oficioNombre: 'Guardiana',
      genero: 'f',
      nombre: 'Vela',
      descripcion: 'Centinela firme acostumbrada a absorber el primer embate sin ceder terreno.',
      complexion: 'robusta',
      edadAparente: 'adulta',
      tonoPiel: 'muy_clara',
      peinadoBase: 'coleta_atras',
      ropaBase: 'peto_guardian',
      cuerpo: 'guardian_f',
      pasiva: 'pasiva_guardian',
      pasivaId: 'pasiva_guardian',
      paleta: {
        pielLuz: '#fff0e5',
        pielMedio: '#ebc0aa',
        pielSombra: '#b6846d',
        peloLuz: '#f97316',
        peloMedio: '#c2410c',
        peloSombra: '#7c2d12',
        tunicaClaro: '#94a3b8',
        tunicaOscuro: '#334155',
        ropaAcento: '#38bdf8',
        cinturon: '#475569',
        pantalon: '#1e293b',
        metal: '#e2e8f0',
        botas: '#1e293b'
      }
    },
    {
      id: 'guardian_m',
      oficio: 'guardian',
      oficioNombre: 'Guardián',
      genero: 'm',
      nombre: 'Orin',
      descripcion: 'Escolta disciplinado que entra en cada duelo con la defensa ya templada.',
      complexion: 'alta',
      edadAparente: 'veterana',
      tonoPiel: 'canela',
      peinadoBase: 'rapado_fino',
      ropaBase: 'peto_guardian',
      cuerpo: 'guardian_m',
      pasiva: 'pasiva_guardian',
      pasivaId: 'pasiva_guardian',
      paleta: {
        pielLuz: '#deb188',
        pielMedio: '#ab764f',
        pielSombra: '#724627',
        peloLuz: '#e2e8f0',
        peloMedio: '#64748b',
        peloSombra: '#334155',
        tunicaClaro: '#64748b',
        tunicaOscuro: '#1e293b',
        ropaAcento: '#f59e0b',
        cinturon: '#334155',
        pantalon: '#0f172a',
        metal: '#cbd5e1',
        botas: '#0f172a'
      }
    },

    // 5. Curandero/a
    {
      id: 'curandero_f',
      oficio: 'curandero',
      oficioNombre: 'Curandera',
      genero: 'f',
      nombre: 'Mirel',
      descripcion: 'Boticaria serena que sostiene la vitalidad de sus aliados turno tras turno.',
      complexion: 'media',
      edadAparente: 'madura',
      tonoPiel: 'ebano',
      peinadoBase: 'corona_trenza',
      ropaBase: 'mandil_curandero',
      cuerpo: 'curandero_f',
      pasiva: 'pasiva_curandero',
      pasivaId: 'pasiva_curandero',
      paleta: {
        pielLuz: '#95674c',
        pielMedio: '#633d29',
        pielSombra: '#381e11',
        peloLuz: '#52525b',
        peloMedio: '#27272a',
        peloSombra: '#09090b',
        tunicaClaro: '#0d9488',
        tunicaOscuro: '#115e59',
        ropaAcento: '#ecfeff',
        cinturon: '#854d0e',
        pantalon: '#134e4a',
        metal: '#99f6e4',
        botas: '#3b2416'
      }
    },
    {
      id: 'curandero_m',
      oficio: 'curandero',
      oficioNombre: 'Curandero',
      genero: 'm',
      nombre: 'Leno',
      descripcion: 'Herbolario calmo que dosifica remedios suaves en medio de cualquier contienda.',
      complexion: 'compacta',
      edadAparente: 'joven',
      tonoPiel: 'clara',
      peinadoBase: 'tupido_ondulado',
      ropaBase: 'mandil_curandero',
      cuerpo: 'curandero_m',
      pasiva: 'pasiva_curandero',
      pasivaId: 'pasiva_curandero',
      paleta: {
        pielLuz: '#fce4d3',
        pielMedio: '#e2b799',
        pielSombra: '#b07f60',
        peloLuz: '#92623f',
        peloMedio: '#5a3821',
        peloSombra: '#2e1b0f',
        tunicaClaro: '#14b8a6',
        tunicaOscuro: '#0f766e',
        ropaAcento: '#d1fae5',
        cinturon: '#78350f',
        pantalon: '#1e3a38',
        metal: '#5eead4',
        botas: '#451a03'
      }
    },

    // 6. Cartógrafo/a
    {
      id: 'cartografo_f',
      oficio: 'cartografo',
      oficioNombre: 'Cartógrafa',
      genero: 'f',
      nombre: 'Tessa',
      descripcion: 'Topógrafa incansable que ubica hitos principales apenas cruza un umbral nuevo.',
      complexion: 'alta',
      edadAparente: 'joven',
      tonoPiel: 'dorada',
      peinadoBase: 'media_melena',
      ropaBase: 'casaca_cartografo',
      cuerpo: 'cartografo_f',
      pasiva: 'pasiva_cartografo',
      pasivaId: 'pasiva_cartografo',
      paleta: {
        pielLuz: '#fae0b6',
        pielMedio: '#d8ad76',
        pielSombra: '#9d7341',
        peloLuz: '#475569',
        peloMedio: '#1e293b',
        peloSombra: '#090d16',
        tunicaClaro: '#0284c7',
        tunicaOscuro: '#075985',
        ropaAcento: '#fef08a',
        cinturon: '#7c2d12',
        pantalon: '#1e293b',
        metal: '#facc15',
        botas: '#3b2416'
      }
    },
    {
      id: 'cartografo_m',
      oficio: 'cartografo',
      oficioNombre: 'Cartógrafo',
      genero: 'm',
      nombre: 'Soren',
      descripcion: 'Agrimensor metódico que orienta referencias de campo sin perder el rumbo.',
      complexion: 'esbelta',
      edadAparente: 'veterana',
      tonoPiel: 'muy_clara',
      peinadoBase: 'entradas_veterano',
      ropaBase: 'casaca_cartografo',
      cuerpo: 'cartografo_m',
      pasiva: 'pasiva_cartografo',
      pasivaId: 'pasiva_cartografo',
      paleta: {
        pielLuz: '#feede2',
        pielMedio: '#e3baa5',
        pielSombra: '#b0836e',
        peloLuz: '#f8fafc',
        peloMedio: '#cbd5e1',
        peloSombra: '#64748b',
        tunicaClaro: '#2563eb',
        tunicaOscuro: '#1e3a8a',
        ropaAcento: '#fde047',
        cinturon: '#6d3b1e',
        pantalon: '#293548',
        metal: '#fbbf24',
        botas: '#2d3748'
      }
    },

    // 7. Aventurero/a
    {
      id: 'aventurero_f',
      oficio: 'aventurero',
      oficioNombre: 'Aventurera',
      genero: 'f',
      nombre: 'Kira',
      descripcion: 'Exploradora inquieta de paso veloz y vista entrenada para la penumbra.',
      complexion: 'atletica',
      edadAparente: 'joven',
      tonoPiel: 'canela',
      peinadoBase: 'flequillo_largo',
      ropaBase: 'chaqueta_aventurero',
      cuerpo: 'aventurero_f',
      pasiva: 'pasiva_aventurero',
      pasivaId: 'pasiva_aventurero',
      paleta: {
        pielLuz: '#e3b58d',
        pielMedio: '#b37d55',
        pielSombra: '#7a4c2b',
        peloLuz: '#d97706',
        peloMedio: '#78350f',
        peloSombra: '#451a03',
        tunicaClaro: '#dc2626',
        tunicaOscuro: '#7f1d1d',
        ropaAcento: '#fbbf24',
        cinturon: '#5c3a21',
        pantalon: '#2d2320',
        metal: '#fde047',
        botas: '#29150b'
      }
    },
    {
      id: 'aventurero_m',
      oficio: 'aventurero',
      oficioNombre: 'Aventurero',
      genero: 'm',
      nombre: 'Daro',
      descripcion: 'Expedicionario ligero que avanza con soltura y buena linterna bajo tierra.',
      complexion: 'atletica',
      edadAparente: 'adulta',
      tonoPiel: 'parda_oscura',
      peinadoBase: 'corto_taller',
      ropaBase: 'chaqueta_aventurero',
      cuerpo: 'aventurero_m',
      pasiva: 'pasiva_aventurero',
      pasivaId: 'pasiva_aventurero',
      paleta: {
        pielLuz: '#aa7555',
        pielMedio: '#794b32',
        pielSombra: '#472716',
        peloLuz: '#52525b',
        peloMedio: '#18181b',
        peloSombra: '#09090b',
        tunicaClaro: '#e11d48',
        tunicaOscuro: '#881337',
        ropaAcento: '#f59e0b',
        cinturon: '#451a03',
        pantalon: '#27272a',
        metal: '#facc15',
        botas: '#1e1b18'
      }
    },

    // 8. Estratega
    {
      id: 'estratega_f',
      oficio: 'estratega',
      oficioNombre: 'Estratega',
      genero: 'f',
      nombre: 'Ona',
      descripcion: 'Táctica serena que convierte cada victoria difícil en aprendizaje neto.',
      complexion: 'media',
      edadAparente: 'veterana',
      tonoPiel: 'triguena',
      peinadoBase: 'recogido_alto',
      ropaBase: 'abrigo_estratega',
      cuerpo: 'estratega_f',
      pasiva: 'pasiva_estratega',
      pasivaId: 'pasiva_estratega',
      paleta: {
        pielLuz: '#e8caa6',
        pielMedio: '#bc956d',
        pielSombra: '#825d3b',
        peloLuz: '#f1f5f9',
        peloMedio: '#94a3b8',
        peloSombra: '#475569',
        tunicaClaro: '#7c3aed',
        tunicaOscuro: '#4c1d95',
        ropaAcento: '#f472b6',
        cinturon: '#3b0764',
        pantalon: '#1e1b3a',
        metal: '#e2e8f0',
        botas: '#1e293b'
      }
    },
    {
      id: 'estratega_m',
      oficio: 'estratega',
      oficioNombre: 'Estratega',
      genero: 'm',
      nombre: 'Marek',
      descripcion: 'Analista riguroso que exprime cada combate mayor para templar sus cartas.',
      complexion: 'robusta',
      edadAparente: 'adulta',
      tonoPiel: 'oliva',
      peinadoBase: 'largo_suelto',
      ropaBase: 'abrigo_estratega',
      cuerpo: 'estratega_m',
      pasiva: 'pasiva_estratega',
      pasivaId: 'pasiva_estratega',
      paleta: {
        pielLuz: '#f4dcb4',
        pielMedio: '#cba374',
        pielSombra: '#8f673e',
        peloLuz: '#52525b',
        peloMedio: '#27272a',
        peloSombra: '#09090b',
        tunicaClaro: '#6d28d9',
        tunicaOscuro: '#3b0764',
        ropaAcento: '#c4b5fd',
        cinturon: '#2e1065',
        pantalon: '#1f2437',
        metal: '#cbd5e1',
        botas: '#1f2937'
      }
    }
  ];

  const PERSONAJES_POR_ID = {
    [PERSONAJE_GENERICO.id]: PERSONAJE_GENERICO
  };
  for (const p of personajesBase) {
    PERSONAJES_POR_ID[p.id] = p;
  }

  function obtenerPersonajeBasePorId(id) {
    if (!id) return PERSONAJE_GENERICO;
    return PERSONAJES_POR_ID[id] || PERSONAJE_GENERICO;
  }

  datos.OFICIOS_PERSONAJES = OFICIOS_PERSONAJES;
  datos.PERSONAJE_GENERICO = PERSONAJE_GENERICO;
  datos.personajesBase = personajesBase;
  datos.PERSONAJES_BASE_POR_ID = PERSONAJES_POR_ID;
  datos.obtenerPersonajeBasePorId = obtenerPersonajeBasePorId;
})();

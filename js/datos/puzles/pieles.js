// === GLIFOS DECORATIVOS PROPIOS Y PIELES CULTURALES PARA PUZZLES ===
(function () {
  'use strict';
  const datos = window.Juego.datos;

  // Glifos decorativos puramente geométricos (nunca escritura ni caligrafía real)
  const GLIFOS_DECORATIVOS = [
    {
      id: 'g_espiral',
      nombre: 'Espiral simple',
      forma: 'espiral',
      simbolo: '◎',
      tipoSvg: 'path',
      d: 'M12 12c0-2 2-3 3-1 2 3-1 6-4 5-4-1-6-6-4-9 3-4 9-4 11 1',
      relleno: false
    },
    {
      id: 'g_rombo',
      nombre: 'Rombo partido',
      forma: 'rombo',
      simbolo: '◆',
      tipoSvg: 'polygon',
      points: '12,2 21,12 12,22 3,12',
      extraD: 'M12 2V22M3 12H21',
      relleno: false
    },
    {
      id: 'g_triangulo',
      nombre: 'Triángulo inscrito',
      forma: 'triangulo',
      simbolo: '△',
      tipoSvg: 'polygon',
      points: '12,3 21,20 3,20',
      extraD: 'M12 10V20',
      relleno: false
    },
    {
      id: 'g_arco',
      nombre: 'Arco escalonado',
      forma: 'arco',
      simbolo: '⌒',
      tipoSvg: 'path',
      d: 'M4 19V11A8 8 0 0 1 20 11V19M8 19V13A4 4 0 0 1 16 13V19',
      relleno: false
    },
    {
      id: 'g_estrella',
      nombre: 'Estrella de cuatro puntas',
      forma: 'estrella',
      simbolo: '✦',
      tipoSvg: 'polygon',
      points: '12,2 14.5,9.5 22,12 14.5,14.5 12,22 9.5,14.5 2,12 9.5,9.5',
      relleno: true
    },
    {
      id: 'g_ondas',
      nombre: 'Tres ondas paralelas',
      forma: 'ondas',
      simbolo: '≈',
      tipoSvg: 'path',
      d: 'M3 7Q7 4 12 7T21 7M3 12Q7 9 12 12T21 12M3 17Q7 14 12 17T21 17',
      relleno: false
    },
    {
      id: 'g_cruz_geom',
      nombre: 'Cruz de ángulos rectos',
      forma: 'cruz',
      simbolo: '┼',
      tipoSvg: 'path',
      d: 'M12 3V21M3 12H21M7 7L17 17M17 7L7 17',
      relleno: false
    },
    {
      id: 'g_creciente',
      nombre: 'Creciente cóncavo',
      forma: 'creciente',
      simbolo: '☾',
      tipoSvg: 'path',
      d: 'M16 4A8 8 0 1 0 16 20A6 6 0 1 1 16 4Z',
      relleno: true
    },
    {
      id: 'g_hexagono',
      nombre: 'Hexágono hueco',
      forma: 'hexagono',
      simbolo: '⬡',
      tipoSvg: 'polygon',
      points: '12,2 20,7 20,17 12,22 4,17 4,7',
      extraD: 'M12 7L16 12L12 17L8 12Z',
      relleno: false
    },
    {
      id: 'g_doble_anillo',
      nombre: 'Anillos concéntricos',
      forma: 'anillos',
      simbolo: '◉',
      tipoSvg: 'path',
      d: 'M12 3A9 9 0 1 1 11.9 3ZM12 8A4 4 0 1 1 11.9 8Z',
      relleno: false
    },
    {
      id: 'g_escalera',
      nombre: 'Greca escalonada',
      forma: 'escalera',
      simbolo: '⎍',
      tipoSvg: 'path',
      d: 'M3 19H8V14H13V9H18V4H21',
      relleno: false
    },
    {
      id: 'g_chevron',
      nombre: 'Doble chevrón',
      forma: 'chevron',
      simbolo: '⟪',
      tipoSvg: 'path',
      d: 'M4 16L12 7L20 16M6 20L12 13L18 20',
      relleno: false
    },
    {
      id: 'g_cuadro_cruz',
      nombre: 'Marco cuadriculado',
      forma: 'cuadro',
      simbolo: '⊞',
      tipoSvg: 'path',
      d: 'M4 4H20V20H4Z M12 4V20 M4 12H20',
      relleno: false
    },
    {
      id: 'g_tridente_geom',
      nombre: 'Horquilla triple',
      forma: 'horquilla',
      simbolo: 'Ψ',
      tipoSvg: 'path',
      d: 'M12 3V21M6 5V11C6 14 18 14 18 11V5',
      relleno: false
    },
    {
      id: 'g_flor_geom',
      nombre: 'Roseta de cuatro pétalos',
      forma: 'roseta',
      simbolo: '✿',
      tipoSvg: 'path',
      d: 'M12 3C14 7 14 10 12 12C10 10 10 7 12 3ZM12 21C14 17 14 14 12 12C10 14 10 17 12 21ZM3 12C7 10 10 10 12 12C10 14 7 14 3 12ZM21 12C17 10 14 10 12 12C14 14 17 14 21 12Z',
      relleno: false
    },
    {
      id: 'g_reloj_arena',
      nombre: 'Reloj de vértices',
      forma: 'reloj',
      simbolo: '⧖',
      tipoSvg: 'polygon',
      points: '4,4 20,4 12,12 20,20 4,20 12,12',
      relleno: false
    }
  ];

  const GLIFOS_POR_ID = {};
  for (const g of GLIFOS_DECORATIVOS) GLIFOS_POR_ID[g.id] = g;

  function crearGlifoDecorativoSVG(glifoId, tam, color) {
    const g = GLIFOS_POR_ID[glifoId] || GLIFOS_DECORATIVOS[0];
    const px = tam || 24;
    const strokeColor = color || '#fde047';
    if (typeof document === 'undefined') {
      return null;
    }
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('width', String(px));
    svg.setAttribute('height', String(px));
    svg.setAttribute('class', 'glifo-decorativo-svg');
    svg.setAttribute('aria-label', g.nombre);

    const crear = (tag, attrs) => {
      const node = document.createElementNS(ns, tag);
      for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
      return node;
    };

    if (g.tipoSvg === 'polygon') {
      svg.appendChild(
        crear('polygon', {
          points: g.points,
          fill: g.relleno ? strokeColor : 'none',
          stroke: strokeColor,
          'stroke-width': '2',
          'stroke-linejoin': 'round'
        })
      );
      if (g.extraD) {
        svg.appendChild(
          crear('path', {
            d: g.extraD,
            fill: 'none',
            stroke: strokeColor,
            'stroke-width': '1.6',
            'stroke-linecap': 'round'
          })
        );
      }
    } else {
      svg.appendChild(
        crear('path', {
          d: g.d,
          fill: g.relleno ? strokeColor : 'none',
          stroke: strokeColor,
          'stroke-width': '2',
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round'
        })
      );
    }
    return svg;
  }

  // Serialización segura a datos estructurados para Diario (se renderiza con DOM/SVG sin innerHTML crudo)
  function serializarDibujoGlifos(glifoIds, etiqueta, color) {
    return {
      tipo: 'glifos',
      glifos: Array.isArray(glifoIds) ? glifoIds.slice() : [],
      etiqueta: etiqueta || '',
      color: color || '#fde047'
    };
  }

  const TODAS_PLANTILLAS_CLAVE = [
    'cifrado_glifos',
    'secuencia_elementos',
    'espejos_luz',
    'balanza_ofrendas',
    'mapa_tesoro',
    'deduccion_testimonios',
    'serie_patron',
    'palancas_encadenadas',
    'elementos_cartas',
    'mosaico',
    'laberinto_camaras',
    'cadena_favores',
    'rondas_ciclo'
  ];

  // Pieles culturales basadas en materiales, artesanías y arquitectura sobria (sin inventar mitos ni nombres venerados)
  const PIELES_CULTURALES = {
    Central: {
      cultura: 'Central',
      colorAcento: '#38bdf8',
      material: 'piedra gris labrada',
      recipiente: 'pedestal de cuarzo',
      soporte: 'losa de cruce',
      nombresObjetos: ['Brújula de bronce', 'Sello de basalto', 'Lente tallada', 'Llave de hierro', 'Prisma claro', 'Faro de mano'],
      guardianesLocales: ['Guardia del Cruce', 'Vigía del Portón', 'Topógrafo de la Plaza', 'Farolero del Umbral'],
      nombresSalas: ['Atrio Central', 'Pasaje del Norte', 'Galería del Reloj', 'Antesala Oscura', 'Cámara del Eje'],
      fasesCiclo: ['Alba', 'Cenit', 'Ocaso', 'Penumbra'],
      motivosMosaico: ['Marco cuadriculado', 'Estrella cardinal', 'Espiral simétrica', 'Greca diagonal'],
      glifosPreferidos: ['g_espiral', 'g_rombo', 'g_estrella', 'g_cruz_geom', 'g_arco', 'g_doble_anillo', 'g_chevron', 'g_hexagono'],
      plantillasPermitidas: TODAS_PLANTILLAS_CLAVE
    },
    'Nórdica': {
      cultura: 'Nórdica',
      colorAcento: '#38bdf8',
      material: 'granito boreal tallado',
      recipiente: 'cuenco de pizarra fría',
      soporte: 'estela de madera y hierro',
      nombresObjetos: ['Aro de hierro', 'Cuerno de hueso', 'Piedra pulida', 'Broche de plata', 'Farol de aceite', 'Tablilla tallada'],
      guardianesLocales: ['Vigía del Fiordo', 'Carpintero de Muelles', 'Herrero de la Aldea', 'Guardia del Paso'],
      nombresSalas: ['Vestíbulo de Roble', 'Pasadizo Helado', 'Recinto de Vigas', 'Galería del Viento', 'Cámara de Pizarra'],
      fasesCiclo: ['Escarcha', 'Viento', 'Crepúsculo', 'Nieve'],
      motivosMosaico: ['Trenza geométrica', 'Chevrón en punta', 'Rombo escandinavo', 'Borde en sierra'],
      glifosPreferidos: ['g_chevron', 'g_rombo', 'g_reloj_arena', 'g_tridente_geom', 'g_cruz_geom', 'g_triangulo', 'g_ondas', 'g_hexagono'],
      plantillasPermitidas: ['cifrado_glifos', 'secuencia_elementos', 'espejos_luz', 'balanza_ofrendas', 'mapa_tesoro', 'deduccion_testimonios', 'serie_patron', 'palancas_encadenadas', 'elementos_cartas', 'mosaico', 'laberinto_camaras', 'cadena_favores', 'rondas_ciclo']
    },
    Mexica: {
      cultura: 'Mexica',
      colorAcento: '#22c55e',
      material: 'basalto y obsidiana pulida',
      recipiente: 'brasero de tezontle',
      soporte: 'losa de piedra volcánica',
      nombresObjetos: ['Cuenta de jadeíta', 'Espejo de pirita', 'Caracol tallado', 'Cincel de cobre', 'Cesta de palma', 'Sello de barro'],
      guardianesLocales: ['Alfarero del Mercado', 'Vigía de Calzada', 'Cantero de Tezontle', 'Observador de Terrazas'],
      nombresSalas: ['Patio de Tezontle', 'Corredor de Piedra', 'Patio Escalonado', 'Galería de Cal', 'Cámara de Obsidiana'],
      fasesCiclo: ['Alba', 'Mediodía', 'Tarde', 'Medianoche'],
      motivosMosaico: ['Greca escalonada', 'Espiral cuadrada', 'Bandera en rombo', 'Franja dentada'],
      glifosPreferidos: ['g_escalera', 'g_cuadro_cruz', 'g_espiral', 'g_estrella', 'g_ondas', 'g_rombo', 'g_doble_anillo', 'g_flor_geom'],
      plantillasPermitidas: TODAS_PLANTILLAS_CLAVE
    },
    Griega: {
      cultura: 'Griega',
      colorAcento: '#facc15',
      material: 'mármol blanco estriado',
      recipiente: 'ánfora de terracota',
      soporte: 'pedestal jónico',
      nombresObjetos: ['Óbolo de plata', 'Lámpara de arcilla', 'Compás de bronce', 'Tablilla encerada', 'Fíbula grabada', 'Vasija pintada'],
      guardianesLocales: ['Marino del Puerto', 'Tallador de Mármol', 'Guardia de la Puerta', 'Alfarero del Ágora'],
      nombresSalas: ['Pórtico de Columnas', 'Corredor de Mármol', 'Patio del Reloj', 'Ala de Terracota', 'Cámara de Bronce'],
      fasesCiclo: ['Aurora', 'Mediodía', 'Víspera', 'Vigilia'],
      motivosMosaico: ['Meandro continuo', 'Roseta de piedra', 'Estrella octogonal', 'Hexágono geométrico'],
      glifosPreferidos: ['g_arco', 'g_ondas', 'g_flor_geom', 'g_hexagono', 'g_triangulo', 'g_doble_anillo', 'g_tridente_geom', 'g_cruz_geom'],
      plantillasPermitidas: TODAS_PLANTILLAS_CLAVE
    },
    Japonesa: {
      cultura: 'Japonesa',
      colorAcento: '#f472b6',
      material: 'madera de cedro y piedra musgosa',
      recipiente: 'linterna de piedra tallada',
      soporte: 'marco de madera lacada',
      nombresObjetos: ['Abaco de madera', 'Tetera de hierro', 'Sello de piedra', 'Linterna de papel', 'Bandeja de laca', 'Campanilla de bronce'],
      guardianesLocales: ['Jardinero del Puente', 'Carpintero de Cedro', 'Ceramista de la Aldea', 'Farolero Nocturno'],
      nombresSalas: ['Pabellón de Cedro', 'Sendero de Grava', 'Galería del Arroyo', 'Patio de Piedra', 'Cámara Silenciosa'],
      fasesCiclo: ['Bruma', 'Claridad', 'Crepúsculo', 'Luna Nueva'],
      motivosMosaico: ['Ondas concéntricas', 'Hexágonos enlazados', 'Círculos tejidos', 'Franja de cedro'],
      glifosPreferidos: ['g_ondas', 'g_creciente', 'g_doble_anillo', 'g_flor_geom', 'g_hexagono', 'g_arco', 'g_espiral', 'g_estrella'],
      plantillasPermitidas: TODAS_PLANTILLAS_CLAVE
    },
    Yoruba: {
      cultura: 'Yoruba',
      colorAcento: '#eab308',
      material: 'latón fundido y madera tallada',
      recipiente: 'cuenco de madera grabada',
      soporte: 'panel de latón repujado',
      nombresObjetos: ['Brazalete de latón', 'Cuenta de coral', 'Tallado de madera', 'Campana doble', 'Cesta tejida', 'Pesa de bronce'],
      guardianesLocales: ['Fundidor de Latón', 'Tejedora del Mercado', 'Tamborilero de la Plaza', 'Vigía del Sendero'],
      nombresSalas: ['Patio de Arcilla', 'Galería de Postes', 'Corredor del Tambor', 'Recinto de Latón', 'Cámara del Umbral'],
      fasesCiclo: ['Amanecer', 'Pleno Sol', 'Brisa', 'Noche Clara'],
      motivosMosaico: ['Nudo geométrico', 'Rombo trenzado', 'Chevrón rítmico', 'Roseta simétrica'],
      glifosPreferidos: ['g_rombo', 'g_flor_geom', 'g_cruz_geom', 'g_doble_anillo', 'g_ondas', 'g_chevron', 'g_espiral', 'g_cuadro_cruz'],
      plantillasPermitidas: TODAS_PLANTILLAS_CLAVE
    },
    Egipcia: {
      cultura: 'Egipcia',
      colorAcento: '#f59e0b',
      material: 'caliza y arenisca pulida',
      recipiente: 'vaso de alabastro',
      soporte: 'tablero de fayenza',
      nombresObjetos: ['Pesa de plomada', 'Ficha de fayenza', 'Vaso de alabastro', 'Cuerda de agrimensor', 'Lámpara de lino', 'Sello cilíndrico'],
      guardianesLocales: ['Agrimensor de Ribera', 'Cantero de Arenisca', 'Barquero del Canal', 'Vigía de la Esclusa'],
      nombresSalas: ['Sala Hipóstila', 'Corredor de Caliza', 'Patio del Reloj Solar', 'Galería de Alabastro', 'Cámara de Granito'],
      fasesCiclo: ['Alba', 'Cenit Solar', 'Ocaso', 'Sombra'],
      motivosMosaico: ['Loto geométrico', 'Zigzag fluvial', 'Cuadrícula en damero', 'Reloj de vértices'],
      glifosPreferidos: ['g_reloj_arena', 'g_triangulo', 'g_ondas', 'g_doble_anillo', 'g_estrella', 'g_arco', 'g_cuadro_cruz', 'g_creciente'],
      plantillasPermitidas: TODAS_PLANTILLAS_CLAVE
    },
    China: {
      cultura: 'China',
      colorAcento: '#34d399',
      material: 'jade tallado y piedra caliza',
      recipiente: 'pebetero de bronce',
      soporte: 'estela de pizarra y jade',
      nombresObjetos: ['Disco de jade', 'Aguja imantada', 'Sello de esteatita', 'Pesa de bronce', 'Linterna octogonal', 'Cuenta de laca'],
      guardianesLocales: ['Tallador de Jade', 'Vigía de la Calzada', 'Alfarero de Porcelana', 'Guardia de las Terrazas'],
      nombresSalas: ['Pabellón del Viento', 'Galería de Arcos', 'Patio de Piedra', 'Corredor de Neblina', 'Cámara de Jade'],
      fasesCiclo: ['Mañana', 'Mediodía', 'Tarde', 'Sereno'],
      motivosMosaico: ['Nube estilizada', 'Octógono calado', 'Greca en cadena', 'Círculos superpuestos'],
      glifosPreferidos: ['g_hexagono', 'g_doble_anillo', 'g_ondas', 'g_cuadro_cruz', 'g_espiral', 'g_escalera', 'g_creciente', 'g_flor_geom'],
      plantillasPermitidas: TODAS_PLANTILLAS_CLAVE
    },
    'Hindú': {
      cultura: 'Hindú',
      colorAcento: '#fb923c',
      material: 'arenisca roja esculpida',
      recipiente: 'cuenco de cobre batido',
      soporte: 'losa geométrica de arenisca',
      nombresObjetos: ['Lámpara de latón', 'Cuenta de sándalo', 'Compás de piedra', 'Pesa de cobre', 'Cajita labrada', 'Prisma de cristal'],
      guardianesLocales: ['Tallador de Arenisca', 'Mercader de Especias', 'Vigía del Estanque', 'Artesano del Bazar'],
      nombresSalas: ['Patio Escalonado', 'Pórtico de Arenisca', 'Galería del Estanque', 'Corredor de Arcos', 'Cámara del Eje'],
      fasesCiclo: ['Alba', 'Calma', 'Ocaso', 'Noche'],
      motivosMosaico: ['Flor geométrica', 'Triángulos enlazados', 'Estrella radial', 'Arco festoneado'],
      glifosPreferidos: ['g_flor_geom', 'g_estrella', 'g_triangulo', 'g_arco', 'g_doble_anillo', 'g_espiral', 'g_rombo', 'g_creciente'],
      plantillasPermitidas: TODAS_PLANTILLAS_CLAVE
    },
    Coreana: {
      cultura: 'Coreana',
      colorAcento: '#60a5fa',
      material: 'granito claro y madera de pino',
      recipiente: 'vasija de celadón',
      soporte: 'marco de piedra tallada',
      nombresObjetos: ['Cuenco de celadón', 'Campanilla de hierro', 'Sello de madera', 'Piedra de río', 'Faro de celosía', 'Abanico plegado'],
      guardianesLocales: ['Alfarero de Celadón', 'Carpintero del Mirador', 'Vigía del Bosque', 'Guarda del Arroyo'],
      nombresSalas: ['Patio de Pino', 'Pabellón del Arroyo', 'Pasaje de Celosía', 'Galería de Granito', 'Cámara Serena'],
      fasesCiclo: ['Rocío', 'Luz Alta', 'Atardecer', 'Quietud'],
      motivosMosaico: ['Celosía cuadrada', 'Grulla geométrica', 'Olas en arco', 'Hexágono limpio'],
      glifosPreferidos: ['g_cuadro_cruz', 'g_arco', 'g_ondas', 'g_hexagono', 'g_flor_geom', 'g_doble_anillo', 'g_creciente', 'g_chevron'],
      plantillasPermitidas: TODAS_PLANTILLAS_CLAVE
    },
    Celta: {
      cultura: 'Celta',
      colorAcento: '#4ade80',
      material: 'piedra musgosa y bronce',
      recipiente: 'caldero pequeño de cobre',
      soporte: 'menhir de piedra gris',
      nombresObjetos: ['Torque de bronce', 'Piedra de río', 'Broche circular', 'Farol de hierro', 'Cuenta de ámbar', 'Varilla tallada'],
      guardianesLocales: ['Orfebre de la Aldea', 'Vigía del Claro', 'Cestero del Bosque', 'Guarda del Vado'],
      nombresSalas: ['Claro de Piedras', 'Galería de Musgo', 'Recinto Circular', 'Pasaje del Arroyo', 'Cámara de Menhires'],
      fasesCiclo: ['Alba Verde', 'Sol Alto', 'Bruma', 'Noche Oscura'],
      motivosMosaico: ['Triple espiral', 'Círculos entrelazados', 'Chevrón en hoja', 'Borde trenzado'],
      glifosPreferidos: ['g_espiral', 'g_doble_anillo', 'g_chevron', 'g_tridente_geom', 'g_flor_geom', 'g_arco', 'g_creciente', 'g_cruz_geom'],
      plantillasPermitidas: TODAS_PLANTILLAS_CLAVE
    },
    Inca: {
      cultura: 'Inca',
      colorAcento: '#facc15',
      material: 'piedra sillar perfectamente encajada',
      recipiente: 'cuenco de piedra andesita',
      soporte: 'muro de andenes encajados',
      nombresObjetos: ['Cordón anudado', 'Pesa de andesita', 'Alfiler de cobre', 'Cántaro geométrico', 'Lámina de bronce', 'Vara de medida'],
      guardianesLocales: ['Constructor de Andenes', 'Vigía de la Cumbre', 'Tejedor del Telar', 'Guarda del Acueducto'],
      nombresSalas: ['Plaza de los Andenes', 'Corredor de Andesita', 'Terraza del Canal', 'Galería Escalonada', 'Cámara del Reloj'],
      fasesCiclo: ['Alba Andina', 'Sol Alto', 'Sombra Larga', 'Cielo Austral'],
      motivosMosaico: ['Cruz andina escalonada', 'Damero diagonal', 'Greca en terraza', 'Rombo tejido'],
      glifosPreferidos: ['g_escalera', 'g_rombo', 'g_cuadro_cruz', 'g_estrella', 'g_triangulo', 'g_reloj_arena', 'g_cruz_geom', 'g_espiral'],
      plantillasPermitidas: TODAS_PLANTILLAS_CLAVE
    }
  };

  function obtenerPielCultural(cultura) {
    if (cultura && PIELES_CULTURALES[cultura]) {
      return PIELES_CULTURALES[cultura];
    }
    return PIELES_CULTURALES.Central;
  }

  datos.GLIFOS_DECORATIVOS = GLIFOS_DECORATIVOS;
  datos.GLIFOS_POR_ID = GLIFOS_POR_ID;
  datos.PIELES_CULTURALES = PIELES_CULTURALES;
  datos.crearGlifoDecorativoSVG = crearGlifoDecorativoSVG;
  datos.serializarDibujoGlifos = serializarDibujoGlifos;
  datos.obtenerPielCultural = obtenerPielCultural;
})();

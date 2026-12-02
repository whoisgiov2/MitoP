// === LEXICO NEUTRAL COMUN Y TERMINOS PROHIBIDOS GLOBALES PARA PUZZLES (FASE 6) ===
(function () {
  'use strict';
  const datos = window.Juego.datos;

  datos.LEXICO_NEUTRAL_PUZLES = {
    version: 1,
    permitidos: [
      { termino: 'piedra', categoria: 'material', fuente: 'arquitectura general' },
      { termino: 'madera', categoria: 'material', fuente: 'carpintería tradicional' },
      { termino: 'bronce', categoria: 'material', fuente: 'metalurgia histórica' },
      { termino: 'hierro', categoria: 'material', fuente: 'herrería tradicional' },
      { termino: 'cobre', categoria: 'material', fuente: 'metalurgia histórica' },
      { termino: 'arcilla', categoria: 'material', fuente: 'alfarería tradicional' },
      { termino: 'barro', categoria: 'material', fuente: 'alfarería tradicional' },
      { termino: 'losa', categoria: 'arquitectura', fuente: 'construcción en piedra' },
      { termino: 'pórtico', categoria: 'arquitectura', fuente: 'arquitectura civil y monumental' },
      { termino: 'galería', categoria: 'arquitectura', fuente: 'arquitectura histórica' },
      { termino: 'patio', categoria: 'arquitectura', fuente: 'espacio abierto arquitectónico' },
      { termino: 'cámara', categoria: 'arquitectura', fuente: 'recinto interior histórico' },
      { termino: 'pasaje', categoria: 'lugar', fuente: 'circulación arquitectónica' },
      { termino: 'estela', categoria: 'objeto', fuente: 'arquitectura conmemorativa histórica' },
      { termino: 'pedestal', categoria: 'objeto', fuente: 'soporte escultórico o de instrumentos' },
      { termino: 'sello', categoria: 'objeto', fuente: 'marcaje administrativo o artesanal' },
      { termino: 'farol', categoria: 'objeto', fuente: 'iluminación tradicional' },
      { termino: 'linterna', categoria: 'objeto', fuente: 'iluminación portátil tradicional' },
      { termino: 'balanza', categoria: 'objeto', fuente: 'pesaje comercial tradicional' },
      { termino: 'mosaico', categoria: 'objeto', fuente: 'revestimiento geométrico' }
    ],
    // Términos prohibidos en todas las culturas: anacronismos modernos, profanación funeraria y figuras veneradas inventadas
    prohibidosGlobales: [
      'lápida',
      'ataúd',
      'cadáver',
      'osario',
      'cementerio',
      'saquear',
      'profanar',
      'plástico',
      'electricidad',
      'batería',
      'láser',
      'computadora',
      'robot',
      'pantalla',
      'engranaje digital',
      'motor diésel',
      'neón'
    ]
  };

  datos.LEXICOS_PUZLES = datos.LEXICOS_PUZLES || {};
})();

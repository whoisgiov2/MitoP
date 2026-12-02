// === LEXICO DE PUZZLES: CULTURA GRIEGA ===
(function () {
  'use strict';
  const datos = window.Juego.datos;
  datos.LEXICOS_PUZLES = datos.LEXICOS_PUZLES || {};
  datos.LEXICOS_PUZLES['Griega'] = {
    cultura: 'Griega',
    permitidos: [
      { termino: 'mármol', categoria: 'material', fuente: 'Arquitectura monumental del Egeo' },
      { termino: 'terracota', categoria: 'material', fuente: 'Cerámica griega clásica y helenística' },
      { termino: 'ánfora', categoria: 'objeto', fuente: 'Recipiente comercial mediterráneo antiguo' },
      { termino: 'óbolo', categoria: 'objeto', fuente: 'Moneda y unidad de peso de la Grecia antigua' },
      { termino: 'compás', categoria: 'objeto', fuente: 'Geometría e instrumentación clásica' },
      { termino: 'fíbula', categoria: 'objeto', fuente: 'Broche metálico antiguo' },
      { termino: 'pórtico', categoria: 'arquitectura', fuente: 'Estoas y columnatas del ágora' },
      { termino: 'jónico', categoria: 'arquitectura', fuente: 'Orden arquitectónico clásico' },
      { termino: 'meandro', categoria: 'objeto', fuente: 'Motivo geométrico de greca continua' }
    ],
    prohibidos: ['tezontle', 'jadeíta', 'obsidiana', 'celadón', 'andesita', 'fayenza', 'fiordo', 'menhir']
  };
})();

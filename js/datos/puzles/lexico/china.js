// === LEXICO DE PUZZLES: CULTURA CHINA ===
(function () {
  'use strict';
  const datos = window.Juego.datos;
  datos.LEXICOS_PUZLES = datos.LEXICOS_PUZLES || {};
  datos.LEXICOS_PUZLES['China'] = {
    cultura: 'China',
    permitidos: [
      { termino: 'jade', categoria: 'material', fuente: 'Lapidaria tradicional china (discos bi y ornamentos)' },
      { termino: 'esteatita', categoria: 'material', fuente: 'Tallado de sellos chinos' },
      { termino: 'porcelana', categoria: 'material', fuente: 'Cerámica histórica de alta cochura china' },
      { termino: 'aguja imantada', categoria: 'objeto', fuente: 'Brújula temprana e ingeniería de orientación china' },
      { termino: 'pebetero', categoria: 'objeto', fuente: 'Fundición tradicional en bronce' },
      { termino: 'pabellón', categoria: 'arquitectura', fuente: 'Arquitectura clásica china con cubiertas curvas' },
      { termino: 'terraza', categoria: 'lugar', fuente: 'Terrazas agrícolas y arquitectura de montaña' },
      { termino: 'calzada', categoria: 'lugar', fuente: 'Caminos empedrados de montaña' }
    ],
    prohibidos: ['tezontle', 'obsidiana', 'fayenza', 'alabastro', 'andesita', 'óbolo', 'ánfora', 'menhir', 'fiordo', 'celadón']
  };
})();

// === LEXICO DE PUZZLES: CULTURA YORUBA ===
(function () {
  'use strict';
  const datos = window.Juego.datos;
  datos.LEXICOS_PUZLES = datos.LEXICOS_PUZLES || {};
  datos.LEXICOS_PUZLES['Yoruba'] = {
    cultura: 'Yoruba',
    permitidos: [
      { termino: 'latón', categoria: 'material', fuente: 'Metalurgia histórica de Ife e Ijebu' },
      { termino: 'bronce', categoria: 'material', fuente: 'Fundición a la cera perdida de África occidental' },
      { termino: 'madera', categoria: 'material', fuente: 'Tallado arquitectónico de postes y paneles' },
      { termino: 'coral', categoria: 'material', fuente: 'Cuentas y atavío tradicional de África occidental' },
      { termino: 'arcilla', categoria: 'material', fuente: 'Arquitectura de patios y pavimentos cerámicos' },
      { termino: 'tambor', categoria: 'objeto', fuente: 'Tradición rítmica y musical comunitaria' },
      { termino: 'campana doble', categoria: 'objeto', fuente: 'Instrumento metálico tradicional (agogó)' },
      { termino: 'patio', categoria: 'arquitectura', fuente: 'Arquitectura residencial tradicional con impluvium' }
    ],
    prohibidos: ['tezontle', 'jadeíta', 'fayenza', 'celadón', 'andesita', 'óbolo', 'menhir', 'fiordo']
  };
})();

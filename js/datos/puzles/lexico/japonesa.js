// === LEXICO DE PUZZLES: CULTURA JAPONESA ===
(function () {
  'use strict';
  const datos = window.Juego.datos;
  datos.LEXICOS_PUZLES = datos.LEXICOS_PUZLES || {};
  datos.LEXICOS_PUZLES['Japonesa'] = {
    cultura: 'Japonesa',
    permitidos: [
      { termino: 'cedro', categoria: 'flora', fuente: 'Carpintería tradicional en sugi (cedro japonés)' },
      { termino: 'laca', categoria: 'material', fuente: 'Artesanía urushi en madera' },
      { termino: 'grava', categoria: 'material', fuente: 'Jardines secos y senderos de piedra' },
      { termino: 'linterna', categoria: 'objeto', fuente: 'Toro de piedra y andon de papel' },
      { termino: 'abaco', categoria: 'objeto', fuente: 'Cálculo tradicional (soroban)' },
      { termino: 'tetera', categoria: 'objeto', fuente: 'Tetsubin de hierro fundido tradicional' },
      { termino: 'pabellón', categoria: 'arquitectura', fuente: 'Arquitectura civil en madera' },
      { termino: 'arroyo', categoria: 'lugar', fuente: 'Paisaje de jardines y senderos' }
    ],
    prohibidos: ['tezontle', 'óbolo', 'ánfora', 'fayenza', 'alabastro', 'andesita', 'menhir', 'fiordo']
  };
})();

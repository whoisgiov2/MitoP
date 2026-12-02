// === LEXICO DE PUZZLES: CULTURA MEXICA ===
(function () {
  'use strict';
  const datos = window.Juego.datos;
  datos.LEXICOS_PUZLES = datos.LEXICOS_PUZLES || {};
  datos.LEXICOS_PUZLES['Mexica'] = {
    cultura: 'Mexica',
    permitidos: [
      { termino: 'basalto', categoria: 'material', fuente: 'Arquitectura y escultura del Valle de México' },
      { termino: 'obsidiana', categoria: 'material', fuente: 'Lítica y espejos pulidos mesoamericanos' },
      { termino: 'tezontle', categoria: 'material', fuente: 'Piedra volcánica de calzadas y patios de Tenochtitlan' },
      { termino: 'jadeíta', categoria: 'material', fuente: 'Lapidaria y cuentas mesoamericanas' },
      { termino: 'pirita', categoria: 'material', fuente: 'Espejos minerales mesoamericanos' },
      { termino: 'cobre', categoria: 'material', fuente: 'Metalurgia mesoamericana (cinceles y cascabeles)' },
      { termino: 'palma', categoria: 'flora', fuente: 'Cestería y esteras tradicionales' },
      { termino: 'calzada', categoria: 'lugar', fuente: 'Ingeniería lacustre de Tenochtitlan' },
      { termino: 'greca escalonada', categoria: 'arquitectura', fuente: 'Relieve geométrico mesoamericano' }
    ],
    prohibidos: ['mármol', 'ánfora', 'óbolo', 'fayenza', 'alabastro', 'celadón', 'menhir', 'fiordo', 'andesita']
  };
})();

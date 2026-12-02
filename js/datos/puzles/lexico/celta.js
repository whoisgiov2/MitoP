// === LEXICO DE PUZZLES: CULTURA CELTA ===
(function () {
  'use strict';
  const datos = window.Juego.datos;
  datos.LEXICOS_PUZLES = datos.LEXICOS_PUZLES || {};
  datos.LEXICOS_PUZLES['Celta'] = {
    cultura: 'Celta',
    permitidos: [
      { termino: 'torque', categoria: 'objeto', fuente: 'Orfebrería metálica de la Edad del Hierro europea' },
      { termino: 'ámbar', categoria: 'material', fuente: 'Comercio e incrustaciones en joyería atlántica' },
      { termino: 'menhir', categoria: 'arquitectura', fuente: 'Monolitos de piedra hincados de Europa occidental' },
      { termino: 'caldero', categoria: 'objeto', fuente: 'Calderería remachada en cobre y bronce' },
      { termino: 'broche', categoria: 'objeto', fuente: 'Broches penanulares históricos' },
      { termino: 'claro', categoria: 'lugar', fuente: 'Paisaje de bosques y prados atlánticos' },
      { termino: 'vado', categoria: 'lugar', fuente: 'Pasos de río y caminos rurales' },
      { termino: 'espiral', categoria: 'objeto', fuente: 'Motivo geométrico en piedra y metal' }
    ],
    prohibidos: ['tezontle', 'jadeíta', 'fayenza', 'celadón', 'andesita', 'óbolo', 'ánfora', 'pirita']
  };
})();

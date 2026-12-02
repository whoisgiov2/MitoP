// === LEXICO DE PUZZLES: CULTURA INCA ===
(function () {
  'use strict';
  const datos = window.Juego.datos;
  datos.LEXICOS_PUZLES = datos.LEXICOS_PUZLES || {};
  datos.LEXICOS_PUZLES['Inca'] = {
    cultura: 'Inca',
    permitidos: [
      { termino: 'andesita', categoria: 'material', fuente: 'Mampostería y escultura en piedra volcánica andina' },
      { termino: 'piedra sillar', categoria: 'material', fuente: 'Cantería almohadillada encajada sin mortero' },
      { termino: 'cordón anudado', categoria: 'objeto', fuente: 'Quipu: sistema andino de registro con nudos' },
      { termino: 'andenes', categoria: 'arquitectura', fuente: 'Terrazas agrícolas andinas con muros de contención' },
      { termino: 'acueducto', categoria: 'arquitectura', fuente: 'Ingeniería hidráulica andina en piedra' },
      { termino: 'alfiler', categoria: 'objeto', fuente: 'Tupu: prendedor metálico tradicional andino' },
      { termino: 'telar', categoria: 'objeto', fuente: 'Tradición textil andina de fibra y geometría' },
      { termino: 'cruz andina', categoria: 'objeto', fuente: 'Motivo geométrico escalonado andino' }
    ],
    prohibidos: ['tezontle', 'fayenza', 'celadón', 'óbolo', 'ánfora', 'menhir', 'fiordo', 'abaco', 'jadeíta']
  };
})();

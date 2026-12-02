// === LEXICO DE PUZZLES: CULTURA EGIPCIA ===
(function () {
  'use strict';
  const datos = window.Juego.datos;
  datos.LEXICOS_PUZLES = datos.LEXICOS_PUZLES || {};
  datos.LEXICOS_PUZLES['Egipcia'] = {
    cultura: 'Egipcia',
    permitidos: [
      { termino: 'caliza', categoria: 'material', fuente: 'Cantería y arquitectura monumental del Nilo' },
      { termino: 'arenisca', categoria: 'material', fuente: 'Arquitectura del Alto Egipto' },
      { termino: 'alabastro', categoria: 'material', fuente: 'Vasijas de calcita egipcia' },
      { termino: 'fayenza', categoria: 'material', fuente: 'Cerámica vidriada característica del antiguo Egipto' },
      { termino: 'granito', categoria: 'material', fuente: 'Bloques y soportes arquitectónicos de Asuán' },
      { termino: 'lino', categoria: 'flora', fuente: 'Textiles y mechas tradicionales del valle del Nilo' },
      { termino: 'agrimensor', categoria: 'objeto', fuente: 'Medición periódica de parcelas con cuerda' },
      { termino: 'plomada', categoria: 'objeto', fuente: 'Instrumento egipcio de nivelación' },
      { termino: 'hipóstila', categoria: 'arquitectura', fuente: 'Sala columnada monumental egipcia' }
    ],
    prohibidos: ['tezontle', 'jadeíta', 'celadón', 'andesita', 'menhir', 'fiordo', 'óbolo', 'abaco']
  };
})();

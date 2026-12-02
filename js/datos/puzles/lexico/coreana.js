// === LEXICO DE PUZZLES: CULTURA COREANA ===
(function () {
  'use strict';
  const datos = window.Juego.datos;
  datos.LEXICOS_PUZLES = datos.LEXICOS_PUZLES || {};
  datos.LEXICOS_PUZLES['Coreana'] = {
    cultura: 'Coreana',
    permitidos: [
      { termino: 'celadón', categoria: 'material', fuente: 'Cerámica Goryeo de esmalte verde azulado' },
      { termino: 'granito', categoria: 'material', fuente: 'Cantería arquitectónica tradicional coreana' },
      { termino: 'pino', categoria: 'flora', fuente: 'Carpintería hanok en pino rojo' },
      { termino: 'celosía', categoria: 'arquitectura', fuente: 'Changho (celosías geométricas de madera)' },
      { termino: 'pabellón', categoria: 'arquitectura', fuente: 'Jeongja (pabellones abiertos de descanso)' },
      { termino: 'arroyo', categoria: 'lugar', fuente: 'Paisaje de valles montañosos' },
      { termino: 'campanilla', categoria: 'objeto', fuente: 'Fundición de campanas y colgantes metálicos' },
      { termino: 'abanico', categoria: 'objeto', fuente: 'Artesanía tradicional hapjukseon' }
    ],
    prohibidos: ['tezontle', 'jadeíta', 'fayenza', 'alabastro', 'andesita', 'óbolo', 'ánfora', 'menhir', 'fiordo']
  };
})();

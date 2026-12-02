// === LEXICO DE PUZZLES: CULTURA HINDU ===
(function () {
  'use strict';
  const datos = window.Juego.datos;
  datos.LEXICOS_PUZLES = datos.LEXICOS_PUZLES || {};
  datos.LEXICOS_PUZLES['Hindú'] = {
    cultura: 'Hindú',
    permitidos: [
      { termino: 'arenisca roja', categoria: 'material', fuente: 'Arquitectura clásica del norte y centro de la India' },
      { termino: 'sándalo', categoria: 'flora', fuente: 'Artesanía y tallado tradicional en madera de sándalo' },
      { termino: 'latón', categoria: 'material', fuente: 'Lámparas y utensilios metálicos tradicionales' },
      { termino: 'cobre', categoria: 'material', fuente: 'Metalurgia tradicional del subcontinente indio' },
      { termino: 'estanque', categoria: 'lugar', fuente: 'Baoris y estanques escalonados (stepwells)' },
      { termino: 'patio escalonado', categoria: 'arquitectura', fuente: 'Arquitectura hidráulica de estanques escalonados' },
      { termino: 'prisma', categoria: 'objeto', fuente: 'Óptica y talla de cuarzo histórico' },
      { termino: 'bazar', categoria: 'lugar', fuente: 'Comercio y mercados históricos' }
    ],
    prohibidos: ['tezontle', 'jadeíta', 'fayenza', 'celadón', 'andesita', 'fiordo', 'menhir', 'óbolo', 'ánfora']
  };
})();

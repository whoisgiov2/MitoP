// === LEXICO DE PUZZLES: CULTURA NORDICA ===
(function () {
  'use strict';
  const datos = window.Juego.datos;
  datos.LEXICOS_PUZLES = datos.LEXICOS_PUZLES || {};
  datos.LEXICOS_PUZLES['Nórdica'] = {
    cultura: 'Nórdica',
    permitidos: [
      { termino: 'granito', categoria: 'material', fuente: 'Geología y cantería escandinava' },
      { termino: 'pizarra', categoria: 'material', fuente: 'Arquitectura y tablillas del norte europeo' },
      { termino: 'roble', categoria: 'flora', fuente: 'Construcción naval y salones escandinavos' },
      { termino: 'hierro', categoria: 'material', fuente: 'Forja escandinava histórica' },
      { termino: 'plata', categoria: 'material', fuente: 'Orfebrería y pesaje escandinavo (hacksilver)' },
      { termino: 'hueso', categoria: 'material', fuente: 'Artesanía cotidiana en hueso y asta' },
      { termino: 'fiordo', categoria: 'lugar', fuente: 'Geografía costera nórdica' },
      { termino: 'estela', categoria: 'arquitectura', fuente: 'Piedras grabadas del norte de Europa' },
      { termino: 'chevrón', categoria: 'objeto', fuente: 'Motivo geométrico tallado en madera y metal' }
    ],
    prohibidos: ['jadeíta', 'obsidiana', 'tezontle', 'fayenza', 'alabastro', 'celadón', 'andesita', 'pórtico jónico', 'terracota']
  };
})();

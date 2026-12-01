// === UTILIDAD COMPARTIDA PARA KITS DE DECORACION 16x16 (FASE 3) ===
(function () {
  'use strict';
  const datos = window.Juego.datos;
  datos.DECORACION = datos.DECORACION || {};

  function sprite(paleta, filas) {
    const mat = filas.slice(0, 16).map((f) => {
      const s = String(f || '');
      return s.length >= 16 ? s.slice(0, 16) : s + '.'.repeat(16 - s.length);
    });
    while (mat.length < 16) mat.push('................');
    return { paleta: paleta, matriz: mat };
  }

  datos._crearSpriteDeco = sprite;
})();

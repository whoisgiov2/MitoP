// === CONSTRUCTOR DE BANCOS DE PUNTOS DE HALLAZGO POR MAPA ===
(function () {
  'use strict';
  const Juego = window.Juego;

  Juego.datos.HALLAZGOS = [];
  Juego.datos.HALLAZGOS_POR_MAPA = {};

  function obtenerZonaDeTile(mapa, x, y) {
    if (!mapa || !Array.isArray(mapa.zonas) || mapa.zonas.length === 0) {
      if (mapa && mapa.esSubzona) {
        return mapa.id.includes('camara') ? 'camara' : 'cueva';
      }
      if (mapa && mapa.id === Juego.config.MAPA_INICIAL) {
        if (x < 9) return 'ala_oeste';
        if (x > 18) return 'ala_este';
        return 'plaza_central';
      }
      return 'general';
    }
    for (let i = 0; i < mapa.zonas.length; i++) {
      const z = mapa.zonas[i];
      const r = z.rect || z;
      if (typeof r.x !== 'number' || typeof r.w !== 'number') continue;
      if (x >= r.x && x < r.x + r.w && y >= r.y && y < r.y + r.h) {
        return z.id;
      }
    }
    // Si cae justo en el borde entre dos rectángulos, escoger la zona cuyo centro está más cerca
    let mejor = mapa.zonas[0].id;
    let mejorDist = Infinity;
    for (let i = 0; i < mapa.zonas.length; i++) {
      const z = mapa.zonas[i];
      const r = z.rect || z;
      if (typeof r.x !== 'number' || typeof r.w !== 'number') continue;
      const cx = r.x + r.w / 2;
      const cy = r.y + r.h / 2;
      const d = Math.abs(cx - x) + Math.abs(cy - y);
      if (d < mejorDist) {
        mejorDist = d;
        mejor = z.id;
      }
    }
    return mejor;
  }

  function registrarHallazgosMapa(mapaId, puntos) {
    if (!mapaId || !Array.isArray(puntos)) return;
    if (!Juego.datos.HALLAZGOS_POR_MAPA[mapaId]) {
      Juego.datos.HALLAZGOS_POR_MAPA[mapaId] = [];
    }
    for (let i = 0; i < puntos.length; i++) {
      const p = puntos[i];
      if (!p || !p.id || !p.posicion) continue;
      const normalizado = {
        id: p.id,
        mapa: p.mapa || mapaId,
        posicion: { x: p.posicion.x, y: p.posicion.y },
        zona: p.zona || 'general',
        tipo: p.tipo || 'a_la_vista',
        profundidad: Number.isInteger(p.profundidad) ? p.profundidad : 1,
        requisitos: Array.isArray(p.requisitos) ? p.requisitos : [],
        puzzleSlotId: p.puzzleSlotId || null,
        sitioId: p.sitioId || null,
        npcId: p.npcId || null,
        cultura: p.cultura || null
      };
      Juego.datos.HALLAZGOS.push(normalizado);
      Juego.datos.HALLAZGOS_POR_MAPA[mapaId].push(normalizado);
    }
  }

  Juego.datos.obtenerZonaDeTile = obtenerZonaDeTile;
  Juego.datos.registrarHallazgosMapa = registrarHallazgosMapa;
})();

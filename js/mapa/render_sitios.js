// === RENDER DE SITIOS DE INTERES, NPCS Y MASCARA DE LUZ EN CUEVAS ===
(function () {
  'use strict';
  const Juego = window.Juego;

  let luzCanvas = null;
  let luzCtx = null;

  function asegurarLuzCanvas(ancho, alto) {
    const w = Math.max(16, ancho || Juego.config.ANCHO_LOGICO);
    const h = Math.max(16, alto || Juego.config.ALTO_LOGICO);
    if (!luzCanvas || !luzCtx) {
      luzCanvas = document.createElement('canvas');
      luzCanvas.width = w;
      luzCanvas.height = h;
      luzCtx = luzCanvas.getContext('2d');
      return;
    }
    if (luzCanvas.width !== w || luzCanvas.height !== h) {
      luzCanvas.width = w;
      luzCanvas.height = h;
    }
  }

  function dibujarSitioEnMapa(ctx, sitio, px, py, tiempo, reducido) {
    const asp = sitio.aspecto || {};
    const colBase = asp.color || '#64748b';
    const colBorde = asp.borde || '#0f172a';
    const colIcono = asp.icono || '#facc15';
    const descubierto = Juego.mapa.esSitioDescubierto(sitio.id);
    const pulso = reducido ? 0 : Math.sin(tiempo * 3.4 + sitio.posicion.x) > 0.3 ? 1 : 0;

    ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
    ctx.fillRect(px + 2, py + 13, 12, 3);

    if (sitio.tipo === 'runa') {
      ctx.fillStyle = colBorde;
      ctx.fillRect(px + 4, py + 2, 8, 13);
      ctx.fillStyle = '#475569';
      ctx.fillRect(px + 5, py + 3, 6, 11);
      ctx.fillStyle = colBase;
      ctx.fillRect(px + 7, py + 5, 2, 6);
      ctx.fillRect(px + 6, py + 7, 4, 2);
      if (pulso && !reducido) {
        ctx.fillStyle = colIcono;
        ctx.fillRect(px + 7, py + 6, 2, 2);
      }
    } else if (sitio.tipo === 'vestigio') {
      ctx.fillStyle = colBorde;
      ctx.fillRect(px + 2, py + 4, 12, 11);
      ctx.fillStyle = colBase;
      ctx.fillRect(px + 3, py + 5, 10, 9);
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(px + 5, py + 7, 6, 1);
      ctx.fillRect(px + 5, py + 9, 4, 1);
      ctx.fillRect(px + 5, py + 11, 6, 1);
    } else if (sitio.tipo === 'cueva' || sitio.tipo === 'camara') {
      ctx.fillStyle = colBorde;
      ctx.fillRect(px + 1, py + 2, 14, 13);
      ctx.fillStyle = colBase;
      ctx.fillRect(px + 2, py + 3, 12, 12);
      ctx.fillStyle = '#05070e';
      ctx.fillRect(px + 4, py + 6, 8, 9);
      ctx.fillStyle = colIcono;
      ctx.fillRect(px + 2, py + 7 - pulso, 2, 2);
      ctx.fillRect(px + 12, py + 7 - pulso, 2, 2);
    } else if (sitio.tipo === 'monumento') {
      const resuelto = sitio.puzzleId && Juego.mapa.estaPuzzleResuelto(sitio.puzzleId);
      ctx.fillStyle = colBorde;
      ctx.fillRect(px + 2, py + 3, 12, 12);
      ctx.fillStyle = colBase;
      ctx.fillRect(px + 3, py + 4, 10, 10);
      ctx.fillStyle = resuelto ? '#4ade80' : colIcono;
      ctx.fillRect(px + 4, py + 6 - pulso, 2, 3);
      ctx.fillRect(px + 7, py + 5 - pulso, 2, 4);
      ctx.fillRect(px + 10, py + 6 - pulso, 2, 3);
    } else if (sitio.tipo === 'mirador') {
      ctx.fillStyle = colBorde;
      ctx.fillRect(px + 3, py + 4, 10, 11);
      ctx.fillStyle = '#78350f';
      ctx.fillRect(px + 4, py + 8, 8, 6);
      ctx.fillStyle = colBase;
      ctx.fillRect(px + 6, py + 3, 4, 5);
      ctx.fillStyle = colIcono;
      ctx.fillRect(px + 7, py + 4 - pulso, 2, 2);
    }

    if (!descubierto && !reducido && Math.sin(tiempo * 4 + sitio.posicion.y) > 0.65) {
      ctx.fillStyle = '#fef08a';
      ctx.fillRect(px + 13, py + 1, 2, 2);
    }
  }

  function dibujarSitiosYNpcsMapa(ctx, mapa, cam, tileSize, tiempo, reducido, vista) {
    const colsVis = vista ? vista.cols : Juego.config.MAPA_COLS;
    const filasVis = vista ? vista.filas : Juego.config.MAPA_FILAS;
    const offX = vista ? vista.offsetX || 0 : 0;
    const offY = vista ? vista.offsetY || 0 : 0;
    const sitios = Juego.mapa.obtenerSitiosEnMapa(mapa.id);
    for (let i = 0; i < sitios.length; i++) {
      const s = sitios[i];
      if (!s.posicion) continue;
      const vx = s.posicion.x - cam.x;
      const vy = s.posicion.y - cam.y;
      if (vx < 0 || vx >= colsVis || vy < 0 || vy >= filasVis) {
        continue;
      }
      dibujarSitioEnMapa(ctx, s, offX + vx * tileSize, offY + vy * tileSize, tiempo, reducido);
    }

    const npcs = Juego.mapa.obtenerNpcsEnMapa(mapa.id);
    for (let i = 0; i < npcs.length; i++) {
      const n = npcs[i];
      const pos = n.posicionActual;
      if (!pos) continue;
      const vx = pos.x - cam.x;
      const vy = pos.y - cam.y;
      if (vx < 0 || vx >= colsVis || vy < 0 || vy >= filasVis) {
        continue;
      }
      const px = offX + vx * tileSize;
      const py = offY + vy * tileSize;
      ctx.fillStyle = 'rgba(0, 0, 0, 0.36)';
      ctx.fillRect(px + 3, py + 13, 10, 3);
      const bob = !reducido && Math.sin(tiempo * 2.5 + i * 1.4) > 0.68 ? -1 : 0;
      if (n.sprite) {
        Juego.mapa.dibujarSprite(ctx, n.sprite, px, py + bob, 1);
      } else {
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(px + 4, py + 3 + bob, 8, 11);
      }
    }
  }

  function dibujarMascaraLuzCueva(ctx, mapa, cam, tileSize, tiempo, reducido, vista) {
    if (!mapa || !mapa.visionLimitada) return;
    const W = vista ? vista.anchoLogico : Juego.config.ANCHO_LOGICO;
    const H = vista ? vista.altoLogico : Juego.config.ALTO_LOGICO;
    const offX = vista ? vista.offsetX || 0 : 0;
    const offY = vista ? vista.offsetY || 0 : 0;
    asegurarLuzCanvas(W, H);

    const pj = Juego.nucleo.ANIM.personaje;
    const pCx = Math.round(offX + (pj.renderX - cam.x) * tileSize + tileSize / 2);
    const pCy = Math.round(offY + (pj.renderY - cam.y) * tileSize + tileSize / 2);

    let radio = mapa.radioLuzBase || 48;
    let radioExtra = 0;
    for (const mejId of Juego.estado.mejorasExploracion || []) {
      const mej = Juego.datos.MEJORAS_EXPLORACION && Juego.datos.MEJORAS_EXPLORACION[mejId];
      if (mej && mej.radioExtra) {
        radio += mej.radioExtra;
        radioExtra += mej.radioExtra;
      }
    }
    if (Juego.pasivas && typeof Juego.pasivas.modificador === 'function') {
      radio = Juego.pasivas.modificador('exploracion', 'radio_luz_cueva', radio, {
        extraAcumulado: radioExtra
      });
    }
    const osc = reducido ? 0 : Math.sin(tiempo * 5.2) * 2;
    const radioFinal = Math.max(28, radio + osc);

    luzCtx.save();
    luzCtx.setTransform(1, 0, 0, 1, 0, 0);
    luzCtx.globalAlpha = 1;
    luzCtx.globalCompositeOperation = 'source-over';
    luzCtx.clearRect(0, 0, W, H);
    luzCtx.fillStyle = 'rgba(3, 6, 14, 0.92)';
    luzCtx.fillRect(0, 0, W, H);

    luzCtx.globalCompositeOperation = 'destination-out';
    const perforarLuz = (cx, cy, rad) => {
      const grad = luzCtx.createRadialGradient(cx, cy, Math.max(4, rad * 0.25), cx, cy, rad);
      grad.addColorStop(0, 'rgba(0, 0, 0, 1)');
      grad.addColorStop(0.65, 'rgba(0, 0, 0, 0.78)');
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      luzCtx.fillStyle = grad;
      luzCtx.beginPath();
      luzCtx.arc(cx, cy, rad, 0, Math.PI * 2);
      luzCtx.fill();
    };

    perforarLuz(pCx, pCy, radioFinal);

    for (const dec of mapa.decoraciones || []) {
      if (dec.tipo === 'antorcha' || dec.tipo === 'brasero') {
        const ax = offX + (dec.x - cam.x) * tileSize + 8;
        const ay = offY + (dec.y - cam.y) * tileSize + 8;
        perforarLuz(ax, ay, 24 + (reducido ? 0 : Math.sin(tiempo * 6 + dec.x) * 1.5));
      }
    }

    for (const s of Juego.mapa.obtenerSitiosEnMapa(mapa.id)) {
      if (s.tipo === 'monumento' && s.puzzleId && Juego.mapa.estaPuzzleResuelto(s.puzzleId)) {
        const sx = offX + (s.posicion.x - cam.x) * tileSize + 8;
        const sy = offY + (s.posicion.y - cam.y) * tileSize + 8;
        perforarLuz(sx, sy, 32);
      }
    }

    luzCtx.restore();
    ctx.drawImage(luzCanvas, 0, 0);
  }

  Object.assign(Juego.mapa, {
    dibujarSitiosYNpcsMapa: dibujarSitiosYNpcsMapa,
    dibujarMascaraLuzCueva: dibujarMascaraLuzCueva
  });
})();

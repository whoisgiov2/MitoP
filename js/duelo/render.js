// === RENDER EN CANVAS DEL ESCENARIO DE DUELO ===
(function () {
  'use strict';
  const Juego = window.Juego;

  function asegurarBufferEscenarioDuelo() {
    if (Juego.duelo.FX.bufferCanvas && Juego.duelo.FX.bufferCtx) return;
    Juego.duelo.FX.bufferCanvas = document.createElement('canvas');
    Juego.duelo.FX.bufferCanvas.width = Juego.duelo.FX.ANCHO_LOGICO;
    Juego.duelo.FX.bufferCanvas.height = Juego.duelo.FX.ALTO_LOGICO;
    Juego.duelo.FX.bufferCtx = Juego.duelo.FX.bufferCanvas.getContext('2d');
    Juego.duelo.FX.bufferCtx.imageSmoothingEnabled = false;
  }

  function renderizarEscenarioDuelo() {
    if (!Juego.duelo.estadoDuelo || !Juego.duelo.estadoDuelo.activo) return;
    const canvas = document.getElementById('duelo-escenario-canvas');
    if (!canvas) return;
    const ctxOut = canvas.getContext('2d');
    if (!ctxOut) return;

    asegurarBufferEscenarioDuelo();
    const ctx = Juego.duelo.FX.bufferCtx;
    const W = Juego.duelo.FX.ANCHO_LOGICO;
    const H = Juego.duelo.FX.ALTO_LOGICO;
    const t = Juego.duelo.FX.tiempo;
    const red = Juego.nucleo.estaEfectosReducidos();

    const esJefe = Juego.duelo.estadoDuelo.modo === 'jefe';
    const jefeBase = esJefe ? Juego.mapa.obtenerJefePorId(Juego.duelo.estadoDuelo.jefe.id) : null;
    const tema =
      jefeBase && jefeBase.temaVisual
        ? jefeBase.temaVisual
        : { fondo: '#0f1624', suelo: '#1e293b', aura: '#38bdf8', auraSec: '#94a3b8' };

    // 1. Fondo y suelo temático
    ctx.fillStyle = tema.fondo;
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = tema.suelo;
    ctx.fillRect(0, 72, W, 32);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.fillRect(0, 72, W, 2);

    // Detalles sutiles de fondo cultural
    ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
    for (let i = 0; i < 6; i++) {
      ctx.fillRect(24 + i * 52, 18 + ((i * 7) % 14), 14, 52);
    }

    // 2. Jugador (izquierda)
    const pJ = Juego.duelo.FX.jugador;
    const repJ = red ? 0 : Math.round(Math.sin(t * 3.1) * 1);
    const jx = Math.round(52 + Math.sin(pJ.embestida * Math.PI) * 26 - pJ.retroceso * 6);
    const jy = Math.round(32 + repJ);

    ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
    ctx.fillRect(jx + 6, 79, 36, 6);

    for (const ef of Juego.duelo.estadoDuelo.jugador.efectos || []) {
      Juego.duelo.dibujarEfectoContinuoPorDatos(ctx, ef.tipo, jx + 24, jy + 24, 24, t);
    }
    Juego.mapa.dibujarPersonaje(ctx, jx, jy, 3, {
      voltearX: false,
      offsetPiernas: pJ.embestida > 0 ? 1 : 0,
      silueta: pJ.golpeBlanco > 0,
      colorSilueta: '#ffffff'
    });

    // 3. Rival o Jefe (derecha)
    const pR = Juego.duelo.FX.rival;
    const riv = esJefe ? Juego.duelo.estadoDuelo.jefe : Juego.duelo.estadoDuelo.enemigo;
    const esc = esJefe ? Math.max(0, riv.nivelEscalado || 0) : 0;
    const todosRotos = esJefe && riv.escudos.every((e) => !e.activo);
    const entradaOff = red ? 0 : Math.round(pR.entrada * 40);
    const respR = red
      ? 0
      : todosRotos
        ? Math.round(Math.sin(t * 9) * 1)
        : Math.round(Math.sin(t * 2.4) * 1);
    const temblorVuln =
      esJefe && todosRotos && !red && !Juego.duelo.estadoDuelo.terminado
        ? Math.round(Math.sin(t * 24))
        : 0;
    const arteJefeCanvas =
      esJefe && jefeBase && jefeBase.cartaJefeId && typeof Juego.ui.obtenerCanvasArte === 'function'
        ? pR.golpeBlanco > 0
          ? Juego.ui.obtenerCanvasArteBlanco(jefeBase.cartaJefeId)
          : Juego.ui.obtenerCanvasArte(jefeBase.cartaJefeId, false)
        : null;
    const spriteRival = esJefe
      ? jefeBase && jefeBase.sprite
      : Juego.datos.ENEMIGO_PRUEBA.sprite;
    const factorInt = esJefe ? (esc >= 4 ? 3 : 2) : 3;
    const anchoRival = arteJefeCanvas
      ? esc >= 3
        ? 54
        : 48
      : spriteRival && spriteRival.matriz
        ? spriteRival.matriz[0].length * factorInt
        : 48;
    const altoRival = arteJefeCanvas
      ? esc >= 3
        ? 72
        : 64
      : spriteRival && spriteRival.matriz
        ? spriteRival.matriz.length * factorInt
        : 48;
    const rx = Math.round(
      214 - Math.sin(pR.embestida * Math.PI) * 26 + pR.retroceso * 7 + entradaOff + temblorVuln
    );
    const ryBase = arteJefeCanvas ? 81 - altoRival : esJefe ? 14 : 32;
    const ry = Math.round(ryBase + respR + (todosRotos ? 4 : 0));
    const rCx = rx + Math.floor(anchoRival / 2);
    const rCy = ry + Math.floor(altoRival / 2);

    if (!(Juego.duelo.estadoDuelo.terminado && Juego.duelo.estadoDuelo.ganador === 'jugador')) {
      // Sombra
      ctx.fillStyle = 'rgba(0, 0, 0, 0.48)';
      ctx.fillRect(rCx - Math.floor(anchoRival * 0.4), 79, Math.floor(anchoRival * 0.8), 7);

      // Aura por nivelEscalado del jefe (más aura/detalles conforme sube)
      if (esJefe && esc > 0 && !todosRotos) {
        ctx.save();
        ctx.strokeStyle = esc >= 3 ? tema.auraSec : tema.aura;
        ctx.globalAlpha = Math.min(0.85, 0.25 + esc * 0.12);
        ctx.lineWidth = 1;
        for (let a = 0; a < Math.min(3, esc); a++) {
          const rPad = 3 + a * 3 + (red ? 0 : Math.round(Math.sin(t * 4 + a) * 1));
          ctx.strokeRect(
            rx - rPad,
            ry - rPad,
            anchoRival + rPad * 2,
            altoRival + rPad * 2
          );
        }
        ctx.restore();
      }

      for (const ef of (riv && riv.efectos) || []) {
        Juego.duelo.dibujarEfectoContinuoPorDatos(ctx, ef.tipo, rCx, rCy, Math.floor(anchoRival * 0.56), t);
      }

      if (arteJefeCanvas) {
        ctx.drawImage(arteJefeCanvas, rx, ry, anchoRival, altoRival);
      } else if (spriteRival) {
        Juego.mapa.dibujarSprite(ctx, spriteRival, rx, ry, factorInt, {
          silueta: pR.golpeBlanco > 0,
          colorSilueta: pR.golpeBlanco > 0 ? '#ffffff' : undefined
        });
      }

      // Corona extra si escalado >= 2 o estado vulnerable visual
      if (esJefe && esc >= 2 && !todosRotos) {
        ctx.fillStyle = tema.auraSec || '#facc15';
        ctx.fillRect(rCx - 6, Math.max(2, ry - 4), 12, 2);
      }
      if (esJefe && todosRotos) {
        ctx.fillStyle = 'rgba(250, 204, 21, 0.22)';
        ctx.fillRect(rx, ry, anchoRival, altoRival);
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(rCx - 24, Math.max(1, ry - 10), 48, 9);
        ctx.fillStyle = '#48bb78';
        ctx.font = 'bold 7px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('VULNERABLE', rCx, Math.max(8, ry - 3));
      }

      // Escudos / runas de debilidad orbitando al jefe
      if (esJefe && Array.isArray(riv.escudos)) {
        const totalEsc = riv.escudos.length;
        for (let i = 0; i < totalEsc; i++) {
          const escObj = riv.escudos[i];
          if (!escObj.activo) continue;
          const ang = (red ? 0 : t * 1.4) + (i * Math.PI * 2) / totalEsc;
          const ex = Math.round(rCx + Math.cos(ang) * (anchoRival * 0.65));
          const ey = Math.round(rCy + Math.sin(ang) * (altoRival * 0.45));
          ctx.fillStyle = '#0f172a';
          ctx.fillRect(ex - 4, ey - 5, 8, 10);
          ctx.fillStyle = '#facc15';
          ctx.fillRect(ex - 3, ey - 4, 6, 8);
          const elOrb =
            escObj.elementosCounter &&
            escObj.elementosCounter[0] &&
            Juego.datos.ELEMENTOS_POR_ID &&
            Juego.datos.ELEMENTOS_POR_ID[escObj.elementosCounter[0]];
          ctx.fillStyle = elOrb ? elOrb.color : '#38bdf8';
          ctx.fillRect(ex - 2, ey - 2, 4, 4);
        }
      }
    }

    // 4. Anillos y partículas de efectos
    if (!red) {
      for (let i = 0; i < Juego.duelo.FX.MAX_ANILLOS; i++) {
        const a = Juego.duelo.FX.anillos[i];
        if (!a.activo) continue;
        const prog = 1 - a.vida / a.vidaMax;
        const rad = Math.max(3, Math.round(a.radioMax * prog));
        ctx.save();
        ctx.globalAlpha = Math.max(0.1, (1 - prog) * 0.85);
        ctx.strokeStyle = a.color;
        ctx.strokeRect(Math.round(a.x - rad), Math.round(a.y - rad), rad * 2, rad * 2);
        ctx.restore();
      }
      for (let i = 0; i < Juego.duelo.FX.MAX_PARTICULAS; i++) {
        const p = Juego.duelo.FX.particulas[i];
        if (!p.activa) continue;
        const alpha = p.vidaMax > 0 ? Math.min(1, (p.vida / p.vidaMax) * 1.2) : 1;
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color;
        ctx.fillRect(Math.round(p.x), Math.round(p.y), p.tam, p.tam);
        ctx.restore();
      }
    }

    // 5. Volcar buffer lógico al canvas visible escalado limpio con sacudida
    ctxOut.imageSmoothingEnabled = false;
    ctxOut.clearRect(0, 0, canvas.width, canvas.height);
    const sx = red ? 0 : Juego.duelo.FX.sacudida.ox * 2;
    const sy = red ? 0 : Juego.duelo.FX.sacudida.oy * 2;
    ctxOut.drawImage(Juego.duelo.FX.bufferCanvas, sx, sy, canvas.width, canvas.height);
  }

  // --- Animación del mapa y loop principal ---

  Object.assign(Juego.duelo, {
    asegurarBufferEscenarioDuelo: asegurarBufferEscenarioDuelo,
    renderizarEscenarioDuelo: renderizarEscenarioDuelo
  });
})();

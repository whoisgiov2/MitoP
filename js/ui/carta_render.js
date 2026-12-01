// === RENDER UNIFICADO DE CARTAS Y ANIMACION HOLOGRAFICA ===
(function () {
  'use strict';
  const Juego = window.Juego;

  const tarjetasAnimadas = [];
  let ultimoFrameCartas = -1;

  function esCartaDeJefe(cartaId) {
    if (!Juego.datos.JEFES) return false;
    return Juego.datos.JEFES.some((j) => j.cartaJefeId === cartaId);
  }

  function ajustarTexto(ctx, texto, maxAncho) {
    const str = String(texto || '');
    if (ctx.measureText(str).width <= maxAncho) return str;
    let acortado = str;
    while (acortado.length > 1 && ctx.measureText(acortado + '…').width > maxAncho) {
      acortado = acortado.slice(0, -1);
    }
    return acortado + '…';
  }

  function dibujarMarcoCarta(ctx, w, h, rareza, esJefe, bloqueada, tiempo, reducido) {
    if (bloqueada) {
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 3;
      ctx.strokeRect(2.5, 2.5, w - 5, h - 5);
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 1;
      ctx.strokeRect(7.5, 7.5, w - 15, h - 15);
      return;
    }

    if (esJefe) {
      ctx.strokeStyle = '#991b1b';
      ctx.lineWidth = 4;
      ctx.strokeRect(2, 2, w - 4, h - 4);
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(5.5, 5.5, w - 11, h - 11);

      // Remaches y runas de jefe en esquinas
      const pulso = reducido ? 0.85 : 0.72 + Math.sin(tiempo * 3.2) * 0.25;
      ctx.save();
      ctx.globalAlpha = pulso;
      ctx.fillStyle = '#fde047';
      const esqs = [
        [2, 2],
        [w - 8, 2],
        [2, h - 8],
        [w - 8, h - 8]
      ];
      for (const [ex, ey] of esqs) {
        ctx.fillRect(ex, ey, 6, 6);
      }
      // Emblema superior de jefe
      ctx.fillStyle = '#f59e0b';
      ctx.fillRect(w / 2 - 14, 1, 28, 3);
      ctx.restore();
      return;
    }

    if (rareza === 'epica') {
      ctx.strokeStyle = '#ca8a04';
      ctx.lineWidth = 3.5;
      ctx.strokeRect(2.5, 2.5, w - 5, h - 5);
      ctx.strokeStyle = '#fef08a';
      ctx.lineWidth = 1;
      ctx.strokeRect(6.5, 6.5, w - 13, h - 13);

      // Reflejo holografico suave en el marco
      const fase = reducido ? 0.35 : (tiempo * 0.42) % 1.4;
      ctx.save();
      ctx.beginPath();
      ctx.rect(1, 1, w - 2, h - 2);
      ctx.clip();
      const diag = -60 + fase * (w + h + 40);
      const grad = ctx.createLinearGradient(diag, 0, diag + 56, h * 0.45);
      grad.addColorStop(0, 'rgba(255, 255, 255, 0)');
      grad.addColorStop(0.45, 'rgba(250, 204, 21, 0.26)');
      grad.addColorStop(0.55, 'rgba(125, 211, 252, 0.24)');
      grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
      ctx.restore();
      return;
    }

    if (rareza === 'rara') {
      ctx.strokeStyle = '#2563eb';
      ctx.lineWidth = 3;
      ctx.strokeRect(2.5, 2.5, w - 5, h - 5);
      ctx.strokeStyle = '#93c5fd';
      ctx.lineWidth = 1;
      ctx.strokeRect(6.5, 6.5, w - 13, h - 13);

      // Brillos en las 4 esquinas
      const alphaEsq = reducido ? 0.85 : 0.55 + Math.sin(tiempo * 3.4) * 0.35;
      ctx.save();
      ctx.globalAlpha = alphaEsq;
      ctx.fillStyle = '#e0f2fe';
      const esquinas = [
        [2, 2],
        [w - 7, 2],
        [2, h - 7],
        [w - 7, h - 7]
      ];
      for (const [ex, ey] of esquinas) {
        ctx.fillRect(ex, ey, 5, 5);
        ctx.fillStyle = '#facc15';
        ctx.fillRect(ex + 1, ey + 1, 3, 3);
        ctx.fillStyle = '#e0f2fe';
      }
      ctx.restore();
      return;
    }

    // Comun (simple)
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 3;
    ctx.strokeRect(2.5, 2.5, w - 5, h - 5);
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 1;
    ctx.strokeRect(6.5, 6.5, w - 13, h - 13);
  }

  function dibujarCarta(ctx, carta, x, y, escala = 1, opciones = {}) {
    if (!ctx || !carta) return;
    const W = Juego.ui.ANCHO_CARTA;
    const H = Juego.ui.ALTO_CARTA;
    const reducido =
      opciones.reducido !== undefined
        ? Boolean(opciones.reducido)
        : typeof Juego.nucleo.estaEfectosReducidos === 'function' &&
          Juego.nucleo.estaEfectosReducidos();
    const tiempo =
      typeof opciones.tiempo === 'number'
        ? opciones.tiempo
        : Juego.nucleo.ANIM && Juego.nucleo.ANIM.reloj
          ? Juego.nucleo.ANIM.reloj.tiempo
          : 0;

    ctx.save();
    ctx.translate(x, y);
    ctx.scale(escala, escala);
    ctx.imageSmoothingEnabled = false;

    if (opciones.reverso) {
      ctx.drawImage(Juego.ui.obtenerCanvasReverso(), 0, 0);
      ctx.restore();
      return;
    }

    const bloqueada = Boolean(opciones.bloqueada);
    const rareza = opciones.rarezaOverride || carta.rareza || 'comun';
    const esJefe =
      opciones.esJefe !== undefined
        ? Boolean(opciones.esJefe)
        : opciones.rarezaOverride === 'jefe' || esCartaDeJefe(carta.id);

    // 1. Fondo cultural pre-renderizado
    const fondo = Juego.ui.obtenerCanvasFondoCultura(carta.cultura);
    ctx.drawImage(fondo, 0, 0);
    if (bloqueada) {
      ctx.fillStyle = 'rgba(7, 10, 18, 0.56)';
      ctx.fillRect(8, 8, W - 16, H - 16);
    }

    // 2. Marco por rareza o jefe
    dibujarMarcoCarta(ctx, W, H, rareza, esJefe, bloqueada, tiempo, reducido);

    // 3. Cabecera: icono origen + nombre + costo
    ctx.fillStyle = 'rgba(9, 13, 24, 0.86)';
    ctx.fillRect(10, 10, W - 20, 16);

    if (!bloqueada) {
      Juego.ui.dibujarIconoOrigen(ctx, carta.origen || 'mito', 13, 14);
    } else {
      Juego.ui.dibujarIconoMiniStat(ctx, 'candado', 13, 14);
    }

    const stats =
      opciones.statsOverride ||
      (Juego.duelo && typeof Juego.duelo.calcularStatsCarta === 'function'
        ? Juego.duelo.calcularStatsCarta(carta)
        : {
            nivel: carta.nivel || 1,
            ataque: carta.ataque || 0,
            defensa: carta.defensa || 0,
            vida: carta.vida || 0,
            costo: carta.costo || 1,
            habilidad: carta.habilidad
          });

    ctx.font = 'bold 10px monospace';
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    ctx.fillStyle = bloqueada ? '#64748b' : esJefe ? '#fde047' : '#f8fafc';
    const nomMostrar = bloqueada ? '???' : carta.nombre;
    ctx.fillText(ajustarTexto(ctx, nomMostrar, 98), 23, 18);

    // Gema de costo
    ctx.fillStyle = bloqueada ? '#1e293b' : '#1d4ed8';
    ctx.fillRect(132, 11, 16, 14);
    ctx.strokeStyle = bloqueada ? '#475569' : '#93c5fd';
    ctx.lineWidth = 1;
    ctx.strokeRect(132.5, 11.5, 15, 13);
    ctx.fillStyle = bloqueada ? '#64748b' : '#ffffff';
    ctx.textAlign = 'center';
    ctx.font = 'bold 9px monospace';
    ctx.fillText(bloqueada ? '?' : String(stats.costo), 140, 18);

    // 4. Ventana de ilustracion 48x64 escalada 2x (96x128) desde cache
    ctx.strokeStyle = bloqueada ? '#334155' : esJefe ? '#f59e0b' : '#475569';
    ctx.lineWidth = 1;
    ctx.strokeRect(13.5, 27.5, 133, 133);

    const artCanvas = Juego.ui.obtenerCanvasArte(carta.id, bloqueada);
    ctx.drawImage(artCanvas, 32, 30, 96, 128);

    // Icono(s) de elemento en esquina superior izquierda de la ventana de arte
    if (!bloqueada && Juego.datos && typeof Juego.datos.dibujarIconoElementoCanvas === 'function') {
      const elsCarta =
        typeof Juego.datos.obtenerElementosCarta === 'function'
          ? Juego.datos.obtenerElementosCarta(carta)
          : carta.elementos || (carta.elemento ? [carta.elemento] : []);
      elsCarta.slice(0, 2).forEach((elId, idxEl) => {
        const ex = 16 + idxEl * 13;
        const ey = 30;
        ctx.fillStyle = 'rgba(8, 12, 22, 0.88)';
        ctx.fillRect(ex, ey, 11, 11);
        const elInfo = Juego.datos.ELEMENTOS_POR_ID && Juego.datos.ELEMENTOS_POR_ID[elId];
        ctx.strokeStyle = elInfo ? elInfo.color : '#64748b';
        ctx.lineWidth = 1;
        ctx.strokeRect(ex + 0.5, ey + 0.5, 10, 10);
        Juego.datos.dibujarIconoElementoCanvas(ctx, elId, ex + 1.5, ey + 1.5, 8);
      });
    }

    // Holografia suave sobre la ventana en epicas
    if (!bloqueada && rareza === 'epica' && !reducido) {
      const banda = -50 + ((tiempo * 52) % 210);
      ctx.save();
      ctx.beginPath();
      ctx.rect(14, 28, 132, 132);
      ctx.clip();
      const gH = ctx.createLinearGradient(14 + banda, 28, 44 + banda, 160);
      gH.addColorStop(0, 'rgba(255, 255, 255, 0)');
      gH.addColorStop(0.5, 'rgba(253, 224, 71, 0.13)');
      gH.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = gH;
      ctx.fillRect(14, 28, 132, 132);
      ctx.restore();
    }

    // Nivel inferior-izquierda
    ctx.fillStyle = 'rgba(8, 12, 22, 0.88)';
    ctx.fillRect(16, 143, 34, 14);
    ctx.strokeStyle = bloqueada ? '#334155' : '#eab308';
    ctx.strokeRect(16.5, 143.5, 33, 13);
    ctx.fillStyle = bloqueada ? '#64748b' : '#fde047';
    ctx.font = 'bold 8px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(bloqueada ? 'Nv.?' : 'Nv.' + stats.nivel, 33, 150);

    // Mini icono del item desbloqueable inferior-derecha
    ctx.fillStyle = 'rgba(8, 12, 22, 0.88)';
    ctx.fillRect(124, 139, 20, 20);
    ctx.strokeStyle = bloqueada ? '#334155' : '#64748b';
    ctx.strokeRect(124.5, 139.5, 19, 19);
    const itemRef = carta.itemDesbloqueable;
    const itemCanvas = !bloqueada && itemRef ? Juego.ui.obtenerCanvasItemMini(itemRef) : null;
    if (itemCanvas) {
      ctx.drawImage(itemCanvas, 126, 141, 16, 16);
    } else {
      Juego.ui.dibujarIconoMiniStat(ctx, 'candado', 130, 145);
    }

    // 5. Banda de cultura y origen
    ctx.fillStyle = 'rgba(10, 15, 28, 0.9)';
    ctx.fillRect(12, 163, 136, 15);
    ctx.fillStyle = bloqueada ? '#64748b' : esJefe ? '#fca5a5' : '#93c5fd';
    ctx.font = '8px monospace';
    ctx.textAlign = 'center';
    const subTxt = esJefe
      ? 'JEFE · ' + (carta.cultura || '')
      : (carta.cultura || '') + ' · ' + (carta.origen || 'mito');
    ctx.fillText(ajustarTexto(ctx, subTxt, 132), W / 2, 171);

    // 6. Stats con iconos dibujados en codigo
    ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
    ctx.fillRect(12, 181, 136, 20);
    ctx.strokeStyle = '#1e293b';
    ctx.strokeRect(12.5, 181.5, 135, 19);

    const cols = [
      ['atq', bloqueada ? '?' : stats.ataque, 18, '#fca5a5'],
      ['def', bloqueada ? '?' : stats.defensa, 63, '#93c5fd'],
      ['vida', bloqueada ? '?' : stats.vida, 108, '#86efac']
    ];
    ctx.textAlign = 'left';
    ctx.font = 'bold 9px monospace';
    for (const [ico, val, cx, col] of cols) {
      Juego.ui.dibujarIconoMiniStat(ctx, ico, cx, 188);
      ctx.fillStyle = bloqueada ? '#64748b' : col;
      ctx.fillText(String(val), cx + 9, 192);
    }

    // 7. Habilidad
    ctx.fillStyle = 'rgba(8, 12, 22, 0.9)';
    ctx.fillRect(12, 204, 136, 18);
    Juego.ui.dibujarIconoMiniStat(ctx, 'hab', 16, 209);
    ctx.font = '8px monospace';
    ctx.fillStyle = bloqueada ? '#64748b' : '#fef08a';
    const habTexto = bloqueada
      ? 'Habilidad oculta'
      : Juego.duelo && typeof Juego.duelo.formatearHabilidad === 'function'
        ? Juego.duelo.formatearHabilidad(stats.habilidad)
        : '';
    ctx.fillText(ajustarTexto(ctx, habTexto, 118), 26, 213);

    ctx.restore();
  }

  function crearCanvasCarta(carta, escala = 1, opciones = {}) {
    const W = Juego.ui.ANCHO_CARTA;
    const H = Juego.ui.ALTO_CARTA;
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(W * escala));
    canvas.height = Math.max(1, Math.round(H * escala));
    canvas.className = 'carta-canvas';
    canvas.style.imageRendering = 'pixelated';

    const ctx = canvas.getContext('2d');
    if (ctx) {
      dibujarCarta(ctx, carta, 0, 0, escala, opciones);
    }

    const rar = opciones.rarezaOverride || (carta && carta.rareza) || 'comun';
    const animable =
      !opciones.reverso &&
      !opciones.bloqueada &&
      (rar === 'epica' || rar === 'rara' || opciones.esJefe || (carta && esCartaDeJefe(carta.id)));

    if (animable) {
      tarjetasAnimadas.push({
        canvas: canvas,
        carta: carta,
        escala: escala,
        opciones: { ...opciones }
      });
    }
    return canvas;
  }

  function actualizarCartasAnimadas(tiempo) {
    if (
      typeof Juego.nucleo.estaEfectosReducidos === 'function' &&
      Juego.nucleo.estaEfectosReducidos()
    ) {
      return;
    }
    if (Math.abs(tiempo - ultimoFrameCartas) < 0.05) return;
    ultimoFrameCartas = tiempo;

    for (let i = tarjetasAnimadas.length - 1; i >= 0; i--) {
      const item = tarjetasAnimadas[i];
      if (!item.canvas || !item.canvas.isConnected) {
        tarjetasAnimadas.splice(i, 1);
        continue;
      }
      const ctx = item.canvas.getContext('2d');
      if (!ctx) continue;
      ctx.clearRect(0, 0, item.canvas.width, item.canvas.height);
      dibujarCarta(ctx, item.carta, 0, 0, item.escala, {
        ...item.opciones,
        tiempo: tiempo,
        reducido: false
      });
    }
  }

  Object.assign(Juego.ui, {
    esCartaDeJefe: esCartaDeJefe,
    dibujarCarta: dibujarCarta,
    crearCanvasCarta: crearCanvasCarta,
    actualizarCartasAnimadas: actualizarCartasAnimadas
  });
})();

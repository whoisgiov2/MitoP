// === RENDER PRINCIPAL DE MAPA, PANTALLA COMPLETA, CAMARA E INSTRUMENTACION ===
(function () {
  'use strict';
  const Juego = window.Juego;

  let canvasPrincipal = null;
  let ctxPrincipal = null;
  let bufferCanvas = null;
  let bufferCtx = null;

  const vistaActual = {
    camX: 0,
    camY: 0,
    cols: Juego.config.MAPA_COLS,
    filas: Juego.config.MAPA_FILAS,
    escala: 2,
    anchoLogico: Juego.config.ANCHO_LOGICO,
    altoLogico: Juego.config.ALTO_LOGICO,
    offsetX: 0,
    offsetY: 0
  };

  const diagRender = {
    debugActivo: false,
    capasDibujadas: [],
    tilesVisibles: 0,
    tilesTotales: 0,
    decEstaticasTotal: 0,
    decAnimadasVisibles: 0,
    cacheVersion: 0,
    cacheMapaId: null,
    escala: 2,
    anchoLogico: Juego.config.ANCHO_LOGICO,
    altoLogico: Juego.config.ALTO_LOGICO,
    canvasAncho: 0,
    canvasAlto: 0,
    fps: 60,
    particulasActivas: 0,
    imageSmoothingEnabled: false,
    globalAlpha: 1,
    globalCompositeOperation: 'source-over',
    ultimoFrameMs: 0
  };

  const _interaccionScratch = { activa: false, x: 0, y: 0, texto: '' };
  const _pjOptsScratch = { voltearX: false, offsetPiernas: 0 };
  const _jefesVisiblesScratch = [];
  for (let i = 0; i < 8; i++) {
    _jefesVisiblesScratch.push({ jefe: null, vx: 0, vy: 0 });
  }

  function restablecerEstadoContexto(ctx) {
    if (!ctx) return;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
    if ('filter' in ctx) ctx.filter = 'none';
    ctx.imageSmoothingEnabled = false;
  }

  function calcularMayorEscalaEntera(vw, vh) {
    const maxEsc = Math.max(1, Juego.config.ESCALA_MAXIMA || 3);
    // Buscamos la mayor escala entera que mantenga al menos 16x12 tiles visibles y nitidez pixel art
    for (let e = maxEsc; e >= 1; e--) {
      if (vw / e >= 240 && vh / e >= 180) {
        return e;
      }
    }
    return 1;
  }

  function actualizarEscalaCanvas(tamManualOpcional) {
    if (!canvasPrincipal || !ctxPrincipal || !bufferCanvas) return;

    const ts = Juego.config.TILE_SIZE;
    const zonaJuego = document.getElementById('contenedor-canvas') || document.getElementById('zona-juego');
    const vw =
      (tamManualOpcional && tamManualOpcional.ancho) ||
      (typeof window !== 'undefined' ? window.innerWidth : 0) ||
      (zonaJuego ? zonaJuego.clientWidth : Juego.config.ANCHO_LOGICO * 2);
    const vh =
      (tamManualOpcional && tamManualOpcional.alto) ||
      (typeof window !== 'undefined' ? window.innerHeight : 0) ||
      Juego.config.ALTO_LOGICO * 2;

    const escala = calcularMayorEscalaEntera(vw, vh);
    const anchoLog = Math.max(ts * 10, Math.ceil(vw / escala));
    const altoLog = Math.max(ts * 8, Math.ceil(vh / escala));
    const cols = Math.ceil(anchoLog / ts);
    const filas = Math.ceil(altoLog / ts);

    vistaActual.escala = escala;
    vistaActual.anchoLogico = anchoLog;
    vistaActual.altoLogico = altoLog;
    vistaActual.cols = cols;
    vistaActual.filas = filas;

    if (bufferCanvas.width !== anchoLog || bufferCanvas.height !== altoLog) {
      bufferCanvas.width = anchoLog;
      bufferCanvas.height = altoLog;
    }
    restablecerEstadoContexto(bufferCtx);

    const anchoPx = anchoLog * escala;
    const altoPx = altoLog * escala;
    if (canvasPrincipal.width !== anchoPx || canvasPrincipal.height !== altoPx) {
      canvasPrincipal.width = anchoPx;
      canvasPrincipal.height = altoPx;
    }
    canvasPrincipal.style.width = anchoPx + 'px';
    canvasPrincipal.style.height = altoPx + 'px';
    restablecerEstadoContexto(ctxPrincipal);

    diagRender.escala = escala;
    diagRender.anchoLogico = anchoLog;
    diagRender.altoLogico = altoLog;
    diagRender.canvasAncho = anchoPx;
    diagRender.canvasAlto = altoPx;
  }

  function inicializarRender(canvasCustomOpcional) {
    canvasPrincipal = canvasCustomOpcional || document.getElementById('juego-canvas');
    if (!canvasPrincipal) return;
    ctxPrincipal = canvasPrincipal.getContext('2d');

    bufferCanvas = document.createElement('canvas');
    bufferCanvas.width = Juego.config.ANCHO_LOGICO;
    bufferCanvas.height = Juego.config.ALTO_LOGICO;
    bufferCtx = bufferCanvas.getContext('2d');
    restablecerEstadoContexto(bufferCtx);

    actualizarEscalaCanvas();
    if (!canvasCustomOpcional && typeof window !== 'undefined') {
      window.addEventListener('resize', () => {
        actualizarEscalaCanvas();
        if (Juego.ui && typeof Juego.ui.alRedimensionarHUD === 'function') {
          Juego.ui.alRedimensionarHUD();
        }
        renderizar();
      });
      window.addEventListener('orientationchange', () => {
        setTimeout(() => {
          actualizarEscalaCanvas();
          if (Juego.ui && typeof Juego.ui.alRedimensionarHUD === 'function') {
            Juego.ui.alRedimensionarHUD();
          }
          renderizar();
        }, 60);
      });
    }
  }

  function calcularCamara(mapa, destino) {
    const out = destino || vistaActual;
    const ts = Juego.config.TILE_SIZE;
    if (!mapa) {
      out.camX = 0;
      out.camY = 0;
      out.x = 0;
      out.y = 0;
      out.offsetX = 0;
      out.offsetY = 0;
      return out;
    }

    const colsVista = vistaActual.cols || Juego.config.MAPA_COLS;
    const filasVista = vistaActual.filas || Juego.config.MAPA_FILAS;
    const mapaPxW = mapa.ancho * ts;
    const mapaPxH = mapa.alto * ts;

    if (mapaPxW <= vistaActual.anchoLogico) {
      out.camX = 0;
      out.offsetX = Math.floor((vistaActual.anchoLogico - mapaPxW) / 2);
    } else {
      const maxX = Math.max(0, mapa.ancho - Math.floor(vistaActual.anchoLogico / ts));
      out.camX = Math.max(
        0,
        Math.min(maxX, Juego.estado.jugador.x - Math.floor(colsVista / 2))
      );
      out.offsetX = 0;
    }

    if (mapaPxH <= vistaActual.altoLogico) {
      out.camY = 0;
      out.offsetY = Math.floor((vistaActual.altoLogico - mapaPxH) / 2);
    } else {
      const maxY = Math.max(0, mapa.alto - Math.floor(vistaActual.altoLogico / ts));
      out.camY = Math.max(
        0,
        Math.min(maxY, Juego.estado.jugador.y - Math.floor(filasVista / 2))
      );
      out.offsetY = 0;
    }

    out.x = out.camX;
    out.y = out.camY;
    return out;
  }

  function buscarInteractuableCercano(out) {
    out.activa = false;
    const px = Juego.estado.jugador.x;
    const py = Juego.estado.jugador.y;
    const dx = Juego.estado.direccion.dx;
    const dy = Juego.estado.direccion.dy;

    for (let paso = 0; paso < 5; paso++) {
      let tx = px;
      let ty = py;
      if (paso === 0) { tx = px + dx; ty = py + dy; }
      else if (paso === 1) { tx = px; ty = py - 1; }
      else if (paso === 2) { tx = px; ty = py + 1; }
      else if (paso === 3) { tx = px - 1; ty = py; }
      else { tx = px + 1; ty = py; }

      if (typeof Juego.mapa.obtenerNpcEnTile === 'function') {
        const npc = Juego.mapa.obtenerNpcEnTile(tx, ty);
        if (npc) {
          out.activa = true;
          out.x = tx;
          out.y = ty;
          out.texto = 'Hablar: ' + npc.nombre + ' [E]';
          return out;
        }
      }

      if (typeof Juego.mapa.obtenerSitioEnTile === 'function') {
        const sitio = Juego.mapa.obtenerSitioEnTile(tx, ty);
        if (sitio) {
          out.activa = true;
          out.x = tx;
          out.y = ty;
          out.texto = (sitio.interaccion && sitio.interaccion.etiqueta) || sitio.nombre + ' [E]';
          return out;
        }
      }

      const muro = Juego.mapa.obtenerObjetoEnTile(tx, ty, 'muro_secreto');
      if (muro && !Juego.mapa.esSecretoDescubierto(muro.id)) {
        out.activa = true;
        out.x = tx;
        out.y = ty;
        out.texto = 'Examinar [E]';
        return out;
      }
      const puerta = Juego.mapa.obtenerObjetoEnTile(tx, ty, 'puerta_condicional');
      if (puerta && !Juego.mapa.esAtajoDescubierto(puerta.id)) {
        out.activa = true;
        out.x = tx;
        out.y = ty;
        out.texto = Juego.mapa.cumpleCondicion(puerta.condicion) ? 'Abrir [E]' : 'Cerrado [E]';
        return out;
      }

      if (typeof Juego.mapa.obtenerHallazgoInteractuableEnTile === 'function') {
        const hall = Juego.mapa.obtenerHallazgoInteractuableEnTile(tx, ty);
        if (hall) {
          out.activa = true;
          out.x = tx;
          out.y = ty;
          out.texto =
            hall.tipo === 'hallazgo_cofre'
              ? 'Abrir cofre [E]'
              : hall.tipo === 'hallazgo_excavacion'
                ? 'Excavar [E]'
                : 'Examinar [E]';
          return out;
        }
      }
    }

    if (typeof Juego.mapa.obtenerHallazgoInteractuableEnTile === 'function') {
      const hallPies = Juego.mapa.obtenerHallazgoInteractuableEnTile(px, py);
      if (hallPies) {
        out.activa = true;
        out.x = px;
        out.y = py;
        out.texto =
          hallPies.tipo === 'hallazgo_cofre'
            ? 'Abrir cofre [E]'
            : hallPies.tipo === 'hallazgo_excavacion'
              ? 'Excavar [E]'
              : 'Examinar [E]';
        return out;
      }
    }
    return out;
  }

  function renderizar() {
    if (!ctxPrincipal || !bufferCtx) return;

    const mapa = Juego.mapa.obtenerMapaActual();
    if (!mapa) return;

    const ahoraMs = typeof performance !== 'undefined' && performance.now ? performance.now() : Date.now();
    if (diagRender.ultimoFrameMs > 0) {
      const dtMs = Math.max(1, ahoraMs - diagRender.ultimoFrameMs);
      const fpsInst = Math.min(120, 1000 / dtMs);
      diagRender.fps = Math.round(diagRender.fps * 0.85 + fpsInst * 0.15);
    }
    diagRender.ultimoFrameMs = ahoraMs;

    const tileSize = Juego.config.TILE_SIZE;
    const vista = calcularCamara(mapa, vistaActual);
    const tema = mapa.tema || {};
    const tiempo = Juego.nucleo.ANIM.reloj.tiempo;
    const reducido = Juego.nucleo.estaEfectosReducidos();

    // Restablecer estado explícito del contexto antes de cada fotograma
    restablecerEstadoContexto(bufferCtx);
    restablecerEstadoContexto(ctxPrincipal);

    const capas = [];
    // 1. Fondo temático limpio (útil cuando el mapa es menor que la vista)
    bufferCtx.fillStyle = tema.fondoExterior || tema.muro || '#090c14';
    bufferCtx.fillRect(0, 0, vista.anchoLogico, vista.altoLogico);
    capas.push('fondo');

    // 2. Capa estática de terreno (solo suelo, pasto, agua, muros base)
    const okTerreno =
      typeof Juego.mapa.dibujarCapaTerrenoVisible === 'function' &&
      Juego.mapa.dibujarCapaTerrenoVisible(bufferCtx, mapa, vista);
    if (okTerreno) {
      capas.push('terreno_cache');
    } else {
      for (let vy = 0; vy < vista.filas; vy++) {
        const my = vista.camY + vy;
        if (my >= mapa.alto) break;
        for (let vx = 0; vx < vista.cols; vx++) {
          const mx = vista.camX + vx;
          if (mx >= mapa.ancho) break;
          const tipoTile = Juego.mapa.obtenerTile(mx, my);
          Juego.mapa.dibujarTileVivo(
            bufferCtx,
            mapa,
            tipoTile === null ? Juego.config.TILES.MURO : tipoTile,
            mx,
            my,
            vista.offsetX + vx * tileSize,
            vista.offsetY + vy * tileSize,
            tileSize,
            tiempo,
            reducido
          );
        }
      }
      capas.push('terreno_directo');
    }

    // 3. Animaciones sutiles de agua y pasto SIEMPRE antes de la capa de decoración estática
    if (okTerreno && typeof Juego.mapa.dibujarAnimacionesTilesVisible === 'function') {
      const animCnt = Juego.mapa.dibujarAnimacionesTilesVisible(bufferCtx, mapa, vista, tiempo, reducido);
      if (animCnt > 0) capas.push('tiles_animados');
    }

    // 4. Capa estática separada de decoraciones (nunca se sobrescribe ni aplana por animaciones del suelo)
    if (
      okTerreno &&
      typeof Juego.mapa.dibujarCapaDecoracionEstaticaVisible === 'function' &&
      Juego.mapa.dibujarCapaDecoracionEstaticaVisible(bufferCtx, mapa, vista)
    ) {
      capas.push('decoracion_estatica_cache');
    }

    // 5. Decoraciones animadas visibles (o todas si no hubo caché)
    let decAnimVis = 0;
    const decoraciones = mapa.decoraciones;
    if (Array.isArray(decoraciones)) {
      for (let i = 0; i < decoraciones.length; i++) {
        const dec = decoraciones[i];
        if (okTerreno && typeof Juego.mapa.esDecoracionAnimada === 'function' && !Juego.mapa.esDecoracionAnimada(dec.tipo)) {
          continue;
        }
        const vx = dec.x - vista.camX;
        const vy = dec.y - vista.camY;
        if (vx < 0 || vx >= vista.cols || vy < 0 || vy >= vista.filas) {
          continue;
        }
        Juego.mapa.dibujarDecoracionMapa(
          bufferCtx,
          dec,
          vista.offsetX + vx * tileSize,
          vista.offsetY + vy * tileSize,
          mapa,
          tiempo,
          reducido
        );
        decAnimVis++;
      }
    }
    capas.push('decoracion_animada');

    // 5.5 y 5.8 Capas dinámicas atmosféricas sobre terreno/decoración (nubes en sombra y niebla ambiental)
    if (Juego.mapa.atmosfera) {
      if (typeof Juego.mapa.atmosfera.dibujarSombrasNubes === 'function' &&
          Juego.mapa.atmosfera.dibujarSombrasNubes(bufferCtx, mapa, vista, reducido)) {
        capas.push('sombras_nubes');
      }
      if (typeof Juego.mapa.atmosfera.dibujarNiebla === 'function' &&
          Juego.mapa.atmosfera.dibujarNiebla(bufferCtx, mapa, vista, reducido)) {
        capas.push('niebla_fondo');
      }
      restablecerEstadoContexto(bufferCtx);
    }

    // 6. Conexiones entre mapas
    const conexiones = mapa.conexiones;
    if (Array.isArray(conexiones)) {
      for (let i = 0; i < conexiones.length; i++) {
        const con = conexiones[i];
        const vx = con.x - vista.camX;
        const vy = con.y - vista.camY;
        if (vx < 0 || vx >= vista.cols || vy < 0 || vy >= vista.filas) {
          continue;
        }
        const px = vista.offsetX + vx * tileSize;
        const py = vista.offsetY + vy * tileSize;
        const pulsoPortal = reducido ? 0 : Math.floor(tiempo * 3) % 2;
        bufferCtx.fillStyle = tema.portal || '#a855f7';
        if (con.tipo === 'borde') {
          bufferCtx.fillRect(px + 2, py + 2, 12, 12);
          bufferCtx.fillStyle = '#ffffff';
          bufferCtx.fillRect(px + 6 - pulsoPortal, py + 6 - pulsoPortal, 4 + pulsoPortal * 2, 4 + pulsoPortal * 2);
        } else {
          bufferCtx.fillRect(px + 1, py + 1, 14, 14);
          bufferCtx.fillStyle = '#0f172a';
          bufferCtx.fillRect(px + 4, py + 4, 8, 8);
          bufferCtx.fillStyle = '#facc15';
          bufferCtx.fillRect(px + 6 - pulsoPortal, py + 6 - pulsoPortal, 4 + pulsoPortal * 2, 4 + pulsoPortal * 2);
        }
      }
      capas.push('conexiones');
    }

    // 7. Objetos interactivos, secretos, puertas, atajos, cartas, hallazgos y jefes
    let jefesVisiblesCount = 0;
    const objetos = mapa.objetos;
    if (Array.isArray(objetos)) {
      for (let i = 0; i < objetos.length; i++) {
        const obj = objetos[i];
        const vx = obj.x - vista.camX;
        const vy = obj.y - vista.camY;
        if (vx < 0 || vx >= vista.cols || vy < 0 || vy >= vista.filas) {
          continue;
        }
        const px = vista.offsetX + vx * tileSize;
        const py = vista.offsetY + vy * tileSize;

        if (obj.tipo === 'muro_secreto') {
          if (Juego.mapa.esSecretoDescubierto(obj.id)) {
            const progAp = Juego.nucleo.obtenerProgresoApertura(obj.id);
            bufferCtx.fillStyle = tema.suelo || '#c4a876';
            bufferCtx.fillRect(px, py, tileSize, tileSize);
            bufferCtx.fillStyle = tema.muroSecretoGrieta || '#cbd5e1';
            if (progAp < 1) {
              const desp = Math.floor(progAp * 5);
              bufferCtx.fillRect(px + 2, py + 2 + desp, 4, 4);
              bufferCtx.fillRect(px + 10, py + 8 + desp, 4, 4);
            } else {
              bufferCtx.fillRect(px + 2, py + 2, 2, 2);
              bufferCtx.fillRect(px + 12, py + 12, 2, 2);
            }
          } else {
            bufferCtx.fillStyle = tema.muroSecretoGrieta || '#cbd5e1';
            bufferCtx.fillRect(px + 4, py + 2, 2, 4);
            bufferCtx.fillRect(px + 6, py + 6, 2, 4);
            bufferCtx.fillRect(px + 8, py + 10, 2, 4);
            if (!reducido && Math.sin(tiempo * 3.2 + obj.x) > 0.72) {
              bufferCtx.fillStyle = '#fef08a';
              bufferCtx.fillRect(px + 6, py + 7, 2, 2);
            }
          }
        } else if (obj.tipo === 'puerta_condicional') {
          if (!Juego.mapa.esAtajoDescubierto(obj.id)) {
            bufferCtx.fillStyle = '#1e293b';
            bufferCtx.fillRect(px + 1, py + 1, 14, 14);
            bufferCtx.fillStyle = tema.puerta || '#f59e0b';
            bufferCtx.fillRect(px + 3, py + 2, 10, 12);
            bufferCtx.fillStyle = '#0f172a';
            bufferCtx.fillRect(px + 7, py + 6, 2, 4);
          } else {
            const progPta = Juego.nucleo.obtenerProgresoApertura(obj.id);
            bufferCtx.fillStyle = tema.puerta || '#f59e0b';
            if (progPta < 1) {
              const anchoHoja = Math.max(2, Math.round(5 * (1 - progPta)));
              bufferCtx.fillRect(px + 1, py + 1, anchoHoja, 14);
              bufferCtx.fillRect(px + 15 - anchoHoja, py + 1, anchoHoja, 14);
            } else {
              bufferCtx.fillRect(px + 1, py + 1, 2, 14);
              bufferCtx.fillRect(px + 13, py + 1, 2, 14);
            }
          }
        } else if (obj.tipo === 'atajo') {
          const pulsoAtj = reducido ? 0 : Math.floor(tiempo * 4) % 2;
          bufferCtx.fillStyle = '#0f172a';
          bufferCtx.fillRect(px + 2, py + 2, 12, 12);
          bufferCtx.fillStyle = tema.atajo || '#38bdf8';
          bufferCtx.fillRect(px + 4 - pulsoAtj, py + 4 - pulsoAtj, 8 + pulsoAtj * 2, 8 + pulsoAtj * 2);
          bufferCtx.fillStyle = '#ffffff';
          bufferCtx.fillRect(px + 7, py + 7, 2, 2);
        } else if (obj.tipo === 'carta') {
          if (Juego.estado.cartasObtenidas.includes(obj.cartaId)) continue;
          const cartaInfo = Juego.mapa.obtenerCartaPorId(obj.cartaId);
          const rareza = cartaInfo ? cartaInfo.rareza : 'comun';
          const colorBrillo = Juego.config.COLORES_RAREZA[rareza] || '#ecc94b';
          const distPj = Math.abs(obj.x - Juego.estado.jugador.x) + Math.abs(obj.y - Juego.estado.jugador.y);
          const cerca = distPj <= 2;
          const rev = Juego.nucleo.obtenerRevelacionCarta(obj.cartaId);

          bufferCtx.fillStyle = 'rgba(0, 0, 0, 0.34)';
          bufferCtx.fillRect(px + 4, py + 13, 8, 2);

          const flotacion = reducido
            ? 0
            : Math.round(Math.sin(tiempo * (cerca ? 6 : 3.2) + obj.x) * (cerca ? 2 : 1));
          const extraRev = rev ? Math.round(Math.sin((rev.tiempo / rev.duracion) * Math.PI) * -4) : 0;
          const cy = py + flotacion + extraRev;

          if (!reducido && (cerca || rareza !== 'comun' || rev)) {
            bufferCtx.save();
            bufferCtx.globalAlpha = rev ? 0.65 : cerca ? 0.52 : rareza === 'epica' ? 0.42 : 0.28;
            bufferCtx.fillStyle = colorBrillo;
            bufferCtx.fillRect(px + 1, cy, 14, 15);
            bufferCtx.restore();
          }

          if (rev && !reducido) {
            const radioRev = Math.max(4, Math.round((rev.tiempo / rev.duracion) * 10));
            bufferCtx.strokeStyle = '#fef08a';
            bufferCtx.strokeRect(px + 8 - radioRev, cy + 8 - radioRev, radioRev * 2, radioRev * 2);
          }

          bufferCtx.fillStyle = Juego.config.COLORES.cartaBorde;
          bufferCtx.fillRect(px + 3, cy + 2, 10, 12);
          bufferCtx.fillStyle = rareza === 'epica' ? '#fef08a' : Juego.config.COLORES.carta;
          bufferCtx.fillRect(px + 4, cy + 3, 8, 10);
          bufferCtx.fillStyle = colorBrillo;
          bufferCtx.fillRect(px + 5, cy + 4, 6, 2);
        } else if (obj.tipo === 'hallazgo_cofre') {
          const abierto =
            typeof Juego.mapa.esHallazgoYaRecogido === 'function' &&
            Juego.mapa.esHallazgoYaRecogido(obj);
          bufferCtx.fillStyle = 'rgba(0, 0, 0, 0.34)';
          bufferCtx.fillRect(px + 2, py + 12, 12, 3);
          bufferCtx.fillStyle = '#451a03';
          bufferCtx.fillRect(px + 2, py + 4, 12, 9);
          bufferCtx.fillStyle = abierto ? '#78350f' : '#b45309';
          bufferCtx.fillRect(px + 3, py + (abierto ? 7 : 5), 10, abierto ? 5 : 7);
          bufferCtx.fillStyle = abierto ? '#0f172a' : '#facc15';
          bufferCtx.fillRect(px + 3, py + 7, 10, 2);
          bufferCtx.fillStyle = '#fef08a';
          bufferCtx.fillRect(px + 7, py + 7, 2, 3);
        } else if (obj.tipo === 'hallazgo_excavacion' || obj.tipo === 'hallazgo_oculto') {
          if (
            typeof Juego.mapa.esHallazgoYaRecogido === 'function' &&
            Juego.mapa.esHallazgoYaRecogido(obj)
          ) {
            continue;
          }
          const radioDestBase =
            (Juego.config.REPARTO && Juego.config.REPARTO.RADIO_DESTELLO_OCULTO) || 3;
          const radioDest =
            Juego.pasivas && typeof Juego.pasivas.modificador === 'function'
              ? Juego.pasivas.modificador('exploracion', 'radio_destello_oculto', radioDestBase)
              : radioDestBase;
          const distPj =
            Math.abs(obj.x - Juego.estado.jugador.x) +
            Math.abs(obj.y - Juego.estado.jugador.y);
          if (obj.tipo === 'hallazgo_excavacion') {
            bufferCtx.fillStyle = '#57534e';
            bufferCtx.fillRect(px + 4, py + 9, 8, 4);
            bufferCtx.fillStyle = '#78716c';
            bufferCtx.fillRect(px + 5, py + 8, 6, 3);
          }
          if (distPj <= radioDest) {
            if (reducido) {
              if (distPj <= 2) {
                bufferCtx.fillStyle = 'rgba(254, 240, 138, 0.55)';
                bufferCtx.fillRect(px + 7, py + 7, 2, 2);
              }
            } else {
              const fase = Math.sin(tiempo * 4.5 + obj.x * 1.3 + obj.y * 0.7);
              if (fase > 0.25) {
                bufferCtx.fillStyle = 'rgba(254, 240, 138, 0.85)';
                bufferCtx.fillRect(px + 7, py + 5, 2, 4);
                bufferCtx.fillRect(px + 6, py + 6, 4, 2);
              }
            }
          }
        } else if (obj.tipo === 'jefe') {
          const jefe = Juego.mapa.obtenerJefePorId(obj.jefeId);
          if (!jefe) continue;
          bufferCtx.fillStyle = 'rgba(0, 0, 0, 0.36)';
          bufferCtx.fillRect(px + 2, py + 13, 12, 3);
          const pulsoJefe = reducido ? 0 : Math.floor(tiempo * 2.5) % 2;
          bufferCtx.fillStyle = jefe.colorBorde;
          bufferCtx.fillRect(px + 1, py + 1 - pulsoJefe, 14, 14);
          bufferCtx.fillStyle = jefe.color;
          bufferCtx.fillRect(px + 2, py + 2 - pulsoJefe, 12, 12);
          bufferCtx.fillStyle = '#facc15';
          bufferCtx.fillRect(px + 5, py + 4 - pulsoJefe, 6, 3);
          bufferCtx.fillStyle = '#0f172a';
          bufferCtx.fillRect(px + 6, py + 9 - pulsoJefe, 4, 3);
          if (jefesVisiblesCount < _jefesVisiblesScratch.length) {
            const slot = _jefesVisiblesScratch[jefesVisiblesCount++];
            slot.jefe = jefe;
            slot.vx = vx;
            slot.vy = vy;
          }
        }
      }
      capas.push('objetos');
    }

    // 8. Sitios de interés y NPCs
    if (typeof Juego.mapa.dibujarSitiosYNpcsMapa === 'function') {
      Juego.mapa.dibujarSitiosYNpcsMapa(bufferCtx, mapa, { x: vista.camX, y: vista.camY }, tileSize, tiempo, reducido, vista);
      capas.push('sitios_npcs');
    }

    // 9. Personaje animado
    const pj = Juego.nucleo.ANIM.personaje;
    const pjPx = Math.round(vista.offsetX + (pj.renderX - vista.camX) * tileSize);
    const pjPyBase = Math.round(vista.offsetY + (pj.renderY - vista.camY) * tileSize);
    const caminando = pj.pasoTiempo > 0 && !reducido;
    const saltoPaso = caminando ? -1 : 0;
    const reposoOsc =
      !caminando && !reducido && Math.sin(pj.tiempoReposo * 2.8) > 0.7 ? -1 : 0;

    bufferCtx.fillStyle = 'rgba(0, 0, 0, 0.38)';
    bufferCtx.fillRect(pjPx + 3, pjPyBase + 13, 10, 3);

    _pjOptsScratch.voltearX = pj.mirandoIzq;
    _pjOptsScratch.offsetPiernas = caminando ? (pj.pasoFrame === 0 ? -1 : 1) : 0;
    Juego.mapa.dibujarPersonaje(bufferCtx, pjPx, pjPyBase + saltoPaso + reposoOsc, 1, _pjOptsScratch);
    capas.push('personaje');

    // 10. Indicador flotante sobre interactuable cercano
    const inter = buscarInteractuableCercano(_interaccionScratch);
    if (inter.activa) {
      const ivx = inter.x - vista.camX;
      const ivy = inter.y - vista.camY;
      if (ivx >= 0 && ivx < vista.cols && ivy >= 0 && ivy < vista.filas) {
        const fl = reducido ? 0 : Math.round(Math.sin(tiempo * 5) * 1.5);
        const ix = vista.offsetX + ivx * tileSize + 3;
        const iy = Math.max(1, vista.offsetY + ivy * tileSize - 7 + fl);
        bufferCtx.fillStyle = '#0f172a';
        bufferCtx.fillRect(ix, iy, 10, 7);
        bufferCtx.strokeStyle = '#facc15';
        bufferCtx.strokeRect(ix + 0.5, iy + 0.5, 9, 6);
        bufferCtx.fillStyle = '#facc15';
        bufferCtx.fillRect(ix + 4, iy + 2, 2, 3);
      }
    }

    // 11. Partículas y destellos en el mapa
    Juego.nucleo.dibujarEfectosMapa(bufferCtx, vista.camX, vista.camY, tileSize, vista);
    capas.push('particulas');

    // 11.5 Nubes altas exteriores semitransparentes (con recorte limpio sobre jugador, NPCs, jefes y destellos)
    if (Juego.mapa.atmosfera && typeof Juego.mapa.atmosfera.dibujarNubesAltas === 'function') {
      if (Juego.mapa.atmosfera.dibujarNubesAltas(bufferCtx, mapa, vista, reducido)) {
        capas.push('nubes_altas');
      }
      restablecerEstadoContexto(bufferCtx);
    }

    // 12. Máscara de luz en subzonas oscuras
    if (typeof Juego.mapa.dibujarMascaraLuzCueva === 'function') {
      Juego.mapa.dibujarMascaraLuzCueva(bufferCtx, mapa, { x: vista.camX, y: vista.camY }, tileSize, tiempo, reducido, vista);
      if (mapa.visionLimitada) capas.push('mascara_luz');
    }

    // 13. Volcar buffer lógico al canvas principal con escala entera exacta y sacudida entera
    const escalaActual = vista.escala;
    const sacX = reducido ? 0 : Math.round(Juego.nucleo.ANIM.sacudida.ox * escalaActual);
    const sacY = reducido ? 0 : Math.round(Juego.nucleo.ANIM.sacudida.oy * escalaActual);

    restablecerEstadoContexto(ctxPrincipal);
    ctxPrincipal.clearRect(0, 0, canvasPrincipal.width, canvasPrincipal.height);
    ctxPrincipal.drawImage(
      bufferCanvas,
      sacX,
      sacY,
      canvasPrincipal.width,
      canvasPrincipal.height
    );
    capas.push('blit_principal');

    // 14. Etiquetas de jefes e interacción visibles
    ctxPrincipal.font = 'bold ' + Math.max(10, 5 * escalaActual) + 'px monospace';
    ctxPrincipal.textAlign = 'center';
    ctxPrincipal.textBaseline = 'bottom';
    for (let i = 0; i < jefesVisiblesCount; i++) {
      const itemJefe = _jefesVisiblesScratch[i];
      const jefe = itemJefe.jefe;
      const nivelEsc = Juego.mapa.obtenerNivelEscaladoJefe(jefe.id);
      const etiqueta = jefe.nombre + ' Nv.' + nivelEsc;
      const cx = (vista.offsetX + itemJefe.vx * tileSize + tileSize / 2) * escalaActual + sacX;
      const cy = Math.max(12, (vista.offsetY + itemJefe.vy * tileSize) * escalaActual - 2) + sacY;
      ctxPrincipal.fillStyle = 'rgba(11, 13, 18, 0.85)';
      const anchoTexto = ctxPrincipal.measureText(etiqueta).width + 6;
      ctxPrincipal.fillRect(Math.floor(cx - anchoTexto / 2), Math.floor(cy - 12), Math.ceil(anchoTexto), 13);
      ctxPrincipal.fillStyle = jefe.color;
      ctxPrincipal.fillText(etiqueta, Math.floor(cx), Math.floor(cy));
    }

    if (inter.activa) {
      const ix = (vista.offsetX + (inter.x - vista.camX) * tileSize) * escalaActual + (tileSize * escalaActual) / 2 + sacX;
      const iy = Math.max(14, (vista.offsetY + (inter.y - vista.camY) * tileSize) * escalaActual - 8) + sacY;
      const wTxt = ctxPrincipal.measureText(inter.texto).width + 8;
      ctxPrincipal.fillStyle = 'rgba(11, 13, 18, 0.88)';
      ctxPrincipal.fillRect(Math.floor(ix - wTxt / 2), Math.floor(iy - 13), Math.ceil(wTxt), 13);
      ctxPrincipal.fillStyle = '#fef08a';
      ctxPrincipal.fillText(inter.texto, Math.floor(ix), Math.floor(iy));
    }

    // Instrumentación y verificación de invariantes
    const infoCache =
      typeof Juego.mapa.obtenerInfoCacheEstatico === 'function'
        ? Juego.mapa.obtenerInfoCacheEstatico()
        : { version: 0, mapaId: null, totalDecoracionesEstaticas: 0 };
    const colsVisReal = Math.min(vista.cols, mapa.ancho - vista.camX);
    const filasVisReal = Math.min(vista.filas, mapa.alto - vista.camY);
    let partActivas = 0;
    for (let i = 0; i < Juego.nucleo.ANIM.particulas.length; i++) {
      if (Juego.nucleo.ANIM.particulas[i].activa) partActivas++;
    }

    diagRender.capasDibujadas = capas;
    diagRender.tilesVisibles = Math.max(0, colsVisReal * filasVisReal);
    diagRender.tilesTotales = mapa.ancho * mapa.alto;
    diagRender.decEstaticasTotal = infoCache.totalDecoracionesEstaticas;
    diagRender.decAnimadasVisibles = decAnimVis;
    diagRender.cacheVersion = infoCache.version;
    diagRender.cacheMapaId = infoCache.mapaId;
    diagRender.particulasActivas = partActivas;
    diagRender.imageSmoothingEnabled = Boolean(ctxPrincipal.imageSmoothingEnabled);
    diagRender.globalAlpha = ctxPrincipal.globalAlpha;
    diagRender.globalCompositeOperation = ctxPrincipal.globalCompositeOperation;
    diagRender.atmosfera =
      Juego.mapa.atmosfera && typeof Juego.mapa.atmosfera.obtenerEstadoDebug === 'function'
        ? Juego.mapa.atmosfera.obtenerEstadoDebug()
        : null;

    if (diagRender.debugActivo && typeof console !== 'undefined' && console.warn) {
      if (diagRender.imageSmoothingEnabled !== false) {
        console.warn('[DebugRender] Invariante rota: imageSmoothingEnabled !== false');
      }
      if (diagRender.globalAlpha !== 1 || diagRender.globalCompositeOperation !== 'source-over') {
        console.warn('[DebugRender] Invariante rota: estado de contexto alterado', diagRender);
      }
      if (infoCache.mapaId && infoCache.mapaId !== mapa.id) {
        console.warn('[DebugRender] Invariante rota: caché estático desfasado', infoCache.mapaId, mapa.id);
      }
    }

    if (Juego.nucleo.ANIM.minimapaSucio) {
      Juego.mapa.renderizarMinimapa(mapa);
    }
  }

  function obtenerDiagnosticoRender() {
    return {
      ...diagRender,
      vista: { ...vistaActual }
    };
  }

  function alternarDebugRender(forzar) {
    diagRender.debugActivo = typeof forzar === 'boolean' ? forzar : !diagRender.debugActivo;
    if (Juego.ui && typeof Juego.ui.actualizarDebugRenderPanel === 'function') {
      Juego.ui.actualizarDebugRenderPanel(true);
    }
    return diagRender.debugActivo;
  }

  Object.assign(Juego.mapa, {
    inicializarRender: inicializarRender,
    actualizarEscalaCanvas: actualizarEscalaCanvas,
    calcularCamara: calcularCamara,
    buscarInteractuableCercano: buscarInteractuableCercano,
    obtenerDiagnosticoRender: obtenerDiagnosticoRender,
    alternarDebugRender: alternarDebugRender,
    restablecerEstadoContexto: restablecerEstadoContexto,
    renderizar: renderizar
  });
})();

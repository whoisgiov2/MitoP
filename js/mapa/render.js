// === RENDER PRINCIPAL DE MAPA, CAMARA E INTERACCIONES ===
(function () {
  'use strict';
  const Juego = window.Juego;

  let canvasPrincipal = null;
  let ctxPrincipal = null;
  let bufferCanvas = null;
  let bufferCtx = null;

  const _camScratch = { x: 0, y: 0 };
  const _interaccionScratch = { activa: false, x: 0, y: 0, texto: '' };
  const _pjOptsScratch = { voltearX: false, offsetPiernas: 0 };
  const _jefesVisiblesScratch = [];
  for (let i = 0; i < 8; i++) {
    _jefesVisiblesScratch.push({ jefe: null, vx: 0, vy: 0 });
  }

  function inicializarRender() {
    canvasPrincipal = document.getElementById('juego-canvas');
    ctxPrincipal = canvasPrincipal.getContext('2d');

    bufferCanvas = document.createElement('canvas');
    bufferCanvas.width = Juego.config.ANCHO_LOGICO;
    bufferCanvas.height = Juego.config.ALTO_LOGICO;
    bufferCtx = bufferCanvas.getContext('2d');
    bufferCtx.imageSmoothingEnabled = false;

    actualizarEscalaCanvas();
    window.addEventListener('resize', () => {
      actualizarEscalaCanvas();
      renderizar();
    });
  }

  function actualizarEscalaCanvas() {
    if (!canvasPrincipal || !ctxPrincipal) return;

    const zonaJuego = document.getElementById('zona-juego');
    const anchoDisponible = zonaJuego
      ? Math.max(Juego.config.ANCHO_LOGICO, zonaJuego.clientWidth - 12)
      : Juego.config.ANCHO_LOGICO * 2;
    const altoDisponible = Math.max(
      Juego.config.ALTO_LOGICO,
      window.innerHeight - 120
    );

    const factorAncho = Math.floor(anchoDisponible / Juego.config.ANCHO_LOGICO);
    const factorAlto = Math.floor(altoDisponible / Juego.config.ALTO_LOGICO);
    const escala = Math.max(
      1,
      Math.min(Juego.config.ESCALA_MAXIMA, factorAncho, factorAlto)
    );

    const anchoEscalado = Juego.config.ANCHO_LOGICO * escala;
    const altoEscalado = Juego.config.ALTO_LOGICO * escala;

    canvasPrincipal.width = anchoEscalado;
    canvasPrincipal.height = altoEscalado;
    canvasPrincipal.style.width = anchoEscalado + 'px';
    canvasPrincipal.style.height = altoEscalado + 'px';

    ctxPrincipal.imageSmoothingEnabled = false;
  }


  function calcularCamara(mapa, destino) {
    const out = destino || { x: 0, y: 0 };
    if (!mapa) {
      out.x = 0;
      out.y = 0;
      return out;
    }
    const maxX = Math.max(0, mapa.ancho - Juego.config.MAPA_COLS);
    const maxY = Math.max(0, mapa.alto - Juego.config.MAPA_FILAS);
    out.x = Math.max(
      0,
      Math.min(maxX, Juego.estado.jugador.x - Math.floor(Juego.config.MAPA_COLS / 2))
    );
    out.y = Math.max(
      0,
      Math.min(maxY, Juego.estado.jugador.y - Math.floor(Juego.config.MAPA_FILAS / 2))
    );
    return out;
  }


  function buscarInteractuableCercano(out) {
    out.activa = false;
    const px = Juego.estado.jugador.x;
    const py = Juego.estado.jugador.y;
    const dx = Juego.estado.direccion.dx;
    const dy = Juego.estado.direccion.dy;

    // Revisar tile al frente y los 4 adyacentes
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
    }
    return out;
  }


  function renderizar() {
    if (!ctxPrincipal || !bufferCtx) return;

    const mapa = Juego.mapa.obtenerMapaActual();
    if (!mapa) return;

    const tileSize = Juego.config.TILE_SIZE;
    const cam = calcularCamara(mapa, _camScratch);
    const tema = mapa.tema || {};
    const tiempo = Juego.nucleo.ANIM.reloj.tiempo;
    const reducido = Juego.nucleo.estaEfectosReducidos();

    // 1. Blit rápido de capa estática cacheada off-screen (suelo, muros, caminos y decoración fija) + animaciones visibles
    const usoCache =
      typeof Juego.mapa.dibujarCapaEstaticaVisible === 'function' &&
      Juego.mapa.dibujarCapaEstaticaVisible(bufferCtx, mapa, cam.x, cam.y);

    if (usoCache) {
      if (typeof Juego.mapa.dibujarAnimacionesTilesVisible === 'function') {
        Juego.mapa.dibujarAnimacionesTilesVisible(bufferCtx, mapa, cam.x, cam.y, tileSize, tiempo, reducido);
      }
    } else {
      for (let vy = 0; vy < Juego.config.MAPA_FILAS; vy++) {
        for (let vx = 0; vx < Juego.config.MAPA_COLS; vx++) {
          const mx = cam.x + vx;
          const my = cam.y + vy;
          const tipoTile = Juego.mapa.obtenerTile(mx, my);
          Juego.mapa.dibujarTileVivo(
            bufferCtx,
            mapa,
            tipoTile === null ? Juego.config.TILES.MURO : tipoTile,
            mx,
            my,
            vx * tileSize,
            vy * tileSize,
            tileSize,
            tiempo,
            reducido
          );
        }
      }
    }

    // 1b. Dibujar solo decoraciones animadas visibles (o todas si no hay caché)
    const decoraciones = mapa.decoraciones;
    if (Array.isArray(decoraciones)) {
      for (let i = 0; i < decoraciones.length; i++) {
        const dec = decoraciones[i];
        if (usoCache && typeof Juego.mapa.esDecoracionAnimada === 'function' && !Juego.mapa.esDecoracionAnimada(dec.tipo)) {
          continue;
        }
        const vx = dec.x - cam.x;
        const vy = dec.y - cam.y;
        if (vx < 0 || vx >= Juego.config.MAPA_COLS || vy < 0 || vy >= Juego.config.MAPA_FILAS) {
          continue;
        }
        Juego.mapa.dibujarDecoracionMapa(
          bufferCtx,
          dec,
          vx * tileSize,
          vy * tileSize,
          mapa,
          tiempo,
          reducido
        );
      }
    }

    // 2. Dibujar conexiones entre mapas (salidas de borde y portales)
    const conexiones = mapa.conexiones;
    if (Array.isArray(conexiones)) {
      for (let i = 0; i < conexiones.length; i++) {
        const con = conexiones[i];
        const vx = con.x - cam.x;
        const vy = con.y - cam.y;
        if (vx < 0 || vx >= Juego.config.MAPA_COLS || vy < 0 || vy >= Juego.config.MAPA_FILAS) {
          continue;
        }
        const px = vx * tileSize;
        const py = vy * tileSize;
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
    }

    // 2b. Dibujar objetos interactivos, secretos, puertas, atajos, cartas y jefes
    let jefesVisiblesCount = 0;
    const objetos = mapa.objetos;
    if (Array.isArray(objetos)) {
      for (let i = 0; i < objetos.length; i++) {
        const obj = objetos[i];
        const vx = obj.x - cam.x;
        const vy = obj.y - cam.y;
        if (vx < 0 || vx >= Juego.config.MAPA_COLS || vy < 0 || vy >= Juego.config.MAPA_FILAS) {
          continue;
        }
        const px = vx * tileSize;
        const py = vy * tileSize;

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
            // Pista visual sutil sobre el muro secreto (grieta + destello tenue periódico)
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

          // Sombra bajo carta flotante
          bufferCtx.fillStyle = 'rgba(0, 0, 0, 0.34)';
          bufferCtx.fillRect(px + 4, py + 13, 8, 2);

          const flotacion = reducido
            ? 0
            : Math.round(Math.sin(tiempo * (cerca ? 6 : 3.2) + obj.x) * (cerca ? 2 : 1));
          const extraRev = rev ? Math.round(Math.sin((rev.tiempo / rev.duracion) * Math.PI) * -4) : 0;
          const cy = py + flotacion + extraRev;

          // Brillo / halo distinto según rareza (común, rara, épica) + reacción al acercarse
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
    }

    // 2c. Dibujar sitios de interés y NPCs
    if (typeof Juego.mapa.dibujarSitiosYNpcsMapa === 'function') {
      Juego.mapa.dibujarSitiosYNpcsMapa(bufferCtx, mapa, cam, tileSize, tiempo, reducido);
    }

    // 3. Dibujar personaje animado (sombra, paso interpolado, reposo y orientación)
    const pj = Juego.nucleo.ANIM.personaje;
    const pjPx = Math.round((pj.renderX - cam.x) * tileSize);
    const pjPyBase = Math.round((pj.renderY - cam.y) * tileSize);
    const caminando = pj.pasoTiempo > 0 && !reducido;
    const saltoPaso = caminando ? -1 : 0;
    const reposoOsc =
      !caminando && !reducido && Math.sin(pj.tiempoReposo * 2.8) > 0.7 ? -1 : 0;

    bufferCtx.fillStyle = 'rgba(0, 0, 0, 0.38)';
    bufferCtx.fillRect(pjPx + 3, pjPyBase + 13, 10, 3);

    _pjOptsScratch.voltearX = pj.mirandoIzq;
    _pjOptsScratch.offsetPiernas = caminando ? (pj.pasoFrame === 0 ? -1 : 1) : 0;
    Juego.mapa.dibujarPersonaje(bufferCtx, pjPx, pjPyBase + saltoPaso + reposoOsc, 1, _pjOptsScratch);

    // 3b. Indicador flotante sobre interactuable cercano
    const inter = buscarInteractuableCercano(_interaccionScratch);
    if (inter.activa) {
      const ivx = inter.x - cam.x;
      const ivy = inter.y - cam.y;
      if (ivx >= 0 && ivx < Juego.config.MAPA_COLS && ivy >= 0 && ivy < Juego.config.MAPA_FILAS) {
        const fl = reducido ? 0 : Math.round(Math.sin(tiempo * 5) * 1.5);
        const ix = ivx * tileSize + 3;
        const iy = Math.max(1, ivy * tileSize - 7 + fl);
        bufferCtx.fillStyle = '#0f172a';
        bufferCtx.fillRect(ix, iy, 10, 7);
        bufferCtx.strokeStyle = '#facc15';
        bufferCtx.strokeRect(ix + 0.5, iy + 0.5, 9, 6);
        bufferCtx.fillStyle = '#facc15';
        bufferCtx.fillRect(ix + 4, iy + 2, 2, 3);
      }
    }

    // 3c. Partículas y destellos en el mapa
    Juego.nucleo.dibujarEfectosMapa(bufferCtx, cam.x, cam.y, tileSize);

    // 3d. Máscara de luz alrededor del personaje en subzonas oscuras
    if (typeof Juego.mapa.dibujarMascaraLuzCueva === 'function') {
      Juego.mapa.dibujarMascaraLuzCueva(bufferCtx, mapa, cam, tileSize, tiempo, reducido);
    }

    // 4. Volcar buffer lógico al canvas principal escalado por factor entero + sacudida
    const escalaActual = Math.max(
      1,
      Math.floor(canvasPrincipal.width / Juego.config.ANCHO_LOGICO)
    );
    const sacX = reducido ? 0 : Juego.nucleo.ANIM.sacudida.ox * escalaActual;
    const sacY = reducido ? 0 : Juego.nucleo.ANIM.sacudida.oy * escalaActual;

    ctxPrincipal.imageSmoothingEnabled = false;
    ctxPrincipal.clearRect(0, 0, canvasPrincipal.width, canvasPrincipal.height);
    ctxPrincipal.drawImage(
      bufferCanvas,
      sacX,
      sacY,
      canvasPrincipal.width,
      canvasPrincipal.height
    );

    // 5. Etiquetas de nivel de escalado sobre los puntos de acceso de los jefes visibles
    ctxPrincipal.font = 'bold ' + Math.max(10, 5 * escalaActual) + 'px monospace';
    ctxPrincipal.textAlign = 'center';
    ctxPrincipal.textBaseline = 'bottom';
    for (let i = 0; i < jefesVisiblesCount; i++) {
      const itemJefe = _jefesVisiblesScratch[i];
      const jefe = itemJefe.jefe;
      const nivelEsc = Juego.mapa.obtenerNivelEscaladoJefe(jefe.id);
      const etiqueta = jefe.nombre + ' Nv.' + nivelEsc;
      const cx = (itemJefe.vx * tileSize + tileSize / 2) * escalaActual + sacX;
      const cy = Math.max(12, itemJefe.vy * tileSize * escalaActual - 2) + sacY;
      ctxPrincipal.fillStyle = 'rgba(11, 13, 18, 0.85)';
      const anchoTexto = ctxPrincipal.measureText(etiqueta).width + 6;
      ctxPrincipal.fillRect(
        Math.floor(cx - anchoTexto / 2),
        Math.floor(cy - 12),
        Math.ceil(anchoTexto),
        13
      );
      ctxPrincipal.fillStyle = jefe.color;
      ctxPrincipal.fillText(etiqueta, Math.floor(cx), Math.floor(cy));
    }

    if (inter.activa) {
      const ix = (inter.x - cam.x) * tileSize * escalaActual + (tileSize * escalaActual) / 2 + sacX;
      const iy = Math.max(14, (inter.y - cam.y) * tileSize * escalaActual - 8) + sacY;
      const wTxt = ctxPrincipal.measureText(inter.texto).width + 8;
      ctxPrincipal.fillStyle = 'rgba(11, 13, 18, 0.88)';
      ctxPrincipal.fillRect(Math.floor(ix - wTxt / 2), Math.floor(iy - 13), Math.ceil(wTxt), 13);
      ctxPrincipal.fillStyle = '#fef08a';
      ctxPrincipal.fillText(inter.texto, Math.floor(ix), Math.floor(iy));
    }

    if (Juego.nucleo.ANIM.minimapaSucio) {
      Juego.mapa.renderizarMinimapa(mapa);
    }
  }


  Object.assign(Juego.mapa, {
    inicializarRender: inicializarRender,
    actualizarEscalaCanvas: actualizarEscalaCanvas,
    calcularCamara: calcularCamara,
    buscarInteractuableCercano: buscarInteractuableCercano,
    renderizar: renderizar
  });
})();

// === DIBUJO DE SPRITES, TILES VIVOS, DECORACIONES Y MINIMAPA ===
(function () {
  'use strict';
  const Juego = window.Juego;

  function dibujarSprite(ctx, sprite, x, y, escala = 1, opciones = {}) {
    if (!ctx || !sprite || !Array.isArray(sprite.matriz)) return;

    const factor = Math.max(1, Math.floor(escala));
    const baseX = Math.floor(x);
    const baseY = Math.floor(y);
    const usarSilueta = Boolean(opciones.silueta);
    const colorSilueta = opciones.colorSilueta || '#0f172a';
    const voltearX = Boolean(opciones.voltearX);
    const offsetPiernas = opciones.offsetPiernas || 0;
    const paleta = sprite.paleta || {};

    ctx.imageSmoothingEnabled = false;

    const filas = sprite.matriz.length;
    const umbralPierna1 = Math.floor(filas * 0.75);
    const umbralPierna2 = Math.floor(filas * 0.875);
    for (let fila = 0; fila < filas; fila++) {
      const linea = sprite.matriz[fila];
      const len = linea.length;
      const dyPierna =
        offsetPiernas !== 0 && fila >= umbralPierna1
          ? fila < umbralPierna2
            ? offsetPiernas
            : -offsetPiernas
          : 0;
      for (let col = 0; col < len; col++) {
        const ch = linea[col];
        if (ch === '.' || ch === ' ') continue;
        const color = usarSilueta ? colorSilueta : paleta[ch];
        if (!color) continue;
        const drawCol = voltearX ? len - 1 - col : col;
        ctx.fillStyle = color;
        ctx.fillRect(
          baseX + drawCol * factor,
          baseY + fila * factor + dyPierna * factor,
          factor,
          factor
        );
      }
    }
  }

  const _pjOptsScratch = { voltearX: false, offsetPiernas: 0 };

  function obtenerOrientacionDireccion(dir) {
    if (!dir) return 'frente';
    if (dir.dy < 0) return 'espalda';
    if (dir.dx !== 0) return 'perfil';
    return 'frente';
  }

  function obtenerDetalleVestuarioSeguro(id) {
    if (!id) return null;
    if (Juego.mapa && typeof Juego.mapa.obtenerDetalleItemVestuario === 'function') {
      return Juego.mapa.obtenerDetalleItemVestuario(id);
    }
    return Juego.datos && Juego.datos.VESTUARIO_DETALLE ? Juego.datos.VESTUARIO_DETALLE[id] : null;
  }

  function obtenerSpriteItemPorId(id) {
    if (!id) return null;
    if (Juego.mapa && typeof Juego.mapa.obtenerItemPorId === 'function') {
      const it = Juego.mapa.obtenerItemPorId(id);
      if (it && it.sprite) return it.sprite;
    }
    return Juego.datos && Juego.datos.sprites ? Juego.datos.sprites[id] : null;
  }

  function dibujarPersonaje(ctx, x, y, escala = 1, opciones) {
    if (Juego.mapa.equipoSpritesCache.length === 0 && typeof Juego.mapa.actualizarCacheSpritesEquipo === 'function') {
      Juego.mapa.actualizarCacheSpritesEquipo();
    }
    const opts = opciones || _pjOptsScratch;
    if (!opciones) {
      opts.voltearX = false;
      opts.offsetPiernas = 0;
    }
    const eqState = (Juego.estado && Juego.estado.equipo) || {};
    const eqOv = (opts && opts.equipoOverride) || {};
    const equipo = { ...eqState, ...eqOv };

    const cuerpoId = (opts && opts.cuerpoId) || (Juego.estado && Juego.estado.cuerpo) || 'generico';
    const eqCuerpo = equipo.cuerpo;
    const cuerpoObj =
      Juego.datos && typeof Juego.datos.obtenerCuerpoBase === 'function'
        ? Juego.datos.obtenerCuerpoBase(cuerpoId)
        : null;
    const ori =
      (opts && opts.orientacion) ||
      obtenerOrientacionDireccion(Juego.estado && Juego.estado.direccion);
    const usarBase =
      (!eqCuerpo || eqCuerpo === 'default_cuerpo') &&
      cuerpoObj &&
      cuerpoObj.vistas16 &&
      cuerpoObj.vistas16[ori];

    if (!usarBase) {
      for (let i = 0; i < Juego.mapa.equipoSpritesCache.length; i++) {
        dibujarSprite(ctx, Juego.mapa.equipoSpritesCache[i], x, y, escala, opts);
      }
      return;
    }

    const factor = Math.max(1, Math.floor(escala));
    const esGenerico = !cuerpoObj || cuerpoObj.id === 'generico';
    const detCabeza = obtenerDetalleVestuarioSeguro(equipo.cabeza);
    const ocultas = new Set(detCabeza && detCabeza.reglas && Array.isArray(detCabeza.reglas.oculta) ? detCabeza.reglas.oculta : []);
    for (const cat of Juego.config.CATEGORIAS_VESTUARIO || []) {
      if (cat === 'cabeza') continue;
      const d = obtenerDetalleVestuarioSeguro(equipo[cat]);
      if (d && d.reglas && Array.isArray(d.reglas.oculta)) {
        for (const o of d.reglas.oculta) ocultas.add(o);
      }
    }

    const orden =
      (Juego.datos.ESQUELETO_PERSONAJE &&
        Juego.datos.ESQUELETO_PERSONAJE.ordenCapasPorOrientacion &&
        Juego.datos.ESQUELETO_PERSONAJE.ordenCapasPorOrientacion[ori]) ||
      ['capa', 'cuerpo', 'pelo', 'torso', 'cabeza', 'accesorio', 'arma'];

    const off16 = (cat) =>
      Juego.datos && typeof Juego.datos.obtenerOffsetAncla16 === 'function'
        ? Juego.datos.obtenerOffsetAncla16(cuerpoId, ori, cat)
        : { dx: 0, dy: 0 };

    const hairSway = cuerpoObj && cuerpoObj.peloSway && opts.offsetPiernas ? (opts.offsetPiernas > 0 ? 1 : 0) : 0;

    for (let i = 0; i < orden.length; i++) {
      const capa = orden[i];
      if (capa === 'cuerpo') {
        dibujarSprite(ctx, cuerpoObj.vistas16[ori], x, y, escala, opts);
        continue;
      }
      if (capa === 'pelo') {
        if (ocultas.has('pelo')) continue;
        const tieneSombreroReal = equipo.cabeza && equipo.cabeza !== 'default_cabeza';
        const spPelo =
          (tieneSombreroReal && cuerpoObj.pelo16Adaptado && cuerpoObj.pelo16Adaptado[ori]) ||
          (cuerpoObj.pelo16 && cuerpoObj.pelo16[ori]);
        if (spPelo) {
          dibujarSprite(ctx, spPelo, x + (opts.voltearX ? -hairSway : hairSway) * factor, y, escala, opts);
        }
        continue;
      }

      const itemId = equipo[capa] || 'default_' + capa;
      const esDefault = itemId === 'default_' + capa;
      const tieneOverride = Boolean(eqOv && Object.prototype.hasOwnProperty.call(eqOv, capa));

      if (capa === 'torso') {
        if (ori === 'espalda' && ocultas.has('torso_trasero')) continue;
        if (esDefault && !tieneOverride && cuerpoObj.ropaBase16 && cuerpoObj.ropaBase16[ori]) {
          dibujarSprite(ctx, cuerpoObj.ropaBase16[ori], x, y, escala, opts);
          continue;
        }
      } else if (esDefault && !esGenerico && !tieneOverride) {
        // En personajes base con identidad propia, las ranuras sin cosmético dejan visible su silueta, peinado y ropa de oficio
        continue;
      }

      const sp = obtenerSpriteItemPorId(itemId);
      if (sp) {
        const off = off16(capa);
        dibujarSprite(ctx, sp, x + off.dx * factor, y + off.dy * factor, escala, opts);
      }
    }
  }

  // Render en alta resolución (48x64) para el Vestuario, Selector y herramienta de QA
  function dibujarPersonajeDetalle(ctx, x, y, escala = 6, opciones = {}) {
    if (!ctx || !Juego.datos.ESQUELETO_PERSONAJE) return;
    const esq = Juego.datos.ESQUELETO_PERSONAJE;
    const orientacion = esq.orientaciones.includes(opciones.orientacion)
      ? opciones.orientacion
      : 'frente';
    const eqOv = opciones.equipoOverride || {};
    const equipoBase = {
      ...(Juego.estado && Juego.estado.equipo ? Juego.estado.equipo : {}),
      ...eqOv
    };
    const cuerpoId =
      opciones.cuerpoId || (Juego.estado && Juego.estado.cuerpo) || 'generico';
    const cuerpoObj =
      Juego.datos && typeof Juego.datos.obtenerCuerpoBase === 'function'
        ? Juego.datos.obtenerCuerpoBase(cuerpoId)
        : null;
    const esGenerico = !cuerpoObj || cuerpoObj.id === 'generico';

    const detallesPorCat = {};
    const ocultas = new Set();
    for (const cat of Juego.config.CATEGORIAS_VESTUARIO) {
      const id = equipoBase[cat] || 'default_' + cat;
      const det = obtenerDetalleVestuarioSeguro(id);
      detallesPorCat[cat] = det;
      if (det && det.reglas && Array.isArray(det.reglas.oculta)) {
        for (const o of det.reglas.oculta) ocultas.add(o);
      }
    }

    const factor = Math.max(1, Math.floor(escala));
    const reducido = Boolean(opciones.reducido);
    const tiempo = opciones.tiempo || 0;
    const bob = reducido ? 0 : Math.round(Math.sin(tiempo * 3.1));
    const offsetPiernas =
      Boolean(opciones.caminar) && !reducido ? (Math.sin(tiempo * 8.5) >= 0 ? -1 : 1) : 0;

    const obtenerOff = (categoria, itemId) => {
      if (
        Juego.datos &&
        typeof Juego.datos.obtenerOffsetAnclaCuerpo === 'function'
      ) {
        return Juego.datos.obtenerOffsetAnclaCuerpo(cuerpoId, orientacion, categoria, itemId);
      }
      return { dx: 0, dy: 0 };
    };

    const orden =
      (esq.ordenCapasPorOrientacion && esq.ordenCapasPorOrientacion[orientacion]) ||
      ['capa', 'cuerpo', 'pelo', 'torso', 'cabeza', 'accesorio', 'arma'];

    for (const capa of orden) {
      if (capa === 'pelo') {
        if (ocultas.has('pelo')) continue;
        const tieneSombreroReal = equipoBase.cabeza && equipoBase.cabeza !== 'default_cabeza';
        const spPelo =
          (tieneSombreroReal && cuerpoObj && cuerpoObj.pelo48Adaptado && cuerpoObj.pelo48Adaptado[orientacion]) ||
          (cuerpoObj && cuerpoObj.pelo48 && cuerpoObj.pelo48[orientacion]) ||
          (esq.basePelo && esq.basePelo[orientacion]);
        const swayPx =
          cuerpoObj && cuerpoObj.peloSway && offsetPiernas !== 0
            ? (orientacion === 'perfil' ? -1 : offsetPiernas)
            : 0;
        if (spPelo) dibujarSprite(ctx, spPelo, x + swayPx * factor, y + bob * factor, factor);
        continue;
      }

      if (capa === 'torso' && orientacion === 'espalda' && ocultas.has('torso_trasero')) {
        continue;
      }

      const dy = capa === 'capa' ? Math.max(0, bob) * factor : bob * factor;

      if (
        capa === 'cuerpo' &&
        (!equipoBase.cuerpo || equipoBase.cuerpo === 'default_cuerpo') &&
        cuerpoObj &&
        cuerpoObj.vistas48 &&
        cuerpoObj.vistas48[orientacion]
      ) {
        dibujarSprite(ctx, cuerpoObj.vistas48[orientacion], x, y + dy, factor, {
          offsetPiernas: offsetPiernas
        });
        continue;
      }

      const idCapa = equipoBase[capa] || 'default_' + capa;
      const esDefaultCapa = idCapa === 'default_' + capa;
      const tieneOvCapa = Boolean(Object.prototype.hasOwnProperty.call(eqOv, capa));

      // Si no hay cosmético real en torso, usar la ropa base del oficio del personaje
      if (
        capa === 'torso' &&
        esDefaultCapa &&
        !tieneOvCapa &&
        cuerpoObj &&
        cuerpoObj.ropaBase48 &&
        cuerpoObj.ropaBase48[orientacion]
      ) {
        dibujarSprite(ctx, cuerpoObj.ropaBase48[orientacion], x, y + dy, factor);
        continue;
      }

      // Para las demás ranuras sin cosmético equipado, dejar visible el diseño propio del personaje base
      if (capa !== 'cuerpo' && capa !== 'torso' && esDefaultCapa && !esGenerico && !tieneOvCapa) {
        continue;
      }

      const det = detallesPorCat[capa];
      const spDetalle = det && det.vistas && det.vistas[orientacion];
      const off = obtenerOff(capa, equipoBase[capa]);

      if (spDetalle) {
        if (
          det.reglas &&
          Array.isArray(det.reglas.orientacionesVisibles) &&
          !det.reglas.orientacionesVisibles.includes(orientacion)
        ) {
          continue;
        }
        dibujarSprite(
          ctx,
          spDetalle,
          x + off.dx * factor,
          y + dy + off.dy * factor,
          factor,
          capa === 'cuerpo' ? { offsetPiernas: offsetPiernas } : undefined
        );
      } else if (capa === 'cuerpo' && esq.baseCuerpo && esq.baseCuerpo[orientacion]) {
        dibujarSprite(ctx, esq.baseCuerpo[orientacion], x, y + dy, factor, {
          offsetPiernas: offsetPiernas
        });
      } else {
        const it = Juego.mapa.obtenerItemPorId ? Juego.mapa.obtenerItemPorId(equipoBase[capa]) : null;
        if (it && it.sprite) {
          dibujarSprite(ctx, it.sprite, x + off.dx * factor, y + dy + off.dy * factor, factor * 3);
        }
      }
    }

    if (opciones.mostrarRejilla) {
      ctx.save();
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
      ctx.lineWidth = 1;
      for (let gx = 0; gx <= esq.ancho; gx += 8) {
        ctx.beginPath();
        ctx.moveTo(x + gx * factor, y);
        ctx.lineTo(x + gx * factor, y + esq.alto * factor);
        ctx.stroke();
      }
      for (let gy = 0; gy <= esq.alto; gy += 8) {
        ctx.beginPath();
        ctx.moveTo(x, y + gy * factor);
        ctx.lineTo(x + esq.ancho * factor, y + gy * factor);
        ctx.stroke();
      }
      const offCab = obtenerOff('cabeza', equipoBase.cabeza);
      const rostro = esq.zonasProtegidas && esq.zonasProtegidas.rostro && esq.zonasProtegidas.rostro[orientacion];
      if (rostro) {
        ctx.strokeStyle = 'rgba(34, 211, 238, 0.65)';
        ctx.strokeRect(
          x + (rostro.x + offCab.dx) * factor,
          y + (rostro.y + offCab.dy) * factor,
          rostro.w * factor,
          rostro.h * factor
        );
      }
      const anclas =
        (cuerpoObj && cuerpoObj.anclas && cuerpoObj.anclas[orientacion]) ||
        (esq.anclas && esq.anclas[orientacion]) ||
        {};
      ctx.fillStyle = '#facc15';
      for (const p of Object.values(anclas)) {
        ctx.fillRect(x + p.x * factor - 2, y + p.y * factor - 2, 4, 4);
      }
      ctx.restore();
    }
  }


  function normalizarClaveCultura(cultura) {
    if (!cultura || typeof cultura !== 'string') return '';
    return cultura
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim();
  }

  function obtenerZonaEnTile(mapa, mx, my) {
    if (!mapa || !Array.isArray(mapa.zonas)) return null;
    for (let i = 0; i < mapa.zonas.length; i++) {
      const z = mapa.zonas[i];
      if (mx >= z.x && mx < z.x + z.w && my >= z.y && my < z.y + z.h) {
        return z;
      }
    }
    return null;
  }

  function obtenerColorTileMapa(mapa, tipoTile, mx, my) {
    const zona = mx !== undefined && my !== undefined ? obtenerZonaEnTile(mapa, mx, my) : null;
    const palZona = zona && zona.paleta ? zona.paleta : null;
    const tema = mapa && mapa.tema ? mapa.tema : null;
    if (palZona) {
      if (tipoTile === Juego.config.TILES.SUELO && palZona.suelo) return palZona.suelo;
      if (tipoTile === Juego.config.TILES.PASTO && palZona.pasto) return palZona.pasto;
      if (tipoTile === Juego.config.TILES.AGUA && palZona.agua) return palZona.agua;
      if (tipoTile === Juego.config.TILES.MURO && palZona.muro) return palZona.muro;
    }
    if (tema) {
      if (tipoTile === Juego.config.TILES.SUELO) return tema.suelo;
      if (tipoTile === Juego.config.TILES.PASTO) return tema.pasto;
      if (tipoTile === Juego.config.TILES.AGUA) return tema.agua;
      if (tipoTile === Juego.config.TILES.MURO) return tema.muro;
    }
    const info = Juego.config.TILE_INFO[tipoTile] || Juego.config.TILE_INFO[0];
    return info.color;
  }

  const cacheDecoracionCanvas = new Map();
  let versionCacheIncremental = 0;
  let cacheEstaticoMapa = {
    mapaId: null,
    version: 0,
    anchoPx: 0,
    altoPx: 0,
    totalDecoracionesEstaticas: 0,
    canvasTerreno: null,
    canvasDecoracion: null
  };

  function esDecoracionAnimada(tipo) {
    return (
      tipo === 'antorcha' ||
      tipo === 'brasero' ||
      tipo === 'farol' ||
      tipo === 'fauna' ||
      tipo === 'fuente' ||
      tipo === 'carpa' ||
      tipo === 'grulla' ||
      tipo === 'mariposa'
    );
  }

  function obtenerSpriteKitDecoracion(mapa, dec) {
    const kits = Juego.datos.DECORACION || {};
    const cultKey = normalizarClaveCultura(dec.cultura || (mapa && mapa.cultura) || '');
    const kit = kits[cultKey];
    if (!kit) return null;
    return kit[dec.tipo] || null;
  }

  function obtenerCanvasDecoracionOffscreen(mapa, dec) {
    const sp = obtenerSpriteKitDecoracion(mapa, dec);
    if (!sp || typeof document === 'undefined') return null;
    const key = normalizarClaveCultura(dec.cultura || (mapa && mapa.cultura) || '') + ':' + dec.tipo;
    if (cacheDecoracionCanvas.has(key)) return cacheDecoracionCanvas.get(key);
    const cv = document.createElement('canvas');
    cv.width = 16;
    cv.height = 16;
    const cctx = cv.getContext('2d');
    if (cctx) {
      cctx.imageSmoothingEnabled = false;
      cctx.fillStyle = 'rgba(0, 0, 0, 0.28)';
      cctx.fillRect(3, 12, 10, 3);
      dibujarSprite(cctx, sp, 0, 0, 1);
    }
    cacheDecoracionCanvas.set(key, cv);
    return cv;
  }

  function invalidarCacheEstaticoMapa() {
    cacheEstaticoMapa.mapaId = null;
    cacheEstaticoMapa.canvasTerreno = null;
    cacheEstaticoMapa.canvasDecoracion = null;
    cacheEstaticoMapa.anchoPx = 0;
    cacheEstaticoMapa.altoPx = 0;
    cacheEstaticoMapa.totalDecoracionesEstaticas = 0;
  }

  function construirCacheEstaticoMapa(mapa) {
    if (!mapa || typeof document === 'undefined') return null;
    const ts = Juego.config.TILE_SIZE;
    const anchoEsperado = mapa.ancho * ts;
    const altoEsperado = mapa.alto * ts;
    if (
      cacheEstaticoMapa.mapaId === mapa.id &&
      cacheEstaticoMapa.canvasTerreno &&
      cacheEstaticoMapa.canvasDecoracion &&
      cacheEstaticoMapa.anchoPx === anchoEsperado &&
      cacheEstaticoMapa.altoPx === altoEsperado
    ) {
      return cacheEstaticoMapa;
    }

    // Capa 1 separada: solo terreno base (suelo, pasto, agua, muros)
    const cvTerreno = document.createElement('canvas');
    cvTerreno.width = anchoEsperado;
    cvTerreno.height = altoEsperado;
    const tctx = cvTerreno.getContext('2d');
    if (!tctx) return null;
    tctx.imageSmoothingEnabled = false;

    for (let my = 0; my < mapa.alto; my++) {
      for (let mx = 0; mx < mapa.ancho; mx++) {
        const tipoTile = Juego.mapa.obtenerTile(mx, my);
        const t = tipoTile === null ? Juego.config.TILES.MURO : tipoTile;
        dibujarTileVivo(tctx, mapa, t, mx, my, mx * ts, my * ts, ts, 0, true);
      }
    }

    // Capa 2 separada (transparente): únicamente decoraciones estáticas para no ser tapadas por animaciones del suelo
    const cvDec = document.createElement('canvas');
    cvDec.width = anchoEsperado;
    cvDec.height = altoEsperado;
    const dctx = cvDec.getContext('2d');
    if (!dctx) return null;
    dctx.imageSmoothingEnabled = false;

    let totalEst = 0;
    if (Array.isArray(mapa.decoraciones)) {
      for (let i = 0; i < mapa.decoraciones.length; i++) {
        const dec = mapa.decoraciones[i];
        if (esDecoracionAnimada(dec.tipo)) continue;
        dibujarDecoracionMapa(dctx, dec, dec.x * ts, dec.y * ts, mapa, 0, true);
        totalEst++;
      }
    }

    versionCacheIncremental += 1;
    cacheEstaticoMapa = {
      mapaId: mapa.id,
      version: versionCacheIncremental,
      anchoPx: anchoEsperado,
      altoPx: altoEsperado,
      totalDecoracionesEstaticas: totalEst,
      canvasTerreno: cvTerreno,
      canvasDecoracion: cvDec
    };
    return cacheEstaticoMapa;
  }

  function blitearRegionCache(ctx, canvasOrigen, mapa, vista) {
    if (!ctx || !canvasOrigen || !mapa) return false;
    const ts = Juego.config.TILE_SIZE;
    const camX = vista ? vista.camX : 0;
    const camY = vista ? vista.camY : 0;
    const cols = vista ? vista.cols : Juego.config.MAPA_COLS;
    const filas = vista ? vista.filas : Juego.config.MAPA_FILAS;
    const destXBase = vista ? vista.offsetX || 0 : 0;
    const destYBase = vista ? vista.offsetY || 0 : 0;

    const sx = Math.max(0, Math.floor(camX * ts));
    const sy = Math.max(0, Math.floor(camY * ts));
    const sw = Math.min(canvasOrigen.width - sx, Math.floor(cols * ts));
    const sh = Math.min(canvasOrigen.height - sy, Math.floor(filas * ts));
    if (sw <= 0 || sh <= 0) return false;

    ctx.drawImage(canvasOrigen, sx, sy, sw, sh, Math.floor(destXBase), Math.floor(destYBase), sw, sh);
    return true;
  }

  function dibujarCapaTerrenoVisible(ctx, mapa, vistaOrCamX, camYOpcional) {
    const entry = construirCacheEstaticoMapa(mapa);
    if (!entry || !entry.canvasTerreno) return false;
    const vista =
      vistaOrCamX && typeof vistaOrCamX === 'object'
        ? vistaOrCamX
        : {
            camX: vistaOrCamX || 0,
            camY: camYOpcional || 0,
            cols: Juego.config.MAPA_COLS,
            filas: Juego.config.MAPA_FILAS,
            offsetX: 0,
            offsetY: 0
          };
    return blitearRegionCache(ctx, entry.canvasTerreno, mapa, vista);
  }

  function dibujarCapaDecoracionEstaticaVisible(ctx, mapa, vista) {
    const entry = construirCacheEstaticoMapa(mapa);
    if (!entry || !entry.canvasDecoracion) return false;
    return blitearRegionCache(ctx, entry.canvasDecoracion, mapa, vista);
  }

  function dibujarCapaEstaticaVisible(ctx, mapa, camX, camY) {
    const vista = {
      camX: camX || 0,
      camY: camY || 0,
      cols: Juego.config.MAPA_COLS,
      filas: Juego.config.MAPA_FILAS,
      offsetX: 0,
      offsetY: 0
    };
    const okT = dibujarCapaTerrenoVisible(ctx, mapa, vista);
    const okD = dibujarCapaDecoracionEstaticaVisible(ctx, mapa, vista);
    return okT && okD;
  }

  function obtenerInfoCacheEstatico() {
    return {
      mapaId: cacheEstaticoMapa.mapaId,
      version: cacheEstaticoMapa.version,
      anchoPx: cacheEstaticoMapa.anchoPx,
      altoPx: cacheEstaticoMapa.altoPx,
      totalDecoracionesEstaticas: cacheEstaticoMapa.totalDecoracionesEstaticas,
      listo: Boolean(cacheEstaticoMapa.canvasTerreno && cacheEstaticoMapa.canvasDecoracion)
    };
  }

  function calcularHuellaCanvas(cv) {
    if (!cv) return '0:0x0';
    const ctx = cv.getContext('2d');
    if (!ctx) return '0:' + cv.width + 'x' + cv.height;
    try {
      const data = ctx.getImageData(0, 0, cv.width, cv.height).data;
      let h = 2166136261 >>> 0;
      const paso = Math.max(4, Math.floor(data.length / 4096) * 4);
      for (let i = 0; i < data.length; i += paso) {
        h ^= data[i];
        h = Math.imul(h, 16777619);
      }
      return (h >>> 0).toString(16) + ':' + cv.width + 'x' + cv.height;
    } catch (_err) {
      return 'tainted:' + cv.width + 'x' + cv.height;
    }
  }

  function calcularHuellaCapaEstatica(mapa) {
    const entry = construirCacheEstaticoMapa(mapa);
    if (!entry) return 'null';
    return {
      mapaId: entry.mapaId,
      version: entry.version,
      terreno: calcularHuellaCanvas(entry.canvasTerreno),
      decoracion: calcularHuellaCanvas(entry.canvasDecoracion)
    };
  }

  function dibujarAnimacionesTilesVisible(ctx, mapa, camXOrVista, camYOrMapa2, tsOpcional, tiempoOpcional, reducidoOpcional) {
    let vista, tiempo, reducido, ts;
    if (camXOrVista && typeof camXOrVista === 'object') {
      vista = camXOrVista;
      ts = Juego.config.TILE_SIZE;
      tiempo = camYOrMapa2 || 0;
      reducido = Boolean(tsOpcional);
    } else {
      vista = {
        camX: camXOrVista || 0,
        camY: camYOrMapa2 || 0,
        cols: Juego.config.MAPA_COLS,
        filas: Juego.config.MAPA_FILAS,
        offsetX: 0,
        offsetY: 0
      };
      ts = tsOpcional || Juego.config.TILE_SIZE;
      tiempo = tiempoOpcional || 0;
      reducido = Boolean(reducidoOpcional);
    }
    if (reducido || !mapa) return 0;

    let tilesAnimados = 0;
    const colsVis = Math.min(vista.cols, mapa.ancho - vista.camX);
    const filasVis = Math.min(vista.filas, mapa.alto - vista.camY);

    // Se dibuja SIEMPRE antes de canvasDecoracion, usando dibujarTileVivo para conservar variación del terreno
    for (let vy = 0; vy < filasVis; vy++) {
      const my = vista.camY + vy;
      if (my < 0 || my >= mapa.alto) continue;
      for (let vx = 0; vx < colsVis; vx++) {
        const mx = vista.camX + vx;
        if (mx < 0 || mx >= mapa.ancho) continue;
        const tipoTile = Juego.mapa.obtenerTile(mx, my);
        if (tipoTile === Juego.config.TILES.AGUA || tipoTile === Juego.config.TILES.PASTO) {
          const px = (vista.offsetX || 0) + vx * ts;
          const py = (vista.offsetY || 0) + vy * ts;
          dibujarTileVivo(ctx, mapa, tipoTile, mx, my, px, py, ts, tiempo, false);
          tilesAnimados++;
        }
      }
    }
    return tilesAnimados;
  }

  function dibujarTileVivo(ctx, mapa, tipoTile, mx, my, px, py, tileSize, tiempo, reducido) {
    ctx.fillStyle = obtenerColorTileMapa(mapa, tipoTile, mx, my);
    ctx.fillRect(px, py, tileSize, tileSize);

    const variacion =
      Juego.mapa.mapaVariacion[my] && Juego.mapa.mapaVariacion[my][mx] !== undefined
        ? Juego.mapa.mapaVariacion[my][mx]
        : 0;

    if (tipoTile === Juego.config.TILES.SUELO) {
      if (variacion === 1) {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
        ctx.fillRect(px + 3, py + 5, 2, 1);
        ctx.fillRect(px + 10, py + 11, 2, 1);
      } else if (variacion === 2) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
        ctx.fillRect(px + 6, py + 3, 2, 1);
        ctx.fillRect(px + 12, py + 9, 1, 1);
      } else if (variacion === 3) {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.08)';
        ctx.fillRect(px + 4, py + 12, 3, 1);
      }
    } else if (tipoTile === Juego.config.TILES.PASTO) {
      const vaiven = reducido
        ? 0
        : Math.round(Math.sin(tiempo * 2.4 + mx * 0.8 + my * 0.5));
      ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
      if (variacion === 0 || variacion === 2) {
        ctx.fillRect(px + 3 + vaiven, py + 4, 1, 2);
        ctx.fillRect(px + 3, py + 6, 1, 2);
      }
      if (variacion === 1 || variacion === 3) {
        ctx.fillRect(px + 11 + vaiven, py + 9, 1, 2);
        ctx.fillRect(px + 11, py + 11, 1, 2);
      }
      ctx.fillStyle = 'rgba(0, 0, 0, 0.12)';
      ctx.fillRect(px + 7, py + 12, 2, 1);
    } else if (tipoTile === Juego.config.TILES.AGUA) {
      const desp = reducido ? 0 : Math.floor(tiempo * 5 + my) % 6;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.24)';
      ctx.fillRect(px + ((2 + desp) % 12), py + 4, 4, 1);
      ctx.fillRect(px + ((8 + desp) % 11), py + 10, 4, 1);
      ctx.fillStyle = 'rgba(0, 0, 0, 0.16)';
      ctx.fillRect(px, py, tileSize, 1);
    } else if (tipoTile === Juego.config.TILES.MURO) {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
      ctx.fillRect(px, py, tileSize, 2);
      ctx.fillStyle = 'rgba(0, 0, 0, 0.25)';
      ctx.fillRect(px, py + tileSize - 2, tileSize, 2);
      if (variacion === 1 || variacion === 3) {
        ctx.fillRect(px + 5, py + 5, 4, 2);
      } else {
        ctx.fillRect(px + 8, py + 9, 5, 2);
      }
    }
  }

  function dibujarDecoracionMapa(ctx, dec, px, py, mapa, tiempo, reducido) {
    const kitOff = obtenerCanvasDecoracionOffscreen(mapa, dec);
    if (kitOff) {
      const esFauna = dec.tipo === 'fauna' || dec.tipo === 'carpa' || dec.tipo === 'grulla' || dec.tipo === 'mariposa';
      const bob = esFauna && !reducido ? Math.round(Math.sin(tiempo * 3.4 + dec.x + dec.y)) : 0;
      ctx.drawImage(kitOff, px, py + bob);
      if (!reducido && (dec.tipo === 'farol' || dec.tipo === 'antorcha' || dec.tipo === 'brasero')) {
        const parp = Math.floor(tiempo * 8 + dec.x) % 2;
        ctx.fillStyle = 'rgba(253, 224, 71, 0.18)';
        ctx.fillRect(px + 2 - parp, py + 1, 12 + parp * 2, 8);
      }
      return;
    }

    const tema = mapa && mapa.tema ? mapa.tema : {};
    // Sombra base bajo objeto decorativo
    ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
    ctx.fillRect(px + 3, py + 12, 10, 3);

    if (dec.tipo === 'antorcha' || dec.tipo === 'brasero') {
      const parpadeo = reducido ? 0 : Math.floor(tiempo * 10 + dec.x) % 2;
      if (dec.tipo === 'antorcha') {
        ctx.fillStyle = '#78350f';
        ctx.fillRect(px + 7, py + 6, 2, 8);
        ctx.fillStyle = '#475569';
        ctx.fillRect(px + 6, py + 5, 4, 2);
      } else {
        ctx.fillStyle = '#334155';
        ctx.fillRect(px + 4, py + 9, 8, 5);
        ctx.fillStyle = '#64748b';
        ctx.fillRect(px + 3, py + 8, 10, 2);
      }
      // Llama parpadeante y halo cálido
      if (!reducido) {
        ctx.fillStyle = 'rgba(251, 146, 60, 0.18)';
        ctx.fillRect(px + 2 - parpadeo, py + 1, 12 + parpadeo * 2, 9);
      }
      ctx.fillStyle = parpadeo === 0 ? '#f97316' : '#fb923c';
      ctx.fillRect(px + 6, py + 3 + parpadeo, 4, 4);
      ctx.fillStyle = '#fef08a';
      ctx.fillRect(px + 7, py + 4 + parpadeo, 2, 2);
    } else if (dec.tipo === 'arbol') {
      const estilo = tema.estiloArbol || 'roble';
      const vaiven = reducido ? 0 : Math.round(Math.sin(tiempo * 1.6 + dec.x) * 0.6);
      ctx.fillStyle = '#713f12';
      ctx.fillRect(px + 6, py + 9, 4, 5);
      if (estilo === 'pino') {
        ctx.fillStyle = '#14532d';
        ctx.fillRect(px + 4 + vaiven, py + 2, 8, 4);
        ctx.fillRect(px + 2 + vaiven, py + 5, 12, 5);
        ctx.fillStyle = '#4d7c0f';
        ctx.fillRect(px + 6 + vaiven, py + 1, 4, 2);
      } else if (estilo === 'sakura') {
        ctx.fillStyle = '#db2777';
        ctx.fillRect(px + 3 + vaiven, py + 2, 10, 7);
        ctx.fillStyle = '#fbcfe8';
        ctx.fillRect(px + 4 + vaiven, py + 3, 7, 4);
      } else if (estilo === 'palma') {
        ctx.fillStyle = '#15803d';
        ctx.fillRect(px + 2 + vaiven, py + 3, 12, 3);
        ctx.fillRect(px + 4 + vaiven, py + 1, 8, 3);
        ctx.fillStyle = '#4ade80';
        ctx.fillRect(px + 5 + vaiven, py + 3, 6, 2);
      } else {
        ctx.fillStyle = tema.pasto || '#166534';
        ctx.fillRect(px + 3 + vaiven, py + 2, 10, 8);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.16)';
        ctx.fillRect(px + 4 + vaiven, py + 3, 6, 3);
      }
    } else if (dec.tipo === 'roca') {
      ctx.fillStyle = '#475569';
      ctx.fillRect(px + 3, py + 7, 10, 6);
      ctx.fillStyle = '#64748b';
      ctx.fillRect(px + 4, py + 6, 7, 4);
      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(px + 5, py + 6, 3, 2);
    } else if (dec.tipo === 'ruina') {
      ctx.fillStyle = '#64748b';
      ctx.fillRect(px + 4, py + 4, 3, 10);
      ctx.fillRect(px + 9, py + 7, 3, 7);
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(px + 4, py + 4, 3, 2);
      ctx.fillRect(px + 9, py + 7, 3, 2);
    } else if (dec.tipo === 'estatua') {
      ctx.fillStyle = '#475569';
      ctx.fillRect(px + 4, py + 10, 8, 4);
      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(px + 5, py + 3, 6, 7);
      ctx.fillStyle = '#e2e8f0';
      ctx.fillRect(px + 6, py + 2, 4, 3);
    }
  }


  function renderizarMinimapa(mapa, canvasDestinoOpcional) {
    const mini = canvasDestinoOpcional || document.getElementById('minimapa-canvas');
    if (!mini || !mapa) return;
    const mctx = mini.getContext('2d');
    if (!mctx) return;

    const usarTilesLive = Juego.mapa.mapaTiles && mapa.id === (Juego.estado && Juego.estado.mapaActual);
    mctx.setTransform(1, 0, 0, 1, 0, 0);
    mctx.globalAlpha = 1;
    mctx.globalCompositeOperation = 'source-over';
    mctx.imageSmoothingEnabled = false;
    mctx.fillStyle = '#0b0d12';
    mctx.fillRect(0, 0, mini.width, mini.height);

    const escala = Math.max(
      1,
      Math.floor(Math.min(mini.width / mapa.ancho, mini.height / mapa.alto))
    );
    const offsetX = Math.floor((mini.width - mapa.ancho * escala) / 2);
    const offsetY = Math.floor((mini.height - mapa.alto * escala) / 2);

    for (let y = 0; y < mapa.alto; y++) {
      for (let x = 0; x < mapa.ancho; x++) {
        let tipoTile = Juego.config.TILES.MURO;
        if (usarTilesLive && Juego.mapa.mapaTiles[y]) {
          tipoTile = Juego.mapa.mapaTiles[y][x];
        } else if (mapa.tiles && mapa.tiles[y]) {
          const ch = mapa.tiles[y][x];
          tipoTile = ch in Juego.config.TILE_CHARS ? Juego.config.TILE_CHARS[ch] : Juego.config.TILES.MURO;
        }
        mctx.fillStyle = obtenerColorTileMapa(mapa, tipoTile, x, y);
        mctx.fillRect(offsetX + x * escala, offsetY + y * escala, escala, escala);
      }
    }

    for (const con of mapa.conexiones || []) {
      mctx.fillStyle = mapa.tema ? mapa.tema.portal : '#a855f7';
      mctx.fillRect(
        offsetX + con.x * escala,
        offsetY + con.y * escala,
        escala,
        escala
      );
    }

    for (const obj of mapa.objetos || []) {
      if (obj.tipo === 'muro_secreto' && Juego.mapa.esSecretoDescubierto(obj.id)) {
        mctx.fillStyle = mapa.tema ? mapa.tema.suelo : '#c4a876';
        mctx.fillRect(offsetX + obj.x * escala, offsetY + obj.y * escala, escala, escala);
      } else if (obj.tipo === 'atajo') {
        mctx.fillStyle = mapa.tema ? mapa.tema.atajo : '#38bdf8';
        mctx.fillRect(offsetX + obj.x * escala, offsetY + obj.y * escala, escala, escala);
      } else if (obj.tipo === 'carta' && !Juego.estado.cartasObtenidas.includes(obj.cartaId)) {
        mctx.fillStyle = '#ecc94b';
        mctx.fillRect(offsetX + obj.x * escala, offsetY + obj.y * escala, escala, escala);
      } else if (obj.tipo === 'jefe') {
        const jefe = Juego.mapa.obtenerJefePorId(obj.jefeId);
        mctx.fillStyle = jefe ? jefe.color : '#f43f5e';
        mctx.fillRect(offsetX + obj.x * escala, offsetY + obj.y * escala, escala, escala);
      }
    }

    for (const s of typeof Juego.mapa.obtenerSitiosEnMapa === 'function' ? Juego.mapa.obtenerSitiosEnMapa(mapa.id) : []) {
      mctx.fillStyle = Juego.mapa.esSitioDescubierto(s.id) ? '#4ade80' : '#f59e0b';
      mctx.fillRect(offsetX + s.posicion.x * escala, offsetY + s.posicion.y * escala, escala, escala);
    }

    for (const n of typeof Juego.mapa.obtenerNpcsEnMapa === 'function' ? Juego.mapa.obtenerNpcsEnMapa(mapa.id) : []) {
      if (!n.posicionActual) continue;
      mctx.fillStyle = '#22d3ee';
      mctx.fillRect(offsetX + n.posicionActual.x * escala, offsetY + n.posicionActual.y * escala, escala, escala);
    }

    for (const mk of Juego.estado.marcadoresMinimapa || []) {
      if (mk.mapa !== mapa.id) continue;
      if (mk.tipo === 'radio' && mk.radio > 0) {
        const cx = offsetX + mk.x * escala + escala / 2;
        const cy = offsetY + mk.y * escala + escala / 2;
        const radPx = Math.max(4, mk.radio * escala);
        mctx.save();
        mctx.fillStyle = 'rgba(34, 211, 238, 0.22)';
        mctx.strokeStyle = mk.color || '#22d3ee';
        mctx.lineWidth = 1;
        mctx.beginPath();
        mctx.arc(cx, cy, radPx, 0, Math.PI * 2);
        mctx.fill();
        mctx.stroke();
        mctx.restore();
      } else {
        mctx.fillStyle = mk.color || '#22d3ee';
        mctx.fillRect(offsetX + mk.x * escala - 1, offsetY + mk.y * escala - 1, escala + 2, escala + 2);
      }
    }

    if (Juego.estado && Juego.estado.mapaActual === mapa.id) {
      mctx.fillStyle = '#ffffff';
      mctx.fillRect(
        offsetX + Juego.estado.jugador.x * escala,
        offsetY + Juego.estado.jugador.y * escala,
        escala,
        escala
      );
    }
    if (!canvasDestinoOpcional && Juego.nucleo && Juego.nucleo.ANIM) {
      Juego.nucleo.ANIM.minimapaSucio = false;
    }
  }


  Object.assign(Juego.mapa, {
    dibujarSprite: dibujarSprite,
    dibujarPersonaje: dibujarPersonaje,
    dibujarPersonajeDetalle: dibujarPersonajeDetalle,
    obtenerColorTileMapa: obtenerColorTileMapa,
    obtenerZonaEnTile: obtenerZonaEnTile,
    esDecoracionAnimada: esDecoracionAnimada,
    invalidarCacheEstaticoMapa: invalidarCacheEstaticoMapa,
    construirCacheEstaticoMapa: construirCacheEstaticoMapa,
    dibujarCapaTerrenoVisible: dibujarCapaTerrenoVisible,
    dibujarCapaDecoracionEstaticaVisible: dibujarCapaDecoracionEstaticaVisible,
    dibujarCapaEstaticaVisible: dibujarCapaEstaticaVisible,
    obtenerInfoCacheEstatico: obtenerInfoCacheEstatico,
    calcularHuellaCapaEstatica: calcularHuellaCapaEstatica,
    dibujarAnimacionesTilesVisible: dibujarAnimacionesTilesVisible,
    dibujarTileVivo: dibujarTileVivo,
    dibujarDecoracionMapa: dibujarDecoracionMapa,
    renderizarMinimapa: renderizarMinimapa
  });
})();

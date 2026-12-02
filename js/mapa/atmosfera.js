// === CAPA ATMOSFERICA DINAMICA EN PANTALLA COMPLETA: NUBES Y NIEBLA PIXEL ART (FASE 3) ===
(function () {
  'use strict';
  const Juego = window.Juego;

  const PRESETS_CULTURA = {
    central: {
      nubes: { activa: true, densidad: 0.45, opacidadSombra: 0.12, opacidadAlta: 0.09 },
      niebla: { activa: true, tipo: 'bruma', densidad: 0.32, opacidad: 0.10, color: '#e2e8f0' },
      viento: { x: 6.5, y: 2.2 }
    },
    nordica: {
      nubes: { activa: true, densidad: 0.58, opacidadSombra: 0.14, opacidadAlta: 0.12 },
      niebla: { activa: true, tipo: 'nieve', densidad: 0.50, opacidad: 0.14, color: '#dbeafe' },
      viento: { x: 10.5, y: 3.0 }
    },
    mexica: {
      nubes: { activa: true, densidad: 0.56, opacidadSombra: 0.15, opacidadAlta: 0.11 },
      niebla: { activa: true, tipo: 'densa', densidad: 0.55, opacidad: 0.15, color: '#d1fae5' },
      viento: { x: 6.0, y: 2.0 }
    },
    griega: {
      nubes: { activa: true, densidad: 0.40, opacidadSombra: 0.11, opacidadAlta: 0.08 },
      niebla: { activa: true, tipo: 'bruma', densidad: 0.28, opacidad: 0.09, color: '#f1f5f9' },
      viento: { x: 7.5, y: 1.8 }
    },
    japonesa: {
      nubes: { activa: true, densidad: 0.46, opacidadSombra: 0.12, opacidadAlta: 0.10 },
      niebla: { activa: true, tipo: 'bruma', densidad: 0.42, opacidad: 0.12, color: '#fae8ff' },
      viento: { x: 5.5, y: 2.5 }
    },
    yoruba: {
      nubes: { activa: true, densidad: 0.60, opacidadSombra: 0.15, opacidadAlta: 0.11 },
      niebla: { activa: true, tipo: 'densa', densidad: 0.58, opacidad: 0.16, color: '#d9f99d' },
      viento: { x: 6.2, y: 2.4 }
    },
    egipcia: {
      nubes: { activa: true, densidad: 0.28, opacidadSombra: 0.10, opacidadAlta: 0.07 },
      niebla: { activa: true, tipo: 'arena', densidad: 0.44, opacidad: 0.13, color: '#fde68a' },
      viento: { x: 11.5, y: 1.8 }
    },
    china: {
      nubes: { activa: true, densidad: 0.50, opacidadSombra: 0.13, opacidadAlta: 0.11 },
      niebla: { activa: true, tipo: 'bruma', densidad: 0.46, opacidad: 0.13, color: '#e2e8f0' },
      viento: { x: 5.8, y: 2.2 }
    },
    hindu: {
      nubes: { activa: true, densidad: 0.44, opacidadSombra: 0.13, opacidadAlta: 0.09 },
      niebla: { activa: true, tipo: 'bruma', densidad: 0.36, opacidad: 0.11, color: '#fef3c7' },
      viento: { x: 6.8, y: 2.0 }
    },
    coreana: {
      nubes: { activa: true, densidad: 0.52, opacidadSombra: 0.14, opacidadAlta: 0.10 },
      niebla: { activa: true, tipo: 'densa', densidad: 0.52, opacidad: 0.15, color: '#cbd5e1' },
      viento: { x: 7.0, y: 2.6 }
    },
    celta: {
      nubes: { activa: true, densidad: 0.64, opacidadSombra: 0.15, opacidadAlta: 0.12 },
      niebla: { activa: true, tipo: 'densa', densidad: 0.66, opacidad: 0.17, color: '#cbd5e1' },
      viento: { x: 8.5, y: 2.8 }
    },
    inca: {
      nubes: { activa: true, densidad: 0.54, opacidadSombra: 0.14, opacidadAlta: 0.13 },
      niebla: { activa: true, tipo: 'bruma', densidad: 0.45, opacidad: 0.13, color: '#e0f2fe' },
      viento: { x: 9.0, y: 3.2 }
    },
    cueva: {
      nubes: { activa: false, densidad: 0, opacidadSombra: 0, opacidadAlta: 0 },
      niebla: { activa: true, tipo: 'penumbra', densidad: 0.42, opacidad: 0.14, color: '#1e293b' },
      viento: { x: 2.0, y: 0.8 }
    }
  };

  const estadoAtm = {
    offsetNubesX: 0,
    offsetNubesY: 0,
    offsetNieblaX: 0,
    offsetNieblaY: 0,
    pausado: false,
    efectosReducidos: false,
    ultimoMapaId: null,
    configActual: null,
    overrideGlobal: null,
    overridesPorMapa: {}
  };

  // Sellos pixel art reutilizables (patrones ortogonales alineados a rejilla entera)
  const CLOUD_STAMPS = [
    [
      '....111111......',
      '..1111111111....',
      '.1111111111111..',
      '111111111111111.',
      '.1111111111111..',
      '...111111111....'
    ],
    [
      '.....11111......',
      '..1111111111....',
      '11111111111111..',
      '.111111111111...',
      '...1111111......'
    ],
    [
      '...11111....',
      '.111111111..',
      '11111111111.',
      '.111111111..',
      '...11111....'
    ]
  ];

  // Caché de tramado Bayer 4x4 por color para capas de niebla pixel art
  const cacheTramaNiebla = new Map();
  let nubesAltasCanvas = null;
  let nubesAltasCtx = null;

  function normalizarClave(cultura) {
    if (!cultura || typeof cultura !== 'string') return 'central';
    return cultura
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim() || 'central';
  }

  function clonarCfg(src) {
    return {
      nubes: { ...src.nubes },
      niebla: { ...src.niebla },
      viento: { ...src.viento }
    };
  }

  function mezclarCfg(base, par) {
    if (!par || typeof par !== 'object') return base;
    if (typeof par.nubes === 'boolean') {
      base.nubes.activa = par.nubes;
    } else if (par.nubes && typeof par.nubes === 'object') {
      Object.assign(base.nubes, par.nubes);
    }
    if (typeof par.niebla === 'boolean') {
      base.niebla.activa = par.niebla;
    } else if (par.niebla && typeof par.niebla === 'object') {
      Object.assign(base.niebla, par.niebla);
    }
    if (par.viento && typeof par.viento === 'object') {
      if (typeof par.viento.x === 'number') base.viento.x = par.viento.x;
      if (typeof par.viento.y === 'number') base.viento.y = par.viento.y;
    }
    return base;
  }

  function obtenerConfigMapa(mapa) {
    const cfgGlobal = (Juego.config && Juego.config.ATMOSFERA) || {};
    const esCueva = Boolean(mapa && (mapa.visionLimitada || /^subzona_/.test(mapa.id || '')));
    const clave = esCueva ? 'cueva' : normalizarClave(mapa && mapa.cultura);
    const preset = PRESETS_CULTURA[clave] || PRESETS_CULTURA.central;
    const res = clonarCfg(preset);

    if (cfgGlobal.ACTIVA === false) {
      res.nubes.activa = false;
      res.niebla.activa = false;
    }
    if (mapa && mapa.atmosfera) {
      mezclarCfg(res, mapa.atmosfera);
    }
    if (estadoAtm.overrideGlobal) {
      mezclarCfg(res, estadoAtm.overrideGlobal);
    }
    if (mapa && mapa.id && estadoAtm.overridesPorMapa[mapa.id]) {
      mezclarCfg(res, estadoAtm.overridesPorMapa[mapa.id]);
    }
    // En interiores cerrados (cuevas) nunca se dibujan nubes exteriores salvo anulación explícita por mapaId
    if (esCueva && !(mapa && mapa.id && estadoAtm.overridesPorMapa[mapa.id] && estadoAtm.overridesPorMapa[mapa.id].nubes === true)) {
      res.nubes.activa = false;
    }
    const maxNiebla = typeof cfgGlobal.MAX_OPACIDAD_NIEBLA === 'number' ? cfgGlobal.MAX_OPACIDAD_NIEBLA : 0.22;
    const maxAlta = typeof cfgGlobal.MAX_OPACIDAD_NUBES_ALTAS === 'number' ? cfgGlobal.MAX_OPACIDAD_NUBES_ALTAS : 0.14;
    res.niebla.opacidad = Math.min(maxNiebla, Math.max(0, res.niebla.opacidad || 0.12));
    res.nubes.opacidadAlta = Math.min(maxAlta, Math.max(0, res.nubes.opacidadAlta || 0.1));
    return res;
  }

  // Contrato público: Juego.mapa.atmosfera.configurar({ nubes, niebla, viento })
  function configurar(opciones) {
    if (!opciones || typeof opciones !== 'object') {
      estadoAtm.overrideGlobal = null;
      return obtenerConfigMapa(Juego.mapa && Juego.mapa.obtenerMapaActual ? Juego.mapa.obtenerMapaActual() : null);
    }
    if (opciones.reiniciar) {
      estadoAtm.overrideGlobal = null;
      if (opciones.mapaId) delete estadoAtm.overridesPorMapa[opciones.mapaId];
      else estadoAtm.overridesPorMapa = {};
      return obtenerConfigMapa(Juego.mapa && Juego.mapa.obtenerMapaActual ? Juego.mapa.obtenerMapaActual() : null);
    }
    const copia = {};
    if ('nubes' in opciones) copia.nubes = typeof opciones.nubes === 'object' ? { ...opciones.nubes } : Boolean(opciones.nubes);
    if ('niebla' in opciones) copia.niebla = typeof opciones.niebla === 'object' ? { ...opciones.niebla } : Boolean(opciones.niebla);
    if (opciones.viento && typeof opciones.viento === 'object') copia.viento = { ...opciones.viento };

    if (opciones.mapaId) {
      const prev = estadoAtm.overridesPorMapa[opciones.mapaId] || {};
      estadoAtm.overridesPorMapa[opciones.mapaId] = mezclarCfg(
        clonarCfg(PRESETS_CULTURA.central),
        { ...prev, ...copia }
      );
    } else {
      estadoAtm.overrideGlobal = { ...(estadoAtm.overrideGlobal || {}), ...copia };
    }
    const mapa = Juego.mapa && Juego.mapa.obtenerMapaActual ? Juego.mapa.obtenerMapaActual() : null;
    estadoAtm.configActual = obtenerConfigMapa(mapa);
    return estadoAtm.configActual;
  }

  function sincronizarEstado() {
    const pausado = Boolean(Juego.nucleo && typeof Juego.nucleo.estaMundoEnPausa === 'function' && Juego.nucleo.estaMundoEnPausa());
    const reducido = Boolean(Juego.nucleo && typeof Juego.nucleo.estaEfectosReducidos === 'function' && Juego.nucleo.estaEfectosReducidos());
    estadoAtm.pausado = pausado;
    estadoAtm.efectosReducidos = reducido;
    const mapa = Juego.mapa && typeof Juego.mapa.obtenerMapaActual === 'function' ? Juego.mapa.obtenerMapaActual() : null;
    estadoAtm.ultimoMapaId = mapa ? mapa.id : null;
    estadoAtm.configActual = obtenerConfigMapa(mapa);
    return estadoAtm;
  }

  function actualizar(dt) {
    sincronizarEstado();
    if (estadoAtm.pausado || estadoAtm.efectosReducidos) return false;
    const cfg = estadoAtm.configActual || obtenerConfigMapa(null);
    const vx = cfg.viento ? cfg.viento.x : 7;
    const vy = cfg.viento ? cfg.viento.y : 2.5;
    const delta = Math.max(0, Math.min(0.1, Number(dt) || 0));
    estadoAtm.offsetNubesX = (estadoAtm.offsetNubesX + vx * delta) % 512;
    estadoAtm.offsetNubesY = (estadoAtm.offsetNubesY + vy * delta) % 512;
    estadoAtm.offsetNieblaX = (estadoAtm.offsetNieblaX + vx * 0.45 * delta) % 256;
    estadoAtm.offsetNieblaY = (estadoAtm.offsetNieblaY + vy * 0.25 * delta) % 256;
    return true;
  }

  function obtenerTramaBayer(color, nivel) {
    if (typeof document === 'undefined') return null;
    const key = String(color) + ':' + nivel;
    if (cacheTramaNiebla.has(key)) return cacheTramaNiebla.get(key);
    const cv = document.createElement('canvas');
    cv.width = 4;
    cv.height = 4;
    const c = cv.getContext('2d');
    if (!c) return null;
    c.imageSmoothingEnabled = false;
    c.fillStyle = color;
    const bayer = [
      [0, 8, 2, 10],
      [12, 4, 14, 6],
      [3, 11, 1, 9],
      [15, 7, 13, 5]
    ];
    for (let y = 0; y < 4; y++) {
      for (let x = 0; x < 4; x++) {
        if (bayer[y][x] < nivel) c.fillRect(x, y, 1, 1);
      }
    }
    cacheTramaNiebla.set(key, cv);
    return cv;
  }

  function dibujarSelloNubePixel(ctx, stamp, px, py, escalaBloque) {
    const bw = Math.max(1, Math.floor(escalaBloque));
    for (let y = 0; y < stamp.length; y++) {
      const row = stamp[y];
      let runStart = -1;
      for (let x = 0; x <= row.length; x++) {
        const solid = x < row.length && row[x] === '1';
        if (solid && runStart === -1) runStart = x;
        else if (!solid && runStart !== -1) {
          ctx.fillRect(px + runStart * bw, py + y * bw, (x - runStart) * bw, bw);
          runStart = -1;
        }
      }
    }
  }

  // Capa 5.5: Sombras de nubes sobre terreno (dinámica, no toca caché estático de tiles)
  function dibujarSombrasNubes(ctx, mapa, vista, reducido) {
    sincronizarEstado();
    if (!ctx || !mapa || !vista || reducido) return false;
    const cfg = estadoAtm.configActual || obtenerConfigMapa(mapa);
    if (!cfg.nubes || !cfg.nubes.activa || (cfg.nubes.densidad || 0) <= 0) return false;

    const ts = Juego.config.TILE_SIZE || 16;
    const celW = 144;
    const celH = 112;
    const camPxX = Math.floor((vista.camX || 0) * ts - (vista.offsetX || 0));
    const camPxY = Math.floor((vista.camY || 0) * ts - (vista.offsetY || 0));
    const ox = Math.floor(estadoAtm.offsetNubesX - camPxX);
    const oy = Math.floor(estadoAtm.offsetNubesY - camPxY);

    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = cfg.nubes.opacidadSombra || 0.12;
    ctx.fillStyle = '#070b14';

    const colIni = Math.floor(-ox / celW) - 1;
    const colFin = Math.ceil((vista.anchoLogico - ox) / celW) + 1;
    const filaIni = Math.floor(-oy / celH) - 1;
    const filaFin = Math.ceil((vista.altoLogico - oy) / celH) + 1;
    const umbral = Math.max(0.15, Math.min(0.95, cfg.nubes.densidad || 0.45));

    for (let cy = filaIni; cy <= filaFin; cy++) {
      for (let cx = colIni; cx <= colFin; cx++) {
        const h = (((cx * 73856093) ^ (cy * 19349663)) >>> 0) % 100;
        if (h / 100 >= umbral) continue;
        const stamp = CLOUD_STAMPS[h % CLOUD_STAMPS.length];
        const px = Math.floor(cx * celW + ox + ((h * 7) % 36));
        const py = Math.floor(cy * celH + oy + ((h * 13) % 28));
        dibujarSelloNubePixel(ctx, stamp, px, py, 3);
      }
    }

    ctx.restore();
    return true;
  }

  // Capa 5.8: Bandas y trama pixel art de niebla ambiental por debajo de personaje/NPCs/jefes/destellos
  function dibujarNiebla(ctx, mapa, vista, reducido) {
    sincronizarEstado();
    if (!ctx || !mapa || !vista || reducido) return false;
    const cfg = estadoAtm.configActual || obtenerConfigMapa(mapa);
    if (!cfg.niebla || !cfg.niebla.activa || (cfg.niebla.opacidad || 0) <= 0) return false;

    const color = cfg.niebla.color || '#cbd5e1';
    const densidad = Math.max(0.15, Math.min(1, cfg.niebla.densidad || 0.4));
    const nivel = Math.max(3, Math.min(11, Math.round(densidad * 10)));
    const tile = obtenerTramaBayer(color, nivel);
    const ox = Math.floor(estadoAtm.offsetNieblaX);
    const oy = Math.floor(estadoAtm.offsetNieblaY);

    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = cfg.niebla.opacidad;

    const bandH = cfg.niebla.tipo === 'densa' ? 32 : 22;
    const pasoY = cfg.niebla.tipo === 'densa' ? 56 : 76;
    const patron = tile ? ctx.createPattern(tile, 'repeat') : null;
    ctx.fillStyle = patron || color;

    if (patron) {
      ctx.translate(ox, oy);
    }
    for (let y = -pasoY; y < vista.altoLogico + pasoY; y += pasoY) {
      const ySnap = Math.floor(y - oy + Math.sin((y + ox) * 0.04) * 3);
      ctx.fillRect(-ox, ySnap, vista.anchoLogico + 16, bandH);
    }

    ctx.restore();
    return true;
  }

  // Capa 11.5: Nubes altas semitransparentes en zonas exteriores con recorte limpio sobre entidades y destellos
  function dibujarNubesAltas(ctx, mapa, vista, reducido) {
    sincronizarEstado();
    if (!ctx || !mapa || !vista || reducido || typeof document === 'undefined') return false;
    const cfg = estadoAtm.configActual || obtenerConfigMapa(mapa);
    if (!cfg.nubes || !cfg.nubes.activa || (cfg.nubes.opacidadAlta || 0) <= 0) return false;

    const W = Math.max(16, Math.floor(vista.anchoLogico));
    const H = Math.max(16, Math.floor(vista.altoLogico));
    if (!nubesAltasCanvas) {
      nubesAltasCanvas = document.createElement('canvas');
      nubesAltasCtx = nubesAltasCanvas.getContext('2d');
    }
    if (nubesAltasCanvas.width !== W || nubesAltasCanvas.height !== H) {
      nubesAltasCanvas.width = W;
      nubesAltasCanvas.height = H;
    }

    const nc = nubesAltasCtx;
    if (!nc) return false;
    const ts = Juego.config.TILE_SIZE || 16;
    const camPxX = Math.floor((vista.camX || 0) * ts - (vista.offsetX || 0));
    const camPxY = Math.floor((vista.camY || 0) * ts - (vista.offsetY || 0));
    const ox = Math.floor(estadoAtm.offsetNubesX * 1.15 - camPxX);
    const oy = Math.floor(estadoAtm.offsetNubesY * 1.15 - camPxY);

    nc.save();
    nc.setTransform(1, 0, 0, 1, 0, 0);
    nc.imageSmoothingEnabled = false;
    nc.globalCompositeOperation = 'source-over';
    nc.globalAlpha = 1;
    nc.clearRect(0, 0, W, H);
    nc.fillStyle = '#f8fafc';

    const celW = 192;
    const celH = 144;
    const colIni = Math.floor(-ox / celW) - 1;
    const colFin = Math.ceil((W - ox) / celW) + 1;
    const filaIni = Math.floor(-oy / celH) - 1;
    const filaFin = Math.ceil((H - oy) / celH) + 1;
    const umbral = Math.max(0.12, Math.min(0.85, (cfg.nubes.densidad || 0.45) * 0.72));

    for (let cy = filaIni; cy <= filaFin; cy++) {
      for (let cx = colIni; cx <= colFin; cx++) {
        const h = (((cx * 2654435761) ^ (cy * 2246822519)) >>> 0) % 100;
        if (h / 100 >= umbral) continue;
        const stamp = CLOUD_STAMPS[(h + 1) % CLOUD_STAMPS.length];
        const px = Math.floor(cx * celW + ox + ((h * 11) % 44));
        const py = Math.floor(cy * celH + oy + ((h * 17) % 34));
        dibujarSelloNubePixel(nc, stamp, px, py, 2);
      }
    }

    // Recortar halos limpios sobre personaje, NPCs, jefes y destellos para garantizar 100% de visibilidad
    nc.globalCompositeOperation = 'destination-out';
    nc.fillStyle = '#000000';
    const despejarCaja = (cxPx, cyPx, radio) => {
      const r = Math.floor(radio);
      nc.fillRect(Math.floor(cxPx - r), Math.floor(cyPx - r), r * 2, r * 2);
    };
    const pj = Juego.nucleo && Juego.nucleo.ANIM && Juego.nucleo.ANIM.personaje;
    if (pj) {
      const pX = (vista.offsetX || 0) + (pj.renderX - vista.camX) * ts + 8;
      const pY = (vista.offsetY || 0) + (pj.renderY - vista.camY) * ts + 8;
      despejarCaja(pX, pY, 20);
    }
    for (const obj of mapa.objetos || []) {
      if (obj.tipo === 'jefe' || obj.tipo === 'hallazgo_oculto' || obj.tipo === 'hallazgo_excavacion' || obj.tipo === 'carta') {
        const oxPx = (vista.offsetX || 0) + (obj.x - vista.camX) * ts + 8;
        const oyPx = (vista.offsetY || 0) + (obj.y - vista.camY) * ts + 8;
        if (oxPx >= -24 && oxPx <= W + 24 && oyPx >= -24 && oyPx <= H + 24) {
          despejarCaja(oxPx, oyPx, obj.tipo === 'jefe' ? 18 : 12);
        }
      }
    }
    if (typeof Juego.mapa.obtenerNpcsEnMapa === 'function') {
      for (const npc of Juego.mapa.obtenerNpcsEnMapa(mapa.id) || []) {
        const nx = (vista.offsetX || 0) + (npc.posicion.x - vista.camX) * ts + 8;
        const ny = (vista.offsetY || 0) + (npc.posicion.y - vista.camY) * ts + 8;
        despejarCaja(nx, ny, 14);
      }
    }
    nc.restore();

    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = cfg.nubes.opacidadAlta || 0.1;
    ctx.drawImage(nubesAltasCanvas, 0, 0);
    ctx.restore();
    return true;
  }

  function obtenerEstadoDebug() {
    const mapa = Juego.mapa && typeof Juego.mapa.obtenerMapaActual === 'function' ? Juego.mapa.obtenerMapaActual() : null;
    const cfg = estadoAtm.configActual || obtenerConfigMapa(mapa);
    return {
      mapaId: mapa ? mapa.id : estadoAtm.ultimoMapaId,
      pausado: estadoAtm.pausado,
      efectosReducidos: estadoAtm.efectosReducidos,
      nubesActivo: Boolean(cfg.nubes && cfg.nubes.activa && !estadoAtm.efectosReducidos),
      nieblaActivo: Boolean(cfg.niebla && cfg.niebla.activa && !estadoAtm.efectosReducidos),
      nieblaTipo: (cfg.niebla && cfg.niebla.tipo) || 'ninguna',
      viento: { x: cfg.viento.x, y: cfg.viento.y },
      offsetNubesX: Math.round(estadoAtm.offsetNubesX * 100) / 100,
      offsetNubesY: Math.round(estadoAtm.offsetNubesY * 100) / 100,
      offsetNieblaX: Math.round(estadoAtm.offsetNieblaX * 100) / 100
    };
  }

  Juego.mapa.atmosfera = {
    configurar: configurar,
    obtenerConfigMapa: obtenerConfigMapa,
    sincronizarEstado: sincronizarEstado,
    actualizar: actualizar,
    dibujarSombrasNubes: dibujarSombrasNubes,
    dibujarNiebla: dibujarNiebla,
    dibujarNubesAltas: dibujarNubesAltas,
    obtenerEstadoDebug: obtenerEstadoDebug
  };
})();

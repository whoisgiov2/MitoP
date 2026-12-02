// === CUERPOS BASE DIFERENCIADOS, SILUETAS F/M, 16 PEINADOS, ROPA POR OFICIO Y ANCLAJES (FASE 2) ===
(function () {
  'use strict';
  const Juego = window.Juego;
  const datos = Juego.datos;
  const util = datos._vestuarioCanvasUtil;
  const esq = datos.ESQUELETO_PERSONAJE;

  // Perfiles base por complexión (mantenidos en márgenes seguros para los 153 ítems cosméticos)
  const PERFILES_COMPLEXION = {
    esbelta:  { headDx: 0, headDy: 0,  torsoW: 16, waistW: 12, hipW: 15, armW: 3, legW: 6, legH: 13 },
    compacta: { headDx: 0, headDy: 1,  torsoW: 18, waistW: 15, hipW: 18, armW: 4, legW: 7, legH: 12 },
    media:    { headDx: 0, headDy: 0,  torsoW: 18, waistW: 14, hipW: 17, armW: 4, legW: 7, legH: 13 },
    atletica: { headDx: 0, headDy: 0,  torsoW: 20, waistW: 14, hipW: 17, armW: 4, legW: 7, legH: 13 },
    robusta:  { headDx: 0, headDy: 0,  torsoW: 22, waistW: 19, hipW: 21, armW: 5, legW: 8, legH: 13 },
    alta:     { headDx: 0, headDy: -1, torsoW: 19, waistW: 14, hipW: 17, armW: 4, legW: 7, legH: 14 }
  };

  const PELOS_CON_MOVIMIENTO = new Set([
    'trenza_lateral',
    'ondulado_medio',
    'coleta_atras',
    'media_melena',
    'flequillo_largo',
    'largo_suelto'
  ]);

  function resolverPerfilAnatomico(complexion, genero) {
    const base = PERFILES_COMPLEXION[complexion] || PERFILES_COMPLEXION.media;
    const g = genero || 'n';
    const dSh = g === 'f' ? -2 : g === 'm' ? 2 : 0;
    const dWaist = g === 'f' ? -2 : g === 'm' ? 1 : 0;
    const dHip = g === 'f' ? 2 : g === 'm' ? -1 : 0;
    const dArm = g === 'f' && base.armW > 3 ? -1 : 0;
    const shW = Math.max(14, Math.min(24, base.torsoW + dSh));
    const waistW = Math.max(10, Math.min(20, base.waistW + dWaist));
    const hipW = Math.max(14, Math.min(22, base.hipW + dHip));
    const armW = Math.max(3, Math.min(5, base.armW + dArm));
    return {
      headDx: base.headDx,
      headDy: base.headDy,
      torsoW: shW,
      shW: shW,
      waistW: waistW,
      hipW: hipW,
      armW: armW,
      legW: base.legW,
      legH: base.legH,
      genero: g
    };
  }

  function construirAnclasCuerpo(complexion, genero) {
    const perf = resolverPerfilAnatomico(complexion, genero);
    const base = esq.anclas;
    const out = {};
    for (const ori of esq.orientaciones) {
      const b = base[ori];
      const dCabeza = perf.headDy;
      const dArmaX = complexion === 'robusta' ? 1 : complexion === 'esbelta' ? -1 : 0;
      const dTorsoY = perf.headDy < 0 ? -1 : 0;
      out[ori] = {
        cuerpo: { x: b.cuerpo.x, y: b.cuerpo.y },
        cabeza: { x: b.cabeza.x + perf.headDx, y: b.cabeza.y + dCabeza },
        torso: { x: b.torso.x, y: b.torso.y + dTorsoY },
        arma: {
          x: b.arma.x + (ori === 'espalda' ? -dArmaX : dArmaX),
          y: b.arma.y + (perf.headDy > 0 ? 1 : 0)
        },
        capa: { x: b.capa.x, y: b.capa.y + dCabeza },
        accesorio: { x: b.accesorio.x, y: b.accesorio.y + dTorsoY }
      };
    }
    return out;
  }

  function construirAnclas16Cuerpo(complexion, genero) {
    const yOff = complexion === 'alta' ? -1 : complexion === 'compacta' ? 1 : 0;
    const xArm = complexion === 'robusta' ? 1 : complexion === 'esbelta' ? -1 : 0;
    return {
      frente: {
        cuerpo: { x: 8, y: 8 },
        cabeza: { x: 8, y: 3 + yOff },
        torso: { x: 8, y: 8 + (yOff < 0 ? -1 : 0) },
        arma: { x: 13 + xArm, y: 8 },
        capa: { x: 8, y: 8 + yOff },
        accesorio: { x: 8, y: 8 }
      },
      perfil: {
        cuerpo: { x: 8, y: 8 },
        cabeza: { x: 8, y: 3 + yOff },
        torso: { x: 8, y: 8 + (yOff < 0 ? -1 : 0) },
        arma: { x: 11 + xArm, y: 8 },
        capa: { x: 6, y: 8 + yOff },
        accesorio: { x: 9, y: 8 }
      },
      espalda: {
        cuerpo: { x: 8, y: 8 },
        cabeza: { x: 8, y: 3 + yOff },
        torso: { x: 8, y: 8 + (yOff < 0 ? -1 : 0) },
        arma: { x: 3 - xArm, y: 8 },
        capa: { x: 8, y: 8 + yOff },
        accesorio: { x: 8, y: 8 }
      },
      genero: genero || 'n'
    };
  }

  function crearPaletaCuerpo(paleta) {
    return {
      o: '#0f172a',
      s: '#fef08a',
      p: paleta.pielMedio || '#f1c27d',
      l: paleta.pielLuz || '#fde68a',
      d: paleta.pielSombra || '#b87d4b',
      e: '#111827',
      k: paleta.pantalon || '#1e293b',
      n: paleta.tunicaOscuro || '#3b4d6b',
      t: paleta.tunicaClaro || '#3b82f6',
      a: paleta.ropaAcento || '#eab308',
      c: paleta.cinturon || '#78350f',
      m: paleta.metal || '#cbd5e1',
      b: paleta.botas || '#451a03'
    };
  }

  // Pintar torso anatómico por tramos (hombros -> cintura -> cadera) para diferenciar género y complexión
  function pintarSiluetaTorso(matriz, perf, yTop, yBot, chClaro, chSombra, chAcento) {
    const h = Math.max(4, yBot - yTop);
    for (let dy = 0; dy < h; dy++) {
      const y = yTop + dy;
      if (y < 0 || y >= 64) continue;
      const frac = dy / Math.max(1, h - 1);
      let w;
      if (frac < 0.55) {
        w = Math.round(perf.shW + (perf.waistW - perf.shW) * (frac / 0.55));
      } else {
        w = Math.round(perf.waistW + (perf.hipW - perf.waistW) * ((frac - 0.55) / 0.45));
      }
      if (w % 2 !== 0) w++;
      const x0 = Math.floor((48 - w) / 2);
      for (let dx = 0; dx < w; dx++) {
        const px = x0 + dx;
        if (dx >= w - 3) matriz[y][px] = chSombra;
        else if (dx <= 2 && dy < 6 && chAcento) matriz[y][px] = chAcento;
        else matriz[y][px] = chClaro;
      }
    }
  }

  function construirCuerpoDetallePersonalizado(personaje) {
    const paleta = personaje.paleta || {};
    const perf = resolverPerfilAnatomico(personaje.complexion, personaje.genero);
    const dyHead = perf.headDy;
    const torsoTop = 25 + (dyHead < 0 ? -1 : 0);
    const legTop = 43 + (dyHead < 0 ? -1 : dyHead > 0 ? 1 : 0);
    const footTop = Math.min(57, legTop + perf.legH);
    const armL = Math.floor((48 - perf.shW) / 2) - perf.armW;
    const armR = Math.floor((48 + perf.shW) / 2);
    const esF = perf.genero === 'f';
    const esM = perf.genero === 'm';

    const palBase = crearPaletaCuerpo(paleta);
    const vistas = {};

    // --- FRENTE ---
    const f = util.crearLienzo();
    // Cabeza con volumen 3 tonos (l = luz arriba-izq, p = medio, d = sombra der/mandíbula)
    util.pintarRect(f, 18, 8 + dyHead, 12, 14, 'p');
    util.pintarRect(f, 18, 8 + dyHead, 6, 6, 'l');
    util.pintarRect(f, 19, 14 + dyHead, 3, 2, 'l');
    util.pintarRect(f, 27, 13 + dyHead, 3, 9, 'd');
    util.pintarRect(f, 19, 20 + dyHead, 10, 2, 'd');
    if (esF) {
      // Mandíbula afinada y ojos expresivos con pestaña
      f[21 + dyHead][18] = '.';
      f[21 + dyHead][29] = '.';
      f[15 + dyHead][19] = 'e';
      f[15 + dyHead][28] = 'e';
      f[15 + dyHead][20] = 'e'; f[16 + dyHead][20] = 'e';
      f[15 + dyHead][27] = 'e'; f[16 + dyHead][27] = 'e';
    } else if (esM) {
      // Cejas marcadas y mandíbula cuadrada
      util.pintarRect(f, 19, 13 + dyHead, 3, 1, 'd');
      util.pintarRect(f, 26, 13 + dyHead, 3, 1, 'd');
      f[15 + dyHead][20] = 'e'; f[16 + dyHead][20] = 'e';
      f[15 + dyHead][27] = 'e'; f[16 + dyHead][27] = 'e';
    } else {
      f[15 + dyHead][20] = 'e'; f[16 + dyHead][20] = 'e';
      f[15 + dyHead][27] = 'e'; f[16 + dyHead][27] = 'e';
    }
    f[19 + dyHead][22] = 'd'; f[19 + dyHead][25] = 'd';
    // Cuello (más estilizado en F)
    const cuelloW = esF ? 4 : 6;
    util.pintarRect(f, Math.floor((48 - cuelloW) / 2), 22 + dyHead, cuelloW, 3, 'p');
    util.pintarRect(f, Math.floor((48 - cuelloW) / 2) + cuelloW - 2, 22 + dyHead, 2, 3, 'd');

    // Torso anatómico diferenciado por género y complexión
    pintarSiluetaTorso(f, perf, torsoTop, legTop, 'p', 'd', 'l');
    // Brazos laterales pegados al ancho real del hombro
    const armH = esF ? 14 : 15;
    util.pintarRect(f, armL, torsoTop + 1, perf.armW, armH, 'p');
    util.pintarRect(f, armL, torsoTop + 1, Math.max(1, perf.armW - 1), 8, 'l');
    util.pintarRect(f, armR, torsoTop + 1, perf.armW, armH, 'd');

    // Piernas y botas según complexión y género
    const legGap = esF ? 1 : 2;
    const legLeftX = 24 - legGap - perf.legW + (esF ? 1 : 0);
    const legRightX = 24 + legGap - (esF ? 1 : 0);
    util.pintarRect(f, legLeftX, legTop, perf.legW, perf.legH, 'k');
    util.pintarRect(f, legRightX, legTop, perf.legW, perf.legH, 'k');
    util.pintarRect(f, legRightX + perf.legW - 2, legTop, 2, perf.legH, 'n');
    util.pintarRect(f, legLeftX - (esM ? 1 : 0), footTop, perf.legW + (esM ? 1 : 0), 5, 'b');
    util.pintarRect(f, legRightX, footTop, perf.legW + (esM ? 1 : 0), 5, 'b');
    vistas.frente = { paleta: palBase, matriz: util.finalizarMatriz(util.contornear(f, 'o')) };

    // --- PERFIL ---
    const p = util.crearLienzo();
    util.pintarRect(p, 19, 8 + dyHead, 11, 14, 'p');
    util.pintarRect(p, 19, 8 + dyHead, 5, 6, 'l');
    util.pintarRect(p, 19, 14 + dyHead, 4, 8, 'd');
    p[15 + dyHead][27] = 'e'; p[16 + dyHead][27] = 'e';
    if (esM) p[13 + dyHead][27] = 'd';
    p[19 + dyHead][28] = 'd';
    util.pintarRect(p, 21, 22 + dyHead, 5, 3, 'p');
    const pSh = Math.max(10, Math.round(perf.shW * 0.72));
    const pWaist = Math.max(9, Math.round(perf.waistW * 0.75));
    const pHip = Math.max(10, Math.round(perf.hipW * 0.76));
    const perfPerfil = { shW: pSh, waistW: pWaist, hipW: pHip };
    pintarSiluetaTorso(p, perfPerfil, torsoTop, legTop, 'p', 'd', 'l');
    util.pintarRect(p, 21, torsoTop + 2, Math.max(4, perf.armW + 1), 13, 'p');
    util.pintarRect(p, 21, torsoTop + 2, 2, 7, 'l');
    util.pintarRect(p, 23 + Math.max(2, perf.armW - 1), torsoTop + 3, 2, 11, 'd');
    const pLegW = Math.max(7, Math.round(perf.legW * 1.35));
    util.pintarRect(p, Math.floor((48 - pLegW) / 2), legTop, pLegW, perf.legH, 'k');
    util.pintarRect(p, Math.floor((48 - pLegW) / 2) - 1, footTop, pLegW + 2, 5, 'b');
    vistas.perfil = { paleta: palBase, matriz: util.finalizarMatriz(util.contornear(p, 'o')) };

    // --- ESPALDA ---
    const e = util.crearLienzo();
    util.pintarRect(e, 18, 8 + dyHead, 12, 14, 'p');
    util.pintarRect(e, 18, 8 + dyHead, 5, 6, 'l');
    util.pintarRect(e, 26, 13 + dyHead, 4, 9, 'd');
    util.pintarRect(e, Math.floor((48 - cuelloW) / 2), 22 + dyHead, cuelloW, 3, 'd');
    pintarSiluetaTorso(e, perf, torsoTop, legTop, 'd', 'd', 'p');
    util.pintarRect(e, armL, torsoTop + 1, perf.armW, armH, 'p');
    util.pintarRect(e, armR, torsoTop + 1, perf.armW, armH, 'd');
    util.pintarRect(e, legLeftX, legTop, perf.legW, perf.legH, 'k');
    util.pintarRect(e, legRightX, legTop, perf.legW, perf.legH, 'n');
    util.pintarRect(e, legLeftX - (esM ? 1 : 0), footTop, perf.legW + (esM ? 1 : 0), 5, 'b');
    util.pintarRect(e, legRightX, footTop, perf.legW + (esM ? 1 : 0), 5, 'b');
    vistas.espalda = { paleta: palBase, matriz: util.finalizarMatriz(util.contornear(e, 'o')) };

    return vistas;
  }

  // Construye ropa base propia por oficio en 48x64 (3 vistas adaptadas a género y complexión)
  function construirRopaBaseDetalle(personaje) {
    const perf = resolverPerfilAnatomico(personaje.complexion, personaje.genero);
    const dyHead = perf.headDy;
    const torsoTop = 25 + (dyHead < 0 ? -1 : 0);
    const legTop = 43 + (dyHead < 0 ? -1 : dyHead > 0 ? 1 : 0);
    const oficio = personaje.oficio || 'viajero';
    const pal = crearPaletaCuerpo(personaje.paleta || {});
    const vistas = {};

    function pintarPrendaBase(m, perfUso, modo) {
      const esEsp = modo === 'espalda';
      const esPerf = modo === 'perfil';
      const cBase = esEsp ? 'n' : 't';
      const cSec = esEsp ? 't' : 'n';
      pintarSiluetaTorso(m, perfUso, torsoTop, legTop, cBase, cSec, esPerf ? null : 't');

      const yBelt = legTop - 5;
      const wBelt = Math.max(10, Math.round((esPerf ? perfUso.waistW : perfUso.waistW) + 2));
      const xBelt = Math.floor((48 - wBelt) / 2);

      if (oficio === 'rastreador') {
        // Chaleco asimétrico de cuero/hoja + bandolera diagonal + faldón dividido
        util.pintarRect(m, 21, torsoTop, 6, 3, 'a');
        for (let k = 0; k < 12; k++) {
          const bx = xBelt + 1 + Math.floor((k / 12) * Math.max(4, wBelt - 4));
          const by = torsoTop + 2 + k;
          if (by < legTop) util.pintarRect(m, bx, by, 2, 2, 'c');
        }
        util.pintarRect(m, xBelt, yBelt, wBelt, 2, 'c');
        if (!esEsp) util.pintarRect(m, 23, yBelt, 2, 2, 'm');
        if (!esPerf) util.pintarRect(m, xBelt - 1, legTop, wBelt + 2, 3, cSec);
      } else if (oficio === 'erudito') {
        // Toga académica con estola vertical dorada, cuello alto y faldón largo
        util.pintarRect(m, 19, torsoTop - 1, 10, 3, 'n');
        util.pintarRect(m, 22, torsoTop, 4, legTop - torsoTop + 6, 'a');
        if (!esEsp) util.pintarRect(m, 23, torsoTop + 2, 2, 2, 'm');
        util.pintarRect(m, xBelt, yBelt + 1, wBelt, 2, 'c');
        util.pintarRect(m, xBelt - 1, legTop, wBelt + 2, 6, cBase);
        util.pintarRect(m, 22, legTop, 4, 6, 'a');
      } else if (oficio === 'mercader') {
        // Camisa interior clara + chaleco abierto + cinturón ancho con hebilla/bolsa
        if (!esEsp) {
          util.pintarRect(m, 21, torsoTop, 6, yBelt - torsoTop, 'a');
          util.pintarRect(m, 20, torsoTop + 2, 2, 2, 'm');
          util.pintarRect(m, 26, torsoTop + 2, 2, 2, 'm');
        }
        util.pintarRect(m, xBelt, yBelt - 1, wBelt, 3, 'c');
        if (!esEsp) util.pintarRect(m, 23, yBelt - 1, 2, 3, 'm');
        util.pintarRect(m, xBelt + wBelt - 3, yBelt + 1, 3, 4, 'c');
      } else if (oficio === 'guardian') {
        // Peto blindado metálico, hombreras reforzadas y cinturón con placa
        const shX = Math.floor((48 - perfUso.shW) / 2);
        util.pintarRect(m, shX - 1, torsoTop, 4, 5, 'm');
        util.pintarRect(m, shX + perfUso.shW - 3, torsoTop, 4, 5, 'm');
        util.pintarRect(m, shX + 3, torsoTop + 2, Math.max(6, perfUso.shW - 6), 8, 'm');
        util.pintarRect(m, 23, torsoTop + 4, 2, 5, 'a');
        util.pintarRect(m, xBelt, yBelt, wBelt, 3, 'c');
        util.pintarRect(m, 22, yBelt, 4, 3, 'a');
        if (!esPerf) util.pintarRect(m, xBelt - 1, legTop, wBelt + 2, 4, 'n');
      } else if (oficio === 'curandero') {
        // Mandil boticario claro cruzado sobre túnica turquesa + bolsa de ungüentos
        util.pintarRect(m, 20, torsoTop, 8, 2, 'a');
        if (!esEsp) {
          util.pintarRect(m, 20, torsoTop + 3, 8, legTop - torsoTop + 2, 'a');
          util.pintarRect(m, 23, torsoTop + 6, 2, 4, 'm');
        }
        util.pintarRect(m, xBelt, yBelt, wBelt, 2, 'c');
        util.pintarRect(m, xBelt + 1, yBelt + 2, 3, 4, 'n');
      } else if (oficio === 'cartografo') {
        // Casaca con pañuelo amarillo al cuello, doble botonadura y correa portamapas
        util.pintarRect(m, 20, torsoTop - 1, 8, 3, 'a');
        if (!esEsp) {
          for (let r = 0; r < 3; r++) {
            m[torsoTop + 4 + r * 3][21] = 'm';
            m[torsoTop + 4 + r * 3][26] = 'm';
          }
        }
        for (let k = 0; k < 10; k++) {
          const by = torsoTop + 3 + k;
          const bx = Math.min(31, 20 + k);
          if (by < legTop) util.pintarRect(m, bx, by, 2, 1, 'c');
        }
        util.pintarRect(m, xBelt, yBelt, wBelt, 2, 'c');
      } else if (oficio === 'aventurero') {
        // Chaqueta corta abierta sobre camisa brillante + cinturón grueso con hebilla
        if (!esEsp) {
          util.pintarRect(m, 22, torsoTop, 4, yBelt - torsoTop, 'a');
          util.pintarRect(m, 19, torsoTop, 3, 3, 'n');
          util.pintarRect(m, 26, torsoTop, 3, 3, 'n');
        }
        util.pintarRect(m, xBelt, yBelt - 1, wBelt, 3, 'c');
        if (!esEsp) util.pintarRect(m, 22, yBelt - 1, 4, 3, 'm');
      } else if (oficio === 'estratega') {
        // Abrigo largo de comandante con hombreras, banda diagonal y faldón amplio
        const shX = Math.floor((48 - perfUso.shW) / 2);
        util.pintarRect(m, shX, torsoTop, 3, 2, 'm');
        util.pintarRect(m, shX + perfUso.shW - 3, torsoTop, 3, 2, 'm');
        util.pintarRect(m, 20, torsoTop - 1, 8, 2, 'a');
        for (let k = 0; k < 12; k++) {
          const by = torsoTop + 2 + k;
          const bx = Math.max(15, 29 - k);
          if (by < legTop) util.pintarRect(m, bx, by, 2, 1, 'a');
        }
        util.pintarRect(m, xBelt, yBelt, wBelt, 2, 'c');
        util.pintarRect(m, xBelt - 1, legTop, wBelt + 2, 7, 'n');
      } else {
        // Viajero genérico
        util.pintarRect(m, xBelt, yBelt, wBelt, 2, 'c');
      }
    }

    const f = util.crearLienzo();
    pintarPrendaBase(f, perf, 'frente');
    vistas.frente = { paleta: pal, matriz: util.finalizarMatriz(util.contornear(f, 'o')) };

    const perfP = {
      shW: Math.max(10, Math.round(perf.shW * 0.72)),
      waistW: Math.max(9, Math.round(perf.waistW * 0.75)),
      hipW: Math.max(10, Math.round(perf.hipW * 0.76))
    };
    const p = util.crearLienzo();
    pintarPrendaBase(p, perfP, 'perfil');
    vistas.perfil = { paleta: pal, matriz: util.finalizarMatriz(util.contornear(p, 'o')) };

    const e = util.crearLienzo();
    pintarPrendaBase(e, perf, 'espalda');
    vistas.espalda = { paleta: pal, matriz: util.finalizarMatriz(util.contornear(e, 'o')) };

    return vistas;
  }

  // Recorta la coronilla para sombreros/coronas que NO ocultan totalmente el pelo
  function adaptarPelo48ParaCabeza(matrizBase, dy) {
    const corteY = 10 + dy;
    const m = matrizBase.map((row, y) => {
      const arr = Array.isArray(row) ? row.slice() : String(row).split('');
      if (y < corteY) {
        for (let x = 0; x < 48; x++) arr[x] = '.';
      }
      return arr;
    });
    return util.finalizarMatriz(util.contornear(m, 'o'));
  }

  // 16 peinados base únicos en 48x64 (frente, perfil, espalda) respetando el área de ojos (19..28, 13..18)
  function construirPeloDetalle(paleta, peinadoBase, complexion) {
    const perf = PERFILES_COMPLEXION[complexion] || PERFILES_COMPLEXION.media;
    const dy = perf.headDy;
    const pal = {
      o: '#0f172a',
      h: paleta.peloMedio || '#5a3a22',
      l: paleta.peloLuz || '#85583a',
      d: paleta.peloSombra || '#362112',
      a: paleta.ropaAcento || '#facc15'
    };

    const f = util.crearLienzo();
    const p = util.crearLienzo();
    const e = util.crearLienzo();
    const tipo = peinadoBase || 'corto_taller';

    switch (tipo) {
      case 'trenza_lateral': {
        util.pintarRect(f, 17, 6 + dy, 14, 4, 'h');
        util.pintarRect(f, 18, 6 + dy, 6, 2, 'l');
        util.pintarRect(f, 16, 9 + dy, 2, 10, 'h');
        util.pintarRect(f, 30, 9 + dy, 2, 6, 'd');
        // Trenza gruesa cayendo por hombro izquierdo con cinta de acento
        for (let k = 0; k < 14; k++) {
          const by = 16 + dy + k;
          util.pintarRect(f, 15 + (k % 2), by, 3, 1, k % 3 === 0 ? 'l' : 'h');
        }
        util.pintarRect(f, 15, 29 + dy, 3, 2, 'a');
        util.pintarRect(p, 17, 6 + dy, 13, 4, 'h');
        util.pintarRect(p, 16, 9 + dy, 3, 16, 'd');
        util.pintarRect(p, 16, 24 + dy, 3, 2, 'a');
        util.pintarRect(e, 17, 6 + dy, 14, 10, 'h');
        util.pintarRect(e, 18, 6 + dy, 5, 4, 'l');
        util.pintarRect(e, 17, 16 + dy, 4, 14, 'h');
        util.pintarRect(e, 17, 29 + dy, 4, 2, 'a');
        break;
      }
      case 'corto_despuntado': {
        util.pintarRect(f, 17, 6 + dy, 14, 4, 'h');
        util.pintarRect(f, 18, 4 + dy, 2, 2, 'l');
        util.pintarRect(f, 22, 4 + dy, 3, 2, 'l');
        util.pintarRect(f, 27, 5 + dy, 3, 2, 'd');
        util.pintarRect(f, 17, 10 + dy, 2, 4, 'h');
        util.pintarRect(f, 29, 10 + dy, 2, 4, 'd');
        util.pintarRect(p, 17, 5 + dy, 13, 5, 'h');
        util.pintarRect(p, 21, 4 + dy, 4, 2, 'l');
        util.pintarRect(p, 17, 10 + dy, 4, 6, 'd');
        util.pintarRect(e, 17, 5 + dy, 14, 11, 'h');
        util.pintarRect(e, 19, 4 + dy, 4, 3, 'l');
        util.pintarRect(e, 25, 11 + dy, 6, 5, 'd');
        break;
      }
      case 'mono_bajo': {
        util.pintarRect(f, 17, 6 + dy, 14, 4, 'h');
        util.pintarRect(f, 19, 6 + dy, 5, 2, 'l');
        util.pintarRect(f, 16, 9 + dy, 2, 7, 'h');
        util.pintarRect(f, 30, 9 + dy, 2, 7, 'd');
        util.pintarRect(f, 16, 17 + dy, 2, 4, 'd');
        util.pintarRect(p, 17, 6 + dy, 13, 4, 'h');
        util.pintarRect(p, 17, 10 + dy, 3, 8, 'h');
        util.pintarRect(p, 13, 15 + dy, 5, 6, 'd');
        util.pintarRect(p, 14, 16 + dy, 2, 2, 'l');
        util.pintarRect(e, 17, 6 + dy, 14, 11, 'h');
        util.pintarRect(e, 18, 6 + dy, 5, 4, 'l');
        util.pintarRect(e, 20, 15 + dy, 8, 7, 'd');
        util.pintarRect(e, 21, 16 + dy, 4, 2, 'l');
        util.pintarRect(e, 22, 15 + dy, 4, 1, 'a');
        break;
      }
      case 'pulcro_fino': {
        util.pintarRect(f, 18, 6 + dy, 12, 4, 'h');
        util.pintarRect(f, 18, 6 + dy, 7, 2, 'l');
        f[10 + dy][26] = 'h'; f[10 + dy][27] = 'h';
        util.pintarRect(f, 17, 9 + dy, 1, 5, 'h');
        util.pintarRect(f, 30, 9 + dy, 1, 5, 'd');
        util.pintarRect(p, 18, 6 + dy, 12, 4, 'h');
        util.pintarRect(p, 19, 6 + dy, 6, 2, 'l');
        util.pintarRect(p, 18, 10 + dy, 3, 6, 'd');
        util.pintarRect(e, 18, 6 + dy, 12, 10, 'h');
        util.pintarRect(e, 18, 6 + dy, 5, 4, 'l');
        util.pintarRect(e, 24, 10 + dy, 6, 6, 'd');
        break;
      }
      case 'ondulado_medio': {
        util.pintarRect(f, 16, 6 + dy, 16, 4, 'h');
        util.pintarRect(f, 17, 6 + dy, 6, 2, 'l');
        for (let k = 0; k < 13; k++) {
          const wave = k % 4 < 2 ? 0 : -1;
          util.pintarRect(f, 15 + wave, 10 + dy + k, 3, 1, k % 3 === 0 ? 'l' : 'h');
          util.pintarRect(f, 30 - wave, 10 + dy + k, 3, 1, 'd');
        }
        util.pintarRect(p, 16, 6 + dy, 14, 4, 'h');
        util.pintarRect(p, 15, 10 + dy, 5, 13, 'd');
        util.pintarRect(p, 16, 13 + dy, 2, 6, 'l');
        util.pintarRect(e, 16, 6 + dy, 16, 17, 'h');
        util.pintarRect(e, 17, 6 + dy, 6, 5, 'l');
        util.pintarRect(e, 25, 10 + dy, 7, 13, 'd');
        break;
      }
      case 'rizado_corto': {
        util.pintarRect(f, 16, 5 + dy, 16, 5, 'h');
        util.pintarRect(f, 17, 4 + dy, 14, 2, 'l');
        util.pintarRect(f, 15, 7 + dy, 3, 5, 'h');
        util.pintarRect(f, 30, 7 + dy, 3, 5, 'd');
        f[4 + dy][20] = 'h'; f[4 + dy][25] = 'd';
        util.pintarRect(p, 16, 4 + dy, 14, 6, 'h');
        util.pintarRect(p, 17, 4 + dy, 6, 3, 'l');
        util.pintarRect(p, 15, 8 + dy, 5, 7, 'd');
        util.pintarRect(e, 16, 4 + dy, 16, 12, 'h');
        util.pintarRect(e, 17, 4 + dy, 7, 4, 'l');
        util.pintarRect(e, 24, 9 + dy, 8, 7, 'd');
        break;
      }
      case 'coleta_atras': {
        util.pintarRect(f, 17, 6 + dy, 14, 4, 'h');
        util.pintarRect(f, 18, 6 + dy, 6, 2, 'l');
        util.pintarRect(f, 16, 9 + dy, 2, 5, 'h');
        util.pintarRect(f, 30, 9 + dy, 2, 5, 'd');
        util.pintarRect(f, 21, 4 + dy, 6, 2, 'a');
        util.pintarRect(p, 17, 6 + dy, 13, 4, 'h');
        util.pintarRect(p, 16, 8 + dy, 2, 2, 'a');
        util.pintarRect(p, 11, 8 + dy, 5, 4, 'h');
        util.pintarRect(p, 10, 11 + dy, 4, 15, 'd');
        util.pintarRect(p, 11, 11 + dy, 2, 8, 'l');
        util.pintarRect(e, 17, 6 + dy, 14, 8, 'h');
        util.pintarRect(e, 22, 10 + dy, 4, 2, 'a');
        util.pintarRect(e, 21, 12 + dy, 6, 18, 'h');
        util.pintarRect(e, 21, 12 + dy, 2, 10, 'l');
        util.pintarRect(e, 25, 14 + dy, 2, 16, 'd');
        break;
      }
      case 'rapado_fino': {
        util.pintarRect(f, 18, 7 + dy, 12, 2, 'h');
        util.pintarRect(f, 18, 7 + dy, 5, 1, 'l');
        util.pintarRect(f, 18, 9 + dy, 1, 3, 'd');
        util.pintarRect(f, 29, 9 + dy, 1, 3, 'd');
        util.pintarRect(p, 18, 7 + dy, 11, 2, 'h');
        util.pintarRect(p, 18, 9 + dy, 3, 5, 'd');
        util.pintarRect(e, 18, 7 + dy, 12, 7, 'h');
        util.pintarRect(e, 18, 7 + dy, 5, 3, 'l');
        util.pintarRect(e, 24, 10 + dy, 6, 4, 'd');
        break;
      }
      case 'corona_trenza': {
        // Corona trenzada gruesa alrededor de la coronilla
        util.pintarRect(f, 17, 5 + dy, 14, 5, 'h');
        for (let bx = 17; bx < 31; bx += 2) {
          f[5 + dy][bx] = 'l';
          f[6 + dy][bx + 1] = 'd';
        }
        util.pintarRect(f, 16, 8 + dy, 2, 8, 'h');
        util.pintarRect(f, 30, 8 + dy, 2, 8, 'd');
        util.pintarRect(p, 16, 5 + dy, 14, 5, 'h');
        util.pintarRect(p, 17, 5 + dy, 6, 2, 'l');
        util.pintarRect(p, 16, 9 + dy, 4, 9, 'd');
        util.pintarRect(e, 17, 5 + dy, 14, 13, 'h');
        util.pintarRect(e, 18, 5 + dy, 12, 3, 'l');
        util.pintarRect(e, 19, 13 + dy, 10, 4, 'd');
        break;
      }
      case 'tupido_ondulado': {
        util.pintarRect(f, 16, 5 + dy, 16, 5, 'h');
        util.pintarRect(f, 17, 4 + dy, 10, 2, 'l');
        util.pintarRect(f, 17, 9 + dy, 4, 2, 'h');
        util.pintarRect(f, 16, 9 + dy, 2, 6, 'h');
        util.pintarRect(f, 30, 9 + dy, 2, 6, 'd');
        util.pintarRect(p, 16, 4 + dy, 15, 6, 'h');
        util.pintarRect(p, 18, 4 + dy, 7, 2, 'l');
        util.pintarRect(p, 16, 10 + dy, 4, 8, 'd');
        util.pintarRect(e, 16, 5 + dy, 16, 12, 'h');
        util.pintarRect(e, 17, 4 + dy, 7, 4, 'l');
        util.pintarRect(e, 24, 10 + dy, 7, 7, 'd');
        break;
      }
      case 'media_melena': {
        util.pintarRect(f, 17, 6 + dy, 14, 4, 'h');
        util.pintarRect(f, 18, 6 + dy, 6, 2, 'l');
        util.pintarRect(f, 15, 9 + dy, 3, 14, 'h');
        util.pintarRect(f, 30, 9 + dy, 3, 14, 'd');
        util.pintarRect(f, 16, 22 + dy, 3, 2, 'l');
        util.pintarRect(f, 29, 22 + dy, 3, 2, 'd');
        util.pintarRect(f, 29, 9 + dy, 2, 2, 'a');
        util.pintarRect(p, 16, 6 + dy, 14, 4, 'h');
        util.pintarRect(p, 15, 10 + dy, 5, 13, 'd');
        util.pintarRect(e, 16, 6 + dy, 16, 17, 'h');
        util.pintarRect(e, 17, 6 + dy, 6, 5, 'l');
        util.pintarRect(e, 25, 11 + dy, 6, 12, 'd');
        break;
      }
      case 'entradas_veterano': {
        // Entradas marcadas en esquinas de frente + sienes plateadas
        util.pintarRect(f, 20, 6 + dy, 8, 3, 'h');
        util.pintarRect(f, 21, 6 + dy, 4, 2, 'l');
        util.pintarRect(f, 17, 9 + dy, 2, 6, 'h');
        util.pintarRect(f, 29, 9 + dy, 2, 6, 'd');
        util.pintarRect(p, 17, 6 + dy, 10, 4, 'h');
        util.pintarRect(p, 17, 10 + dy, 4, 7, 'd');
        util.pintarRect(e, 17, 6 + dy, 14, 11, 'h');
        util.pintarRect(e, 19, 6 + dy, 5, 3, 'l');
        util.pintarRect(e, 24, 10 + dy, 6, 7, 'd');
        break;
      }
      case 'flequillo_largo': {
        util.pintarRect(f, 17, 6 + dy, 14, 4, 'h');
        util.pintarRect(f, 17, 6 + dy, 6, 2, 'l');
        // Flequillo diagonal asimétrico sin tapar ojos
        util.pintarRect(f, 17, 9 + dy, 8, 3, 'h');
        util.pintarRect(f, 17, 11 + dy, 3, 2, 'l');
        util.pintarRect(f, 15, 9 + dy, 3, 16, 'h');
        util.pintarRect(f, 30, 9 + dy, 2, 16, 'd');
        util.pintarRect(p, 17, 6 + dy, 14, 5, 'h');
        util.pintarRect(p, 15, 10 + dy, 5, 17, 'd');
        util.pintarRect(e, 16, 6 + dy, 16, 21, 'h');
        util.pintarRect(e, 17, 6 + dy, 6, 5, 'l');
        util.pintarRect(e, 25, 11 + dy, 7, 16, 'd');
        break;
      }
      case 'recogido_alto': {
        util.pintarRect(f, 17, 6 + dy, 14, 4, 'h');
        util.pintarRect(f, 19, 2 + dy, 10, 4, 'h');
        util.pintarRect(f, 20, 2 + dy, 4, 2, 'l');
        f[3 + dy][18] = 'a'; f[3 + dy][29] = 'a';
        util.pintarRect(f, 16, 9 + dy, 2, 6, 'h');
        util.pintarRect(f, 30, 9 + dy, 2, 6, 'd');
        util.pintarRect(p, 17, 6 + dy, 13, 4, 'h');
        util.pintarRect(p, 17, 2 + dy, 8, 4, 'h');
        p[3 + dy][16] = 'a';
        util.pintarRect(p, 17, 10 + dy, 3, 6, 'd');
        util.pintarRect(e, 17, 6 + dy, 14, 10, 'h');
        util.pintarRect(e, 19, 2 + dy, 10, 4, 'h');
        e[3 + dy][18] = 'a'; e[3 + dy][29] = 'a';
        util.pintarRect(e, 23, 10 + dy, 7, 6, 'd');
        break;
      }
      case 'largo_suelto': {
        util.pintarRect(f, 16, 6 + dy, 16, 4, 'h');
        util.pintarRect(f, 17, 6 + dy, 6, 2, 'l');
        util.pintarRect(f, 15, 9 + dy, 3, 18, 'h');
        util.pintarRect(f, 30, 9 + dy, 3, 18, 'd');
        util.pintarRect(p, 16, 6 + dy, 14, 4, 'h');
        util.pintarRect(p, 14, 9 + dy, 6, 19, 'd');
        util.pintarRect(p, 15, 11 + dy, 2, 10, 'l');
        util.pintarRect(e, 15, 6 + dy, 18, 22, 'h');
        util.pintarRect(e, 16, 6 + dy, 6, 7, 'l');
        util.pintarRect(e, 26, 10 + dy, 7, 18, 'd');
        break;
      }
      case 'corto_taller':
      default: {
        util.pintarRect(f, 17, 6 + dy, 14, 4, 'h');
        util.pintarRect(f, 18, 5 + dy, 5, 2, 'l');
        util.pintarRect(f, 16, 9 + dy, 2, 6, 'h');
        util.pintarRect(f, 30, 9 + dy, 2, 6, 'd');
        util.pintarRect(p, 17, 6 + dy, 13, 4, 'h');
        util.pintarRect(p, 20, 5 + dy, 5, 2, 'l');
        util.pintarRect(p, 16, 9 + dy, 4, 7, 'd');
        util.pintarRect(e, 17, 6 + dy, 14, 10, 'h');
        util.pintarRect(e, 18, 6 + dy, 5, 4, 'l');
        util.pintarRect(e, 24, 10 + dy, 6, 6, 'd');
        break;
      }
    }

    const baseF = util.finalizarMatriz(util.contornear(f, 'o'));
    const baseP = util.finalizarMatriz(util.contornear(p, 'o'));
    const baseE = util.finalizarMatriz(util.contornear(e, 'o'));

    return {
      normal: {
        frente: { paleta: pal, matriz: baseF },
        perfil: { paleta: pal, matriz: baseP },
        espalda: { paleta: pal, matriz: baseE }
      },
      adaptado: {
        frente: { paleta: pal, matriz: adaptarPelo48ParaCabeza(f, dy) },
        perfil: { paleta: pal, matriz: adaptarPelo48ParaCabeza(p, dy) },
        espalda: { paleta: pal, matriz: adaptarPelo48ParaCabeza(e, dy) }
      }
    };
  }

  function crearGrid16() {
    const g = [];
    for (let y = 0; y < 16; y++) g.push(new Array(16).fill('.'));
    return g;
  }

  function pintarGrid16(g, x, y, w, h, ch) {
    for (let dy = 0; dy < h; dy++) {
      for (let dx = 0; dx < w; dx++) {
        const px = x + dx;
        const py = y + dy;
        if (px >= 0 && px < 16 && py >= 0 && py < 16) g[py][px] = ch;
      }
    }
  }

  function contornearGrid16(g, borde) {
    const out = g.map((r) => r.slice());
    for (let y = 0; y < 16; y++) {
      for (let x = 0; x < 16; x++) {
        if (g[y][x] !== '.') continue;
        const v =
          (y > 0 && g[y - 1][x] !== '.') ||
          (y < 15 && g[y + 1][x] !== '.') ||
          (x > 0 && g[y][x - 1] !== '.') ||
          (x < 15 && g[y][x + 1] !== '.');
        if (v) out[y][x] = borde || 'o';
      }
    }
    return out.map((r) => r.join(''));
  }

  function metricas16(complexion, genero) {
    const esF = genero === 'f';
    const esM = genero === 'm';
    const yCabeza = complexion === 'alta' ? 1 : complexion === 'compacta' ? 3 : 2;
    let cW = 6;
    if (complexion === 'robusta') cW = 8;
    else if (complexion === 'esbelta') cW = 4;
    else if (complexion === 'atletica' && esM) cW = 8;
    if (esF && cW > 4 && complexion !== 'robusta') cW = Math.max(4, cW - 1);
    const cX = Math.floor((16 - cW) / 2);
    const yT = yCabeza + 5;
    const hT = complexion === 'compacta' ? 3 : 4;
    const yP = Math.min(12, yT + hT);
    const hP = complexion === 'alta' ? 3 : 2;
    return { esF: esF, esM: esM, yCabeza: yCabeza, cX: cX, cW: cW, yT: yT, hT: hT, yP: yP, hP: hP };
  }

  function construirMapa16Cuerpo(personaje) {
    const paleta = personaje.paleta || {};
    const pal = {
      o: '#0f172a',
      L: paleta.pielLuz || '#fde68a',
      s: paleta.pielMedio || '#f1c27d',
      S: paleta.pielSombra || '#b87d4b',
      e: '#111827',
      k: paleta.pantalon || '#1e293b',
      b: paleta.botas || '#451a03'
    };
    const m = metricas16(personaje.complexion, personaje.genero);

    function crear16(modo) {
      const g = crearGrid16();
      // Cabeza con rampa 3 tonos (L arriba-izq, s medio, S derecha/quijada)
      pintarGrid16(g, 5, m.yCabeza + 1, 6, 4, 's');
      pintarGrid16(g, 5, m.yCabeza + 1, 2, 2, 'L');
      pintarGrid16(g, 9, m.yCabeza + 2, 2, 3, 'S');
      if (modo === 'frente') {
        g[m.yCabeza + 3][6] = 'e';
        g[m.yCabeza + 3][9] = 'e';
        if (m.esF) {
          g[m.yCabeza + 4][5] = '.';
          g[m.yCabeza + 4][10] = '.';
        }
      } else if (modo === 'perfil') {
        pintarGrid16(g, 5, m.yCabeza + 2, 2, 3, 'S');
        g[m.yCabeza + 3][9] = 'e';
      } else {
        pintarGrid16(g, 6, m.yCabeza + 4, 4, 1, 'S');
      }

      // Brazos laterales y piernas
      const armLX = Math.max(2, m.cX - 1);
      const armRX = Math.min(13, m.cX + m.cW);
      if (modo !== 'perfil') {
        pintarGrid16(g, armLX, m.yT + 1, 1, 3, 'L');
        pintarGrid16(g, armRX, m.yT + 1, 1, 3, 'S');
      } else {
        pintarGrid16(g, 7, m.yT + 1, 2, 3, 's');
      }
      pintarGrid16(g, m.cX, m.yT, m.cW, m.hT, 's');

      const legW = m.cW >= 8 ? 3 : 2;
      const legL = m.esF ? 6 : 5;
      const legR = 16 - legL - legW;
      if (modo === 'perfil') {
        pintarGrid16(g, 6, m.yP, 4, m.hP, 'k');
        pintarGrid16(g, 6, Math.min(14, m.yP + m.hP), 5, 2, 'b');
      } else {
        pintarGrid16(g, legL, m.yP, legW, m.hP, 'k');
        pintarGrid16(g, legR, m.yP, legW, m.hP, 'k');
        pintarGrid16(g, legL, Math.min(14, m.yP + m.hP), legW, 2, 'b');
        pintarGrid16(g, legR, Math.min(14, m.yP + m.hP), legW, 2, 'b');
      }

      return { paleta: pal, matriz: contornearGrid16(g, 'o') };
    }

    return {
      frente: crear16('frente'),
      perfil: crear16('perfil'),
      espalda: crear16('espalda')
    };
  }

  function construirRopaBase16(personaje) {
    const pal = {
      o: '#0f172a',
      c: personaje.paleta.tunicaClaro || '#3b82f6',
      d: personaje.paleta.tunicaOscuro || '#1e3a8a',
      a: personaje.paleta.ropaAcento || '#eab308',
      z: personaje.paleta.cinturon || '#78350f',
      m: personaje.paleta.metal || '#cbd5e1'
    };
    const m = metricas16(personaje.complexion, personaje.genero);
    const oficio = personaje.oficio || 'viajero';

    function crearRopa16(modo) {
      const g = crearGrid16();
      const x = modo === 'perfil' ? 6 : m.cX;
      const w = modo === 'perfil' ? 4 : m.cW;
      const baseCol = modo === 'espalda' ? 'd' : 'c';
      pintarGrid16(g, x, m.yT, w, m.hT, baseCol);
      pintarGrid16(g, x, m.yT + m.hT - 1, w, 1, 'z');
      const midX = x + Math.floor(w / 2);

      if (oficio === 'rastreador') {
        pintarGrid16(g, x, m.yT, 2, 1, 'a');
        if (m.yT + 1 < 16) g[m.yT + 1][Math.min(15, x + 1)] = 'z';
        if (m.yT + 2 < 16) g[m.yT + 2][Math.min(15, x + 2)] = 'z';
      } else if (oficio === 'erudito') {
        pintarGrid16(g, midX - 1, m.yT, 2, Math.min(5, m.hT + 1), 'a');
      } else if (oficio === 'mercader') {
        if (modo !== 'espalda') pintarGrid16(g, midX - 1, m.yT, 2, Math.max(2, m.hT - 1), 'a');
        g[m.yT + m.hT - 1][midX] = 'm';
      } else if (oficio === 'guardian') {
        pintarGrid16(g, x, m.yT, w, 2, 'm');
        if (modo !== 'espalda') g[m.yT + 1][midX] = 'a';
      } else if (oficio === 'curandero') {
        if (modo !== 'espalda') pintarGrid16(g, midX - 1, m.yT + 1, 2, m.hT - 1, 'a');
        g[m.yT][midX] = 'a';
      } else if (oficio === 'cartografo') {
        pintarGrid16(g, x + 1, m.yT, Math.max(2, w - 2), 1, 'a');
        if (modo !== 'espalda') { g[m.yT + 1][midX] = 'm'; g[m.yT + 2][midX] = 'm'; }
      } else if (oficio === 'aventurero') {
        if (modo !== 'espalda') pintarGrid16(g, midX, m.yT, 1, m.hT - 1, 'a');
        g[m.yT + m.hT - 1][midX] = 'm';
      } else if (oficio === 'estratega') {
        g[m.yT][x] = 'm';
        g[m.yT][x + w - 1] = 'm';
        pintarGrid16(g, x, m.yT + m.hT, w, 1, 'd');
        g[m.yT + 1][midX] = 'a';
      }
      return { paleta: pal, matriz: contornearGrid16(g, 'o') };
    }

    return {
      frente: crearRopa16('frente'),
      perfil: crearRopa16('perfil'),
      espalda: crearRopa16('espalda')
    };
  }

  function construirPelo16(personaje) {
    const pal = {
      o: '#0f172a',
      h: personaje.paleta.peloMedio || '#5a3a22',
      l: personaje.paleta.peloLuz || '#85583a',
      d: personaje.paleta.peloSombra || '#362112',
      a: personaje.paleta.ropaAcento || '#facc15'
    };
    const m = metricas16(personaje.complexion, personaje.genero);
    const y0 = m.yCabeza;
    const tipo = personaje.peinadoBase || 'corto_taller';

    function crearPelo16(modo, adaptado) {
      const g = crearGrid16();
      const topY = adaptado ? y0 + 2 : y0;
      if (!adaptado) {
        pintarGrid16(g, 5, y0, 6, 2, 'h');
        pintarGrid16(g, 5, y0, 3, 1, 'l');
      }
      switch (tipo) {
        case 'trenza_lateral':
          if (modo === 'frente') { pintarGrid16(g, 4, y0 + 2, 1, 5, 'h'); g[y0 + 7][4] = 'a'; }
          else if (modo === 'perfil') { pintarGrid16(g, 4, y0 + 2, 2, 5, 'd'); g[y0 + 7][4] = 'a'; }
          else { pintarGrid16(g, 5, y0 + 2, 6, 3, 'h'); pintarGrid16(g, 5, y0 + 5, 2, 3, 'd'); g[y0 + 8][5] = 'a'; }
          break;
        case 'corto_despuntado':
          if (!adaptado) { g[Math.max(0, y0 - 1)][6] = 'l'; g[Math.max(0, y0 - 1)][9] = 'h'; }
          if (modo === 'espalda') pintarGrid16(g, 5, y0 + 2, 6, 3, 'h');
          break;
        case 'mono_bajo':
          if (modo === 'perfil') { pintarGrid16(g, 3, y0 + 3, 2, 2, 'd'); g[y0 + 3][4] = 'a'; }
          else if (modo === 'espalda') { pintarGrid16(g, 5, y0 + 2, 6, 2, 'h'); pintarGrid16(g, 6, y0 + 4, 4, 2, 'd'); }
          else { g[y0 + 2][5] = 'h'; g[y0 + 2][10] = 'd'; }
          break;
        case 'pulcro_fino':
          if (!adaptado) pintarGrid16(g, 5, y0 + 1, 6, 1, 'l');
          if (modo === 'espalda') pintarGrid16(g, 5, y0 + 2, 6, 2, 'd');
          break;
        case 'ondulado_medio':
          if (modo === 'frente') { pintarGrid16(g, 4, y0 + 2, 1, 4, 'h'); pintarGrid16(g, 11, y0 + 2, 1, 4, 'd'); }
          else if (modo === 'perfil') pintarGrid16(g, 4, y0 + 2, 2, 4, 'd');
          else pintarGrid16(g, 4, y0 + 2, 8, 5, 'h');
          break;
        case 'rizado_corto':
          if (!adaptado) pintarGrid16(g, 4, Math.max(0, y0 - 1), 8, 2, 'h');
          if (modo !== 'frente') pintarGrid16(g, 4, y0 + 1, modo === 'perfil' ? 3 : 8, 3, 'd');
          break;
        case 'coleta_atras':
          if (!adaptado && modo === 'frente') g[Math.max(0, y0 - 1)][7] = 'a';
          if (modo === 'perfil') { g[y0 + 2][4] = 'a'; pintarGrid16(g, 2, y0 + 3, 2, 5, 'd'); }
          else if (modo === 'espalda') { pintarGrid16(g, 5, y0 + 2, 6, 2, 'h'); pintarGrid16(g, 7, y0 + 4, 2, 5, 'd'); g[y0 + 3][7] = 'a'; }
          break;
        case 'rapado_fino':
          if (!adaptado) pintarGrid16(g, 5, y0 + 1, 6, 1, 'd');
          if (modo === 'espalda') pintarGrid16(g, 5, y0 + 2, 6, 2, 'd');
          break;
        case 'corona_trenza':
          if (!adaptado) { pintarGrid16(g, 4, y0, 8, 2, 'l'); g[y0][6] = 'd'; g[y0][9] = 'd'; }
          if (modo === 'espalda') pintarGrid16(g, 5, y0 + 2, 6, 3, 'h');
          break;
        case 'tupido_ondulado':
          if (!adaptado) { pintarGrid16(g, 4, Math.max(0, y0 - 1), 8, 2, 'l'); pintarGrid16(g, 5, y0 + 1, 6, 1, 'h'); }
          if (modo === 'espalda') pintarGrid16(g, 5, y0 + 2, 6, 3, 'h');
          break;
        case 'media_melena':
          if (modo === 'frente') { pintarGrid16(g, 4, y0 + 2, 1, 4, 'h'); pintarGrid16(g, 11, y0 + 2, 1, 4, 'd'); g[y0 + 2][10] = 'a'; }
          else if (modo === 'perfil') pintarGrid16(g, 4, y0 + 2, 2, 4, 'd');
          else pintarGrid16(g, 5, y0 + 2, 6, 5, 'h');
          break;
        case 'entradas_veterano':
          if (!adaptado) { g[y0][5] = '.'; g[y0][10] = '.'; }
          if (modo === 'espalda') pintarGrid16(g, 5, y0 + 2, 6, 2, 'h');
          break;
        case 'flequillo_largo':
          if (!adaptado && modo === 'frente') pintarGrid16(g, 5, y0 + 1, 4, 2, 'l');
          if (modo === 'frente') { pintarGrid16(g, 4, y0 + 2, 1, 5, 'h'); pintarGrid16(g, 11, y0 + 2, 1, 5, 'd'); }
          else if (modo === 'perfil') pintarGrid16(g, 4, y0 + 2, 2, 5, 'd');
          else pintarGrid16(g, 4, y0 + 2, 8, 6, 'h');
          break;
        case 'recogido_alto':
          if (!adaptado) { pintarGrid16(g, 6, Math.max(0, y0 - 2), 4, 2, 'h'); g[Math.max(0, y0 - 1)][5] = 'a'; g[Math.max(0, y0 - 1)][10] = 'a'; }
          if (modo === 'espalda') pintarGrid16(g, 5, y0 + 2, 6, 2, 'd');
          break;
        case 'largo_suelto':
          if (modo === 'frente') { pintarGrid16(g, 4, y0 + 2, 1, 6, 'h'); pintarGrid16(g, 11, y0 + 2, 1, 6, 'd'); }
          else if (modo === 'perfil') pintarGrid16(g, 4, y0 + 2, 2, 6, 'd');
          else pintarGrid16(g, 4, y0 + 2, 8, 7, 'h');
          break;
        case 'corto_taller':
        default:
          if (modo === 'espalda') pintarGrid16(g, 5, y0 + 2, 6, 2, 'h');
          break;
      }
      if (adaptado) {
        for (let yy = 0; yy < topY; yy++) {
          for (let xx = 0; xx < 16; xx++) g[yy][xx] = '.';
        }
      }
      return { paleta: pal, matriz: contornearGrid16(g, 'o') };
    }

    return {
      normal: {
        frente: crearPelo16('frente', false),
        perfil: crearPelo16('perfil', false),
        espalda: crearPelo16('espalda', false)
      },
      adaptado: {
        frente: crearPelo16('frente', true),
        perfil: crearPelo16('perfil', true),
        espalda: crearPelo16('espalda', true)
      }
    };
  }

  const CUERPOS_BASE = {};
  const AJUSTES_ANCLA_ITEM_CUERPO = {
    'item_erlang_shen@guardian_m': { dx: 0, dy: 1 },
    'item_erlang_shen@cartografo_f': { dx: 0, dy: 1 }
  };

  function registrarCuerpo(personaje) {
    const anclas = construirAnclasCuerpo(personaje.complexion, personaje.genero);
    const anclas16 = construirAnclas16Cuerpo(personaje.complexion, personaje.genero);
    const pelos48 = construirPeloDetalle(personaje.paleta, personaje.peinadoBase, personaje.complexion);
    const pelos16 = construirPelo16(personaje);
    CUERPOS_BASE[personaje.cuerpo] = {
      id: personaje.cuerpo,
      personajeId: personaje.id,
      genero: personaje.genero || 'n',
      oficio: personaje.oficio || 'viajero',
      complexion: personaje.complexion,
      peinadoBase: personaje.peinadoBase || 'corto_taller',
      ropaBase: personaje.ropaBase || 'tunica_viajero',
      peloSway: PELOS_CON_MOVIMIENTO.has(personaje.peinadoBase),
      anclas: anclas,
      anclas16: anclas16,
      vistas48: construirCuerpoDetallePersonalizado(personaje),
      pelo48: pelos48.normal,
      pelo48Adaptado: pelos48.adaptado,
      ropaBase48: construirRopaBaseDetalle(personaje),
      vistas16: construirMapa16Cuerpo(personaje),
      pelo16: pelos16.normal,
      pelo16Adaptado: pelos16.adaptado,
      ropaBase16: construirRopaBase16(personaje)
    };
  }

  registrarCuerpo(datos.PERSONAJE_GENERICO);
  for (const pj of datos.personajesBase || []) {
    registrarCuerpo(pj);
  }

  function obtenerCuerpoBase(cuerpoId) {
    return CUERPOS_BASE[cuerpoId] || CUERPOS_BASE.generico;
  }

  function obtenerOffsetAnclaCuerpo(cuerpoId, orientacion, categoria, itemId) {
    const cuerpo = obtenerCuerpoBase(cuerpoId);
    const refOri = (esq.anclas && esq.anclas[orientacion]) || {};
    const cOri = (cuerpo && cuerpo.anclas && cuerpo.anclas[orientacion]) || refOri;
    const refP = refOri[categoria] || { x: 24, y: 32 };
    const cP = cOri[categoria] || refP;
    let dx = (cP.x || 0) - (refP.x || 0);
    let dy = (cP.y || 0) - (refP.y || 0);

    const ajusteKey = itemId && cuerpo ? itemId + '@' + cuerpo.id : null;
    const ajusteInd = ajusteKey && AJUSTES_ANCLA_ITEM_CUERPO[ajusteKey];
    if (ajusteInd) {
      dx += ajusteInd.dx || 0;
      dy += ajusteInd.dy || 0;
    }
    return { dx: dx, dy: dy };
  }

  function obtenerOffsetAncla16(cuerpoId, orientacion, categoria) {
    const off48 = obtenerOffsetAnclaCuerpo(cuerpoId, orientacion, categoria);
    const cuerpo = obtenerCuerpoBase(cuerpoId);
    const baseOri = cuerpo && cuerpo.anclas16 && cuerpo.anclas16[orientacion];
    const dyBase = baseOri && categoria === 'cabeza' ? Math.round((off48.dy || 0)) : 0;
    return { dx: Math.round((off48.dx || 0) / 3), dy: dyBase };
  }

  datos.CUERPOS_BASE = CUERPOS_BASE;
  datos.AJUSTES_ANCLA_ITEM_CUERPO = AJUSTES_ANCLA_ITEM_CUERPO;
  datos.obtenerCuerpoBase = obtenerCuerpoBase;
  datos.obtenerOffsetAnclaCuerpo = obtenerOffsetAnclaCuerpo;
  datos.obtenerOffsetAncla16 = obtenerOffsetAncla16;
})();

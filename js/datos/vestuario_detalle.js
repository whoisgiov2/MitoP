// === VERSIONES DE DETALLE 48x64 Y NORMALIZACION 16x16 DE TODOS LOS ITEMS COSMETICOS (FASE 1) ===
// Corrige paletas oscuras de contorno, ancla sprites 16x16 al monito del mapa y genera vistas 48x64 fieles por ítem.
(function () {
  'use strict';
  const datos = window.Juego.datos;
  const esq = datos.ESQUELETO_PERSONAJE;
  const util = datos._vestuarioCanvasUtil;

  function parseHex(hex) {
    if (!hex || typeof hex !== 'string' || !hex.startsWith('#') || (hex.length !== 7 && hex.length !== 4)) {
      return [148, 163, 184];
    }
    if (hex.length === 4) {
      return [
        parseInt(hex[1] + hex[1], 16),
        parseInt(hex[2] + hex[2], 16),
        parseInt(hex[3] + hex[3], 16)
      ];
    }
    return [
      parseInt(hex.slice(1, 3), 16),
      parseInt(hex.slice(3, 5), 16),
      parseInt(hex.slice(5, 7), 16)
    ];
  }

  function toHex(r, g, b) {
    const c = (n) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, '0');
    return '#' + c(r) + c(g) + c(b);
  }

  function luminanciaHex(hex) {
    const [r, g, b] = parseHex(hex);
    return 0.299 * r + 0.587 * g + 0.114 * b;
  }

  function saturacionHex(hex) {
    const [r, g, b] = parseHex(hex);
    const mx = Math.max(r, g, b);
    const mn = Math.min(r, g, b);
    return mx === 0 ? 0 : (mx - mn) / mx;
  }

  function ajustarColor(hex, factor) {
    const [r, g, b] = parseHex(hex);
    if (factor > 1) {
      const k = factor - 1;
      return toHex(r + (255 - r) * k, g + (255 - g) * k, b + (255 - b) * k);
    }
    return toHex(r * factor, g * factor, b * factor);
  }

  function hashId(str) {
    let h = 2166136261;
    const s = String(str || '');
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function extraerPaletaItem(item) {
    const baseHex = item.color || '#64748b';
    const entries = item.sprite && item.sprite.paleta ? Object.entries(item.sprite.paleta) : [];

    // Excluir clave 'o' (contorno) y tonos casi negros de contorno (<55 lum)
    const candidatos = entries
      .filter(([k, v]) => k !== 'o' && typeof v === 'string' && v.startsWith('#') && luminanciaHex(v) >= 55)
      .map(([, v]) => v);

    const unicos = [];
    for (const c of candidatos) {
      if (!unicos.some((u) => u.toLowerCase() === c.toLowerCase())) unicos.push(c);
    }
    // Ordenar por combinación de saturación y visibilidad
    unicos.sort((a, b) => (saturacionHex(b) * 100 + luminanciaHex(b) * 0.25) - (saturacionHex(a) * 100 + luminanciaHex(a) * 0.25));

    let medio = luminanciaHex(baseHex) >= 55 ? baseHex : (unicos[0] || '#94a3b8');
    if (luminanciaHex(medio) < 55) medio = ajustarColor('#64748b', 1.25);

    let acento =
      unicos.find((c) => c.toLowerCase() !== medio.toLowerCase() && luminanciaHex(c) >= 65) ||
      (luminanciaHex(medio) > 170 ? ajustarColor(medio, 0.72) : '#facc15');

    return {
      o: '#0f172a',
      m: medio,
      l: ajustarColor(medio, 1.38),
      d: ajustarColor(medio, 0.68),
      a: acento,
      g: '#fde047',
      s: '#e2e8f0'
    };
  }

  function detectarArquetipo(item) {
    const nom = ((item.nombre || '') + ' ' + (item.id || '')).toLowerCase();
    const cat = item.categoria;
    if (cat === 'cuerpo') return 'cuerpo';
    if (cat === 'accesorio') return 'accesorio';
    if (cat === 'cabeza') {
      if (/yelmo|casco|capucha|celada|craneo|máscara|mascara|velo/.test(nom)) return 'yelmo';
      if (/corona|diadema|tiara|aureola|halo|tocado|cuerno|penacho|disco|espejo|rostros/.test(nom)) return 'corona';
      return 'sombrero';
    }
    if (cat === 'torso') {
      if (/coraza|armadura|peto|escama|cota|chapa|acero|piel|manto/.test(nom)) return 'armadura';
      return 'tunica';
    }
    if (cat === 'arma') {
      if (/lanza|tridente|guandao|baston|bastón|cetro|báculo|baculo|caduceo|horca|cayado/.test(nom)) return 'asta';
      if (/martillo|hacha|maza|garrote/.test(nom)) return 'pesada';
      if (/arco|lira|arpa|tambor|libro|escudo|orbe|espejo|campana|loto|red|lazo|copa/.test(nom)) return 'reliquia_mano';
      return 'espada';
    }
    if (cat === 'capa') {
      if (/alas|pluma|plumaje|aura|velo|tormenta|relámpago/.test(nom)) return 'alas';
      return 'capa';
    }
    return 'accesorio';
  }

  function generarVistasDetalleItem(item) {
    const pal = extraerPaletaItem(item);
    const arq = detectarArquetipo(item);
    const nom = (item.nombre || '').toLowerCase();
    const vIdx = hashId(item.id) % 3;
    const reglas = {
      oculta: [],
      orientacionesVisibles: ['frente', 'perfil', 'espalda']
    };

    if (arq === 'cuerpo') {
      const skinPal = { luz: pal.l, medio: pal.m, sombra: pal.d };
      const base = util.construirCuerpoBase(skinPal);
      for (const vistaKey of ['frente', 'perfil', 'espalda']) {
        const mat = base[vistaKey].matriz.map((r) => r.split(''));
        if (vistaKey === 'frente') {
          mat[30][23] = 'a'; mat[31][24] = 'a'; mat[30][25] = 'a';
          if (vIdx === 1) { mat[28][20] = 'a'; mat[28][27] = 'a'; }
          if (vIdx === 2) { mat[32][21] = 'g'; mat[32][26] = 'g'; }
        } else if (vistaKey === 'espalda') {
          mat[29][23] = 'a'; mat[29][24] = 'a'; mat[30][23] = 'a'; mat[30][24] = 'a';
        }
        base[vistaKey] = {
          paleta: { ...base[vistaKey].paleta, a: pal.a, g: pal.g },
          matriz: mat.map((r) => r.join(''))
        };
      }
      reglas.esCuerpo = true;
      return { id: item.id, categoria: 'cuerpo', arquetipo: arq, reglas, vistas: base };
    }

    const vistas = {};
    const paint = (mat, x, y, w, h, ch) => util.pintarRect(mat, x, y, w, h, ch);
    const wrap = (mat) => ({ paleta: pal, matriz: util.finalizarMatriz(util.contornear(mat, 'o')) });

    if (arq === 'yelmo' || arq === 'corona' || arq === 'sombrero') {
      if (arq === 'yelmo') {
        reglas.oculta.push('pelo');
        if (/máscara|mascara|craneo|velo/.test(nom)) reglas.oculta.push('rostro');
      } else if (arq === 'sombrero') {
        reglas.oculta.push('pelo');
      }

      let f = util.crearLienzo();
      if (arq === 'corona') {
        paint(f, 17, 6, 14, 3, 'm');
        paint(f, 17, 6, 5, 2, 'l');
        if (vIdx === 0) {
          paint(f, 18, 2, 2, 4, 'a'); paint(f, 23, 1, 2, 5, 'g'); paint(f, 28, 2, 2, 4, 'a');
        } else if (vIdx === 1) {
          paint(f, 15, 2, 3, 5, 'l'); paint(f, 30, 2, 3, 5, 'a'); paint(f, 22, 4, 4, 2, 'g');
        } else {
          paint(f, 19, 3, 10, 3, 'a'); paint(f, 23, 2, 2, 2, 's');
        }
        paint(f, 16, 8, 2, 3, 'd'); paint(f, 30, 8, 2, 3, 'd');
      } else if (arq === 'sombrero') {
        paint(f, 18, 2 + vIdx, 12, 6 - (vIdx === 2 ? 1 : 0), 'm');
        paint(f, 18, 2 + vIdx, 5, 3, 'l');
        paint(f, 13, 8, 22, 2, 'd');
        paint(f, 18, 7, 12, 1, 'a');
      } else {
        paint(f, 17, 5, 14, 5, 'm');
        paint(f, 17, 5, 6, 3, 'l');
        if (vIdx === 0) paint(f, 23, 2, 2, 5, 'a');
        else if (vIdx === 1) { paint(f, 14, 4, 3, 4, 'g'); paint(f, 31, 4, 3, 4, 'g'); }
        else paint(f, 20, 3, 8, 3, 'a');
        paint(f, 16, 10, 2, 11, 'd');
        paint(f, 30, 10, 2, 11, 'd');
        if (reglas.oculta.includes('rostro')) {
          paint(f, 19, 12, 10, 8, 'a');
          paint(f, 20, 14, 2, 2, 's');
          paint(f, 26, 14, 2, 2, 's');
        }
      }
      vistas.frente = wrap(f);

      let p = util.crearLienzo();
      if (arq === 'corona') {
        paint(p, 18, 6, 12, 3, 'm');
        paint(p, 18, 6, 5, 2, 'l');
        paint(p, 21, 2, 2, 4, 'g');
        paint(p, 27, 3, 2, 3, 'a');
      } else if (arq === 'sombrero') {
        paint(p, 19, 2, 10, 6, 'm');
        paint(p, 15, 8, 17, 2, 'd');
        paint(p, 19, 7, 10, 1, 'a');
      } else {
        paint(p, 17, 5, 13, 5, 'm');
        paint(p, 17, 5, 5, 3, 'l');
        paint(p, 21, 2, 3, 3, 'a');
        paint(p, 17, 10, 6, 11, 'd');
        if (reglas.oculta.includes('rostro')) {
          paint(p, 24, 12, 6, 8, 'a');
          paint(p, 27, 14, 2, 2, 's');
        }
      }
      vistas.perfil = wrap(p);

      let e = util.crearLienzo();
      if (arq === 'corona') {
        paint(e, 17, 6, 14, 3, 'd');
        paint(e, 23, 3, 2, 3, 'g');
      } else if (arq === 'sombrero') {
        paint(e, 18, 2, 12, 6, 'd');
        paint(e, 13, 8, 22, 2, 'd');
      } else {
        paint(e, 17, 5, 14, 15, 'm');
        paint(e, 17, 5, 6, 7, 'l');
        paint(e, 24, 10, 7, 10, 'd');
      }
      vistas.espalda = wrap(e);
    } else if (arq === 'armadura' || arq === 'tunica') {
      let f = util.crearLienzo();
      paint(f, 15, 25, 18, 17, 'm');
      paint(f, 15, 25, 6, 8, 'l');
      paint(f, 27, 29, 6, 13, 'd');
      if (arq === 'armadura') {
        paint(f, 11, 25, 5, 5, 'a');
        paint(f, 32, 25, 5, 5, 'a');
        if (vIdx === 0) paint(f, 20, 28, 8, 8, 's');
        else if (vIdx === 1) { paint(f, 17, 29, 14, 2, 'g'); paint(f, 22, 27, 4, 11, 'a'); }
        else { paint(f, 18, 27, 12, 10, 'd'); paint(f, 21, 30, 6, 4, 'g'); }
        paint(f, 15, 39, 18, 3, 'd');
      } else {
        paint(f, 18, 25, 12, 3, 'a');
        if (vIdx === 0) paint(f, 22, 28, 4, 17, 'a');
        else if (vIdx === 1) { paint(f, 16, 38, 16, 3, 'g'); paint(f, 20, 29, 8, 5, 'l'); }
        else { paint(f, 17, 27, 2, 18, 'a'); paint(f, 29, 27, 2, 18, 'a'); }
        paint(f, 16, 42, 16, 7, 'd');
      }
      vistas.frente = wrap(f);

      let p = util.crearLienzo();
      paint(p, 17, 25, 14, 17, 'm');
      paint(p, 17, 25, 5, 8, 'l');
      paint(p, 25, 27, 6, 14, 'd');
      if (arq === 'armadura') {
        paint(p, 18, 25, 7, 6, 'a');
        paint(p, 17, 39, 14, 3, 'd');
      } else {
        paint(p, 20, 25, 8, 3, 'a');
        paint(p, 18, 42, 12, 7, 'd');
      }
      vistas.perfil = wrap(p);

      let e = util.crearLienzo();
      paint(e, 15, 25, 18, 17, 'd');
      paint(e, 15, 25, 6, 8, 'm');
      if (arq === 'armadura') {
        paint(e, 11, 25, 5, 5, 'a');
        paint(e, 32, 25, 5, 5, 'a');
      } else {
        paint(e, 16, 42, 16, 7, 'd');
      }
      vistas.espalda = wrap(e);
    } else if (arq === 'capa' || arq === 'alas') {
      if (arq === 'capa') reglas.oculta.push('torso_trasero');

      let f = util.crearLienzo();
      if (arq === 'alas') {
        paint(f, 9, 17, 7, 16, 'm');
        paint(f, 9, 17, 4, 8, 'l');
        paint(f, 32, 17, 7, 16, 'd');
        paint(f, 10, 20, 4, 9, 'a');
        paint(f, 34, 20, 4, 9, 'a');
      } else {
        paint(f, 10, 25, 5, 26, 'm');
        paint(f, 33, 25, 5, 26, 'd');
        paint(f, 14, 42, 20, 11, 'd');
        paint(f, 15, 25, 5, 3, 'a');
        paint(f, 28, 25, 5, 3, 'a');
        if (vIdx === 1) paint(f, 14, 50, 20, 3, 'g');
        else if (vIdx === 2) paint(f, 11, 29, 3, 18, 'a');
      }
      vistas.frente = wrap(f);

      let p = util.crearLienzo();
      if (arq === 'alas') {
        paint(p, 10, 17, 9, 18, 'm');
        paint(p, 10, 17, 4, 8, 'l');
        paint(p, 12, 21, 4, 9, 'a');
      } else {
        paint(p, 11, 26, 8, 26, 'm');
        paint(p, 11, 26, 3, 12, 'l');
        paint(p, 14, 40, 7, 12, 'd');
      }
      vistas.perfil = wrap(p);

      let e = util.crearLienzo();
      if (arq === 'alas') {
        paint(e, 9, 18, 13, 16, 'm');
        paint(e, 26, 18, 13, 16, 'd');
        paint(e, 11, 20, 6, 9, 'a');
        paint(e, 31, 20, 6, 9, 'a');
      } else {
        paint(e, 12, 25, 24, 28, 'm');
        paint(e, 12, 25, 9, 13, 'l');
        paint(e, 25, 30, 11, 23, 'd');
        paint(e, 16, 25, 16, 3, 'a');
        paint(e, 18, 49, 12, 4, 'g');
      }
      vistas.espalda = wrap(e);
    } else if (arq === 'accesorio') {
      let f = util.crearLienzo();
      paint(f, 20, 24, 8, 2, 'a');
      paint(f, 22, 26, 4, 4, 'm');
      paint(f, 23, 27, 2, 2, 'g');
      vistas.frente = wrap(f);

      let p = util.crearLienzo();
      paint(p, 24, 24, 5, 2, 'a');
      paint(p, 27, 26, 3, 4, 'm');
      paint(p, 28, 27, 1, 2, 'g');
      vistas.perfil = wrap(p);

      let e = util.crearLienzo();
      paint(e, 20, 24, 8, 2, 'd');
      vistas.espalda = wrap(e);
    } else {
      const dibujarArma = (mat, ax, ay) => {
        if (arq === 'espada') {
          paint(mat, ax, ay - 16, 2, 15, 's');
          paint(mat, ax, ay - 16, 1, 12, 'l');
          paint(mat, ax - 2, ay - 1, 6, 2, 'a');
          paint(mat, ax, ay + 1, 2, 5, 'm');
        } else if (arq === 'asta') {
          paint(mat, ax, ay - 20, 2, 34, 'd');
          paint(mat, ax - 1, ay - 24, 4, 6, 'a');
          paint(mat, ax, ay - 25, 2, 3, 'g');
        } else if (arq === 'pesada') {
          paint(mat, ax, ay - 10, 2, 20, 'd');
          paint(mat, ax - 3, ay - 16, 8, 7, 'm');
          paint(mat, ax - 3, ay - 16, 3, 4, 'l');
        } else {
          paint(mat, ax - 2, ay - 8, 6, 12, 'm');
          paint(mat, ax - 1, ay - 6, 4, 8, 'a');
          paint(mat, ax, ay - 4, 2, 4, 'g');
        }
      };

      let f = util.crearLienzo();
      dibujarArma(f, 37, 34);
      vistas.frente = wrap(f);

      let p = util.crearLienzo();
      dibujarArma(p, 35, 34);
      vistas.perfil = wrap(p);

      let e = util.crearLienzo();
      dibujarArma(e, 9, 34);
      vistas.espalda = wrap(e);
    }

    return {
      id: item.id,
      categoria: item.categoria,
      arquetipo: arq,
      reglas: reglas,
      vistas: vistas
    };
  }

  // === NORMALIZACION 16x16 PARA EL MONITO DEL MAPA ===
  // Asegura que TODO ítem vestible en 16x16 se posicione en su ancla correcta sobre default_cuerpo
  // (cabeza arriba sin tapar ojos y=4..5; torso en x=4..11,y=7..11 sin tapar cara; arma en mano derecha x=11..15; capa visible a los lados x=1..14)
  function crearGrid16() {
    const g = [];
    for (let y = 0; y < 16; y++) g.push(new Array(16).fill('.'));
    return g;
  }
  function put16(g, x, y, w, h, ch) {
    for (let dy = 0; dy < h; dy++) {
      for (let dx = 0; dx < w; dx++) {
        const px = x + dx, py = y + dy;
        if (px >= 0 && px < 16 && py >= 0 && py < 16) g[py][px] = ch;
      }
    }
  }
  function borde16(g) {
    const out = g.map((r) => r.slice());
    for (let y = 0; y < 16; y++) {
      for (let x = 0; x < 16; x++) {
        if (g[y][x] !== '.') continue;
        const vec = (y > 0 && g[y - 1][x] !== '.') || (y < 15 && g[y + 1][x] !== '.') || (x > 0 && g[y][x - 1] !== '.') || (x < 15 && g[y][x + 1] !== '.');
        if (vec) out[y][x] = 'o';
      }
    }
    return out.map((r) => r.join(''));
  }

  function necesitaRealinear16(item) {
    if (!item || item.esDefault) return false;
    const sp = item.sprite;
    if (!sp || !Array.isArray(sp.matriz) || sp.matriz.length !== 16) return true;
    const m = sp.matriz;
    let minX = 16, maxX = -1, minY = 16, maxY = -1;
    for (let y = 0; y < 16; y++) {
      for (let x = 0; x < 16; x++) {
        if (m[y][x] !== '.' && m[y][x] !== ' ') {
          if (x < minX) minX = x; if (x > maxX) maxX = x;
          if (y < minY) minY = y; if (y > maxY) maxY = y;
        }
      }
    }
    if (maxX < 0) return true;
    if (item.categoria === 'cabeza') {
      for (let x = 5; x <= 10; x++) if (m[4][x] !== '.' && m[4][x] !== ' ') return true;
      return maxY > 7;
    }
    if (item.categoria === 'torso') {
      for (let y = 0; y <= 5; y++) for (let x = 4; x <= 11; x++) if (m[y][x] !== '.' && m[y][x] !== ' ') return true;
      return minY < 4;
    }
    if (item.categoria === 'arma') {
      for (let y = 3; y <= 5; y++) for (let x = 5; x <= 10; x++) if (m[y][x] !== '.' && m[y][x] !== ' ') return true;
      return minX < 8;
    }
    if (item.categoria === 'capa') {
      return minX > 1 || maxX < 14 || minY < 4;
    }
    if (item.categoria === 'cuerpo') {
      return maxY < 13 || minY > 3;
    }
    return false;
  }

  function generarSpriteVestible16(item, pal) {
    const arq = detectarArquetipo(item);
    const vIdx = hashId(item.id) % 3;
    const g = crearGrid16();
    if (item.categoria === 'cabeza') {
      if (arq === 'corona') {
        put16(g, 4, 1, 8, 2, 'm');
        put16(g, 4, 0, 2, 1, 'a'); put16(g, 7, 0, 2, 1, 'g'); put16(g, 10, 0, 2, 1, 'a');
      } else if (arq === 'sombrero') {
        put16(g, 5, 0, 6, 2, 'm');
        put16(g, 2, 2, 12, 1, 'd');
        put16(g, 5, 2, 6, 1, 'a');
      } else {
        put16(g, 4, 1, 8, 2, 'm');
        put16(g, 4, 1, 3, 1, 'l');
        put16(g, 7, 0, 2, 2, 'a');
        put16(g, 3, 3, 1, 3, 'd'); put16(g, 12, 3, 1, 3, 'd');
      }
      return { paleta: pal, matriz: borde16(g) };
    }
    if (item.categoria === 'torso') {
      put16(g, 3, 7, 10, 5, 'm');
      put16(g, 3, 7, 3, 3, 'l');
      put16(g, 10, 8, 3, 4, 'd');
      if (arq === 'armadura') {
        put16(g, 2, 7, 2, 2, 'a'); put16(g, 12, 7, 2, 2, 'a');
        put16(g, 6, 8, 4, 2, 's');
      } else {
        put16(g, 5, 7, 6, 1, 'a');
        put16(g, 7, 8, 2, 4, 'a');
      }
      return { paleta: pal, matriz: borde16(g) };
    }
    if (item.categoria === 'arma') {
      if (arq === 'espada') {
        put16(g, 13, 3, 1, 7, 's');
        put16(g, 12, 9, 3, 1, 'a');
        put16(g, 13, 10, 1, 2, 'm');
      } else if (arq === 'asta') {
        put16(g, 13, 2, 1, 11, 'd');
        put16(g, 12, 1, 3, 2, 'a');
      } else if (arq === 'pesada') {
        put16(g, 13, 4, 1, 8, 'd');
        put16(g, 12, 3, 3, 3, 'm');
        put16(g, 12, 3, 2, 2, 'a');
      } else {
        put16(g, 12, 6, 3, 5, 'm');
        put16(g, 13, 7, 1, 3, 'g');
      }
      return { paleta: pal, matriz: borde16(g) };
    }
    if (item.categoria === 'capa') {
      if (arq === 'alas') {
        put16(g, 1, 5, 2, 5, 'm'); put16(g, 13, 5, 2, 5, 'd');
        put16(g, 1, 6, 1, 3, 'a'); put16(g, 14, 6, 1, 3, 'a');
        put16(g, 4, 11, 8, 2, 'd');
      } else {
        put16(g, 1, 7, 2, 6, 'm');
        put16(g, 13, 7, 2, 6, 'd');
        put16(g, 3, 12, 10, 2, 'd');
        put16(g, 2, 7, 2, 1, 'a'); put16(g, 12, 7, 2, 1, 'a');
        if (vIdx === 1) put16(g, 4, 13, 8, 1, 'g');
      }
      return { paleta: pal, matriz: borde16(g) };
    }
    if (item.categoria === 'cuerpo') {
      const cPal = { o: '#0f172a', m: pal.m, l: pal.l, d: pal.d, a: pal.a, e: '#111827', z: '#2d1e14' };
      put16(g, 5, 2, 6, 4, 'm');
      put16(g, 5, 2, 3, 2, 'l');
      g[4][6] = 'e'; g[4][9] = 'e';
      put16(g, 4, 7, 8, 4, 'm');
      g[8][7] = 'a'; g[8][8] = 'a';
      put16(g, 5, 12, 2, 2, 'd'); put16(g, 9, 12, 2, 2, 'd');
      put16(g, 5, 14, 2, 1, 'z'); put16(g, 9, 14, 2, 1, 'z');
      return { paleta: cPal, matriz: borde16(g) };
    }
    return item.sprite;
  }

  const detalles = {};
  const registrar = (it) => {
    if (!it || !it.id || detalles[it.id]) return;
    const det = generarVistasDetalleItem(it);
    detalles[it.id] = det;
    if (necesitaRealinear16(it) && det.vistas && det.vistas.frente) {
      const spVestible = generarSpriteVestible16(it, det.vistas.frente.paleta);
      if (spVestible && Array.isArray(spVestible.matriz) && spVestible.matriz.length === 16) {
        it.sprite = spVestible;
        if (datos.sprites) datos.sprites[it.id] = spVestible;
      }
    }
  };

  (datos.ITEMS_DEFAULT || []).forEach(registrar);
  (datos.ITEMS_EXPLORACION || []).forEach(registrar);
  (datos.CARTAS || []).forEach((c) => registrar(c.itemDesbloqueable));

  datos.VESTUARIO_DETALLE = detalles;
})();

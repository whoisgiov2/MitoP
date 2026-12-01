// === VERSIONES DE DETALLE 48x64 DE TODOS LOS ITEMS COSMETICOS (FASE 1) ===
// Genera y registra vistas frente/perfil/espalda en 48x64 respetando anclas y zonas protegidas del esqueleto.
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

  function ajustarColor(hex, factor) {
    const [r, g, b] = parseHex(hex);
    if (factor > 1) {
      const k = factor - 1;
      return toHex(r + (255 - r) * k, g + (255 - g) * k, b + (255 - b) * k);
    }
    return toHex(r * factor, g * factor, b * factor);
  }

  function extraerPaletaItem(item) {
    const baseHex = item.color || '#64748b';
    const palOrig = item.sprite && item.sprite.paleta ? Object.values(item.sprite.paleta) : [];
    const colores = palOrig.filter((c) => typeof c === 'string' && c.toLowerCase() !== '#0f172a' && c.toLowerCase() !== '#1a202c' && c.toLowerCase() !== '#111827');
    const medio = colores[0] || baseHex;
    const acento = colores[1] || ajustarColor(medio, 1.32);
    return {
      o: '#0f172a',
      m: medio,
      l: ajustarColor(medio, 1.35),
      d: ajustarColor(medio, 0.65),
      a: acento,
      g: '#facc15',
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
      if (/corona|diadema|tiara|aureola|halo|tocado|cuerno|penacho/.test(nom)) return 'corona';
      return 'sombrero';
    }
    if (cat === 'torso') {
      if (/coraza|armadura|peto|escama|cota|chapa|acero|piel/.test(nom)) return 'armadura';
      return 'tunica';
    }
    if (cat === 'arma') {
      if (/lanza|tridente|guandao|baston|bastón|cetro|báculo|baculo|caduceo|horca|cayado/.test(nom)) return 'asta';
      if (/martillo|hacha|maza|garrote/.test(nom)) return 'pesada';
      if (/arco|lira|arpa|tambor|libro|escudo|orbe|espejo|campana|loto/.test(nom)) return 'reliquia_mano';
      return 'espada';
    }
    if (cat === 'capa') {
      if (/alas|pluma|plumaje|aura|velo/.test(nom)) return 'alas';
      return 'capa';
    }
    return 'accesorio';
  }

  function generarVistasDetalleItem(item) {
    const pal = extraerPaletaItem(item);
    const arq = detectarArquetipo(item);
    const nom = (item.nombre || '').toLowerCase();
    const reglas = {
      oculta: [],
      orientacionesVisibles: ['frente', 'perfil', 'espalda']
    };

    if (arq === 'cuerpo') {
      const skinPal = {
        luz: pal.l,
        medio: pal.m,
        sombra: pal.d
      };
      const base = util.construirCuerpoBase(skinPal);
      // Tatuaje o rasgo sutil de aspecto sobre el torso/brazos sin tocar rostro
      for (const vistaKey of ['frente', 'perfil', 'espalda']) {
        const mat = base[vistaKey].matriz.map((r) => r.split(''));
        if (vistaKey === 'frente') {
          mat[30][23] = 'a'; mat[31][24] = 'a'; mat[30][25] = 'a';
        }
        base[vistaKey] = {
          paleta: { ...base[vistaKey].paleta, a: pal.a },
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

      // Frente
      let f = util.crearLienzo();
      if (arq === 'corona') {
        paint(f, 17, 6, 14, 3, 'm');
        paint(f, 17, 6, 5, 2, 'l');
        paint(f, 18, 3, 2, 3, 'a');
        paint(f, 23, 2, 2, 4, 'g');
        paint(f, 28, 3, 2, 3, 'a');
        paint(f, 16, 8, 2, 3, 'd');
        paint(f, 30, 8, 2, 3, 'd');
      } else if (arq === 'sombrero') {
        paint(f, 19, 2, 10, 6, 'm');
        paint(f, 19, 2, 4, 4, 'l');
        paint(f, 14, 8, 20, 2, 'd');
        paint(f, 19, 7, 10, 1, 'a');
      } else {
        // Yelmo: domo superior + guardamejillas laterales; centro facial abierto salvo máscara declarada
        paint(f, 17, 5, 14, 5, 'm');
        paint(f, 17, 5, 6, 3, 'l');
        paint(f, 23, 4, 2, 4, 'a'); // cresta
        paint(f, 16, 10, 2, 11, 'd');
        paint(f, 30, 10, 2, 11, 'd');
        if (reglas.oculta.includes('rostro')) {
          paint(f, 19, 12, 10, 8, 'a');
          paint(f, 20, 14, 2, 2, 's');
          paint(f, 26, 14, 2, 2, 's');
        }
      }
      vistas.frente = wrap(f);

      // Perfil (mirando derecha, rostro en x 25..29, y 11..20)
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
        paint(p, 17, 10, 6, 11, 'd'); // cubre nuca y oreja
        if (reglas.oculta.includes('rostro')) {
          paint(p, 24, 12, 6, 8, 'a');
          paint(p, 27, 14, 2, 2, 's');
        }
      }
      vistas.perfil = wrap(p);

      // Espalda
      let e = util.crearLienzo();
      if (arq === 'corona') {
        paint(e, 17, 6, 14, 3, 'd');
        paint(e, 23, 3, 2, 3, 'g');
      } else if (arq === 'sombrero') {
        paint(e, 19, 2, 10, 6, 'd');
        paint(e, 14, 8, 20, 2, 'd');
      } else {
        paint(e, 17, 5, 14, 15, 'm');
        paint(e, 17, 5, 6, 7, 'l');
        paint(e, 24, 10, 7, 10, 'd');
      }
      vistas.espalda = wrap(e);
    } else if (arq === 'armadura' || arq === 'tunica') {
      // Torso (y 25..44, x 15..32 frente; sin invadir rostro)
      let f = util.crearLienzo();
      paint(f, 15, 25, 18, 17, 'm');
      paint(f, 15, 25, 6, 8, 'l');
      paint(f, 27, 29, 6, 13, 'd');
      if (arq === 'armadura') {
        paint(f, 12, 25, 4, 5, 'a'); // hombreras
        paint(f, 32, 25, 4, 5, 'a');
        paint(f, 20, 28, 8, 8, 's');
        paint(f, 15, 39, 18, 3, 'd');
      } else {
        paint(f, 18, 25, 12, 3, 'a'); // cuello ornamental
        paint(f, 22, 28, 4, 16, 'a'); // faja central
        paint(f, 16, 42, 16, 7, 'd'); // faldón
      }
      vistas.frente = wrap(f);

      let p = util.crearLienzo();
      paint(p, 17, 25, 14, 17, 'm');
      paint(p, 17, 25, 5, 8, 'l');
      paint(p, 25, 27, 6, 14, 'd');
      if (arq === 'armadura') {
        paint(p, 19, 25, 6, 6, 'a');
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
        paint(e, 12, 25, 4, 5, 'a');
        paint(e, 32, 25, 4, 5, 'a');
      } else {
        paint(e, 16, 42, 16, 7, 'd');
      }
      vistas.espalda = wrap(e);
    } else if (arq === 'capa' || arq === 'alas') {
      if (arq === 'capa') reglas.oculta.push('torso_trasero');

      // Frente (cae por detrás de hombros, x <=14 y x >=34 o debajo torso, respetando cajaCuerpo)
      let f = util.crearLienzo();
      if (arq === 'alas') {
        paint(f, 10, 18, 6, 15, 'm');
        paint(f, 10, 18, 3, 7, 'l');
        paint(f, 32, 18, 6, 15, 'd');
        paint(f, 11, 21, 3, 8, 'a');
        paint(f, 34, 21, 3, 8, 'a');
      } else {
        paint(f, 12, 26, 4, 24, 'm');
        paint(f, 32, 26, 4, 24, 'd');
        paint(f, 15, 42, 18, 10, 'd');
        paint(f, 17, 25, 4, 3, 'a');
        paint(f, 27, 25, 4, 3, 'a');
      }
      vistas.frente = wrap(f);

      let p = util.crearLienzo();
      if (arq === 'alas') {
        paint(p, 10, 17, 9, 18, 'm');
        paint(p, 10, 17, 4, 8, 'l');
        paint(p, 12, 21, 4, 9, 'a');
      } else {
        paint(p, 12, 26, 7, 25, 'm');
        paint(p, 12, 26, 3, 12, 'l');
        paint(p, 15, 40, 6, 11, 'd');
      }
      vistas.perfil = wrap(p);

      let e = util.crearLienzo();
      if (arq === 'alas') {
        paint(e, 10, 18, 12, 16, 'm');
        paint(e, 26, 18, 12, 16, 'd');
        paint(e, 12, 20, 6, 9, 'a');
        paint(e, 30, 20, 6, 9, 'a');
      } else {
        paint(e, 13, 25, 22, 27, 'm');
        paint(e, 13, 25, 8, 13, 'l');
        paint(e, 25, 30, 10, 22, 'd');
        paint(e, 17, 25, 14, 3, 'a');
      }
      vistas.espalda = wrap(e);
    } else if (arq === 'accesorio') {
      // Collares / amuletos / talismanes en pecho y cintura (sin tapar rostro)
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
      // Armas (mano derecha frente x 35..43, perfil x 29..37, espalda x 6..13)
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

  const detalles = {};
  const registrar = (it) => {
    if (!it || !it.id || detalles[it.id]) return;
    detalles[it.id] = generarVistasDetalleItem(it);
  };

  (datos.ITEMS_DEFAULT || []).forEach(registrar);
  (datos.ITEMS_EXPLORACION || []).forEach(registrar);
  (datos.CARTAS || []).forEach((c) => registrar(c.itemDesbloqueable));

  datos.VESTUARIO_DETALLE = detalles;
})();

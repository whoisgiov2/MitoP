// === ESQUELETO COMUN DE PERSONAJE 48x64, ANCLAS Y REGLAS DE OCULTAMIENTO (FASE 1) ===
(function () {
  'use strict';
  const datos = window.Juego.datos;

  // Coordenadas sobre lienzo detalle 48x64 (y equivalente en mapa 16x16 = escala 1/3)
  // Luz desde arriba a la izquierda; contornos oscuros #0f172a / #1a202c.
  const ESQUELETO = {
    ancho: 48,
    alto: 64,
    mapaAncho: 16,
    mapaAlto: 16,
    orientaciones: ['frente', 'perfil', 'espalda'],
    // Puntos de anclaje por orientación para referencia de dibujo y rejilla de encaje
    anclas: {
      frente: {
        cuerpo: { x: 24, y: 32 },
        cabeza: { x: 24, y: 12 },
        torso: { x: 24, y: 32 },
        arma: { x: 40, y: 30 },
        capa: { x: 24, y: 28 },
        accesorio: { x: 24, y: 26 }
      },
      perfil: {
        cuerpo: { x: 24, y: 32 },
        cabeza: { x: 25, y: 12 },
        torso: { x: 24, y: 32 },
        arma: { x: 35, y: 30 },
        capa: { x: 16, y: 28 },
        accesorio: { x: 27, y: 26 }
      },
      espalda: {
        cuerpo: { x: 24, y: 32 },
        cabeza: { x: 24, y: 12 },
        torso: { x: 24, y: 32 },
        arma: { x: 10, y: 30 },
        capa: { x: 24, y: 30 },
        accesorio: { x: 24, y: 25 }
      }
    },
    // Zonas protegidas que ningún ítem no-cuerpo puede cubrir salvo declararlo en reglas.oculta
    zonasProtegidas: {
      rostro: {
        frente: { x: 19, y: 11, w: 10, h: 10 },
        perfil: { x: 25, y: 11, w: 5, h: 10 },
        espalda: null
      },
      cajaCuerpo: { x: 10, y: 2, w: 28, h: 60 }
    },
    ordenCapasPorOrientacion: {
      frente: ['capa', 'cuerpo', 'pelo', 'torso', 'cabeza', 'accesorio', 'arma'],
      perfil: ['capa', 'cuerpo', 'pelo', 'torso', 'cabeza', 'accesorio', 'arma'],
      espalda: ['arma', 'cuerpo', 'torso', 'pelo', 'cabeza', 'capa', 'accesorio']
    }
  };

  // Utilidad compacta para generar matrices limpias 48x64
  function crearLienzo() {
    const m = [];
    for (let y = 0; y < 64; y++) m.push(new Array(48).fill('.'));
    return m;
  }

  function pintarRect(m, x, y, w, h, ch) {
    for (let dy = 0; dy < h; dy++) {
      const py = y + dy;
      if (py < 0 || py >= 64) continue;
      for (let dx = 0; dx < w; dx++) {
        const px = x + dx;
        if (px < 0 || px >= 48) continue;
        m[py][px] = ch;
      }
    }
  }

  function finalizarMatriz(m) {
    return m.map((r) => r.join(''));
  }

  function contornear(m, chBorde) {
    const out = m.map((r) => r.slice());
    for (let y = 0; y < 64; y++) {
      for (let x = 0; x < 48; x++) {
        if (m[y][x] !== '.') continue;
        const vec =
          (y > 0 && m[y - 1][x] !== '.') ||
          (y < 63 && m[y + 1][x] !== '.') ||
          (x > 0 && m[y][x - 1] !== '.') ||
          (x < 47 && m[y][x + 1] !== '.');
        if (vec) out[y][x] = chBorde || 'o';
      }
    }
    return out;
  }

  // Construye las 3 vistas base del cuerpo humano (sin pelo ni equipo; el pelo va en capa separada para poder ocultarse bajo cascos)
  function construirCuerpoBase(paletaSkin) {
    const vistas = {};
    const palBase = {
      o: '#0f172a',
      s: '#fef08a',
      p: paletaSkin.medio || '#f1c27d',
      l: paletaSkin.luz || '#fde68a',
      d: paletaSkin.sombra || '#c28b59',
      e: '#111827',
      k: '#1e293b',
      n: '#3b4d6b',
      b: '#451a03'
    };

    // --- FRENTE ---
    let f = crearLienzo();
    // Cabeza
    pintarRect(f, 18, 8, 12, 14, 'p');
    pintarRect(f, 18, 8, 5, 6, 'l'); // Luz arriba-izq
    pintarRect(f, 26, 14, 4, 8, 'd');
    // Ojos y boca sutil
    f[15][20] = 'e'; f[16][20] = 'e';
    f[15][27] = 'e'; f[16][27] = 'e';
    f[19][22] = 'd'; f[19][25] = 'd';
    // Cuello y torso interior base
    pintarRect(f, 21, 22, 6, 3, 'p');
    pintarRect(f, 15, 25, 18, 18, 'p');
    pintarRect(f, 15, 25, 6, 8, 'l');
    pintarRect(f, 29, 27, 4, 15, 'd');
    // Brazos laterales
    pintarRect(f, 11, 26, 4, 15, 'p');
    pintarRect(f, 11, 26, 2, 10, 'l');
    pintarRect(f, 33, 26, 4, 15, 'd');
    // Pantalón y botas base
    pintarRect(f, 16, 43, 7, 13, 'n');
    pintarRect(f, 25, 43, 7, 13, 'k');
    pintarRect(f, 15, 56, 8, 5, 'b');
    pintarRect(f, 25, 56, 8, 5, 'b');
    vistas.frente = { paleta: palBase, matriz: finalizarMatriz(contornear(f, 'o')) };

    // --- PERFIL (mirando a la derecha) ---
    let p = crearLienzo();
    pintarRect(p, 19, 8, 11, 14, 'p');
    pintarRect(p, 19, 8, 5, 6, 'l');
    pintarRect(p, 20, 14, 3, 8, 'd');
    p[15][27] = 'e'; p[16][27] = 'e';
    p[19][28] = 'd';
    pintarRect(p, 21, 22, 5, 3, 'p');
    pintarRect(p, 17, 25, 14, 18, 'p');
    pintarRect(p, 17, 25, 5, 8, 'l');
    pintarRect(p, 22, 27, 5, 13, 'd'); // Brazo perfil
    pintarRect(p, 19, 43, 10, 13, 'n');
    pintarRect(p, 18, 56, 12, 5, 'b');
    vistas.perfil = { paleta: palBase, matriz: finalizarMatriz(contornear(p, 'o')) };

    // --- ESPALDA ---
    let e = crearLienzo();
    pintarRect(e, 18, 8, 12, 14, 'd');
    pintarRect(e, 18, 8, 5, 6, 'p');
    pintarRect(e, 21, 22, 6, 3, 'd');
    pintarRect(e, 15, 25, 18, 18, 'd');
    pintarRect(e, 15, 25, 6, 8, 'p');
    pintarRect(e, 11, 26, 4, 15, 'p');
    pintarRect(e, 33, 26, 4, 15, 'd');
    pintarRect(e, 16, 43, 7, 13, 'k');
    pintarRect(e, 25, 43, 7, 13, 'n');
    pintarRect(e, 15, 56, 8, 5, 'b');
    pintarRect(e, 25, 56, 8, 5, 'b');
    vistas.espalda = { paleta: palBase, matriz: finalizarMatriz(contornear(e, 'o')) };

    return vistas;
  }

  function construirPeloBase(colorPelo) {
    const pal = {
      o: '#0f172a',
      h: colorPelo || '#5a3a22',
      l: '#85583a',
      d: '#362112'
    };
    const vistas = {};
    // Frente (coronilla y patillas sin invadir ojos ni centro facial)
    let f = crearLienzo();
    pintarRect(f, 17, 6, 14, 4, 'h');
    pintarRect(f, 17, 6, 6, 2, 'l');
    pintarRect(f, 16, 9, 2, 7, 'h');
    pintarRect(f, 30, 9, 2, 7, 'd');
    vistas.frente = { paleta: pal, matriz: finalizarMatriz(contornear(f, 'o')) };

    // Perfil
    let p = crearLienzo();
    pintarRect(p, 17, 6, 13, 4, 'h');
    pintarRect(p, 17, 9, 4, 9, 'd');
    vistas.perfil = { paleta: pal, matriz: finalizarMatriz(contornear(p, 'o')) };

    // Espalda
    let e = crearLienzo();
    pintarRect(e, 17, 6, 14, 13, 'h');
    pintarRect(e, 17, 6, 6, 5, 'l');
    pintarRect(e, 25, 11, 6, 8, 'd');
    vistas.espalda = { paleta: pal, matriz: finalizarMatriz(contornear(e, 'o')) };

    return vistas;
  }

  ESQUELETO.baseCuerpo = construirCuerpoBase({
    luz: '#fde68a',
    medio: '#f1c27d',
    sombra: '#c28b59'
  });
  ESQUELETO.basePelo = construirPeloBase('#5a3a22');

  datos.ESQUELETO_PERSONAJE = ESQUELETO;
  datos._vestuarioCanvasUtil = {
    crearLienzo: crearLienzo,
    pintarRect: pintarRect,
    contornear: contornear,
    finalizarMatriz: finalizarMatriz,
    construirCuerpoBase: construirCuerpoBase
  };
})();

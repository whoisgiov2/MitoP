// === CACHES OFF-SCREEN, FONDOS CULTURALES E ICONOS DE CARTA ===
(function () {
  'use strict';
  const Juego = window.Juego;

  const ANCHO_CARTA = 160;
  const ALTO_CARTA = 232;

  const cacheArteNormal = new Map();
  const cacheArteSilueta = new Map();
  const cacheArteBlanco = new Map();
  const cacheItemsMini = new Map();
  const cacheFondos = new Map();
  let cacheReverso = null;

  const TEMAS_CULTURA = {
    Nórdica: {
      base: '#0f1b2e',
      oscuro: '#09111f',
      acento: '#3b82f6',
      borde: '#93c5fd',
      patron: 'nordica'
    },
    Mexica: {
      base: '#0e241c',
      oscuro: '#071410',
      acento: '#10b981',
      borde: '#eab308',
      patron: 'mexica'
    },
    Griega: {
      base: '#12243f',
      oscuro: '#0b1629',
      acento: '#60a5fa',
      borde: '#facc15',
      patron: 'griega'
    },
    Japonesa: {
      base: '#281118',
      oscuro: '#16090d',
      acento: '#ef4444',
      borde: '#fca5a5',
      patron: 'japonesa'
    },
    Yoruba: {
      base: '#191d34',
      oscuro: '#0f1222',
      acento: '#eab308',
      borde: '#2dd4bf',
      patron: 'yoruba'
    },
    Egipcia: {
      base: '#1d1e33',
      oscuro: '#111221',
      acento: '#d97706',
      borde: '#fde047',
      patron: 'egipcia'
    },
    China: {
      base: '#241418',
      oscuro: '#130a0c',
      acento: '#0d9488',
      borde: '#facc15',
      patron: 'china'
    },
    Hindú: {
      base: '#241428',
      oscuro: '#140a18',
      acento: '#f59e0b',
      borde: '#fcd34d',
      patron: 'hindu'
    },
    Coreana: {
      base: '#122429',
      oscuro: '#091518',
      acento: '#2dd4bf',
      borde: '#fbbf24',
      patron: 'coreana'
    },
    Celta: {
      base: '#10231b',
      oscuro: '#08140f',
      acento: '#22c55e',
      borde: '#eab308',
      patron: 'celta'
    },
    Inca: {
      base: '#251910',
      oscuro: '#140d08',
      acento: '#f59e0b',
      borde: '#fde047',
      patron: 'inca'
    }
  };

  function obtenerTemaCultura(cultura) {
    return (
      TEMAS_CULTURA[cultura] || {
        base: '#182032',
        oscuro: '#0f1522',
        acento: '#64748b',
        borde: '#cbd5e1',
        patron: 'default'
      }
    );
  }

  function renderizarMatrizOffscreen(sprite, anchoDef, altoDef, modoTint) {
    const matriz = sprite && Array.isArray(sprite.matriz) ? sprite.matriz : null;
    const h = matriz ? matriz.length : altoDef;
    const w = matriz && matriz[0] ? matriz[0].length : anchoDef;
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    if (!ctx || !matriz) return canvas;
    ctx.imageSmoothingEnabled = false;

    const paleta = (sprite && sprite.paleta) || {};
    for (let y = 0; y < h; y++) {
      const fila = matriz[y];
      if (!fila) continue;
      for (let x = 0; x < w; x++) {
        const ch = fila[x];
        if (!ch || ch === '.') continue;
        if (modoTint === 'silueta') {
          ctx.fillStyle = ch === 'o' ? '#070b14' : '#0f172a';
          ctx.fillRect(x, y, 1, 1);
        } else if (modoTint === 'blanco') {
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(x, y, 1, 1);
        } else {
          const color = paleta[ch];
          if (!color) continue;
          ctx.fillStyle = color;
          ctx.fillRect(x, y, 1, 1);
        }
      }
    }

    if (modoTint === 'silueta') {
      ctx.fillStyle = 'rgba(148, 163, 184, 0.14)';
      for (let y = 1; y < h - 1; y++) {
        const fila = matriz[y];
        const arr = matriz[y - 1];
        if (!fila || !arr) continue;
        for (let x = 1; x < w - 1; x++) {
          if (fila[x] !== '.' && arr[x] === '.') {
            ctx.fillRect(x, y, 1, 1);
          }
        }
      }
    }
    return canvas;
  }

  function obtenerArteCarta(cartaId) {
    const arte = Juego.datos.arte && Juego.datos.arte[cartaId];
    if (arte) return arte;
    return null;
  }

  function renderizarMarcadorPendiente(carta) {
    const canvas = document.createElement('canvas');
    canvas.width = 48;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');
    if (!ctx) return canvas;
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, 48, 64);
    ctx.strokeStyle = '#64748b';
    ctx.strokeRect(1.5, 1.5, 45, 61);
    ctx.fillStyle = '#e2e8f0';
    ctx.font = 'bold 6px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(String((carta && carta.nombre) || '?').slice(0, 10), 24, 28);
    ctx.fillStyle = '#94a3b8';
    ctx.font = '5px monospace';
    ctx.fillText(String((carta && carta.cultura) || ''), 24, 38);
    return canvas;
  }

  function obtenerCanvasArte(cartaId, silueta) {
    const cache = silueta ? cacheArteSilueta : cacheArteNormal;
    if (cache.has(cartaId)) return cache.get(cartaId);
    const arte = obtenerArteCarta(cartaId);
    let canvas;
    if (!arte && !silueta) {
      const carta =
        Juego.datos.CARTAS && Juego.datos.CARTAS.find((c) => c.id === cartaId);
      canvas = renderizarMarcadorPendiente(carta);
    } else {
      canvas = renderizarMatrizOffscreen(
        arte,
        48,
        64,
        silueta ? 'silueta' : 'normal'
      );
    }
    cache.set(cartaId, canvas);
    return canvas;
  }

  function obtenerCanvasArteBlanco(cartaId) {
    if (cacheArteBlanco.has(cartaId)) return cacheArteBlanco.get(cartaId);
    const arte = obtenerArteCarta(cartaId);
    const canvas = renderizarMatrizOffscreen(arte, 48, 64, 'blanco');
    cacheArteBlanco.set(cartaId, canvas);
    return canvas;
  }

  function obtenerCanvasItemMini(item) {
    if (!item || !item.id || !item.sprite) return null;
    if (cacheItemsMini.has(item.id)) return cacheItemsMini.get(item.id);
    const canvas = renderizarMatrizOffscreen(item.sprite, 16, 16, 'normal');
    cacheItemsMini.set(item.id, canvas);
    return canvas;
  }

  function dibujarPatronCultural(ctx, patron, tema) {
    ctx.save();
    ctx.strokeStyle = tema.acento;
    ctx.fillStyle = tema.borde;

    if (patron === 'nordica') {
      ctx.globalAlpha = 0.16;
      for (let y = 14; y < ALTO_CARTA; y += 24) {
        for (let x = 16; x < ANCHO_CARTA; x += 24) {
          ctx.beginPath();
          ctx.moveTo(x, y - 8);
          ctx.lineTo(x + 8, y);
          ctx.lineTo(x, y + 8);
          ctx.lineTo(x - 8, y);
          ctx.closePath();
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 0.1;
      for (let x = 28; x < ANCHO_CARTA - 10; x += 32) {
        ctx.fillRect(x, 26, 1, 140);
      }
    } else if (patron === 'mexica') {
      ctx.globalAlpha = 0.15;
      for (let y = 26; y < 164; y += 18) {
        for (let x = 14; x < 146; x += 22) {
          ctx.fillRect(x, y, 14, 2);
          ctx.fillRect(x + 12, y, 2, 10);
          ctx.fillRect(x + 4, y + 8, 10, 2);
          ctx.fillRect(x + 4, y + 4, 2, 6);
        }
      }
    } else if (patron === 'griega') {
      ctx.globalAlpha = 0.16;
      for (let y = 28; y < 164; y += 22) {
        for (let x = 16; x < 144; x += 22) {
          ctx.fillRect(x, y, 16, 2);
          ctx.fillRect(x + 14, y, 2, 12);
          ctx.fillRect(x + 4, y + 10, 12, 2);
          ctx.fillRect(x + 4, y + 4, 2, 8);
          ctx.fillRect(x + 4, y + 4, 6, 2);
        }
      }
    } else if (patron === 'japonesa') {
      ctx.globalAlpha = 0.17;
      for (let y = 34; y < 168; y += 16) {
        for (let x = 12; x < ANCHO_CARTA; x += 24) {
          const ox = (y / 16) % 2 === 0 ? 0 : 12;
          ctx.beginPath();
          ctx.arc(x + ox, y, 11, Math.PI, 0);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(x + ox, y, 6, Math.PI, 0);
          ctx.stroke();
        }
      }
    } else if (patron === 'yoruba') {
      ctx.globalAlpha = 0.16;
      for (let y = 26; y < 166; y += 16) {
        for (let x = 18; x < 144; x += 20) {
          ctx.fillRect(x - 1, y - 5, 2, 10);
          ctx.fillRect(x - 5, y - 1, 10, 2);
          ctx.fillRect(x + 7, y + 5, 3, 3);
        }
      }
    } else if (patron === 'egipcia') {
      ctx.globalAlpha = 0.17;
      for (let y = 30; y < 164; y += 16) {
        for (let x = 14; x < 146; x += 18) {
          ctx.beginPath();
          ctx.moveTo(x, y + 8);
          ctx.lineTo(x + 9, y);
          ctx.lineTo(x + 18, y + 8);
          ctx.stroke();
        }
      }
    } else if (patron === 'china') {
      ctx.globalAlpha = 0.16;
      for (let y = 28; y < 166; y += 20) {
        for (let x = 16; x < 144; x += 22) {
          ctx.strokeRect(x + 0.5, y + 0.5, 16, 12);
          ctx.fillRect(x + 4, y + 4, 8, 2);
          ctx.fillRect(x + 7, y + 2, 2, 8);
        }
      }
    } else if (patron === 'hindu') {
      ctx.globalAlpha = 0.16;
      for (let y = 32; y < 164; y += 22) {
        for (let x = 22; x < 142; x += 24) {
          ctx.beginPath();
          ctx.moveTo(x, y - 7);
          ctx.lineTo(x + 5, y);
          ctx.lineTo(x, y + 7);
          ctx.lineTo(x - 5, y);
          ctx.closePath();
          ctx.stroke();
          ctx.fillRect(x - 1, y - 1, 2, 2);
        }
      }
    } else if (patron === 'coreana') {
      ctx.globalAlpha = 0.16;
      for (let y = 30; y < 166; y += 20) {
        for (let x = 18; x < 144; x += 22) {
          ctx.strokeRect(x + 0.5, y + 0.5, 14, 10);
          ctx.beginPath();
          ctx.arc(x + 7, y + 5, 3, 0, Math.PI * 2);
          ctx.stroke();
        }
      }
    } else if (patron === 'celta') {
      ctx.globalAlpha = 0.16;
      for (let y = 30; y < 164; y += 22) {
        for (let x = 18; x < 144; x += 22) {
          ctx.beginPath();
          ctx.moveTo(x, y - 7);
          ctx.lineTo(x + 7, y);
          ctx.lineTo(x, y + 7);
          ctx.lineTo(x - 7, y);
          ctx.closePath();
          ctx.stroke();
          ctx.strokeRect(x - 3, y - 3, 6, 6);
        }
      }
    } else if (patron === 'inca') {
      ctx.globalAlpha = 0.16;
      for (let y = 30; y < 164; y += 22) {
        for (let x = 18; x < 144; x += 22) {
          ctx.fillRect(x - 2, y - 6, 4, 12);
          ctx.fillRect(x - 6, y - 2, 12, 4);
          ctx.fillRect(x - 4, y - 4, 8, 8);
        }
      }
    }
    ctx.restore();
  }

  function obtenerCanvasFondoCultura(cultura) {
    const key = cultura || 'General';
    if (cacheFondos.has(key)) return cacheFondos.get(key);
    const tema = obtenerTemaCultura(key);
    const canvas = document.createElement('canvas');
    canvas.width = ANCHO_CARTA;
    canvas.height = ALTO_CARTA;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.imageSmoothingEnabled = false;
      ctx.fillStyle = tema.oscuro;
      ctx.fillRect(0, 0, ANCHO_CARTA, ALTO_CARTA);
      ctx.fillStyle = tema.base;
      ctx.fillRect(8, 8, ANCHO_CARTA - 16, ALTO_CARTA - 16);
      dibujarPatronCultural(ctx, tema.patron, tema);

      // Ventana de ilustracion degradada sutil
      ctx.fillStyle = 'rgba(6, 10, 18, 0.52)';
      ctx.fillRect(14, 28, 132, 132);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.04)';
      ctx.fillRect(16, 30, 128, 56);
    }
    cacheFondos.set(key, canvas);
    return canvas;
  }

  function obtenerCanvasReverso() {
    if (cacheReverso) return cacheReverso;
    const canvas = document.createElement('canvas');
    canvas.width = ANCHO_CARTA;
    canvas.height = ALTO_CARTA;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.imageSmoothingEnabled = false;
      ctx.fillStyle = '#090e1a';
      ctx.fillRect(0, 0, ANCHO_CARTA, ALTO_CARTA);
      ctx.fillStyle = '#111b30';
      ctx.fillRect(8, 8, ANCHO_CARTA - 16, ALTO_CARTA - 16);

      ctx.strokeStyle = '#ca8a04';
      ctx.lineWidth = 2;
      ctx.strokeRect(5, 5, ANCHO_CARTA - 10, ALTO_CARTA - 10);
      ctx.strokeStyle = '#3b82f6';
      ctx.lineWidth = 1;
      ctx.strokeRect(11, 11, ANCHO_CARTA - 22, ALTO_CARTA - 22);

      // Patron diagonal sutil
      ctx.fillStyle = 'rgba(148, 163, 184, 0.08)';
      for (let y = 16; y < ALTO_CARTA - 16; y += 14) {
        for (let x = 16; x < ANCHO_CARTA - 16; x += 14) {
          if (((x + y) / 14) % 2 === 0) ctx.fillRect(x, y, 4, 4);
        }
      }

      // Sello central geometrico de MitoCartas
      const cx = ANCHO_CARTA / 2;
      const cy = ALTO_CARTA / 2;
      ctx.fillStyle = '#1e293b';
      ctx.beginPath();
      ctx.moveTo(cx, cy - 42);
      ctx.lineTo(cx + 34, cy);
      ctx.lineTo(cx, cy + 42);
      ctx.lineTo(cx - 34, cy);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#eab308';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, 20, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = '#fde047';
      ctx.fillRect(cx - 2, cy - 12, 4, 24);
      ctx.fillRect(cx - 12, cy - 2, 24, 4);
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(cx - 3, cy - 3, 6, 6);
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(cx - 2, cy - 2, 4, 4);
    }
    cacheReverso = canvas;
    return canvas;
  }

  function dibujarIconoOrigen(ctx, origen, x, y) {
    ctx.save();
    if (origen === 'mito') {
      ctx.fillStyle = '#facc15';
      ctx.fillRect(x + 3, y, 1, 7);
      ctx.fillRect(x, y + 3, 7, 1);
      ctx.fillRect(x + 1, y + 1, 5, 5);
      ctx.fillStyle = '#fef9c3';
      ctx.fillRect(x + 2, y + 2, 3, 3);
    } else if (origen === 'leyenda') {
      ctx.fillStyle = '#60a5fa';
      ctx.fillRect(x + 1, y + 1, 5, 5);
      ctx.fillStyle = '#e2e8f0';
      ctx.fillRect(x + 3, y, 1, 7);
      ctx.fillRect(x + 1, y + 4, 5, 1);
    } else {
      ctx.fillStyle = '#34d399';
      ctx.fillRect(x + 2, y, 4, 6);
      ctx.fillRect(x + 1, y + 1, 4, 4);
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(x + 4, y + 2, 3, 3);
    }
    ctx.restore();
  }

  function dibujarIconoMiniStat(ctx, tipo, x, y) {
    ctx.save();
    if (tipo === 'atq') {
      ctx.fillStyle = '#f87171';
      ctx.fillRect(x + 4, y, 2, 2);
      ctx.fillRect(x + 3, y + 1, 2, 2);
      ctx.fillRect(x + 2, y + 2, 2, 2);
      ctx.fillStyle = '#facc15';
      ctx.fillRect(x + 1, y + 4, 3, 1);
      ctx.fillRect(x + 1, y + 5, 1, 2);
    } else if (tipo === 'def') {
      ctx.fillStyle = '#60a5fa';
      ctx.fillRect(x + 1, y + 1, 5, 4);
      ctx.fillRect(x + 2, y + 5, 3, 1);
      ctx.fillRect(x + 3, y + 6, 1, 1);
      ctx.fillStyle = '#dbeafe';
      ctx.fillRect(x + 2, y + 2, 2, 2);
    } else if (tipo === 'vida') {
      ctx.fillStyle = '#4ade80';
      ctx.fillRect(x + 1, y + 1, 2, 2);
      ctx.fillRect(x + 4, y + 1, 2, 2);
      ctx.fillRect(x + 1, y + 2, 5, 2);
      ctx.fillRect(x + 2, y + 4, 3, 1);
      ctx.fillRect(x + 3, y + 5, 1, 1);
    } else if (tipo === 'hab') {
      ctx.fillStyle = '#facc15';
      ctx.fillRect(x + 3, y, 2, 3);
      ctx.fillRect(x + 1, y + 3, 5, 1);
      ctx.fillRect(x + 2, y + 4, 2, 3);
    } else if (tipo === 'candado') {
      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(x + 2, y, 3, 1);
      ctx.fillRect(x + 1, y + 1, 1, 2);
      ctx.fillRect(x + 5, y + 1, 1, 2);
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(x + 1, y + 3, 5, 4);
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(x + 3, y + 4, 1, 2);
    }
    ctx.restore();
  }

  Object.assign(Juego.ui, {
    ANCHO_CARTA: ANCHO_CARTA,
    ALTO_CARTA: ALTO_CARTA,
    obtenerTemaCultura: obtenerTemaCultura,
    obtenerCanvasArte: obtenerCanvasArte,
    obtenerCanvasArteBlanco: obtenerCanvasArteBlanco,
    obtenerCanvasItemMini: obtenerCanvasItemMini,
    obtenerCanvasFondoCultura: obtenerCanvasFondoCultura,
    obtenerCanvasReverso: obtenerCanvasReverso,
    dibujarIconoOrigen: dibujarIconoOrigen,
    dibujarIconoMiniStat: dibujarIconoMiniStat
  });
})();

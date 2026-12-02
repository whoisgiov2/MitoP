// === SEMILLA DE PARTIDA, VERSIONADO Y GENERADOR PSEUDOALEATORIO DETERMINISTA ===
(function () {
  'use strict';
  const Juego = window.Juego;

  const ALFABETO_SEMILLA = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let semillaActual = '';
  let contadorEntropia = 1;

  function versionActual() {
    return (Juego.config && Juego.config.MUNDO && Juego.config.MUNDO.VERSION_DATOS) || 2;
  }

  /** Hash FNV-1a + avalancha determinista (UTF-16 / Unicode completo) a entero uint32. */
  function hashTexto32(texto) {
    const str = String(texto == null ? '' : texto);
    let h = 2166136261 >>> 0;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    h += h << 13;
    h ^= h >>> 7;
    h += h << 3;
    h ^= h >>> 17;
    h += h << 5;
    return h >>> 0;
  }

  /** Convierte cualquier cadena (incluidos textos muy largos, '0', negativos, Unicode) a entero uint32 sin perder entropía. */
  function aEntero32(texto) {
    const norm = normalizarCompleto(texto);
    return hashTexto32(norm);
  }

  /** Generador Mulberry32 determinista en [0, 1). */
  function crearMulberry32(entero32) {
    let estado = entero32 >>> 0;
    return function nextRandom() {
      estado = (estado + 0x6D2B79F5) >>> 0;
      let t = estado;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function normalizarCompleto(valor) {
    if (valor == null) return '';
    return String(valor).trim().replace(/\s+/g, '-');
  }

  function normalizar(valor) {
    const full = normalizarCompleto(valor);
    if (!full) return '';
    if (full.length <= 64) return full;
    // Conserva prefijo legible + hash completo para textos muy largos sin colapsar variantes
    return full.slice(0, 48) + '#' + hashTexto32(full).toString(36).toUpperCase();
  }

  function parsearCodigo(entrada) {
    const raw = entrada == null ? '' : String(entrada).trim();
    const verAct = versionActual();
    const m = /^v(\d+)\s*:\s*(.*)$/i.exec(raw);
    if (m) {
      const verIn = parseInt(m[1], 10);
      const semillaLimpia = normalizar(m[2]);
      const otraVersion = Number.isFinite(verIn) && verIn !== verAct;
      return {
        textoOriginal: raw,
        semillaLimpia: semillaLimpia,
        versionEntrada: Number.isFinite(verIn) ? verIn : verAct,
        versionActual: verAct,
        otraVersion: otraVersion,
        esVacio: !semillaLimpia,
        aviso: otraVersion
          ? 'Aviso: el código pertenece a la versión V' +
            verIn +
            ' (versión actual V' +
            verAct +
            '); el mundo generado no será idéntico.'
          : ''
      };
    }
    const semillaLimpia = normalizar(raw);
    return {
      textoOriginal: raw,
      semillaLimpia: semillaLimpia,
      versionEntrada: verAct,
      versionActual: verAct,
      otraVersion: false,
      esVacio: !semillaLimpia,
      aviso: ''
    };
  }

  function codigoCompartible(semillaOpcional, versionOpcional) {
    const s = normalizar(semillaOpcional || '') || actual();
    const v = Number.isInteger(versionOpcional) ? versionOpcional : versionActual();
    return 'V' + v + ':' + s;
  }

  function generarAleatoria() {
    const bytes = new Uint8Array(8);
    if (typeof window !== 'undefined' && window.crypto && typeof window.crypto.getRandomValues === 'function') {
      window.crypto.getRandomValues(bytes);
    } else if (typeof globalThis !== 'undefined' && globalThis.crypto && typeof globalThis.crypto.getRandomValues === 'function') {
      globalThis.crypto.getRandomValues(bytes);
    } else {
      const s = (Date.now() ^ (contadorEntropia++ * 2654435761)) >>> 0;
      const fallback = crearMulberry32(s);
      for (let i = 0; i < bytes.length; i++) {
        bytes[i] = Math.floor(fallback() * 256);
      }
    }
    let cuerpo = '';
    for (let i = 0; i < 8; i++) {
      if (i === 4) cuerpo += '-';
      cuerpo += ALFABETO_SEMILLA[bytes[i] % ALFABETO_SEMILLA.length];
    }
    return 'MITO-' + cuerpo;
  }

  function leerDesdeUrl() {
    if (typeof window === 'undefined' || !window.location || !window.location.search) {
      return '';
    }
    try {
      const params = new URLSearchParams(window.location.search);
      const raw = params.get('semilla') || '';
      const info = parsearCodigo(raw);
      return info.semillaLimpia;
    } catch (_err) {
      return '';
    }
  }

  function establecer(valor, versionOpcional) {
    const info = parsearCodigo(valor);
    semillaActual = info.semillaLimpia || generarAleatoria();
    if (Juego.estado) {
      Juego.estado.semilla = semillaActual;
      Juego.estado.avisoVersionSemilla = info.otraVersion ? info.aviso : '';
      if (Number.isInteger(versionOpcional)) {
        Juego.estado.versionDatosMundo = versionOpcional;
      }
    }
    return semillaActual;
  }

  function actual() {
    if (!semillaActual) {
      const desdeEstado = Juego.estado && normalizar(Juego.estado.semilla || '');
      semillaActual = desdeEstado || leerDesdeUrl() || generarAleatoria();
    }
    return semillaActual;
  }

  function subsemilla(contexto, semillaBase, versionOverride) {
    const base = normalizar(semillaBase || '') || actual();
    const ver =
      Number.isInteger(versionOverride)
        ? versionOverride
        : Juego.estado && Number.isInteger(Juego.estado.versionDatosMundo)
          ? Juego.estado.versionDatosMundo
          : versionActual();
    const ctx = String(contexto == null ? 'global' : contexto);
    return hashTexto32('V' + ver + '::' + base + '::' + ctx);
  }

  function rng(contexto, semillaBase, versionOverride) {
    return crearMulberry32(subsemilla(contexto, semillaBase, versionOverride));
  }

  function entero(generador, min, max) {
    const lo = Math.ceil(Math.min(min, max));
    const hi = Math.floor(Math.max(min, max));
    if (lo >= hi) return lo;
    const r = typeof generador === 'function' ? generador() : 0;
    return lo + Math.floor(r * (hi - lo + 1));
  }

  function elegir(generador, lista) {
    if (!Array.isArray(lista) || lista.length === 0) return null;
    if (lista.length === 1) return lista[0];
    const idx = entero(generador, 0, lista.length - 1);
    return lista[idx];
  }

  function barajar(generador, lista) {
    if (!Array.isArray(lista)) return [];
    const copia = lista.slice();
    for (let i = copia.length - 1; i > 0; i--) {
      const j = entero(generador, 0, i);
      const tmp = copia[i];
      copia[i] = copia[j];
      copia[j] = tmp;
    }
    return copia;
  }

  function ponderado(generador, opciones) {
    if (!Array.isArray(opciones) || opciones.length === 0) return null;
    let total = 0;
    for (let i = 0; i < opciones.length; i++) {
      const p = Number(opciones[i] && opciones[i].peso);
      if (Number.isFinite(p) && p > 0) total += p;
    }
    if (total <= 0) {
      const primero = opciones[0];
      return primero && 'valor' in primero ? primero.valor : primero;
    }
    const r = (typeof generador === 'function' ? generador() : 0) * total;
    let acum = 0;
    for (let i = 0; i < opciones.length; i++) {
      const op = opciones[i];
      const p = Number(op && op.peso);
      if (!Number.isFinite(p) || p <= 0) continue;
      acum += p;
      if (r < acum) {
        return 'valor' in op ? op.valor : op;
      }
    }
    const ultimo = opciones[opciones.length - 1];
    return ultimo && 'valor' in ultimo ? ultimo.valor : ultimo;
  }

  Juego.semilla = Object.assign(Juego.semilla || {}, {
    versionActual: versionActual,
    hashTexto32: hashTexto32,
    aEntero32: aEntero32,
    crearMulberry32: crearMulberry32,
    normalizar: normalizar,
    normalizarCompleto: normalizarCompleto,
    parsearCodigo: parsearCodigo,
    codigoCompartible: codigoCompartible,
    generarAleatoria: generarAleatoria,
    leerDesdeUrl: leerDesdeUrl,
    establecer: establecer,
    actual: actual,
    subsemilla: subsemilla,
    rng: rng,
    entero: entero,
    elegir: elegir,
    barajar: barajar,
    ponderado: ponderado
  });
})();

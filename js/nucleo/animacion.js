// === ANIMACION Y PARTICULAS DEL MAPA ===
(function () {
  'use strict';
  const Juego = window.Juego;

  const _camAmbientalScratch = { x: 0, y: 0 };

  const ANIM = {
    MAX_PARTICULAS: 96,
    MAX_DESTELLOS: 12,
    MAX_APERTURAS: 8,
    MAX_REVELACIONES: 6,
    particulas: [],
    destellos: [],
    aperturas: [],
    revelaciones: [],
    ultimoIndicePool: 0,
    sacudida: { tiempo: 0, duracion: 0, intensidad: 0, ox: 0, oy: 0 },
    personaje: {
      pasoTiempo: 0,
      pasoDuracion: 0.11,
      pasoFrame: 0,
      desdeX: Juego.config.POSICION_INICIAL.x,
      desdeY: Juego.config.POSICION_INICIAL.y,
      renderX: Juego.config.POSICION_INICIAL.x,
      renderY: Juego.config.POSICION_INICIAL.y,
      mirandoIzq: false,
      tiempoReposo: 0
    },
    reloj: { tiempo: 0, ultimoMs: 0, rafId: null, acumAmbiental: 0 },
    minimapaSucio: true
  };

  for (let i = 0; i < ANIM.MAX_PARTICULAS; i++) {
    ANIM.particulas.push({
      activa: false,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      vida: 0,
      vidaMax: 1,
      tam: 1,
      color: '#ffffff',
      gravedad: 0,
      tipo: 'chispa',
      fase: 0
    });
  }
  for (let i = 0; i < ANIM.MAX_DESTELLOS; i++) {
    ANIM.destellos.push({
      activo: false,
      x: 0,
      y: 0,
      radioMax: 14,
      vida: 0,
      vidaMax: 0.35,
      color: '#facc15'
    });
  }
  for (let i = 0; i < ANIM.MAX_APERTURAS; i++) {
    ANIM.aperturas.push({
      activa: false,
      id: '',
      tipo: 'puerta',
      x: 0,
      y: 0,
      tiempo: 0,
      duracion: 0.36
    });
  }
  for (let i = 0; i < ANIM.MAX_REVELACIONES; i++) {
    ANIM.revelaciones.push({
      activa: false,
      cartaId: '',
      tiempo: 0,
      duracion: 0.9
    });
  }

  function marcarMinimapaSucio() {
    ANIM.minimapaSucio = true;
  }

  function limpiarEfectosMapa() {
    for (let i = 0; i < ANIM.MAX_PARTICULAS; i++) {
      ANIM.particulas[i].activa = false;
    }
    for (let i = 0; i < ANIM.MAX_DESTELLOS; i++) {
      ANIM.destellos[i].activo = false;
    }
    for (let i = 0; i < ANIM.MAX_APERTURAS; i++) {
      ANIM.aperturas[i].activa = false;
    }
    for (let i = 0; i < ANIM.MAX_REVELACIONES; i++) {
      ANIM.revelaciones[i].activa = false;
    }
    ANIM.sacudida.tiempo = 0;
    ANIM.sacudida.ox = 0;
    ANIM.sacudida.oy = 0;
  }

  function sincronizarPosicionVisualPersonaje(x, y) {
    ANIM.personaje.desdeX = x;
    ANIM.personaje.desdeY = y;
    ANIM.personaje.renderX = x;
    ANIM.personaje.renderY = y;
    ANIM.personaje.pasoTiempo = 0;
    ANIM.personaje.tiempoReposo = 0;
  }

  function iniciarPasoVisualPersonaje(desdeX, desdeY, dx) {
    const duracionBase = 0.11;
    ANIM.personaje.pasoDuracion =
      Juego.pasivas && typeof Juego.pasivas.modificador === 'function'
        ? Juego.pasivas.modificador('exploracion', 'duracion_paso', duracionBase)
        : duracionBase;
    ANIM.personaje.desdeX = desdeX;
    ANIM.personaje.desdeY = desdeY;
    ANIM.personaje.pasoTiempo = Juego.nucleo.estaEfectosReducidos() ? 0 : ANIM.personaje.pasoDuracion;
    if (Juego.nucleo.estaEfectosReducidos()) {
      ANIM.personaje.renderX = Juego.estado.jugador.x;
      ANIM.personaje.renderY = Juego.estado.jugador.y;
    } else {
      ANIM.personaje.renderX = desdeX;
      ANIM.personaje.renderY = desdeY;
    }
    ANIM.personaje.pasoFrame = 1 - ANIM.personaje.pasoFrame;
    ANIM.personaje.tiempoReposo = 0;
    if (dx < 0) ANIM.personaje.mirandoIzq = true;
    else if (dx > 0) ANIM.personaje.mirandoIzq = false;
  }

  function emitirParticula(x, y, vx, vy, vida, tam, color, gravedad, tipo) {
    if (Juego.nucleo.estaEfectosReducidos()) return;
    let slot = null;
    for (let i = 0; i < ANIM.MAX_PARTICULAS; i++) {
      const idx = (ANIM.ultimoIndicePool + i) % ANIM.MAX_PARTICULAS;
      if (!ANIM.particulas[idx].activa) {
        slot = ANIM.particulas[idx];
        ANIM.ultimoIndicePool = (idx + 1) % ANIM.MAX_PARTICULAS;
        break;
      }
    }
    if (!slot) {
      slot = ANIM.particulas[ANIM.ultimoIndicePool];
      ANIM.ultimoIndicePool = (ANIM.ultimoIndicePool + 1) % ANIM.MAX_PARTICULAS;
    }
    slot.activa = true;
    slot.x = x;
    slot.y = y;
    slot.vx = vx;
    slot.vy = vy;
    slot.vida = vida;
    slot.vidaMax = vida > 0 ? vida : 0.1;
    slot.tam = tam;
    slot.color = color;
    slot.gravedad = gravedad;
    slot.tipo = tipo || 'chispa';
    slot.fase = Math.random() * 6.283;
  }

  function lanzarChispas(x, y, color, cantidad = 8) {
    if (Juego.nucleo.estaEfectosReducidos()) return;
    for (let i = 0; i < cantidad; i++) {
      const ang = (Math.PI * 2 * i) / cantidad + (Math.random() - 0.5) * 0.5;
      const vel = 18 + Math.random() * 26;
      emitirParticula(
        x,
        y,
        Math.cos(ang) * vel,
        Math.sin(ang) * vel - 8,
        0.32 + Math.random() * 0.22,
        i % 3 === 0 ? 2 : 1,
        color || '#facc15',
        36,
        'chispa'
      );
    }
  }

  function lanzarPolvo(x, y, color, cantidad = 5) {
    if (Juego.nucleo.estaEfectosReducidos()) return;
    for (let i = 0; i < cantidad; i++) {
      emitirParticula(
        x + (Math.random() - 0.5) * 6,
        y + (Math.random() - 0.5) * 2,
        (Math.random() - 0.5) * 18,
        -8 - Math.random() * 14,
        0.26 + Math.random() * 0.18,
        i % 2 === 0 ? 2 : 1,
        color || '#cbd5e0',
        -4,
        'polvo'
      );
    }
  }

  function lanzarSalpicadura(x, y, color, cantidad = 6) {
    if (Juego.nucleo.estaEfectosReducidos()) return;
    for (let i = 0; i < cantidad; i++) {
      emitirParticula(
        x + (Math.random() - 0.5) * 5,
        y,
        (Math.random() - 0.5) * 26,
        -18 - Math.random() * 16,
        0.28 + Math.random() * 0.15,
        1,
        color || '#7dd3fc',
        65,
        'salpicadura'
      );
    }
  }

  function lanzarBrillos(x, y, color, cantidad = 6) {
    if (Juego.nucleo.estaEfectosReducidos()) return;
    for (let i = 0; i < cantidad; i++) {
      emitirParticula(
        x + (Math.random() - 0.5) * 10,
        y + (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 10,
        -14 - Math.random() * 12,
        0.45 + Math.random() * 0.25,
        i % 2 === 0 ? 2 : 1,
        color || '#fef08a',
        -2,
        'brillo'
      );
    }
  }

  function lanzarDestello(x, y, color, radioMax = 16) {
    if (Juego.nucleo.estaEfectosReducidos()) return;
    for (let i = 0; i < ANIM.MAX_DESTELLOS; i++) {
      const d = ANIM.destellos[i];
      if (!d.activo) {
        d.activo = true;
        d.x = x;
        d.y = y;
        d.radioMax = radioMax;
        d.vida = 0.32;
        d.vidaMax = 0.32;
        d.color = color || '#facc15';
        return;
      }
    }
  }

  function sacudirMapa(intensidad = 2, duracion = 0.24) {
    if (Juego.nucleo.estaEfectosReducidos()) return;
    ANIM.sacudida.intensidad = Math.max(ANIM.sacudida.intensidad, intensidad);
    ANIM.sacudida.duracion = Math.max(ANIM.sacudida.duracion, duracion);
    ANIM.sacudida.tiempo = Math.max(ANIM.sacudida.tiempo, duracion);
  }

  function activarAnimacionApertura(id, tipo, tileX, tileY) {
    if (Juego.nucleo.estaEfectosReducidos()) return;
    for (let i = 0; i < ANIM.MAX_APERTURAS; i++) {
      const ap = ANIM.aperturas[i];
      if (!ap.activa || ap.id === id) {
        ap.activa = true;
        ap.id = id;
        ap.tipo = tipo;
        ap.x = tileX;
        ap.y = tileY;
        ap.tiempo = 0;
        ap.duracion = 0.36;
        return;
      }
    }
  }

  function obtenerProgresoApertura(id) {
    for (let i = 0; i < ANIM.MAX_APERTURAS; i++) {
      const ap = ANIM.aperturas[i];
      if (ap.activa && ap.id === id) {
        return Math.min(1, ap.tiempo / ap.duracion);
      }
    }
    return 1;
  }

  function activarRevelacionCartaSecreta(cartaId, tileX, tileY, color) {
    if (Juego.nucleo.estaEfectosReducidos()) return;
    for (let i = 0; i < ANIM.MAX_REVELACIONES; i++) {
      const rev = ANIM.revelaciones[i];
      if (!rev.activa || rev.cartaId === cartaId) {
        rev.activa = true;
        rev.cartaId = cartaId;
        rev.tiempo = 0;
        rev.duracion = 0.95;
        break;
      }
    }
    const px = tileX * Juego.config.TILE_SIZE + 8;
    const py = tileY * Juego.config.TILE_SIZE + 8;
    lanzarDestello(px, py, color || '#facc15', 18);
    lanzarBrillos(px, py, color || '#fef08a', 10);
  }

  function obtenerRevelacionCarta(cartaId) {
    for (let i = 0; i < ANIM.MAX_REVELACIONES; i++) {
      const rev = ANIM.revelaciones[i];
      if (rev.activa && rev.cartaId === cartaId) {
        return rev;
      }
    }
    return null;
  }

  function emitirParticulaAmbiental(mapa) {
    if (Juego.nucleo.estaEfectosReducidos() || !mapa || !mapa.tema || !mapa.tema.ambiente) return;
    const amb = mapa.tema.ambiente;
    const tileSize = Juego.config.TILE_SIZE;
    const cam = Juego.mapa.calcularCamara(mapa, _camAmbientalScratch);
    const minX = cam.x * tileSize;
    const minY = cam.y * tileSize;
    const ancho = Juego.config.MAPA_COLS * tileSize;
    const alto = Juego.config.MAPA_FILAS * tileSize;
    const color = mapa.tema.colorAmbiente || '#e2e8f0';

    if (amb === 'nieve') {
      emitirParticula(
        minX + Math.random() * ancho,
        minY - 2,
        -4 + Math.random() * 8,
        14 + Math.random() * 10,
        2.2 + Math.random() * 1.4,
        Math.random() < 0.35 ? 2 : 1,
        color,
        0,
        'ambiental_oscila'
      );
    } else if (amb === 'hojas' || amb === 'petalos') {
      emitirParticula(
        minX + Math.random() * ancho,
        minY - 2,
        6 + Math.random() * 10,
        11 + Math.random() * 8,
        2.4 + Math.random() * 1.4,
        2,
        color,
        0,
        'ambiental_oscila'
      );
    } else if (amb === 'brasas') {
      emitirParticula(
        minX + Math.random() * ancho,
        minY + alto + 2,
        (Math.random() - 0.5) * 10,
        -12 - Math.random() * 10,
        1.6 + Math.random() * 1.0,
        Math.random() < 0.4 ? 2 : 1,
        color,
        -2,
        'ambiental_oscila'
      );
    } else if (amb === 'arena') {
      emitirParticula(
        minX - 2,
        minY + Math.random() * alto,
        24 + Math.random() * 18,
        (Math.random() - 0.5) * 6,
        1.5 + Math.random() * 0.9,
        1,
        color,
        0,
        'polvo'
      );
    } else {
      emitirParticula(
        minX + Math.random() * ancho,
        minY + Math.random() * alto,
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 8,
        1.8 + Math.random() * 1.2,
        Math.random() < 0.35 ? 2 : 1,
        color,
        0,
        'luciernaga'
      );
    }
  }

  function actualizarAnimaciones(dt) {
    ANIM.reloj.tiempo += dt;

    // Interpolación de paso / reposo del personaje
    const pj = ANIM.personaje;
    if (pj.pasoTiempo > 0 && !Juego.nucleo.estaEfectosReducidos()) {
      pj.pasoTiempo = Math.max(0, pj.pasoTiempo - dt);
      const t = 1 - pj.pasoTiempo / pj.pasoDuracion;
      pj.renderX = pj.desdeX + (Juego.estado.jugador.x - pj.desdeX) * t;
      pj.renderY = pj.desdeY + (Juego.estado.jugador.y - pj.desdeY) * t;
      pj.tiempoReposo = 0;
    } else {
      pj.renderX = Juego.estado.jugador.x;
      pj.renderY = Juego.estado.jugador.y;
      pj.tiempoReposo += dt;
    }

    // Sacudida de cámara en píxeles enteros
    const sac = ANIM.sacudida;
    if (sac.tiempo > 0 && !Juego.nucleo.estaEfectosReducidos()) {
      sac.tiempo = Math.max(0, sac.tiempo - dt);
      const factor = sac.duracion > 0 ? sac.tiempo / sac.duracion : 0;
      const amp = sac.intensidad * factor;
      sac.ox = Math.round((Math.random() * 2 - 1) * amp);
      sac.oy = Math.round((Math.random() * 2 - 1) * amp);
      if (sac.tiempo <= 0) {
        sac.intensidad = 0;
        sac.duracion = 0;
        sac.ox = 0;
        sac.oy = 0;
      }
    } else {
      sac.ox = 0;
      sac.oy = 0;
    }

    // Aperturas y revelaciones
    for (let i = 0; i < ANIM.MAX_APERTURAS; i++) {
      const ap = ANIM.aperturas[i];
      if (ap.activa) {
        ap.tiempo += dt;
        if (ap.tiempo >= ap.duracion) ap.activa = false;
      }
    }
    for (let i = 0; i < ANIM.MAX_REVELACIONES; i++) {
      const rev = ANIM.revelaciones[i];
      if (rev.activa) {
        rev.tiempo += dt;
        if (rev.tiempo >= rev.duracion) rev.activa = false;
      }
    }

    // Destellos
    for (let i = 0; i < ANIM.MAX_DESTELLOS; i++) {
      const d = ANIM.destellos[i];
      if (d.activo) {
        d.vida -= dt;
        if (d.vida <= 0) d.activo = false;
      }
    }

    // Partículas
    for (let i = 0; i < ANIM.MAX_PARTICULAS; i++) {
      const p = ANIM.particulas[i];
      if (!p.activa) continue;
      p.vida -= dt;
      if (p.vida <= 0) {
        p.activa = false;
        continue;
      }
      if (p.tipo === 'ambiental_oscila') {
        p.x += (p.vx + Math.sin(ANIM.reloj.tiempo * 2.5 + p.fase) * 8) * dt;
        p.y += p.vy * dt;
      } else {
        p.vy += p.gravedad * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
      }
    }

    // Emisión ambiental de baja intensidad
    if (!Juego.nucleo.estaEfectosReducidos()) {
      ANIM.reloj.acumAmbiental += dt;
      if (ANIM.reloj.acumAmbiental >= 0.22) {
        ANIM.reloj.acumAmbiental = 0;
        emitirParticulaAmbiental(Juego.mapa.obtenerMapaActual());
      }
    }
  }

  function dibujarEfectosMapa(ctx, camX, camY, tileSize, vista) {
    if (Juego.nucleo.estaEfectosReducidos()) return;
    const baseOffX = vista ? vista.offsetX || 0 : 0;
    const baseOffY = vista ? vista.offsetY || 0 : 0;
    const offX = camX * tileSize - baseOffX;
    const offY = camY * tileSize - baseOffY;
    const ancho = vista ? vista.anchoLogico : Juego.config.ANCHO_LOGICO;
    const alto = vista ? vista.altoLogico : Juego.config.ALTO_LOGICO;

    for (let i = 0; i < ANIM.MAX_DESTELLOS; i++) {
      const d = ANIM.destellos[i];
      if (!d.activo) continue;
      const t = 1 - d.vida / d.vidaMax;
      const radio = Math.max(2, Math.round(d.radioMax * t));
      const sx = Math.floor(d.x - offX);
      const sy = Math.floor(d.y - offY);
      ctx.save();
      ctx.globalAlpha = Math.max(0.1, (1 - t) * 0.75);
      ctx.strokeStyle = d.color;
      ctx.lineWidth = 1;
      ctx.strokeRect(sx - radio, sy - radio, radio * 2, radio * 2);
      ctx.restore();
    }

    for (let i = 0; i < ANIM.MAX_PARTICULAS; i++) {
      const p = ANIM.particulas[i];
      if (!p.activa) continue;
      const sx = Math.floor(p.x - offX);
      const sy = Math.floor(p.y - offY);
      if (sx < -4 || sx > ancho + 4 || sy < -4 || sy > alto + 4) continue;

      let alpha = p.vidaMax > 0 ? p.vida / p.vidaMax : 1;
      if (p.tipo === 'luciernaga') {
        alpha = Math.min(1, Math.sin((1 - alpha) * Math.PI) * 1.15);
      } else {
        alpha = Math.min(1, alpha * 1.2);
      }
      if (alpha <= 0.04) continue;

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = p.color;
      ctx.fillRect(sx, sy, p.tam, p.tam);
      ctx.restore();
    }
  }


  Object.assign(Juego.nucleo, {
    ANIM: ANIM,
    marcarMinimapaSucio: marcarMinimapaSucio,
    limpiarEfectosMapa: limpiarEfectosMapa,
    sincronizarPosicionVisualPersonaje: sincronizarPosicionVisualPersonaje,
    iniciarPasoVisualPersonaje: iniciarPasoVisualPersonaje,
    emitirParticula: emitirParticula,
    lanzarChispas: lanzarChispas,
    lanzarPolvo: lanzarPolvo,
    lanzarSalpicadura: lanzarSalpicadura,
    lanzarBrillos: lanzarBrillos,
    lanzarDestello: lanzarDestello,
    sacudirMapa: sacudirMapa,
    activarAnimacionApertura: activarAnimacionApertura,
    obtenerProgresoApertura: obtenerProgresoApertura,
    activarRevelacionCartaSecreta: activarRevelacionCartaSecreta,
    obtenerRevelacionCarta: obtenerRevelacionCarta,
    emitirParticulaAmbiental: emitirParticulaAmbiental,
    actualizarAnimaciones: actualizarAnimaciones,
    dibujarEfectosMapa: dibujarEfectosMapa
  });
})();

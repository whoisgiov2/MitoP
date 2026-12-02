// === PARTICULAS, ANILLOS Y EFECTOS VISUALES DE DUELO ===
(function () {
  'use strict';
  const Juego = window.Juego;

  const DUELO_FX = {
    ANCHO_LOGICO: 320,
    ALTO_LOGICO: 104,
    MAX_PARTICULAS: 80,
    MAX_ANILLOS: 10,
    particulas: [],
    anillos: [],
    ultimoIdxPart: 0,
    tiempo: 0,
    hitStop: 0,
    acumEfectos: 0,
    sacudida: { tiempo: 0, duracion: 0, intensidad: 0, ox: 0, oy: 0 },
    jugador: { embestida: 0, golpeBlanco: 0, retroceso: 0 },
    rival: {
      embestida: 0,
      golpeBlanco: 0,
      retroceso: 0,
      entrada: 0,
      derrotaProgreso: 0,
      derrotadoEmitido: false
    },
    bufferCanvas: null,
    bufferCtx: null
  };

  for (let i = 0; i < DUELO_FX.MAX_PARTICULAS; i++) {
    DUELO_FX.particulas.push({
      activa: false,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      destX: 0,
      destY: 0,
      haciaDestino: false,
      vida: 0,
      vidaMax: 0.5,
      tam: 2,
      color: '#ffffff',
      forma: 'chispa',
      gravedad: 0,
      fase: 0
    });
  }
  for (let i = 0; i < DUELO_FX.MAX_ANILLOS; i++) {
    DUELO_FX.anillos.push({
      activo: false,
      x: 0,
      y: 0,
      radioMax: 18,
      vida: 0,
      vidaMax: 0.35,
      color: '#facc15'
    });
  }

  function limpiarEfectosDueloFX() {
    for (let i = 0; i < DUELO_FX.MAX_PARTICULAS; i++) {
      DUELO_FX.particulas[i].activa = false;
    }
    for (let i = 0; i < DUELO_FX.MAX_ANILLOS; i++) {
      DUELO_FX.anillos[i].activo = false;
    }
    DUELO_FX.hitStop = 0;
    DUELO_FX.sacudida.tiempo = 0;
    DUELO_FX.sacudida.ox = 0;
    DUELO_FX.sacudida.oy = 0;
    DUELO_FX.jugador.embestida = 0;
    DUELO_FX.jugador.golpeBlanco = 0;
    DUELO_FX.jugador.retroceso = 0;
    DUELO_FX.rival.embestida = 0;
    DUELO_FX.rival.golpeBlanco = 0;
    DUELO_FX.rival.retroceso = 0;
    DUELO_FX.rival.entrada = 0;
    DUELO_FX.rival.derrotaProgreso = 0;
    DUELO_FX.rival.derrotadoEmitido = false;
  }

  function emitirParticulaDuelo(
    x,
    y,
    vx,
    vy,
    vida,
    tam,
    color,
    gravedad,
    forma,
    haciaDestino,
    destX,
    destY
  ) {
    if (Juego.nucleo.estaEfectosReducidos()) return;
    let slot = null;
    for (let i = 0; i < DUELO_FX.MAX_PARTICULAS; i++) {
      const idx = (DUELO_FX.ultimoIdxPart + i) % DUELO_FX.MAX_PARTICULAS;
      if (!DUELO_FX.particulas[idx].activa) {
        slot = DUELO_FX.particulas[idx];
        DUELO_FX.ultimoIdxPart = (idx + 1) % DUELO_FX.MAX_PARTICULAS;
        break;
      }
    }
    if (!slot) {
      slot = DUELO_FX.particulas[DUELO_FX.ultimoIdxPart];
      DUELO_FX.ultimoIdxPart = (DUELO_FX.ultimoIdxPart + 1) % DUELO_FX.MAX_PARTICULAS;
    }
    slot.activa = true;
    slot.x = x;
    slot.y = y;
    slot.vx = vx;
    slot.vy = vy;
    slot.vida = vida;
    slot.vidaMax = vida > 0 ? vida : 0.1;
    slot.tam = tam;
    slot.color = color || '#ffffff';
    slot.gravedad = gravedad || 0;
    slot.forma = forma || 'chispa';
    slot.haciaDestino = Boolean(haciaDestino);
    slot.destX = destX || 0;
    slot.destY = destY || 0;
    slot.fase = Math.random() * 6.283;
  }

  function emitirAnilloDuelo(x, y, color, radioMax) {
    if (Juego.nucleo.estaEfectosReducidos()) return;
    for (let i = 0; i < DUELO_FX.MAX_ANILLOS; i++) {
      const a = DUELO_FX.anillos[i];
      if (!a.activo) {
        a.activo = true;
        a.x = x;
        a.y = y;
        a.radioMax = radioMax || 18;
        a.vida = 0.34;
        a.vidaMax = 0.34;
        a.color = color || '#facc15';
        return;
      }
    }
  }

  function emitirParticulasEfectoPorDatos(efectoId, origenX, origenY, destinoX, destinoY, cantidad) {
    if (Juego.nucleo.estaEfectosReducidos()) return;
    const info = Juego.duelo.obtenerInfoEfecto(efectoId);
    const vis = info && info.visual ? info.visual : null;
    if (!vis) return;
    const n = cantidad || 6;

    if (vis.modo === 'cupula' || vis.modo === 'destello_atacante') {
      emitirAnilloDuelo(origenX, origenY, vis.color, vis.modo === 'cupula' ? 22 : 20);
    }

    for (let i = 0; i < n; i++) {
      const color = i % 2 === 0 ? vis.color : vis.colorSec || vis.color;
      if (vis.modo === 'ascendente' || vis.modo === 'llamas') {
        emitirParticulaDuelo(
          origenX + (Math.random() - 0.5) * 28,
          origenY + 14,
          (Math.random() - 0.5) * 14,
          -24 - Math.random() * 18,
          0.5 + Math.random() * 0.25,
          2,
          color,
          -6,
          vis.forma,
          false,
          0,
          0
        );
      } else if (vis.modo === 'descendente') {
        emitirParticulaDuelo(
          origenX + (Math.random() - 0.5) * 26,
          origenY - 16,
          (Math.random() - 0.5) * 8,
          22 + Math.random() * 14,
          0.45 + Math.random() * 0.2,
          2,
          color,
          8,
          vis.forma,
          false,
          0,
          0
        );
      } else if (vis.modo === 'burbujas') {
        emitirParticulaDuelo(
          origenX + (Math.random() - 0.5) * 24,
          origenY + 8,
          (Math.random() - 0.5) * 16,
          -16 - Math.random() * 14,
          0.55 + Math.random() * 0.25,
          i % 2 === 0 ? 3 : 2,
          color,
          0,
          vis.forma,
          false,
          0,
          0
        );
      } else if (vis.modo === 'viaje_a_jugador') {
        emitirParticulaDuelo(
          origenX + (Math.random() - 0.5) * 14,
          origenY + (Math.random() - 0.5) * 14,
          (Math.random() - 0.5) * 20,
          (Math.random() - 0.5) * 20,
          0.48,
          2,
          color,
          0,
          vis.forma,
          true,
          destinoX,
          destinoY
        );
      } else {
        const ang = (Math.PI * 2 * i) / n;
        const vel = 18 + Math.random() * 20;
        emitirParticulaDuelo(
          origenX + Math.cos(ang) * 10,
          origenY + Math.sin(ang) * 10,
          Math.cos(ang) * vel,
          Math.sin(ang) * vel - 8,
          0.42 + Math.random() * 0.2,
          2,
          color,
          12,
          vis.forma,
          false,
          0,
          0
        );
      }
    }
  }

  function dibujarEfectoContinuoPorDatos(ctx, efectoId, cx, cy, radio, tiempo) {
    const info = Juego.duelo.obtenerInfoEfecto(efectoId);
    const vis = info && info.visual ? info.visual : null;
    if (!vis) return;
    ctx.save();
    if (vis.modo === 'cupula') {
      ctx.strokeStyle = vis.color;
      ctx.globalAlpha = 0.45 + Math.sin(tiempo * 4) * 0.12;
      ctx.lineWidth = 2;
      ctx.strokeRect(
        Math.round(cx - radio),
        Math.round(cy - radio),
        Math.round(radio * 2),
        Math.round(radio * 2)
      );
    } else if (vis.modo === 'aura' || vis.modo === 'llamas') {
      ctx.strokeStyle = vis.color;
      ctx.globalAlpha = 0.55;
      ctx.lineWidth = 1;
      const pulso = Math.round(Math.sin(tiempo * 7) * 2);
      ctx.strokeRect(
        Math.round(cx - radio - pulso),
        Math.round(cy - radio - pulso),
        Math.round((radio + pulso) * 2),
        Math.round((radio + pulso) * 2)
      );
    }
    ctx.restore();
  }

  function lanzarFragmentosEscudoDuelo(x, y, color) {
    if (Juego.nucleo.estaEfectosReducidos()) return;
    emitirAnilloDuelo(x, y, color || '#facc15', 26);
    for (let i = 0; i < 12; i++) {
      const ang = (Math.PI * 2 * i) / 12 + (Math.random() - 0.5) * 0.3;
      const vel = 28 + Math.random() * 30;
      emitirParticulaDuelo(
        x,
        y,
        Math.cos(ang) * vel,
        Math.sin(ang) * vel - 12,
        0.45 + Math.random() * 0.2,
        i % 2 === 0 ? 3 : 2,
        i % 3 === 0 ? '#ffffff' : color || '#facc15',
        55,
        'fragmento',
        false,
        0,
        0
      );
    }
    sacudirDueloProporcional(10);
  }

  function desintegrarJefeEnParticulas(jefeData, cx, cy, escala) {
    if (Juego.nucleo.estaEfectosReducidos() || !jefeData || !jefeData.sprite) return;
    const matriz = jefeData.sprite.matriz || [];
    const paleta = jefeData.sprite.paleta || {};
    const filas = matriz.length;
    const cols = filas > 0 ? matriz[0].length : 0;
    const offX = cx - (cols * escala) / 2;
    const offY = cy - (filas * escala) / 2;
    emitirAnilloDuelo(cx, cy, jefeData.color || '#facc15', 34);
    for (let r = 0; r < filas; r += 2) {
      for (let c = 0; c < cols; c += 2) {
        const ch = matriz[r][c];
        if (ch === '.' || ch === ' ') continue;
        const color = paleta[ch];
        if (!color) continue;
        const px = offX + c * escala;
        const py = offY + r * escala;
        emitirParticulaDuelo(
          px,
          py,
          (Math.random() - 0.5) * 44,
          -20 - Math.random() * 34,
          0.7 + Math.random() * 0.4,
          2,
          color,
          28,
          'fragmento',
          false,
          0,
          0
        );
      }
    }
    sacudirDueloProporcional(14);
  }

  function sacudirDueloProporcional(dano) {
    if (Juego.nucleo.estaEfectosReducidos() || !dano || dano <= 0) return;
    const amp = Math.max(2, Math.min(8, Math.round(dano * 0.5)));
    DUELO_FX.sacudida.intensidad = Math.max(DUELO_FX.sacudida.intensidad, amp * 0.6);
    DUELO_FX.sacudida.duracion = 0.28;
    DUELO_FX.sacudida.tiempo = 0.28;

    const cont = document.getElementById('duelo-contenedor');
    if (cont) {
      cont.style.setProperty('--sac-amp', amp + 'px');
      cont.classList.remove('sacudida-duelo');
      void cont.offsetWidth;
      cont.classList.add('sacudida-duelo');
    }
  }

  function activarHitStopDuelo(duracion) {
    if (Juego.nucleo.estaEfectosReducidos()) return;
    DUELO_FX.hitStop = Math.max(DUELO_FX.hitStop, duracion || 0.08);
  }

  function actualizarDueloFX(dt) {
    if (DUELO_FX.hitStop > 0) {
      DUELO_FX.hitStop = Math.max(0, DUELO_FX.hitStop - dt);
      return;
    }
    const multVel = Juego.duelo.UI && Juego.duelo.UI.velocidad ? Juego.duelo.UI.velocidad : 1;
    const dte = dt * multVel;
    DUELO_FX.tiempo += dte;

    if (DUELO_FX.sacudida.tiempo > 0 && !Juego.nucleo.estaEfectosReducidos()) {
      DUELO_FX.sacudida.tiempo = Math.max(0, DUELO_FX.sacudida.tiempo - dt);
      const f = DUELO_FX.sacudida.duracion > 0
        ? DUELO_FX.sacudida.tiempo / DUELO_FX.sacudida.duracion
        : 0;
      const amp = DUELO_FX.sacudida.intensidad * f;
      DUELO_FX.sacudida.ox = Math.round((Math.random() * 2 - 1) * amp);
      DUELO_FX.sacudida.oy = Math.round((Math.random() * 2 - 1) * amp);
      if (DUELO_FX.sacudida.tiempo <= 0) {
        DUELO_FX.sacudida.intensidad = 0;
        DUELO_FX.sacudida.ox = 0;
        DUELO_FX.sacudida.oy = 0;
      }
    } else {
      DUELO_FX.sacudida.ox = 0;
      DUELO_FX.sacudida.oy = 0;
    }

    // Decaimiento de poses jugador y rival
    const pJ = DUELO_FX.jugador;
    const pR = DUELO_FX.rival;
    if (pJ.embestida > 0) pJ.embestida = Math.max(0, pJ.embestida - dte * 3.5);
    if (pJ.golpeBlanco > 0) pJ.golpeBlanco = Math.max(0, pJ.golpeBlanco - dte * 4);
    if (pJ.retroceso > 0) pJ.retroceso = Math.max(0, pJ.retroceso - dte * 3.5);
    if (pR.embestida > 0) pR.embestida = Math.max(0, pR.embestida - dte * 3.5);
    if (pR.golpeBlanco > 0) pR.golpeBlanco = Math.max(0, pR.golpeBlanco - dte * 4);
    if (pR.retroceso > 0) pR.retroceso = Math.max(0, pR.retroceso - dte * 3.5);
    if (pR.entrada > 0) pR.entrada = Math.max(0, pR.entrada - dte * 1.4);

    if (Juego.duelo.estadoDuelo && Juego.duelo.estadoDuelo.terminado && Juego.duelo.estadoDuelo.ganador === 'jugador') {
      pR.derrotaProgreso = Math.min(1, pR.derrotaProgreso + dte * 1.2);
    }

    // Anillos
    for (let i = 0; i < DUELO_FX.MAX_ANILLOS; i++) {
      const a = DUELO_FX.anillos[i];
      if (a.activo) {
        a.vida -= dte;
        if (a.vida <= 0) a.activo = false;
      }
    }

    // Partículas con tope
    for (let i = 0; i < DUELO_FX.MAX_PARTICULAS; i++) {
      const p = DUELO_FX.particulas[i];
      if (!p.activa) continue;
      p.vida -= dte;
      if (p.vida <= 0) {
        p.activa = false;
        continue;
      }
      if (p.haciaDestino) {
        p.x += (p.destX - p.x) * Math.min(1, dte * 6.5);
        p.y += (p.destY - p.y) * Math.min(1, dte * 6.5);
      } else {
        p.vy += p.gravedad * dte;
        p.x += p.vx * dte;
        p.y += p.vy * dte;
      }
    }

    // Emisión periódica dirigida por datos según efectos activos en jugador y rival
    if (!Juego.nucleo.estaEfectosReducidos() && Juego.duelo.estadoDuelo && !Juego.duelo.estadoDuelo.terminado) {
      DUELO_FX.acumEfectos += dt;
      if (DUELO_FX.acumEfectos >= 0.24) {
        DUELO_FX.acumEfectos = 0;
        const jx = 76;
        const jy = 58;
        const rx = 240;
        const ry = 54;
        for (const ef of Juego.duelo.estadoDuelo.jugador.efectos || []) {
          emitirParticulasEfectoPorDatos(ef.tipo, jx, jy, jx, jy, 2);
        }
        const riv = Juego.duelo.estadoDuelo.modo === 'jefe' ? Juego.duelo.estadoDuelo.jefe : Juego.duelo.estadoDuelo.enemigo;
        for (const ef of (riv && riv.efectos) || []) {
          emitirParticulasEfectoPorDatos(ef.tipo, rx, ry, jx, jy, 2);
        }
      }
    }
  }


  Object.assign(Juego.duelo, {
    FX: DUELO_FX,
    limpiarEfectosDueloFX: limpiarEfectosDueloFX,
    emitirParticulaDuelo: emitirParticulaDuelo,
    emitirAnilloDuelo: emitirAnilloDuelo,
    emitirParticulasEfectoPorDatos: emitirParticulasEfectoPorDatos,
    dibujarEfectoContinuoPorDatos: dibujarEfectoContinuoPorDatos,
    lanzarFragmentosEscudoDuelo: lanzarFragmentosEscudoDuelo,
    desintegrarJefeEnParticulas: desintegrarJefeEnParticulas,
    sacudirDueloProporcional: sacudirDueloProporcional,
    activarHitStopDuelo: activarHitStopDuelo,
    actualizarDueloFX: actualizarDueloFX
  });
})();

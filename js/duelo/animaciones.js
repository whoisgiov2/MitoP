// === ESTADO VISUAL, SECUENCIACION Y CONFIRMACION DEL DUELO ===
(function () {
  'use strict';
  const Juego = window.Juego;

  const DUELO_UI = {
    fase: 'seleccion',
    pasoSecuencia: '',
    velocidad: 1,
    cartaPendienteId: null,
    habilidadPendienteId: null,
    indiceFoco: 0,
    cartaInspeccionId: null,
    registroAbierto: false,
    animando: false,
    introActiva: false,
    timerAnim: null,
    secuenciaTimers: [],
    prevVidaJugadorPct: 100,
    prevVidaRivalPct: 100,
    cartasEnCampo: { jugador: [], rival: null },
    flotantes: { jugador: [], rival: [] },
    destello: { jugador: false, rival: false },
    destelloBlanco: { jugador: false, rival: false },
    destelloEfecto: { jugador: null, rival: null },
    sacudida: { jugador: false, rival: false },
    escudosRotosAnim: [],
    vulnerableAnim: false,
    cambioTurnoAnim: false,
    nuevaPistaAnim: false,
    cartasAtacandoIds: [],
    jugadorRecibioDano: false,
    cartasUsadasPractica: []
  };

  function limpiarSecuenciaDueloUI() {
    if (DUELO_UI.timerAnim !== null) {
      clearTimeout(DUELO_UI.timerAnim);
      DUELO_UI.timerAnim = null;
    }
    for (const idT of DUELO_UI.secuenciaTimers) {
      clearTimeout(idT);
    }
    DUELO_UI.secuenciaTimers.length = 0;
    DUELO_UI.introActiva = false;
    const intro = document.getElementById('duelo-intro-jefe');
    if (intro) {
      intro.classList.add('oculto');
      intro.replaceChildren();
    }
  }

  function reiniciarDueloUI() {
    limpiarSecuenciaDueloUI();
    DUELO_UI.fase = 'seleccion';
    DUELO_UI.pasoSecuencia = '';
    DUELO_UI.cartaPendienteId = null;
    DUELO_UI.habilidadPendienteId = null;
    DUELO_UI.indiceFoco = 0;
    DUELO_UI.cartaInspeccionId =
      Juego.duelo.estadoDuelo &&
      Juego.duelo.estadoDuelo.jugador &&
      Juego.duelo.estadoDuelo.jugador.mazo &&
      Juego.duelo.estadoDuelo.jugador.mazo[0]
        ? Juego.duelo.estadoDuelo.jugador.mazo[0].id
        : null;
    DUELO_UI.animando = false;
    DUELO_UI.prevVidaJugadorPct =
      Juego.duelo.estadoDuelo && Juego.duelo.estadoDuelo.jugador.vidaMax > 0
        ? Math.round((Juego.duelo.estadoDuelo.jugador.vida / Juego.duelo.estadoDuelo.jugador.vidaMax) * 100)
        : 100;
    const rivalObj =
      Juego.duelo.estadoDuelo && Juego.duelo.estadoDuelo.modo === 'jefe'
        ? Juego.duelo.estadoDuelo.jefe
        : Juego.duelo.estadoDuelo
          ? Juego.duelo.estadoDuelo.enemigo
          : null;
    DUELO_UI.prevVidaRivalPct =
      rivalObj && rivalObj.vidaMax > 0
        ? Math.round((rivalObj.vida / rivalObj.vidaMax) * 100)
        : 100;
    DUELO_UI.cartasEnCampo = { jugador: [], rival: null };
    DUELO_UI.flotantes = { jugador: [], rival: [] };
    DUELO_UI.destello = { jugador: false, rival: false };
    DUELO_UI.destelloBlanco = { jugador: false, rival: false };
    DUELO_UI.destelloEfecto = { jugador: null, rival: null };
    DUELO_UI.sacudida = { jugador: false, rival: false };
    DUELO_UI.escudosRotosAnim = [];
    DUELO_UI.vulnerableAnim = false;
    DUELO_UI.cambioTurnoAnim = false;
    DUELO_UI.nuevaPistaAnim = false;
    DUELO_UI.cartasAtacandoIds = [];
    DUELO_UI.jugadorRecibioDano = false;
    DUELO_UI.cartasUsadasPractica = [];
    Juego.duelo.limpiarEfectosDueloFX();
  }

  function alternarVelocidadDuelo() {
    DUELO_UI.velocidad = DUELO_UI.velocidad === 1 ? 2 : 1;
    const btn = document.getElementById('btn-velocidad-duelo');
    if (btn) {
      btn.textContent = 'Velocidad: ' + DUELO_UI.velocidad + 'x (V)';
    }
  }

  function omitirAnimacionDuelo() {
    if (!DUELO_UI.animando && !DUELO_UI.introActiva) return;
    limpiarSecuenciaDueloUI();
    Juego.duelo.FX.hitStop = 0;
    Juego.duelo.FX.sacudida.tiempo = 0;
    Juego.duelo.FX.sacudida.ox = 0;
    Juego.duelo.FX.sacudida.oy = 0;
    Juego.duelo.FX.jugador.embestida = 0;
    Juego.duelo.FX.jugador.golpeBlanco = 0;
    Juego.duelo.FX.jugador.retroceso = 0;
    Juego.duelo.FX.rival.embestida = 0;
    Juego.duelo.FX.rival.golpeBlanco = 0;
    Juego.duelo.FX.rival.retroceso = 0;
    Juego.duelo.FX.rival.entrada = 0;

    DUELO_UI.animando = false;
    DUELO_UI.pasoSecuencia = '';
    DUELO_UI.destello = { jugador: false, rival: false };
    DUELO_UI.destelloBlanco = { jugador: false, rival: false };
    DUELO_UI.destelloEfecto = { jugador: null, rival: null };
    DUELO_UI.sacudida = { jugador: false, rival: false };
    DUELO_UI.flotantes = { jugador: [], rival: [] };
    DUELO_UI.escudosRotosAnim = [];
    DUELO_UI.vulnerableAnim = false;
    DUELO_UI.cambioTurnoAnim = false;
    DUELO_UI.nuevaPistaAnim = false;
    DUELO_UI.cartasAtacandoIds = [];
    DUELO_UI.jugadorRecibioDano = false;

    if (Juego.duelo.estadoDuelo) {
      DUELO_UI.prevVidaJugadorPct =
        Juego.duelo.estadoDuelo.jugador.vidaMax > 0
          ? Math.round((Juego.duelo.estadoDuelo.jugador.vida / Juego.duelo.estadoDuelo.jugador.vidaMax) * 100)
          : 0;
      const riv = Juego.duelo.estadoDuelo.modo === 'jefe' ? Juego.duelo.estadoDuelo.jefe : Juego.duelo.estadoDuelo.enemigo;
      DUELO_UI.prevVidaRivalPct =
        riv && riv.vidaMax > 0 ? Math.round((riv.vida / riv.vidaMax) * 100) : 0;
      DUELO_UI.fase = Juego.duelo.estadoDuelo.terminado ? 'fin' : 'seleccion';
    }
    Juego.duelo.renderizarDuelo();
  }

  function mostrarIntroJefeDuelo(jefeEstado) {
    if (!jefeEstado || Juego.nucleo.estaEfectosReducidos()) return;
    const intro = document.getElementById('duelo-intro-jefe');
    if (!intro) return;

    DUELO_UI.introActiva = true;
    Juego.duelo.FX.rival.entrada = 1;
    intro.replaceChildren();
    intro.classList.remove('oculto');

    const sub = document.createElement('div');
    sub.className = 'intro-jefe-sub';
    sub.textContent = 'Desafío de Jefe · ' + jefeEstado.cultura;

    const nom = document.createElement('div');
    nom.className = 'intro-jefe-nombre';
    nom.textContent = jefeEstado.nombre;

    const nv = document.createElement('div');
    nv.className = 'intro-jefe-nivel';
    nv.textContent =
      'Escalado Nv.' + jefeEstado.nivelEscalado + ' / ' + jefeEstado.topeEscalado;

    intro.appendChild(sub);
    intro.appendChild(nom);
    intro.appendChild(nv);

    const ms = Math.round(1150 / (DUELO_UI.velocidad || 1));
    const tIntro = setTimeout(() => {
      DUELO_UI.introActiva = false;
      intro.classList.add('oculto');
      intro.replaceChildren();
      Juego.duelo.renderizarDuelo();
    }, ms);
    DUELO_UI.secuenciaTimers.push(tIntro);
  }

  function crearIconoStat(tipo) {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 12 12');
    svg.setAttribute('class', 'stat-icono');
    svg.setAttribute('aria-hidden', 'true');

    const crear = (tag, attrs) => {
      const el = document.createElementNS(ns, tag);
      for (const [k, v] of Object.entries(attrs)) {
        el.setAttribute(k, String(v));
      }
      return el;
    };

    if (tipo === 'atq') {
      svg.appendChild(crear('path', { d: 'M2 10L9 3M7 2L10 2L10 5M3 7L5 9', stroke: '#fc8181', 'stroke-width': '1.6', fill: 'none' }));
    } else if (tipo === 'def') {
      svg.appendChild(crear('path', { d: 'M6 1L10 3V6C10 8.5 8 10.2 6 11C4 10.2 2 8.5 2 6V3Z', fill: '#63b3ed' }));
    } else if (tipo === 'vida') {
      svg.appendChild(crear('path', { d: 'M6 10.5L2 6.5C1 5.3 1.2 3.3 2.8 2.6C4 2.1 5.2 2.7 6 3.7C6.8 2.7 8 2.1 9.2 2.6C10.8 3.3 11 5.3 10 6.5Z', fill: '#68d391' }));
    } else if (tipo === 'costo') {
      svg.appendChild(crear('polygon', { points: '6,1 10,6 6,11 2,6', fill: '#7dd3fc' }));
    } else {
      svg.appendChild(crear('polygon', { points: '6,1 7.5,4.2 11,4.6 8.4,7 9.1,10.5 6,8.8 2.9,10.5 3.6,7 1,4.6 4.5,4.2', fill: '#facc15' }));
    }
    return svg;
  }

  function crearIconoEfecto(tipo) {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 12 12');
    svg.setAttribute('class', 'stat-icono');
    svg.setAttribute('aria-hidden', 'true');

    const info = Juego.duelo.obtenerInfoEfecto(tipo);
    const color = info.color || '#cbd5e0';
    const crear = (tag, attrs) => {
      const el = document.createElementNS(ns, tag);
      for (const [k, v] of Object.entries(attrs)) {
        el.setAttribute(k, String(v));
      }
      return el;
    };

    if (tipo === 'regeneracion') {
      svg.appendChild(crear('path', { d: 'M5 2H7V5H10V7H7V10H5V7H2V5H5Z', fill: color }));
    } else if (tipo === 'berserk') {
      svg.appendChild(crear('path', { d: 'M6 1L8.5 5L11 4L9 10H3L1 4L3.5 5Z', fill: color }));
    } else if (tipo === 'veneno') {
      svg.appendChild(crear('path', { d: 'M6 1.5C7.8 4 9.5 6 9.5 7.8C9.5 9.6 8 11 6 11C4 11 2.5 9.6 2.5 7.8C2.5 6 4.2 4 6 1.5Z', fill: color }));
    } else if (tipo === 'escudo') {
      svg.appendChild(crear('path', { d: 'M6 1L10 3V6C10 8.5 8 10.2 6 11C4 10.2 2 8.5 2 6V3Z', fill: color }));
    } else if (tipo === 'quemadura') {
      svg.appendChild(crear('path', { d: 'M6 1C7.5 3.5 9.5 4.8 9.2 7.5C9 9.5 7.6 11 6 11C4.4 11 3 9.5 2.8 7.5C2.5 5.4 4.2 4.2 5 2.5Z', fill: color }));
    } else {
      svg.appendChild(crear('path', { d: 'M2 3L10 3L6 10Z', fill: color }));
    }
    return svg;
  }

  function crearListaEfectosEstado(efectos) {
    const lista = Array.isArray(efectos) ? efectos : [];
    if (lista.length === 0) return null;
    const cont = document.createElement('div');
    cont.className = 'duelo-efectos-lista';
    for (const ef of lista) {
      const info = Juego.duelo.obtenerInfoEfecto(ef.tipo);
      const badge = document.createElement('span');
      badge.className = 'efecto-badge efecto-' + ef.tipo;
      badge.title = (ef.nombre || info.nombre) + ': ' + info.descripcion;
      badge.appendChild(crearIconoEfecto(ef.tipo));
      const signo = ef.tipo === 'debilitar' ? '-' : '+';
      const txt = document.createElement('span');
      txt.textContent =
        info.sigla + ' ' + signo + ef.valor + ' (' + ef.turnosRestantes + 't)';
      badge.appendChild(txt);
      cont.appendChild(badge);
    }
    return cont;
  }

  function evaluarRequisitosEscudoEnTurno(cartasSeleccionadas, requisito) {
    if (!Array.isArray(requisito) || requisito.length === 0) return [];
    const usadas = new Array(cartasSeleccionadas.length).fill(false);
    return requisito.map((token) => {
      for (let i = 0; i < cartasSeleccionadas.length; i++) {
        if (!usadas[i] && Juego.duelo.cartaCumpleToken(cartasSeleccionadas[i], token)) {
          usadas[i] = true;
          return { token: token, cumplido: true };
        }
      }
      return { token: token, cumplido: false };
    });
  }

  function clasificarLineaRegistro(linea) {
    const txt = String(linea || '');
    if (txt.startsWith('--- Turno')) return 'log-turno';
    if (txt.includes('¡COUNTER!') || txt.includes('¡Counter completo!')) return 'log-counter';
    if (txt.includes('¡Victoria!') || txt.includes('¡Has derrotado') || txt.includes('Derrota:') || txt.includes('Has caído')) return 'log-resultado';
    if (txt.includes('[Efecto: Regeneración]')) return 'log-efecto-regeneracion';
    if (txt.includes('[Efecto: Berserk]')) return 'log-efecto-berserk';
    if (txt.includes('[Efecto: Veneno]')) return 'log-efecto-veneno';
    if (txt.includes('[Efecto: Escudo]')) return 'log-efecto-escudo';
    if (txt.includes('[Efecto: Quemadura]')) return 'log-efecto-quemadura';
    if (txt.includes('[Efecto: Debilitar]')) return 'log-efecto-debilitar';
    if (txt.startsWith('[Habilidad]')) return 'log-habilidad';
    if (txt.startsWith('Pista (')) return 'log-pista';
    if (txt.includes('cura') || txt.includes('Recuperas +')) return 'log-curacion';
    if (txt.includes('Recargas') || txt.includes('recarga')) return 'log-energia';
    if (txt.startsWith('Juegas ')) return 'log-dano-jugador';
    if (txt.includes('inflige')) return 'log-dano-enemigo';
    return '';
  }


  function toggleRegistroDuelo() {
    DUELO_UI.registroAbierto = !DUELO_UI.registroAbierto;
    const panel = document.getElementById('duelo-registro-panel');
    const btn = document.getElementById('btn-toggle-registro');
    if (panel) panel.classList.toggle('oculto', !DUELO_UI.registroAbierto);
    if (btn) {
      btn.textContent = DUELO_UI.registroAbierto
        ? 'Ocultar registro (L)'
        : 'Mostrar registro (L)';
    }
  }

  function seleccionarCartaConfirmacionDuelo(cartaId) {
    if (!Juego.duelo.estadoDuelo || Juego.duelo.estadoDuelo.terminado || DUELO_UI.animando) return;
    DUELO_UI.habilidadPendienteId = null;
    if (DUELO_UI.cartaPendienteId === cartaId) {
      DUELO_UI.cartaPendienteId = null;
      DUELO_UI.fase = 'seleccion';
    } else {
      const carta = Juego.duelo.estadoDuelo.jugador.mazo.find((c) => c.id === cartaId);
      if (!carta || carta.costo > Juego.duelo.estadoDuelo.jugador.energia) return;
      DUELO_UI.cartaPendienteId = cartaId;
      DUELO_UI.cartaInspeccionId = cartaId;
      DUELO_UI.fase = 'confirmacion';
    }
    Juego.duelo.renderizarDuelo();
  }

  function seleccionarHabilidadConfirmacionDuelo(habilidadId) {
    if (!Juego.duelo.estadoDuelo || Juego.duelo.estadoDuelo.terminado || DUELO_UI.animando) return;
    const hab = (Juego.duelo.estadoDuelo.jugador.habilidadesActivas || []).find(
      (h) => h.id === habilidadId
    );
    if (!hab) return;
    const cd =
      (Juego.duelo.estadoDuelo.jugador.enfriamientos &&
        Juego.duelo.estadoDuelo.jugador.enfriamientos[hab.id]) ||
      0;
    if (cd > 0 || Juego.duelo.estadoDuelo.jugador.energia < (hab.costoEnergia || 0)) return;

    DUELO_UI.cartaPendienteId = null;
    if (DUELO_UI.habilidadPendienteId === habilidadId) {
      DUELO_UI.habilidadPendienteId = null;
      DUELO_UI.fase =
        Juego.duelo.estadoDuelo.modo === 'jefe' &&
        Juego.duelo.estadoDuelo.seleccionadas &&
        Juego.duelo.estadoDuelo.seleccionadas.length > 0
          ? 'confirmacion'
          : 'seleccion';
    } else {
      DUELO_UI.habilidadPendienteId = habilidadId;
      DUELO_UI.fase = 'confirmacion';
    }
    Juego.duelo.renderizarDuelo();
  }


  function activarAnimacionResolucion(efectos, vidaJugPctAntes, vidaRivPctAntes) {
    limpiarSecuenciaDueloUI();
    DUELO_UI.fase = 'resolviendo';
    DUELO_UI.pasoSecuencia = 'ataque';
    DUELO_UI.animando = !Juego.nucleo.estaEfectosReducidos();
    DUELO_UI.cartaPendienteId = null;
    DUELO_UI.habilidadPendienteId = null;
    DUELO_UI.prevVidaJugadorPct = vidaJugPctAntes;
    DUELO_UI.prevVidaRivalPct = vidaRivPctAntes;
    DUELO_UI.cartasEnCampo = efectos.cartasEnCampo;
    DUELO_UI.flotantes = efectos.flotantes;
    DUELO_UI.destello = efectos.destello;
    DUELO_UI.destelloBlanco = efectos.destelloBlanco || { jugador: false, rival: false };
    DUELO_UI.destelloEfecto = efectos.destelloEfecto || { jugador: null, rival: null };
    DUELO_UI.sacudida = efectos.sacudida;
    DUELO_UI.escudosRotosAnim = efectos.escudosRotosAnim || [];
    DUELO_UI.vulnerableAnim = Boolean(efectos.vulnerableAnim);
    DUELO_UI.cambioTurnoAnim = Boolean(efectos.cambioTurnoAnim);
    DUELO_UI.nuevaPistaAnim = Boolean(efectos.nuevaPistaAnim);
    DUELO_UI.cartasAtacandoIds = efectos.cartasAtacandoIds || [];
    DUELO_UI.jugadorRecibioDano = Boolean(efectos.danoAlJugador > 0);

    if (Juego.nucleo.estaEfectosReducidos()) {
      Juego.duelo.renderizarDuelo();
      omitirAnimacionDuelo();
      return;
    }

    const factorVel = 1 / (DUELO_UI.velocidad || 1);

    // Fase 1: Embestida del jugador / cartas y destello en rival
    if (DUELO_UI.cartasAtacandoIds.length > 0 || efectos.danoAlRival > 0) {
      Juego.duelo.FX.jugador.embestida = 1;
    }
    if (efectos.danoAlRival > 0) {
      Juego.duelo.FX.rival.golpeBlanco = 1;
      Juego.duelo.FX.rival.retroceso = 1;
      Juego.duelo.sacudirDueloProporcional(efectos.danoAlRival);
      if (efectos.danoAlRival >= 8 || DUELO_UI.vulnerableAnim) {
        Juego.duelo.activarHitStopDuelo(0.08 * factorVel);
      }
      Juego.duelo.emitirAnilloDuelo(240, 52, efectos.tieneEpica ? '#facc15' : '#fc8181', efectos.tieneEpica ? 26 : 18);
    }
    if (DUELO_UI.escudosRotosAnim.length > 0) {
      Juego.duelo.lanzarFragmentosEscudoDuelo(240, 52, efectos.colorEscudoRoto || '#facc15');
    }

    Juego.duelo.renderizarDuelo();

    requestAnimationFrame(() => {
      if (!Juego.duelo.estadoDuelo) return;
      DUELO_UI.prevVidaJugadorPct =
        Juego.duelo.estadoDuelo.jugador.vidaMax > 0
          ? Math.max(0, Math.min(100, (Juego.duelo.estadoDuelo.jugador.vida / Juego.duelo.estadoDuelo.jugador.vidaMax) * 100))
          : 0;
      const riv = Juego.duelo.estadoDuelo.modo === 'jefe' ? Juego.duelo.estadoDuelo.jefe : Juego.duelo.estadoDuelo.enemigo;
      DUELO_UI.prevVidaRivalPct =
        riv && riv.vidaMax > 0
          ? Math.max(0, Math.min(100, (riv.vida / riv.vidaMax) * 100))
          : 0;
    });

    // Fase 2: Habilidades y efectos por datos
    const t2 = setTimeout(() => {
      DUELO_UI.pasoSecuencia = 'habilidad';
      for (const ev of efectos.eventosEfectos || []) {
        const ox = ev.lado === 'rival' ? 240 : 76;
        const oy = ev.lado === 'rival' ? 54 : 56;
        Juego.duelo.emitirParticulasEfectoPorDatos(ev.tipo, ox, oy, 76, 56, 7);
      }
      if (Juego.duelo.estadoDuelo && Juego.duelo.estadoDuelo.terminado && Juego.duelo.estadoDuelo.ganador === 'jugador' && Juego.duelo.estadoDuelo.modo === 'jefe') {
        const jBase = Juego.mapa.obtenerJefePorId(Juego.duelo.estadoDuelo.jefe.id);
        if (jBase && !Juego.duelo.FX.rival.derrotadoEmitido) {
          Juego.duelo.FX.rival.derrotadoEmitido = true;
          Juego.duelo.desintegrarJefeEnParticulas(jBase, 240, 46, 2);
        }
      }
      Juego.duelo.renderizarDuelo();
    }, Math.round(230 * factorVel));
    DUELO_UI.secuenciaTimers.push(t2);

    // Fase 3: Respuesta del rival / impacto al jugador
    const t3 = setTimeout(() => {
      DUELO_UI.pasoSecuencia = 'rival';
      if (efectos.danoAlJugador > 0) {
        Juego.duelo.FX.rival.embestida = 1;
        Juego.duelo.FX.jugador.golpeBlanco = 1;
        Juego.duelo.FX.jugador.retroceso = 1;
        Juego.duelo.sacudirDueloProporcional(efectos.danoAlJugador);
        if (efectos.danoAlJugador >= 8) {
          Juego.duelo.activarHitStopDuelo(0.08 * factorVel);
        }
      } else if (efectos.rivalActuo) {
        Juego.duelo.FX.rival.embestida = 0.65;
      }
      Juego.duelo.renderizarDuelo();
    }, Math.round(460 * factorVel));
    DUELO_UI.secuenciaTimers.push(t3);

    // Fase 4: Cierre limpio
    DUELO_UI.timerAnim = setTimeout(() => {
      DUELO_UI.timerAnim = null;
      DUELO_UI.animando = false;
      DUELO_UI.pasoSecuencia = '';
      DUELO_UI.destello = { jugador: false, rival: false };
      DUELO_UI.destelloBlanco = { jugador: false, rival: false };
      DUELO_UI.destelloEfecto = { jugador: null, rival: null };
      DUELO_UI.sacudida = { jugador: false, rival: false };
      DUELO_UI.flotantes = { jugador: [], rival: [] };
      DUELO_UI.escudosRotosAnim = [];
      DUELO_UI.vulnerableAnim = false;
      DUELO_UI.cambioTurnoAnim = false;
      DUELO_UI.nuevaPistaAnim = false;
      DUELO_UI.cartasAtacandoIds = [];
      DUELO_UI.jugadorRecibioDano = false;
      if (Juego.duelo.estadoDuelo) {
        DUELO_UI.fase = Juego.duelo.estadoDuelo.terminado ? 'fin' : 'seleccion';
      }
      Juego.duelo.renderizarDuelo();
    }, Math.round(780 * factorVel));
  }


  Object.assign(Juego.duelo, {
    UI: DUELO_UI,
    limpiarSecuenciaDueloUI: limpiarSecuenciaDueloUI,
    reiniciarDueloUI: reiniciarDueloUI,
    alternarVelocidadDuelo: alternarVelocidadDuelo,
    omitirAnimacionDuelo: omitirAnimacionDuelo,
    mostrarIntroJefeDuelo: mostrarIntroJefeDuelo,
    crearIconoStat: crearIconoStat,
    crearIconoEfecto: crearIconoEfecto,
    crearListaEfectosEstado: crearListaEfectosEstado,
    evaluarRequisitosEscudoEnTurno: evaluarRequisitosEscudoEnTurno,
    clasificarLineaRegistro: clasificarLineaRegistro,
    toggleRegistroDuelo: toggleRegistroDuelo,
    seleccionarCartaConfirmacionDuelo: seleccionarCartaConfirmacionDuelo,
    seleccionarHabilidadConfirmacionDuelo: seleccionarHabilidadConfirmacionDuelo,
    activarAnimacionResolucion: activarAnimacionResolucion
  });
})();

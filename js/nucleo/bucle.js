// === BUCLE PRINCIPAL (60 FPS) Y ARRANQUE DEL JUEGO ===
(function () {
  'use strict';
  const Juego = window.Juego;

  function estaMundoEnPausa() {
    if (Juego.ui && typeof Juego.ui.estaSeleccionPersonajeAbierta === 'function' && Juego.ui.estaSeleccionPersonajeAbierta()) return true;
    if (Juego.ui && Juego.ui.recompensas && typeof Juego.ui.recompensas.estaAbierto === 'function' && Juego.ui.recompensas.estaAbierto()) return true;
    if (Juego.ui && Juego.ui.secciones && Juego.ui.secciones.estaAbierta()) return true;
    if (Juego.mapa && typeof Juego.mapa.estaDialogoAbierto === 'function' && Juego.mapa.estaDialogoAbierto()) return true;
    if (Juego.mapa && typeof Juego.mapa.estaPuzzleAbierto === 'function' && Juego.mapa.estaPuzzleAbierto()) return true;
    return false;
  }

  function bucleAnimacionFrame(ahoraMs) {
    if (Juego.nucleo.ANIM.reloj.ultimoMs === 0) Juego.nucleo.ANIM.reloj.ultimoMs = ahoraMs;
    const dt = Math.min(0.05, Math.max(0, (ahoraMs - Juego.nucleo.ANIM.reloj.ultimoMs) / 1000));
    Juego.nucleo.ANIM.reloj.ultimoMs = ahoraMs;

    if (Juego.duelo.estadoDuelo && Juego.duelo.estadoDuelo.activo) {
      Juego.duelo.actualizarDueloFX(dt);
      Juego.duelo.renderizarEscenarioDuelo();
    } else {
      if (!estaMundoEnPausa()) {
        Juego.nucleo.actualizarAnimaciones(dt);
        if (Juego.mapa && Juego.mapa.atmosfera && typeof Juego.mapa.atmosfera.actualizar === 'function') {
          Juego.mapa.atmosfera.actualizar(dt);
        }
      } else if (Juego.mapa && Juego.mapa.atmosfera && typeof Juego.mapa.atmosfera.sincronizarEstado === 'function') {
        Juego.mapa.atmosfera.sincronizarEstado();
      }
      Juego.mapa.renderizar();
      if (Juego.ui && typeof Juego.ui.actualizarDebugRenderPanel === 'function') {
        Juego.ui.actualizarDebugRenderPanel(true);
      }
    }
    if (typeof Juego.ui.actualizarCartasAnimadas === 'function') {
      Juego.ui.actualizarCartasAnimadas(Juego.nucleo.ANIM.reloj.tiempo);
    }
    if (
      Juego.estado &&
      Juego.estado.pestanaActiva === 'vestuario' &&
      typeof Juego.ui.renderizarPreviewVestuario === 'function'
    ) {
      Juego.ui.renderizarPreviewVestuario();
    }
    if (Juego.ui && typeof Juego.ui.renderizarPreviewPersonajeActivo === 'function') {
      Juego.ui.renderizarPreviewPersonajeActivo();
    }
    if (Juego.ui && typeof Juego.ui.renderizarPreviewSeleccionPersonaje === 'function') {
      Juego.ui.renderizarPreviewSeleccionPersonaje();
    }
    Juego.nucleo.ANIM.reloj.rafId = requestAnimationFrame(bucleAnimacionFrame);
  }

  function iniciarBucleAnimacion() {
    if (Juego.nucleo.ANIM.reloj.rafId !== null) return;
    Juego.nucleo.ANIM.reloj.ultimoMs = performance.now();
    Juego.nucleo.ANIM.reloj.rafId = requestAnimationFrame(bucleAnimacionFrame);
  }


  Object.assign(Juego.nucleo, {
    bucleAnimacionFrame: bucleAnimacionFrame,
    iniciarBucleAnimacion: iniciarBucleAnimacion,
    estaMundoEnPausa: estaMundoEnPausa
  });

  // Arranque inicial
  Juego.mapa.generarMapa();
  Juego.nucleo.cargarProgreso();
  Juego.mapa.actualizarCacheSpritesEquipo();
  Juego.nucleo.sincronizarPosicionVisualPersonaje(Juego.estado.jugador.x, Juego.estado.jugador.y);
  Juego.mapa.inicializarRender();
  if (Juego.ui && typeof Juego.ui.registrarTodasLasSecciones === 'function') {
    Juego.ui.registrarTodasLasSecciones();
  }
  Juego.ui.inicializarUI();
  if (Juego.ui && typeof Juego.ui.inicializarHUD === 'function') {
    Juego.ui.inicializarHUD();
  }
  Juego.nucleo.inicializarInput();
  Juego.ui.actualizarInventarioUI();
  Juego.ui.actualizarVestuarioUI();
  Juego.ui.actualizarMapaUI();
  if (typeof Juego.ui.actualizarDiarioUI === 'function') Juego.ui.actualizarDiarioUI();
  Juego.mapa.renderizar();
  iniciarBucleAnimacion();
  if (
    Juego.estado.esPartidaNuevaSinPersonaje &&
    Juego.ui &&
    typeof Juego.ui.abrirSeleccionPersonaje === 'function'
  ) {
    Juego.ui.abrirSeleccionPersonaje({ permitirCancelar: false });
  } else if (
    Juego.ui &&
    typeof Juego.ui.mostrarAvisoPersonajeAntiguoSiAplica === 'function'
  ) {
    Juego.ui.mostrarAvisoPersonajeAntiguoSiAplica();
  }
  Juego.duelo.restaurarCombateJefeActivo();

})();

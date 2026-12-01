// === BUCLE PRINCIPAL (60 FPS) Y ARRANQUE DEL JUEGO ===
(function () {
  'use strict';
  const Juego = window.Juego;

  function bucleAnimacionFrame(ahoraMs) {
    if (Juego.nucleo.ANIM.reloj.ultimoMs === 0) Juego.nucleo.ANIM.reloj.ultimoMs = ahoraMs;
    const dt = Math.min(0.05, Math.max(0, (ahoraMs - Juego.nucleo.ANIM.reloj.ultimoMs) / 1000));
    Juego.nucleo.ANIM.reloj.ultimoMs = ahoraMs;

    if (Juego.duelo.estadoDuelo && Juego.duelo.estadoDuelo.activo) {
      Juego.duelo.actualizarDueloFX(dt);
      Juego.duelo.renderizarEscenarioDuelo();
    } else {
      Juego.nucleo.actualizarAnimaciones(dt);
      Juego.mapa.renderizar();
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
    Juego.nucleo.ANIM.reloj.rafId = requestAnimationFrame(bucleAnimacionFrame);
  }

  function iniciarBucleAnimacion() {
    if (Juego.nucleo.ANIM.reloj.rafId !== null) return;
    Juego.nucleo.ANIM.reloj.ultimoMs = performance.now();
    Juego.nucleo.ANIM.reloj.rafId = requestAnimationFrame(bucleAnimacionFrame);
  }


  Object.assign(Juego.nucleo, {
    bucleAnimacionFrame: bucleAnimacionFrame,
    iniciarBucleAnimacion: iniciarBucleAnimacion
  });

  // Arranque inicial
  Juego.mapa.generarMapa();
  Juego.nucleo.cargarProgreso();
  Juego.mapa.actualizarCacheSpritesEquipo();
  Juego.nucleo.sincronizarPosicionVisualPersonaje(Juego.estado.jugador.x, Juego.estado.jugador.y);
  Juego.mapa.inicializarRender();
  Juego.ui.inicializarUI();
  Juego.nucleo.inicializarInput();
  Juego.ui.actualizarInventarioUI();
  Juego.ui.actualizarVestuarioUI();
  Juego.ui.actualizarMapaUI();
  if (typeof Juego.ui.actualizarDiarioUI === 'function') Juego.ui.actualizarDiarioUI();
  Juego.mapa.renderizar();
  iniciarBucleAnimacion();
  Juego.duelo.restaurarCombateJefeActivo();

})();

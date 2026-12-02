// === ENTRADA DE TECLADO (MAPA Y ATAJOS DE DUELO) ===
(function () {
  'use strict';
  const Juego = window.Juego;

  const TECLAS_MOVIMIENTO = {
    ArrowUp: { dx: 0, dy: -1, prevenirScroll: true },
    ArrowDown: { dx: 0, dy: 1, prevenirScroll: true },
    ArrowLeft: { dx: -1, dy: 0, prevenirScroll: true },
    ArrowRight: { dx: 1, dy: 0, prevenirScroll: true },
    w: { dx: 0, dy: -1, prevenirScroll: false },
    W: { dx: 0, dy: -1, prevenirScroll: false },
    s: { dx: 0, dy: 1, prevenirScroll: false },
    S: { dx: 0, dy: 1, prevenirScroll: false },
    a: { dx: -1, dy: 0, prevenirScroll: false },
    A: { dx: -1, dy: 0, prevenirScroll: false },
    d: { dx: 1, dy: 0, prevenirScroll: false },
    D: { dx: 1, dy: 0, prevenirScroll: false }
  };

  const TECLAS_INTERACCION = new Set(['e', 'E', ' ', 'Enter']);

  function inicializarInput() {
    window.addEventListener('keydown', (evento) => {
      if (Juego.duelo.estadoDuelo && Juego.duelo.estadoDuelo.activo) {
        Juego.duelo.manejarTecladoDuelo(evento);
        return;
      }
      if (typeof Juego.mapa.estaDialogoAbierto === 'function' && Juego.mapa.estaDialogoAbierto()) {
        Juego.mapa.manejarTecladoDialogo(evento);
        return;
      }
      if (typeof Juego.mapa.estaPuzzleAbierto === 'function' && Juego.mapa.estaPuzzleAbierto()) {
        if (evento.key === 'Escape') {
          evento.preventDefault();
          Juego.mapa.cerrarPuzzle();
        }
        return;
      }
      if (Juego.estado.transicionEnCurso) return;
      if (evento.ctrlKey || evento.altKey || evento.metaKey) return;

      if (TECLAS_INTERACCION.has(evento.key)) {
        if (evento.key === ' ') {
          evento.preventDefault();
        }
        Juego.mapa.interactuarEnMapa();
        return;
      }

      const accion = TECLAS_MOVIMIENTO[evento.key];
      if (!accion) return;

      if (accion.prevenirScroll) {
        evento.preventDefault();
      }

      if (Juego.mapa.moverPersonaje(accion.dx, accion.dy)) {
        Juego.mapa.renderizar();
      }
    });
  }


  Object.assign(Juego.nucleo, {
    TECLAS_MOVIMIENTO: TECLAS_MOVIMIENTO,
    TECLAS_INTERACCION: TECLAS_INTERACCION,
    inicializarInput: inicializarInput
  });
})();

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

  const ATAJOS_SECCION = {
    i: 'mochila',
    I: 'mochila',
    p: 'personaje',
    P: 'personaje',
    k: 'mazo',
    K: 'mazo',
    c: 'coleccion',
    C: 'coleccion',
    j: 'diario',
    J: 'diario',
    u: 'mundo',
    U: 'mundo',
    o: 'ajustes',
    O: 'ajustes',
    t: 'tienda',
    T: 'tienda'
  };

  function inicializarInput() {
    window.addEventListener('keydown', (evento) => {
      if (Juego.ui && typeof Juego.ui.despertarBarraSeccionesHUD === 'function') {
        Juego.ui.despertarBarraSeccionesHUD();
      }
      if (Juego.ui && typeof Juego.ui.estaSeleccionPersonajeAbierta === 'function' && Juego.ui.estaSeleccionPersonajeAbierta()) {
        return;
      }
      if (Juego.ui && Juego.ui.recompensas && typeof Juego.ui.recompensas.estaAbierto === 'function' && Juego.ui.recompensas.estaAbierto()) {
        if (evento.key === 'Enter' || evento.key === ' ' || evento.key === 'Escape') {
          evento.preventDefault();
          Juego.ui.recompensas.confirmar();
        }
        return;
      }
      if (Juego.duelo.estadoDuelo && Juego.duelo.estadoDuelo.activo) {
        Juego.duelo.manejarTecladoDuelo(evento);
        return;
      }
      if (typeof Juego.mapa.estaDialogoAbierto === 'function' && Juego.mapa.estaDialogoAbierto()) {
        Juego.mapa.manejarTecladoDialogo(evento);
        return;
      }
      if (typeof Juego.mapa.estaPuzzleAbierto === 'function' && Juego.mapa.estaPuzzleAbierto()) {
        const tagP = evento.target && evento.target.tagName ? evento.target.tagName.toUpperCase() : '';
        if ((evento.key === 'j' || evento.key === 'J') && tagP !== 'INPUT' && tagP !== 'TEXTAREA' && tagP !== 'SELECT') {
          evento.preventDefault();
          if (typeof Juego.mapa.alternarDiarioPuzzle === 'function') {
            Juego.mapa.alternarDiarioPuzzle();
          }
          return;
        }
        if (evento.key === 'Escape') {
          evento.preventDefault();
          if (Juego.ui && Juego.ui.diario && typeof Juego.ui.diario.estaLateralAbierto === 'function' && Juego.ui.diario.estaLateralAbierto()) {
            Juego.ui.diario.cerrarLateral();
            return;
          }
          Juego.mapa.cerrarPuzzle();
        }
        return;
      }
      if (Juego.estado.transicionEnCurso) return;
      if (evento.ctrlKey || evento.altKey || evento.metaKey) return;
      const tag = evento.target && evento.target.tagName ? evento.target.tagName.toUpperCase() : '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      const cfgUI = (Juego.config && Juego.config.UI) || {};
      const teclaDebug = cfgUI.TECLA_DEBUG || 'F3';
      if (evento.key === teclaDebug) {
        evento.preventDefault();
        if (Juego.mapa && typeof Juego.mapa.alternarDebugRender === 'function') {
          Juego.mapa.alternarDebugRender();
        }
        return;
      }

      if (evento.key === 'Escape') {
        evento.preventDefault();
        if (Juego.ui && Juego.ui.secciones) {
          if (Juego.ui.secciones.estaAbierta()) {
            Juego.ui.secciones.cerrar();
          } else {
            Juego.ui.secciones.abrir('mochila');
          }
        }
        return;
      }

      if (evento.key === 'm' || evento.key === 'M') {
        if (Juego.ui && typeof Juego.ui.alternarMinimapaHUD === 'function') {
          evento.preventDefault();
          Juego.ui.alternarMinimapaHUD();
        }
        return;
      }

      const secId = ATAJOS_SECCION[evento.key];
      if (secId && Juego.ui && Juego.ui.secciones) {
        const objSec = Juego.ui.secciones.obtener(secId);
        if (objSec && objSec.visible()) {
          evento.preventDefault();
          Juego.ui.secciones.alternar(secId);
          return;
        }
      }

      if (Juego.ui && Juego.ui.secciones && Juego.ui.secciones.estaAbierta()) {
        return;
      }

      // Tecla S / W también mueven, así que 'Mundo' usa botón o 'N'/'Z'? En ATAJOS_SECCION usamos 'W' solo si se configura o botón; para evitar conflicto con WASD usamos Alt/botón o tecla dedicada en barra!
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

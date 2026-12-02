// === NOTIFICACIONES, BANNERS Y REVELACION DE CARTAS ===
(function () {
  'use strict';
  const Juego = window.Juego;

  function mostrarMensajeNotificacion(tituloTexto, detalleTexto) {
    const nodo = document.getElementById('notificacion');
    if (!nodo) return;

    if (Juego.estado.timerNotificacion !== null) {
      clearTimeout(Juego.estado.timerNotificacion);
      Juego.estado.timerNotificacion = null;
    }

    nodo.replaceChildren();

    const titulo = document.createElement('div');
    titulo.className = 'notificacion-titulo';
    titulo.textContent = tituloTexto;

    const detalle = document.createElement('div');
    detalle.textContent = detalleTexto;

    nodo.appendChild(titulo);
    nodo.appendChild(detalle);
    nodo.classList.add('visible');

    Juego.estado.timerNotificacion = setTimeout(() => {
      ocultarNotificacion();
    }, 4000);
  }

  function mostrarNotificacion(carta, resultado) {
    if (resultado && !resultado.nueva && resultado.subioNivel) {
      mostrarMensajeNotificacion(
        'Carta repetida: ' + carta.nombre + ' sube a Nv.' + resultado.nivel,
        'Su poder aumenta permanentemente en el inventario y en los duelos.'
      );
      return;
    }
    mostrarMensajeNotificacion(
      'Carta obtenida: ' + carta.nombre + ' (' + carta.cultura + ')',
      'Origen: ' +
      carta.origen +
      ' | Rareza: ' +
      carta.rareza +
      ' | Ítem: ' +
      carta.itemDesbloqueable.nombre +
      ' (' +
      carta.itemDesbloqueable.categoria +
      ')'
    );
  }

  function mostrarBannerMapa(mapa) {
    const banner = document.getElementById('banner-mapa');
    if (!banner || !mapa) return;

    if (Juego.estado.timerBannerMapa !== null) {
      clearTimeout(Juego.estado.timerBannerMapa);
      Juego.estado.timerBannerMapa = null;
    }

    banner.replaceChildren();
    const tit = document.createElement('div');
    tit.className = 'banner-mapa-titulo';
    tit.textContent = mapa.nombre;
    const sub = document.createElement('div');
    sub.className = 'banner-mapa-sub';
    sub.textContent = mapa.cultura ? 'Cultura: ' + mapa.cultura : 'Zona Central';
    banner.appendChild(tit);
    banner.appendChild(sub);
    banner.classList.add('visible');

    Juego.estado.timerBannerMapa = setTimeout(() => {
      Juego.estado.timerBannerMapa = null;
      banner.classList.remove('visible');
    }, 2100);
  }

  function mostrarAvisoItemDesbloqueado(item) {
    const aviso = document.getElementById('aviso-item-desbloqueado');
    if (!aviso || !item) return;

    if (Juego.estado.timerAvisoItem !== null) {
      clearTimeout(Juego.estado.timerAvisoItem);
      Juego.estado.timerAvisoItem = null;
    }

    aviso.replaceChildren();
    const mini = document.createElement('canvas');
    mini.width = 48;
    mini.height = 48;
    mini.className = 'mini-sprite-canvas';
    const ctx = mini.getContext('2d');
    if (ctx) {
      ctx.imageSmoothingEnabled = false;
      Juego.mapa.dibujarSprite(ctx, item.sprite, 0, 0, 3);
    }

    const txt = document.createElement('div');
    const tit = document.createElement('div');
    tit.className = 'notificacion-titulo';
    tit.textContent = 'Ítem: ' + item.nombre;
    const cat = document.createElement('div');
    cat.textContent =
      'Categoría: ' + (Juego.config.ETIQUETAS_CATEGORIA[item.categoria] || item.categoria);
    const hab = document.createElement('div');
    hab.textContent = item.habilidad
      ? 'Habilidad (' + item.habilidad.tipo + '): ' + item.habilidad.nombre
      : 'Sin habilidad especial';

    txt.appendChild(tit);
    txt.appendChild(cat);
    txt.appendChild(hab);
    aviso.appendChild(mini);
    aviso.appendChild(txt);
    aviso.classList.add('visible');

    Juego.estado.timerAvisoItem = setTimeout(() => {
      Juego.estado.timerAvisoItem = null;
      aviso.classList.remove('visible');
    }, 3600);
  }

  function mostrarAnimacionCartaRecogida(resultado, esSecreta) {
    const overlay = document.getElementById('overlay-carta-recogida');
    if (!overlay || !resultado || !resultado.carta) return;

    const carta = resultado.carta;
    if (Juego.estado.timerCartaRecogida !== null) {
      clearTimeout(Juego.estado.timerCartaRecogida);
      Juego.estado.timerCartaRecogida = null;
    }

    if (resultado.nueva && carta.itemDesbloqueable && carta.itemDesbloqueable.id) {
      const item = Juego.mapa.obtenerItemPorId(carta.itemDesbloqueable.id);
      if (item) mostrarAvisoItemDesbloqueado(item);
    }

    if (Juego.nucleo.estaEfectosReducidos()) {
      const contadorInv = document.getElementById('contador-cartas');
      if (contadorInv) {
        contadorInv.classList.remove('anim-pulso');
      }
      return;
    }

    overlay.replaceChildren();
    overlay.classList.remove('oculto');

    const visual = document.createElement('div');
    visual.className =
      'carta-recogida-visual rareza-' +
      carta.rareza +
      (esSecreta ? ' secreta-especial' : '');

    const cartaVista = Juego.mapa.obtenerCartaConNivel(carta.id) || carta;
    visual.appendChild(Juego.ui.crearCanvasCarta(cartaVista, 1.0));

    if (!resultado.nueva && resultado.subioNivel) {
      const nv = document.createElement('div');
      nv.className = 'carta-recogida-nivel';
      nv.textContent = '¡Sube a Nv.' + resultado.nivel + '!';
      visual.appendChild(nv);
    }

    overlay.appendChild(visual);

    Juego.estado.timerCartaRecogida = setTimeout(() => {
      visual.classList.add('volando');
      const contadorInv = document.getElementById('contador-cartas');
      if (contadorInv) {
        contadorInv.classList.remove('anim-pulso');
        void contadorInv.offsetWidth;
        contadorInv.classList.add('anim-pulso');
      }
      Juego.estado.timerCartaRecogida = setTimeout(() => {
        Juego.estado.timerCartaRecogida = null;
        overlay.classList.add('oculto');
        overlay.replaceChildren();
      }, 440);
    }, 1050);
  }

  function ocultarNotificacion() {
    if (Juego.estado.timerNotificacion !== null) {
      clearTimeout(Juego.estado.timerNotificacion);
      Juego.estado.timerNotificacion = null;
    }
    const nodo = document.getElementById('notificacion');
    if (!nodo) return;
    nodo.classList.remove('visible');
    nodo.replaceChildren();
  }


  Object.assign(Juego.ui, {
    mostrarMensajeNotificacion: mostrarMensajeNotificacion,
    mostrarNotificacion: mostrarNotificacion,
    mostrarBannerMapa: mostrarBannerMapa,
    mostrarAvisoItemDesbloqueado: mostrarAvisoItemDesbloqueado,
    mostrarAnimacionCartaRecogida: mostrarAnimacionCartaRecogida,
    ocultarNotificacion: ocultarNotificacion
  });
})();

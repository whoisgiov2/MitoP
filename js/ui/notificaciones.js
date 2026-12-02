// === NOTIFICACIONES, BANNERS Y REVELACION DE CARTAS ===
(function () {
  'use strict';
  const Juego = window.Juego;

  const colaVisibles = [];
  const colaPendiente = [];
  const avisosMenores = [];
  let listenerBotonCola = false;
  let contadorToastId = 1;

  function maxVisibles() {
    return (Juego.config && Juego.config.UI && Juego.config.UI.MAX_NOTIFICACIONES_VISIBLES) || 2;
  }

  function esAvisoImportante(titulo, detalle, opciones) {
    if (opciones && typeof opciones.importante === 'boolean') return opciones.importante;
    const texto = String(titulo || '') + ' ' + String(detalle || '');
    return /carta|ítem|item|nivel|puzzle|puzle|secreto|atajo|tesoro|reliquia|jefe|victoria/i.test(texto);
  }

  function asegurarBotonCola() {
    const btn = document.getElementById('btn-cola-avisos');
    if (!btn) return null;
    if (!listenerBotonCola) {
      listenerBotonCola = true;
      btn.addEventListener('click', () => {
        if (avisosMenores.length === 0) return;
        const resumen = avisosMenores
          .slice(-4)
          .reverse()
          .map((a) => a.titulo + (a.detalle ? ': ' + a.detalle : ''))
          .join(' · ');
        const cantidad = avisosMenores.length;
        avisosMenores.length = 0;
        actualizarBotonCola();
        mostrarMensajeNotificacion('Avisos recientes (' + cantidad + ')', resumen, {
          importante: true
        });
      });
    }
    return btn;
  }

  function actualizarBotonCola() {
    const btn = asegurarBotonCola();
    if (!btn) return;
    if (avisosMenores.length === 0) {
      btn.classList.add('oculto');
      btn.textContent = '';
      return;
    }
    btn.classList.remove('oculto');
    btn.replaceChildren();
    if (Juego.ui && Juego.ui.iconos && typeof Juego.ui.iconos.obtener === 'function') {
      const ico = Juego.ui.iconos.obtener('notificacion', { tamano: 14 });
      if (ico && typeof ico === 'object') btn.appendChild(ico);
    }
    const sp = document.createElement('span');
    sp.textContent = String(avisosMenores.length);
    btn.appendChild(sp);
    btn.title = avisosMenores.length + ' aviso(s) secundario(s) · Pulsa para ver';
  }

  function renderizarColaNotificaciones() {
    const cont = document.getElementById('notificacion-cola');
    if (!cont) return;
    cont.replaceChildren();
    for (const item of colaVisibles) {
      const card = document.createElement('div');
      card.className = 'notificacion-toast visible';
      card.setAttribute('role', 'status');
      const tit = document.createElement('div');
      tit.className = 'notificacion-titulo';
      tit.textContent = item.titulo;
      const det = document.createElement('div');
      det.className = 'notificacion-detalle';
      det.textContent = item.detalle;
      card.appendChild(tit);
      if (item.detalle) card.appendChild(det);
      card.addEventListener('click', () => retirarToast(item.id));
      cont.appendChild(card);
    }
  }

  function retirarToast(id) {
    const idx = colaVisibles.findIndex((x) => x.id === id);
    if (idx === -1) return;
    const [quitado] = colaVisibles.splice(idx, 1);
    if (quitado && quitado.timer) clearTimeout(quitado.timer);
    if (colaPendiente.length > 0 && colaVisibles.length < maxVisibles()) {
      const sig = colaPendiente.shift();
      activarToast(sig);
    }
    renderizarColaNotificaciones();
  }

  function activarToast(entrada) {
    entrada.timer = setTimeout(() => {
      retirarToast(entrada.id);
    }, 3200);
    colaVisibles.push(entrada);
  }

  function mostrarMensajeNotificacion(tituloTexto, detalleTexto, opciones) {
    const cont = document.getElementById('notificacion-cola');
    const btnCola = asegurarBotonCola();

    if (cont) {
      if (btnCola && !esAvisoImportante(tituloTexto, detalleTexto, opciones)) {
        avisosMenores.push({
          titulo: String(tituloTexto || ''),
          detalle: String(detalleTexto || '')
        });
        if (avisosMenores.length > 15) avisosMenores.shift();
        actualizarBotonCola();
        return;
      }

      const entrada = {
        id: contadorToastId++,
        titulo: String(tituloTexto || ''),
        detalle: String(detalleTexto || ''),
        timer: null
      };
      if (colaVisibles.length < maxVisibles()) {
        activarToast(entrada);
        renderizarColaNotificaciones();
      } else {
        colaPendiente.push(entrada);
      }
      return;
    }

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

  function mostrarAnimacionCartaRecogida(resultado, esSecreta, opciones) {
    if (!resultado || !resultado.carta) return;
    if (
      Juego.ui &&
      Juego.ui.recompensas &&
      typeof Juego.ui.recompensas.mostrarCarta === 'function' &&
      !(opciones && opciones.soloOverlayAntiguo)
    ) {
      if (resultado.nueva && resultado.carta.itemDesbloqueable && resultado.carta.itemDesbloqueable.id) {
        const item = Juego.mapa.obtenerItemPorId(resultado.carta.itemDesbloqueable.id);
        if (item) mostrarAvisoItemDesbloqueado(item);
      }
      Juego.ui.recompensas.mostrarCarta(resultado, { esSecreta: Boolean(esSecreta) });
      return;
    }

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
    while (colaVisibles.length > 0) {
      const x = colaVisibles.pop();
      if (x && x.timer) clearTimeout(x.timer);
    }
    colaPendiente.length = 0;
    renderizarColaNotificaciones();
    if (Juego.estado.timerNotificacion !== null) {
      clearTimeout(Juego.estado.timerNotificacion);
      Juego.estado.timerNotificacion = null;
    }
    const nodo = document.getElementById('notificacion');
    if (!nodo) return;
    nodo.classList.remove('visible');
    nodo.replaceChildren();
  }

  function obtenerEstadoColaAvisos() {
    return {
      visibles: colaVisibles.length,
      pendientes: colaPendiente.length,
      menores: avisosMenores.length
    };
  }

  Object.assign(Juego.ui, {
    mostrarMensajeNotificacion: mostrarMensajeNotificacion,
    mostrarNotificacion: mostrarNotificacion,
    mostrarBannerMapa: mostrarBannerMapa,
    mostrarAvisoItemDesbloqueado: mostrarAvisoItemDesbloqueado,
    mostrarAnimacionCartaRecogida: mostrarAnimacionCartaRecogida,
    ocultarNotificacion: ocultarNotificacion,
    obtenerEstadoColaAvisos: obtenerEstadoColaAvisos
  });
})();

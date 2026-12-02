// === PANTALLA DE SELECCION INICIAL DE PERSONAJE BASE Y AVISO DE PARTIDAS ANTIGUAS (FASE 3) ===
(function () {
  'use strict';
  const Juego = window.Juego;

  let modalAbierto = false;
  let permitirCancelarModal = false;
  let generoActivo = 'f';
  let oficioActivo = 'rastreador';
  let orientacionPrev = 'frente';
  let animarCaminar = true;

  function anexarIconoSel(el, nombre, tam) {
    if (Juego.ui && Juego.ui.iconos && typeof Juego.ui.iconos.obtener === 'function') {
      const svg = Juego.ui.iconos.obtener(nombre, { tamano: tam || 14 });
      if (svg && typeof svg === 'object') {
        el.appendChild(svg);
        return true;
      }
    }
    return false;
  }

  function estaSeleccionPersonajeAbierta() {
    return modalAbierto;
  }

  function obtenerCandidatoActual() {
    const lista = (Juego.datos && Juego.datos.personajesBase) || [];
    return (
      lista.find((p) => p.oficio === oficioActivo && p.genero === generoActivo) ||
      lista.find((p) => p.oficio === oficioActivo) ||
      lista[0] ||
      (Juego.datos && Juego.datos.PERSONAJE_GENERICO)
    );
  }

  function renderizarPreviewSeleccionPersonaje() {
    if (!modalAbierto) return;
    const canvas = document.getElementById('sel-pj-preview-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const pj = obtenerCandidatoActual();
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const escala = Math.max(4, Math.floor(Math.min(canvas.width / 48, canvas.height / 64)));
    const drawX = Math.floor((canvas.width - 48 * escala) / 2);
    const drawY = Math.floor((canvas.height - 64 * escala) / 2);

    if (Juego.mapa && typeof Juego.mapa.dibujarPersonajeDetalle === 'function') {
      Juego.mapa.dibujarPersonajeDetalle(ctx, drawX, drawY, escala, {
        cuerpoId: pj ? pj.cuerpo : 'generico',
        orientacion: orientacionPrev,
        caminar: animarCaminar,
        tiempo: Juego.nucleo && Juego.nucleo.ANIM ? Juego.nucleo.ANIM.reloj.tiempo : 0,
        reducido:
          Juego.nucleo && typeof Juego.nucleo.estaEfectosReducidos === 'function'
            ? Juego.nucleo.estaEfectosReducidos()
            : false
      });
    }
  }

  function confirmarSeleccionPersonaje() {
    const pj = obtenerCandidatoActual();
    if (!pj || !Juego.estado) return;
    Juego.estado.personajeBaseId = pj.id;
    Juego.estado.cuerpo = pj.cuerpo;
    Juego.estado.esPartidaNuevaSinPersonaje = false;
    Juego.estado.avisoElegirPersonajeMostrado = true;

    if (Juego.mapa && typeof Juego.mapa.actualizarCacheSpritesEquipo === 'function') {
      Juego.mapa.actualizarCacheSpritesEquipo();
    }
    if (Juego.nucleo && typeof Juego.nucleo.guardarProgreso === 'function') {
      Juego.nucleo.guardarProgreso();
    }
    cerrarSeleccionPersonaje();
    if (Juego.ui) {
      if (typeof Juego.ui.actualizarVestuarioUI === 'function') Juego.ui.actualizarVestuarioUI();
      if (typeof Juego.ui.actualizarMapaUI === 'function') Juego.ui.actualizarMapaUI();
      if (Juego.ui.secciones && typeof Juego.ui.secciones.refrescarBarra === 'function') {
        Juego.ui.secciones.refrescarBarra();
      }
      if (typeof Juego.ui.mostrarMensajeNotificacion === 'function') {
        const pas = Juego.pasivas ? Juego.pasivas.obtenerResumenPasivaUI(pj.id) : null;
        Juego.ui.mostrarMensajeNotificacion(
          'Viajero elegido: ' + pj.nombre,
          pas ? pas.icono + ' ' + pas.nombre + ': ' + pas.resumenCorto : pj.oficioNombre
        );
      }
    }
    if (Juego.mapa && typeof Juego.mapa.renderizar === 'function') {
      Juego.mapa.renderizar();
    }
  }

  function renderizarModalSeleccion() {
    const modal = document.getElementById('modal-seleccion-personaje');
    if (!modal || !modalAbierto) return;
    modal.classList.remove('oculto');
    modal.replaceChildren();

    const oficios = (Juego.datos && Juego.datos.OFICIOS_PERSONAJES) || [];
    const lista = (Juego.datos && Juego.datos.personajesBase) || [];
    const seleccionado = obtenerCandidatoActual();
    const pas =
      seleccionado && Juego.pasivas
        ? Juego.pasivas.obtenerResumenPasivaUI(seleccionado.id)
        : null;

    const caja = document.createElement('div');
    caja.className = 'sel-pj-marco';
    caja.addEventListener('click', (e) => e.stopPropagation());

    const cab = document.createElement('header');
    cab.className = 'sel-pj-cabecera';
    const tit = document.createElement('h2');
    tit.textContent = 'Elige tu personaje base';
    const sub = document.createElement('span');
    sub.className = 'tarjeta-meta';
    sub.textContent = 'Cada oficio otorga una pasiva propia e inmutable durante la partida.';

    const switchGen = document.createElement('div');
    switchGen.className = 'sel-pj-genero-switch';
    for (const [gVal, gLbl, gIco] of [
      ['f', 'Versión femenina', 'genero_f'],
      ['m', 'Versión masculina', 'genero_m']
    ]) {
      const bGen = document.createElement('button');
      bGen.type = 'button';
      bGen.className = 'btn-secundario' + (generoActivo === gVal ? ' activa-filtro' : '');
      bGen.classList.add('ico-pixel-wrap');
      anexarIconoSel(bGen, gIco, 14);
      const spGen = document.createElement('span');
      spGen.textContent = gLbl;
      bGen.appendChild(spGen);
      bGen.addEventListener('click', () => {
        generoActivo = gVal;
        renderizarModalSeleccion();
      });
      switchGen.appendChild(bGen);
    }

    const headIzq = document.createElement('div');
    headIzq.appendChild(tit);
    headIzq.appendChild(sub);
    cab.appendChild(headIzq);
    cab.appendChild(switchGen);
    caja.appendChild(cab);

    const cuerpo = document.createElement('div');
    cuerpo.className = 'sel-pj-cuerpo';

    // Columna izquierda: tarjetas de los 8 oficios
    const colGrid = document.createElement('div');
    colGrid.className = 'sel-pj-grid';

    for (const ofi of oficios) {
      const pj =
        lista.find((x) => x.oficio === ofi.id && x.genero === generoActivo) ||
        lista.find((x) => x.oficio === ofi.id);
      if (!pj) continue;
      const pasOfi =
        Juego.datos.PASIVAS && Juego.datos.PASIVAS[pj.pasivaId]
          ? Juego.datos.PASIVAS[pj.pasivaId]
          : null;

      const card = document.createElement('article');
      card.className = 'sel-pj-card' + (oficioActivo === ofi.id ? ' seleccionada' : '');

      const btnSel = document.createElement('button');
      btnSel.type = 'button';
      btnSel.className = 'sel-pj-card-btn';
      btnSel.addEventListener('click', () => {
        oficioActivo = ofi.id;
        renderizarModalSeleccion();
      });

      const topRow = document.createElement('div');
      topRow.className = 'sel-pj-card-top';
      const miniCv = document.createElement('canvas');
      miniCv.width = 32;
      miniCv.height = 32;
      miniCv.className = 'mini-sprite-canvas';
      const cObj = Juego.datos.obtenerCuerpoBase ? Juego.datos.obtenerCuerpoBase(pj.cuerpo) : null;
      const mctx = miniCv.getContext('2d');
      if (mctx && Juego.mapa && typeof Juego.mapa.dibujarPersonaje === 'function') {
        mctx.imageSmoothingEnabled = false;
        Juego.mapa.dibujarPersonaje(mctx, 0, 0, 2, { cuerpoId: pj.cuerpo, orientacion: 'frente' });
      } else if (mctx && cObj && cObj.vistas16 && cObj.vistas16.frente && Juego.mapa && Juego.mapa.dibujarSprite) {
        mctx.imageSmoothingEnabled = false;
        Juego.mapa.dibujarSprite(mctx, cObj.vistas16.frente, 0, 0, 2);
      }

      const txtHead = document.createElement('div');
      const nEl = document.createElement('strong');
      nEl.className = 'tarjeta-nombre';
      nEl.textContent = pj.nombre + ' · ' + pj.oficioNombre;
      const pasLinea = document.createElement('div');
      pasLinea.className = 'sel-pj-pasiva-linea ico-pixel-wrap';
      if (pasOfi) {
        anexarIconoSel(pasLinea, pasOfi.id || pasOfi.icono || 'pasiva', 13);
        const spPas = document.createElement('span');
        spPas.textContent = pasOfi.nombre + ': ' + pasOfi.resumenCorto;
        pasLinea.appendChild(spPas);
      } else {
        pasLinea.textContent = 'Sin pasiva';
      }

      txtHead.appendChild(nEl);
      txtHead.appendChild(pasLinea);
      topRow.appendChild(miniCv);
      topRow.appendChild(txtHead);
      btnSel.appendChild(topRow);
      card.appendChild(btnSel);

      if (pasOfi) {
        const det = document.createElement('details');
        det.className = 'detalle-plegable';
        det.addEventListener('click', (e) => e.stopPropagation());
        const sum = document.createElement('summary');
        sum.textContent = 'Detalle de habilidad y rasgo';
        det.appendChild(sum);

        const dPj = document.createElement('p');
        dPj.className = 'tarjeta-meta texto-legible';
        dPj.textContent = pj.descripcion;
        const dPas = document.createElement('p');
        dPas.className = 'tarjeta-descripcion texto-legible';
        dPas.textContent = pasOfi.descripcion + ' (' + pasOfi.tope + ')';
        det.appendChild(dPj);
        det.appendChild(dPas);
        card.appendChild(det);
      }

      colGrid.appendChild(card);
    }

    // Columna derecha: vista previa animada grande y botón confirmar
    const colPrev = document.createElement('aside');
    colPrev.className = 'sel-pj-preview-panel';

    const ctrls = document.createElement('div');
    ctrls.className = 'diario-filtros';
    for (const [oId, oNom] of [
      ['frente', 'Frente'],
      ['perfil', 'Perfil'],
      ['espalda', 'Espalda']
    ]) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'btn-secundario' + (orientacionPrev === oId ? ' activa-filtro' : '');
      b.textContent = oNom;
      b.addEventListener('click', () => {
        orientacionPrev = oId;
        renderizarModalSeleccion();
      });
      ctrls.appendChild(b);
    }
    const bCam = document.createElement('button');
    bCam.type = 'button';
    bCam.className = 'btn-secundario' + (animarCaminar ? ' activa-filtro' : '');
    bCam.textContent = animarCaminar ? 'Paso: Sí' : 'Paso: No';
    bCam.addEventListener('click', () => {
      animarCaminar = !animarCaminar;
      renderizarModalSeleccion();
    });
    ctrls.appendChild(bCam);

    const cvBig = document.createElement('canvas');
    cvBig.id = 'sel-pj-preview-canvas';
    cvBig.width = 240;
    cvBig.height = 320;
    cvBig.className = 'sel-pj-canvas-grande';

    const infoSel = document.createElement('div');
    infoSel.className = 'sel-pj-info-sel';
    if (seleccionado) {
      const tNom = document.createElement('strong');
      tNom.className = 'tarjeta-nombre';
      tNom.textContent = seleccionado.nombre + ' — ' + seleccionado.oficioNombre;
      const tAsp = document.createElement('div');
      tAsp.className = 'tarjeta-meta';
      tAsp.textContent =
        'Complexión: ' + seleccionado.complexion + ' · Edad aparente: ' + seleccionado.edadAparente;
      const tDesc = document.createElement('p');
      tDesc.className = 'tarjeta-descripcion texto-legible';
      tDesc.textContent = seleccionado.descripcion;
      infoSel.appendChild(tNom);
      infoSel.appendChild(tAsp);
      infoSel.appendChild(tDesc);
      if (pas) {
        const pBox = document.createElement('div');
        pBox.className = 'pasiva-inmutable-caja ico-pixel-wrap';
        anexarIconoSel(pBox, pas.id || pas.icono || 'pasiva', 14);
        const spPasSel = document.createElement('span');
        spPasSel.textContent = 'Pasiva (' + pas.ambito + '): ' + pas.nombre + ' — ' + pas.resumenCorto;
        pBox.appendChild(spPasSel);
        infoSel.appendChild(pBox);
      }
    }

    const pie = document.createElement('div');
    pie.className = 'sel-pj-pie';
    const btnConf = document.createElement('button');
    btnConf.type = 'button';
    btnConf.className = 'btn-primario';
    btnConf.textContent = 'Comenzar con ' + (seleccionado ? seleccionado.nombre : 'Viajero');
    btnConf.addEventListener('click', confirmarSeleccionPersonaje);
    pie.appendChild(btnConf);

    if (permitirCancelarModal) {
      const btnCanc = document.createElement('button');
      btnCanc.type = 'button';
      btnCanc.className = 'btn-secundario';
      btnCanc.textContent = 'Cancelar';
      btnCanc.addEventListener('click', cerrarSeleccionPersonaje);
      pie.appendChild(btnCanc);
    }

    colPrev.appendChild(ctrls);
    colPrev.appendChild(cvBig);
    colPrev.appendChild(infoSel);
    colPrev.appendChild(pie);

    cuerpo.appendChild(colGrid);
    cuerpo.appendChild(colPrev);
    caja.appendChild(cuerpo);
    modal.appendChild(caja);

    renderizarPreviewSeleccionPersonaje();
  }

  function abrirSeleccionPersonaje(opciones) {
    const modal = document.getElementById('modal-seleccion-personaje');
    if (!modal) return false;
    permitirCancelarModal = Boolean(opciones && opciones.permitirCancelar);
    const actual = Juego.pasivas ? Juego.pasivas.obtenerPersonajeActivo() : null;
    if (actual && !actual.esGenerico) {
      generoActivo = actual.genero === 'm' ? 'm' : 'f';
      oficioActivo = actual.oficio || 'rastreador';
    }
    modalAbierto = true;
    renderizarModalSeleccion();
    return true;
  }

  function cerrarSeleccionPersonaje() {
    modalAbierto = false;
    const modal = document.getElementById('modal-seleccion-personaje');
    if (modal) {
      modal.classList.add('oculto');
      modal.replaceChildren();
    }
  }

  function mostrarAvisoPersonajeAntiguoSiAplica() {
    if (!Juego.estado) return;
    if (Juego.estado.personajeBaseId !== 'generico' || Juego.estado.avisoElegirPersonajeMostrado) {
      return;
    }
    Juego.estado.avisoElegirPersonajeMostrado = true;
    if (Juego.nucleo && typeof Juego.nucleo.guardarProgreso === 'function') {
      Juego.nucleo.guardarProgreso();
    }
    if (typeof document === 'undefined') return;
    const cajaAyuda = document.getElementById('hud-ayuda-contextual');
    if (cajaAyuda) {
      cajaAyuda.replaceChildren();
      cajaAyuda.classList.remove('oculto');
      const sp = document.createElement('span');
      sp.textContent = 'Partida previa: usas al Viajero genérico. ¿Quieres elegir un personaje base? ';
      const bEl = document.createElement('button');
      bEl.type = 'button';
      bEl.textContent = 'Elegir ahora';
      bEl.style.textDecoration = 'underline';
      bEl.addEventListener('click', () => {
        cajaAyuda.classList.add('oculto');
        abrirSeleccionPersonaje({ permitirCancelar: true });
      });
      const bX = document.createElement('button');
      bX.type = 'button';
      bX.setAttribute('aria-label', 'Cerrar aviso');
      if (!anexarIconoSel(bX, 'cerrar', 12)) bX.textContent = 'Cerrar';
      bX.addEventListener('click', () => cajaAyuda.classList.add('oculto'));
      cajaAyuda.appendChild(sp);
      cajaAyuda.appendChild(bEl);
      cajaAyuda.appendChild(bX);
    } else if (Juego.ui && typeof Juego.ui.mostrarMensajeNotificacion === 'function') {
      Juego.ui.mostrarMensajeNotificacion(
        'Partida previa detectada',
        'Usas al Viajero genérico; puedes elegir un personaje base desde Personaje.'
      );
    }
  }

  Object.assign(Juego.ui, {
    abrirSeleccionPersonaje: abrirSeleccionPersonaje,
    cerrarSeleccionPersonaje: cerrarSeleccionPersonaje,
    estaSeleccionPersonajeAbierta: estaSeleccionPersonajeAbierta,
    renderizarPreviewSeleccionPersonaje: renderizarPreviewSeleccionPersonaje,
    mostrarAvisoPersonajeAntiguoSiAplica: mostrarAvisoPersonajeAntiguoSiAplica
  });
})();

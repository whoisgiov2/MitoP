// === SECCION MAZO ESTILO SELECTOR DE LUCHADORES EN PIXEL ART (3 COLUMNAS) ===
(function () {
  'use strict';
  const Juego = window.Juego;

  const uiEstado = {
    contenedorActivo: null,
    filtroElemento: 'todos',
    filtroRareza: 'todas',
    enfocadaId: null,
    confirmandoLimpiar: false,
    mensajeValidacion: '',
    ultimoMazoValido: null,
    tabMovil: 'roster',
    detalleAbierto: false,
    tecladoVinculado: false,
    animPendiente: null,
    renderEnCurso: false
  };

  function obtenerMaxMazo() {
    if (Juego.config && Juego.config.DUELO_CONFIG && typeof Juego.config.DUELO_CONFIG.TAMANO_MAZO === 'number') {
      return Juego.config.DUELO_CONFIG.TAMANO_MAZO;
    }
    if (Juego.balance && typeof Juego.balance.TAMANO_MAZO === 'number') {
      return Juego.balance.TAMANO_MAZO;
    }
    return 3;
  }

  function obtenerElementosCarta(carta) {
    if (!carta) return [];
    if (Juego.datos && typeof Juego.datos.obtenerElementosCarta === 'function') {
      const els = Juego.datos.obtenerElementosCarta(carta);
      if (Array.isArray(els) && els.length > 0) return els;
    }
    const ecMap = (Juego.datos && Juego.datos.ELEMENTOS_CARTAS) || {};
    const ec = ecMap[carta.id];
    if (ec) {
      const out = [];
      if (ec.principal) out.push(ec.principal);
      if (ec.secundario && !out.includes(ec.secundario)) out.push(ec.secundario);
      if (out.length > 0) return out;
    }
    return Array.isArray(carta.elementos) ? carta.elementos.slice() : [];
  }

  function crearIconoElemento(elemId, tam) {
    const elInfo = Juego.datos && Juego.datos.ELEMENTOS_POR_ID && Juego.datos.ELEMENTOS_POR_ID[elemId];
    const color = elInfo ? elInfo.color : '#cbd5e1';
    const nombre = elInfo ? elInfo.nombre : elemId;
    if (Juego.ui && Juego.ui.iconos && typeof Juego.ui.iconos.obtener === 'function') {
      return Juego.ui.iconos.obtener(elemId, { tamano: tam || 14, color: color, titulo: nombre });
    }
    if (Juego.datos && typeof Juego.datos.crearIconoElementoSVG === 'function') {
      return Juego.datos.crearIconoElementoSVG(elemId, tam || 14);
    }
    const sp = document.createElement('span');
    sp.textContent = (elInfo && elInfo.sigla) || elemId;
    sp.style.color = color;
    return sp;
  }

  function crearIconoUI(nombre, tam, color) {
    if (Juego.ui && Juego.ui.iconos && typeof Juego.ui.iconos.obtener === 'function') {
      return Juego.ui.iconos.obtener(nombre, { tamano: tam || 14, color: color || '' });
    }
    const sp = document.createElement('span');
    sp.textContent = nombre;
    return sp;
  }

  function obtenerCartaConNivel(cartaId) {
    if (!cartaId) return null;
    if (Juego.mapa && typeof Juego.mapa.obtenerCartaConNivel === 'function') {
      return Juego.mapa.obtenerCartaConNivel(cartaId);
    }
    if (Juego.mapa && typeof Juego.mapa.obtenerCartaPorId === 'function') {
      return Juego.mapa.obtenerCartaPorId(cartaId);
    }
    return ((Juego.datos && Juego.datos.CARTAS) || []).find((c) => c.id === cartaId) || null;
  }

  function obtenerStats(carta) {
    if (Juego.duelo && typeof Juego.duelo.calcularStatsCarta === 'function') {
      return Juego.duelo.calcularStatsCarta(carta);
    }
    return {
      nivel: (carta && carta.nivel) || 1,
      ataque: (carta && carta.ataque) || 0,
      defensa: (carta && carta.defensa) || 0,
      vida: (carta && carta.vida) || 0,
      costo: carta && carta.costo !== undefined ? carta.costo : 1,
      habilidad: carta && carta.habilidad
    };
  }

  function dibujarRetratoPixel(canvas, cartaId, width, height) {
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, width, height);

    if (cartaId && Juego.ui && typeof Juego.ui.obtenerCanvasArte === 'function') {
      const arte = Juego.ui.obtenerCanvasArte(cartaId, false);
      if (arte) {
        ctx.drawImage(arte, 0, 0, width, height);
        return;
      }
    }
    if (!cartaId && Juego.ui && typeof Juego.ui.obtenerCanvasReverso === 'function') {
      const rev = Juego.ui.obtenerCanvasReverso();
      if (rev) {
        ctx.globalAlpha = 0.45;
        ctx.drawImage(rev, 0, 0, width, height);
        ctx.globalAlpha = 1;
        return;
      }
    }
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, width, height);
  }

  function obtenerCartasDesbloqueadas() {
    const ids = (Juego.estado && Array.isArray(Juego.estado.cartasObtenidas)) ? Juego.estado.cartasObtenidas : [];
    const vistos = new Set();
    const out = [];
    for (const id of ids) {
      if (vistos.has(id)) continue;
      vistos.add(id);
      const c = obtenerCartaConNivel(id);
      if (c) out.push(c);
    }
    return out;
  }

  function filtrarCartasRoster(cartas) {
    return cartas.filter((c) => {
      if (uiEstado.filtroRareza !== 'todas' && c.rareza !== uiEstado.filtroRareza) {
        return false;
      }
      if (uiEstado.filtroElemento !== 'todos') {
        const els = obtenerElementosCarta(c);
        if (!els.includes(uiEstado.filtroElemento)) return false;
      }
      return true;
    });
  }

  function validarMazoActual() {
    const max = obtenerMaxMazo();
    const mazo = (Juego.estado && Array.isArray(Juego.estado.mazo)) ? Juego.estado.mazo : [];
    const obtenidas = new Set((Juego.estado && Juego.estado.cartasObtenidas) || []);
    const unicos = new Set();
    let duplicados = false;
    let noPoseidas = false;

    for (const id of mazo) {
      if (!obtenidas.has(id)) noPoseidas = true;
      if (unicos.has(id)) duplicados = true;
      unicos.add(id);
    }

    const faltantes = Math.max(0, max - mazo.length);
    const valido = mazo.length === max && !duplicados && !noPoseidas;
    let mensaje = '';
    if (noPoseidas) {
      mensaje = 'Tu mazo contiene cartas aún no desbloqueadas.';
    } else if (duplicados) {
      mensaje = 'Cada carta puede equiparse como máximo una vez.';
    } else if (mazo.length < max) {
      mensaje = 'Faltan ' + faltantes + ' carta(s) para completar el mazo (' + mazo.length + '/' + max + ').';
    } else if (mazo.length > max) {
      mensaje = 'Excede el tamaño máximo de ' + max + ' cartas.';
    } else {
      mensaje = 'Mazo legal y listo para duelo (' + max + '/' + max + ').';
    }

    return {
      valido: valido,
      cantidad: mazo.length,
      max: max,
      faltantes: faltantes,
      duplicados: duplicados,
      noPoseidas: noPoseidas,
      mensaje: mensaje
    };
  }

  function obtenerMotivoBloqueo(cartaId) {
    if (!cartaId) return { bloqueado: true, motivo: 'Selecciona una carta.' };
    const mazo = (Juego.estado && Array.isArray(Juego.estado.mazo)) ? Juego.estado.mazo : [];
    const max = obtenerMaxMazo();
    if (mazo.includes(cartaId)) {
      return { bloqueado: true, motivo: 'Límite de copias alcanzado (máx. 1 copia en mazo).' };
    }
    if (mazo.length >= max) {
      return { bloqueado: true, motivo: 'Mazo completo (' + max + '/' + max + '). Quita una carta para hacer espacio.' };
    }
    return { bloqueado: false, motivo: '' };
  }

  function sincronizarRespaldoValidoSiAplica() {
    const val = validarMazoActual();
    if (val.valido) {
      uiEstado.ultimoMazoValido = Juego.estado.mazo.slice();
    }
  }

  function refrescarBarraSecciones() {
    if (Juego.ui && Juego.ui.secciones && typeof Juego.ui.secciones.refrescarBarra === 'function') {
      Juego.ui.secciones.refrescarBarra();
    }
  }

  function calcularRectOrigen(cartaId, origenEl) {
    if (origenEl && typeof origenEl.getBoundingClientRect === 'function') {
      const r = origenEl.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) return r;
    }
    const cont = uiEstado.contenedorActivo;
    if (cont) {
      const item = cont.querySelector('.mazo-roster-item[data-carta-id="' + cartaId + '"]');
      if (item) {
        const rItem = item.getBoundingClientRect();
        if (rItem.width > 0 && rItem.height > 0) return rItem;
      }
      const vit = cont.querySelector('.mazo-vitrina-canvas');
      if (vit) {
        const rVit = vit.getBoundingClientRect();
        if (rVit.width > 0 && rVit.height > 0) return rVit;
      }
    }
    return null;
  }

  function lanzarTransicionHaciaRanura(anim) {
    if (!anim || typeof document === 'undefined') return;
    const cont = uiEstado.contenedorActivo;
    if (!cont) return;
    const slotEl = cont.querySelector('.mazo-ranura[data-slot-idx="' + anim.slotIdx + '"]');
    if (!slotEl) return;

    const reducido =
      typeof Juego.nucleo.estaEfectosReducidos === 'function' && Juego.nucleo.estaEfectosReducidos();
    if (reducido) return;

    slotEl.classList.remove('mazo-slot-destello');
    void slotEl.offsetWidth;
    slotEl.classList.add('mazo-slot-destello');
    setTimeout(() => slotEl.classList.remove('mazo-slot-destello'), 450);

    if (!anim.srcRect) return;
    const dstRect = slotEl.getBoundingClientRect();
    if (dstRect.width <= 0 || dstRect.height <= 0) return;

    const ghost = document.createElement('canvas');
    ghost.className = 'mazo-carta-volando';
    dibujarRetratoPixel(ghost, anim.cartaId, 48, 64);
    ghost.style.left = Math.round(anim.srcRect.left) + 'px';
    ghost.style.top = Math.round(anim.srcRect.top) + 'px';
    ghost.style.width = '48px';
    ghost.style.height = '64px';
    ghost.style.opacity = '1';
    ghost.style.transform = 'translate3d(0, 0, 0) scale(1)';
    document.body.appendChild(ghost);

    const dx = Math.round(dstRect.left + 8 - anim.srcRect.left);
    const dy = Math.round(dstRect.top + 6 - anim.srcRect.top);
    const iniciarVuelo = () => {
      ghost.style.transform = 'translate3d(' + dx + 'px, ' + dy + 'px, 0) scale(0.85)';
      ghost.style.opacity = '0.2';
    };

    if (typeof requestAnimationFrame === 'function') {
      requestAnimationFrame(() => requestAnimationFrame(iniciarVuelo));
    } else {
      setTimeout(iniciarVuelo, 16);
    }
    setTimeout(() => {
      if (ghost.parentNode) ghost.parentNode.removeChild(ghost);
    }, 300);
  }

  function asegurarCartaEnfocada(rosterFiltrado, todas) {
    const lista = rosterFiltrado.length > 0 ? rosterFiltrado : todas;
    if (lista.length === 0) {
      uiEstado.enfocadaId = null;
      return null;
    }
    const ya = lista.find((c) => c.id === uiEstado.enfocadaId);
    if (ya) return ya;
    uiEstado.enfocadaId = lista[0].id;
    return lista[0];
  }

  function intentarAnadirCarta(cartaId, origenEl) {
    const idObj = cartaId || uiEstado.enfocadaId;
    if (!idObj) return false;
    const bloqueo = obtenerMotivoBloqueo(idObj);
    if (bloqueo.bloqueado) {
      uiEstado.mensajeValidacion = bloqueo.motivo;
      if (uiEstado.contenedorActivo) renderizarArmadoMazoEn(uiEstado.contenedorActivo);
      return false;
    }

    const slotDestinoIdx = (Juego.estado && Array.isArray(Juego.estado.mazo)) ? Juego.estado.mazo.length : 0;
    const reducido =
      typeof Juego.nucleo.estaEfectosReducidos === 'function' && Juego.nucleo.estaEfectosReducidos();
    uiEstado.animPendiente = reducido
      ? null
      : {
          cartaId: idObj,
          slotIdx: slotDestinoIdx,
          srcRect: calcularRectOrigen(idObj, origenEl)
        };

    uiEstado.confirmandoLimpiar = false;
    uiEstado.mensajeValidacion = '';
    uiEstado.renderEnCurso = false;

    const ok = Juego.nucleo.agregarCartaAMazo(idObj);
    if (!ok) {
      uiEstado.animPendiente = null;
      return false;
    }

    sincronizarRespaldoValidoSiAplica();
    refrescarBarraSecciones();

    if (!uiEstado.renderEnCurso && uiEstado.contenedorActivo) {
      renderizarArmadoMazoEn(uiEstado.contenedorActivo);
    }
    return true;
  }

  function quitarCarta(cartaId) {
    if (!cartaId) return false;
    sincronizarRespaldoValidoSiAplica();
    uiEstado.confirmandoLimpiar = false;
    uiEstado.mensajeValidacion = '';
    uiEstado.renderEnCurso = false;

    const ok = Juego.nucleo.quitarCartaDeMazo(cartaId);
    if (!ok) return false;

    refrescarBarraSecciones();
    if (!uiEstado.renderEnCurso && uiEstado.contenedorActivo) {
      renderizarArmadoMazoEn(uiEstado.contenedorActivo);
    }
    return true;
  }

  function limpiarMazo() {
    if (!Juego.estado) return false;
    sincronizarRespaldoValidoSiAplica();
    Juego.estado.mazo = [];
    uiEstado.confirmandoLimpiar = false;
    uiEstado.mensajeValidacion = 'Mazo vaciado. Elige nuevas cartas del elenco.';
    if (Juego.nucleo && typeof Juego.nucleo.guardarProgreso === 'function') {
      Juego.nucleo.guardarProgreso();
    }
    refrescarBarraSecciones();
    if (typeof Juego.ui.actualizarInventarioUI === 'function') {
      Juego.ui.actualizarInventarioUI();
    } else if (uiEstado.contenedorActivo) {
      renderizarArmadoMazoEn(uiEstado.contenedorActivo);
    }
    return true;
  }

  function restaurarUltimoValido() {
    if (!Juego.estado || !Array.isArray(uiEstado.ultimoMazoValido)) return false;
    const max = obtenerMaxMazo();
    const obtenidas = new Set(Juego.estado.cartasObtenidas || []);
    const validado = uiEstado.ultimoMazoValido.filter((id) => obtenidas.has(id));
    if (validado.length !== max) return false;

    Juego.estado.mazo = validado.slice();
    uiEstado.confirmandoLimpiar = false;
    uiEstado.mensajeValidacion = 'Último mazo válido restaurado (' + max + '/' + max + ').';
    if (Juego.nucleo && typeof Juego.nucleo.guardarProgreso === 'function') {
      Juego.nucleo.guardarProgreso();
    }
    refrescarBarraSecciones();
    if (typeof Juego.ui.actualizarInventarioUI === 'function') {
      Juego.ui.actualizarInventarioUI();
    } else if (uiEstado.contenedorActivo) {
      renderizarArmadoMazoEn(uiEstado.contenedorActivo);
    }
    return true;
  }

  function construirVitrinaContenido(colVitrina, carta) {
    colVitrina.replaceChildren();

    const cab = document.createElement('div');
    cab.className = 'mazo-col-cab';
    const tit = document.createElement('span');
    tit.className = 'mazo-col-titulo';
    tit.appendChild(crearIconoUI('diana', 14, '#fde047'));
    const spTit = document.createElement('span');
    spTit.textContent = 'Vitrina del Luchador';
    tit.appendChild(spTit);
    cab.appendChild(tit);

    if (carta) {
      const statsCab = obtenerStats(carta);
      const nv = document.createElement('span');
      nv.className = 'etiqueta-rareza';
      nv.textContent = 'Nv.' + statsCab.nivel;
      cab.appendChild(nv);
    }
    colVitrina.appendChild(cab);

    if (!carta) {
      colVitrina.style.setProperty('--mazo-elem-color', '#475569');
      const stage = document.createElement('div');
      stage.className = 'mazo-vitrina-escenario';
      const cv = document.createElement('canvas');
      cv.className = 'mazo-vitrina-canvas';
      dibujarRetratoPixel(cv, null, 144, 192);
      stage.appendChild(cv);
      colVitrina.appendChild(stage);

      const vac = document.createElement('p');
      vac.className = 'inventario-vacio';
      vac.textContent = 'Recoge cartas o cambia los filtros para previsualizar un luchador.';
      colVitrina.appendChild(vac);
      return;
    }

    const elems = obtenerElementosCarta(carta);
    const elemPr = elems[0];
    const elInfoPr = elemPr && Juego.datos && Juego.datos.ELEMENTOS_POR_ID && Juego.datos.ELEMENTOS_POR_ID[elemPr];
    const colorElem = (elInfoPr && elInfoPr.color) || '#facc15';
    colVitrina.style.setProperty('--mazo-elem-color', colorElem);

    // Escenario protagonista con aura elemental sutil
    const stage = document.createElement('div');
    stage.className = 'mazo-vitrina-escenario';
    const cv = document.createElement('canvas');
    cv.className = 'mazo-vitrina-canvas';
    cv.setAttribute('aria-label', 'Ilustración de ' + carta.nombre);
    dibujarRetratoPixel(cv, carta.id, 144, 192);
    const pedestal = document.createElement('div');
    pedestal.className = 'mazo-vitrina-pedestal';
    stage.appendChild(cv);
    stage.appendChild(pedestal);
    colVitrina.appendChild(stage);

    // Ficha limpia de características principales (sin historia ni notas extendidas por defecto)
    const ficha = document.createElement('div');
    ficha.className = 'mazo-vitrina-ficha';

    const cabFicha = document.createElement('div');
    cabFicha.className = 'mazo-vitrina-cab';

    const nom = document.createElement('h3');
    nom.className = 'mazo-vitrina-nombre';
    nom.textContent = carta.nombre;
    cabFicha.appendChild(nom);

    const metas = document.createElement('div');
    metas.className = 'mazo-vitrina-meta';

    const bRar = document.createElement('span');
    bRar.className = 'etiqueta-rareza rareza-' + (carta.rareza || 'comun');
    bRar.textContent = carta.rareza || 'comun';
    metas.appendChild(bRar);

    for (const eId of elems) {
      const defE = Juego.datos && Juego.datos.ELEMENTOS_POR_ID && Juego.datos.ELEMENTOS_POR_ID[eId];
      const bEl = document.createElement('span');
      bEl.className = 'etiqueta-rareza elemento-badge ico-pixel-wrap';
      if (defE && defE.color) {
        bEl.style.borderColor = defE.color;
        bEl.style.color = defE.color;
      }
      bEl.appendChild(crearIconoElemento(eId, 12));
      const spEl = document.createElement('span');
      spEl.textContent = defE ? defE.nombre : eId;
      bEl.appendChild(spEl);
      metas.appendChild(bEl);
    }

    cabFicha.appendChild(metas);
    ficha.appendChild(cabFicha);

    const stats = obtenerStats(carta);
    const gridStats = document.createElement('div');
    gridStats.className = 'mazo-vitrina-stats';
    const pares = [
      ['Coste', stats.costo !== undefined ? stats.costo : carta.costo || 1],
      ['ATQ', stats.ataque],
      ['DEF', stats.defensa],
      ['VIDA', stats.vida]
    ];
    for (const [etiq, val] of pares) {
      const cel = document.createElement('div');
      cel.className = 'mazo-stat-celda';
      const eSpan = document.createElement('span');
      eSpan.className = 'mazo-stat-etiq';
      eSpan.textContent = etiq;
      const vSpan = document.createElement('span');
      vSpan.className = 'mazo-stat-val';
      vSpan.textContent = String(val);
      cel.appendChild(eSpan);
      cel.appendChild(vSpan);
      gridStats.appendChild(cel);
    }
    ficha.appendChild(gridStats);

    const habBox = document.createElement('div');
    habBox.className = 'mazo-vitrina-habilidad';
    const hab = stats.habilidad || carta.habilidad;
    if (hab && hab.nombre) {
      const st = document.createElement('strong');
      st.textContent = hab.nombre + ': ';
      habBox.appendChild(st);
      const spHab = document.createElement('span');
      spHab.textContent = hab.resumen || hab.descripcion || hab.tipo || 'Efecto especial en duelo.';
      habBox.appendChild(spHab);
    } else {
      habBox.textContent = 'Efecto principal: ataque elemental directo.';
    }
    ficha.appendChild(habBox);

    // Acciones principales
    const acc = document.createElement('div');
    acc.className = 'mazo-vitrina-acciones';

    const bloqueo = obtenerMotivoBloqueo(carta.id);
    const btnAnadir = document.createElement('button');
    btnAnadir.type = 'button';
    btnAnadir.className = 'btn-primario mazo-btn-anadir ico-pixel-wrap';
    btnAnadir.appendChild(crearIconoUI('mazo', 14));
    const spAdd = document.createElement('span');
    spAdd.textContent = 'Añadir al mazo';
    btnAnadir.appendChild(spAdd);
    btnAnadir.disabled = bloqueo.bloqueado;
    if (!bloqueo.bloqueado) {
      btnAnadir.addEventListener('click', () => intentarAnadirCarta(carta.id, cv));
    }
    acc.appendChild(btnAnadir);

    const enMazo = (Juego.estado && Array.isArray(Juego.estado.mazo)) && Juego.estado.mazo.includes(carta.id);
    if (enMazo) {
      const btnQuitar = document.createElement('button');
      btnQuitar.type = 'button';
      btnQuitar.className = 'btn-secundario mazo-btn-quitar';
      btnQuitar.textContent = 'Quitar del mazo';
      btnQuitar.addEventListener('click', () => quitarCarta(carta.id));
      acc.appendChild(btnQuitar);
    }

    const btnDet = document.createElement('button');
    btnDet.type = 'button';
    btnDet.className = 'btn-secundario mazo-btn-detalle' + (uiEstado.detalleAbierto ? ' activa-filtro' : '');
    btnDet.textContent = uiEstado.detalleAbierto ? 'Ocultar detalle' : 'Ver detalle';
    btnDet.addEventListener('click', () => {
      uiEstado.detalleAbierto = !uiEstado.detalleAbierto;
      construirVitrinaContenido(colVitrina, carta);
    });
    acc.appendChild(btnDet);

    if (bloqueo.bloqueado) {
      const mot = document.createElement('div');
      mot.className = 'mazo-motivo-bloqueo';
      mot.textContent = bloqueo.motivo;
      acc.appendChild(mot);
    }

    ficha.appendChild(acc);

    if (uiEstado.detalleAbierto) {
      const det = document.createElement('div');
      det.className = 'mazo-detalle-extendido';
      const xpTxt =
        stats.nivel >= (Juego.balance && Juego.balance.NIVEL_MAX_CARTA ? Juego.balance.NIVEL_MAX_CARTA : 10)
          ? 'Nivel MÁX'
          : 'XP: ' + (carta.xp || 0) + ' / ' + (Juego.duelo && Juego.duelo.calcularXpNecesaria ? Juego.duelo.calcularXpNecesaria(stats.nivel) : 50);
      const pMeta = document.createElement('div');
      pMeta.className = 'tarjeta-meta';
      pMeta.textContent = (carta.cultura || 'Mito') + ' · ' + (carta.origen || 'mito') + ' · ' + xpTxt;
      const pHist = document.createElement('p');
      pHist.style.margin = '4px 0 0';
      pHist.textContent = carta.historia || carta.descripcion || 'Figura mítica disponible para tu equipo de duelo.';
      det.appendChild(pMeta);
      det.appendChild(pHist);

      if (typeof Juego.ui.abrirDetalleCarta === 'function' && document.getElementById('modal-detalle-carta')) {
        const btnModal = document.createElement('button');
        btnModal.type = 'button';
        btnModal.className = 'btn-secundario';
        btnModal.style.marginTop = '6px';
        btnModal.textContent = 'Abrir ficha completa';
        btnModal.addEventListener('click', () => Juego.ui.abrirDetalleCarta(carta, true));
        det.appendChild(btnModal);
      }
      ficha.appendChild(det);
    }

    colVitrina.appendChild(ficha);
  }

  function actualizarCursorRosterYVitrina(cont, nuevoId) {
    if (!cont || !nuevoId) return;
    uiEstado.enfocadaId = nuevoId;
    uiEstado.detalleAbierto = false;

    const botones = cont.querySelectorAll('.mazo-roster-item');
    botones.forEach((btn) => {
      const esAct = btn.dataset.cartaId === nuevoId;
      btn.classList.toggle('enfocada', esAct);
      btn.setAttribute('aria-selected', esAct ? 'true' : 'false');
      btn.tabIndex = esAct ? 0 : -1;
      const curPrev = btn.querySelector('.mazo-cursor-arcade');
      if (esAct && !curPrev) {
        btn.appendChild(crearCursorArcade());
      } else if (!esAct && curPrev && curPrev.parentNode) {
        curPrev.parentNode.removeChild(curPrev);
      }
      if (esAct && typeof btn.scrollIntoView === 'function') {
        btn.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      }
    });

    const colVitrina = cont.querySelector('.mazo-col-vitrina');
    const carta = obtenerCartaConNivel(nuevoId);
    if (colVitrina) {
      construirVitrinaContenido(colVitrina, carta);
    }
  }

  function crearCursorArcade() {
    const cur = document.createElement('span');
    cur.className = 'mazo-cursor-arcade';
    cur.setAttribute('aria-hidden', 'true');
    for (const pos of ['tl', 'tr', 'bl', 'br']) {
      const esq = document.createElement('span');
      esq.className = 'mazo-cursor-esquina ' + pos;
      cur.appendChild(esq);
    }
    return cur;
  }

  function enfocarCarta(cartaId) {
    if (!cartaId) return false;
    if (uiEstado.contenedorActivo) {
      actualizarCursorRosterYVitrina(uiEstado.contenedorActivo, cartaId);
      return true;
    }
    uiEstado.enfocadaId = cartaId;
    return true;
  }

  function construirColumnaRoster(colRoster, todas, filtradas, mazoActual) {
    const cab = document.createElement('div');
    cab.className = 'mazo-col-cab';
    const tit = document.createElement('span');
    tit.className = 'mazo-col-titulo';
    tit.appendChild(crearIconoUI('coleccion', 14, '#93c5fd'));
    const spTit = document.createElement('span');
    spTit.textContent = 'Elenco (' + filtradas.length + '/' + todas.length + ')';
    tit.appendChild(spTit);
    cab.appendChild(tit);
    colRoster.appendChild(cab);

    // Filtros rápidos por elemento y rareza
    const grp = document.createElement('div');
    grp.className = 'mazo-filtros-grupo';

    const elemsPresentes = new Set();
    for (const c of todas) {
      for (const eId of obtenerElementosCarta(c)) elemsPresentes.add(eId);
    }
    const filaEl = document.createElement('div');
    filaEl.className = 'mazo-filtros-fila';
    const btnElTodos = document.createElement('button');
    btnElTodos.type = 'button';
    btnElTodos.className = 'mazo-filtro-chip' + (uiEstado.filtroElemento === 'todos' ? ' activo' : '');
    btnElTodos.textContent = 'Todos';
    btnElTodos.addEventListener('click', () => {
      uiEstado.filtroElemento = 'todos';
      if (uiEstado.contenedorActivo) renderizarArmadoMazoEn(uiEstado.contenedorActivo);
    });
    filaEl.appendChild(btnElTodos);

    for (const elDef of Juego.datos.ELEMENTOS || []) {
      if (!elemsPresentes.has(elDef.id) && uiEstado.filtroElemento !== elDef.id) continue;
      const bEl = document.createElement('button');
      bEl.type = 'button';
      bEl.className = 'mazo-filtro-chip' + (uiEstado.filtroElemento === elDef.id ? ' activo' : '');
      bEl.title = elDef.nombre;
      bEl.setAttribute('aria-label', 'Filtrar por ' + elDef.nombre);
      bEl.appendChild(crearIconoElemento(elDef.id, 12));
      bEl.addEventListener('click', () => {
        uiEstado.filtroElemento = uiEstado.filtroElemento === elDef.id ? 'todos' : elDef.id;
        if (uiEstado.contenedorActivo) renderizarArmadoMazoEn(uiEstado.contenedorActivo);
      });
      filaEl.appendChild(bEl);
    }
    grp.appendChild(filaEl);

    const filaRar = document.createElement('div');
    filaRar.className = 'mazo-filtros-fila';
    for (const [rKey, rLbl] of [['todas', 'Todas'], ['comun', 'Común'], ['rara', 'Rara'], ['epica', 'Épica']]) {
      const bR = document.createElement('button');
      bR.type = 'button';
      bR.className = 'mazo-filtro-chip' + (uiEstado.filtroRareza === rKey ? ' activo' : '');
      bR.textContent = rLbl;
      bR.addEventListener('click', () => {
        uiEstado.filtroRareza = rKey;
        if (uiEstado.contenedorActivo) renderizarArmadoMazoEn(uiEstado.contenedorActivo);
      });
      filaRar.appendChild(bR);
    }
    grp.appendChild(filaRar);
    colRoster.appendChild(grp);

    if (filtradas.length === 0) {
      const vac = document.createElement('p');
      vac.className = 'inventario-vacio';
      vac.textContent =
        todas.length === 0
          ? 'Aún no has recogido cartas en el mapa.'
          : 'Ninguna carta coincide con el filtro actual.';
      colRoster.appendChild(vac);
      return;
    }

    const grid = document.createElement('div');
    grid.className = 'mazo-roster-grid';
    grid.setAttribute('role', 'listbox');
    grid.setAttribute('aria-label', 'Elenco de cartas disponibles');

    for (const carta of filtradas) {
      const idxMazo = mazoActual.indexOf(carta.id);
      const equipada = idxMazo !== -1;
      const enfocada = uiEstado.enfocadaId === carta.id;
      const elems = obtenerElementosCarta(carta);

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.setAttribute('role', 'option');
      btn.dataset.cartaId = carta.id;
      btn.className =
        'mazo-roster-item marco-pixel-tarjeta rareza-' +
        (carta.rareza || 'comun') +
        (equipada ? ' equipada' : '') +
        (enfocada ? ' enfocada' : '');
      btn.setAttribute('aria-selected', enfocada ? 'true' : 'false');
      btn.setAttribute('aria-label', carta.nombre + (equipada ? ' (En mazo #' + (idxMazo + 1) + ')' : ''));
      btn.tabIndex = enfocada ? 0 : -1;

      if (elems[0]) {
        const tagEl = document.createElement('span');
        tagEl.className = 'mazo-roster-elem-tag';
        tagEl.appendChild(crearIconoElemento(elems[0], 11));
        btn.appendChild(tagEl);
      }

      if (equipada) {
        const tagEq = document.createElement('span');
        tagEq.className = 'mazo-roster-equip-tag';
        tagEq.textContent = '#' + (idxMazo + 1);
        btn.appendChild(tagEq);
      }

      const cv = document.createElement('canvas');
      cv.className = 'mazo-roster-canvas';
      dibujarRetratoPixel(cv, carta.id, 48, 64);
      btn.appendChild(cv);

      const nom = document.createElement('span');
      nom.className = 'mazo-roster-nombre';
      nom.textContent = carta.nombre;
      btn.appendChild(nom);

      if (enfocada) {
        btn.appendChild(crearCursorArcade());
      }

      btn.addEventListener('click', () => {
        if (uiEstado.contenedorActivo) {
          actualizarCursorRosterYVitrina(uiEstado.contenedorActivo, carta.id);
        }
      });

      btn.addEventListener('dblclick', () => {
        if (uiEstado.contenedorActivo) {
          actualizarCursorRosterYVitrina(uiEstado.contenedorActivo, carta.id);
        }
        intentarAnadirCarta(carta.id, btn);
      });

      grid.appendChild(btn);
    }

    colRoster.appendChild(grid);

    const ayuda = document.createElement('div');
    ayuda.className = 'mazo-roster-ayuda';
    ayuda.textContent = 'Flechas/WASD: mover · Enter o doble clic: añadir · Supr: quitar';
    colRoster.appendChild(ayuda);
  }

  function construirColumnaActivo(colActivo) {
    const val = validarMazoActual();
    const mazo = (Juego.estado && Array.isArray(Juego.estado.mazo)) ? Juego.estado.mazo : [];

    const cab = document.createElement('div');
    cab.className = 'mazo-col-cab';
    const tit = document.createElement('span');
    tit.className = 'mazo-col-titulo';
    tit.appendChild(crearIconoUI('mazo', 14, '#86efac'));
    const spTit = document.createElement('span');
    spTit.textContent = 'Mazo Activo';
    tit.appendChild(spTit);

    const contador = document.createElement('span');
    contador.className = 'mazo-contador-badge';
    contador.textContent = val.cantidad + ' / ' + val.max;

    cab.appendChild(tit);
    cab.appendChild(contador);
    colActivo.appendChild(cab);

    const estadoBox = document.createElement('div');
    estadoBox.className = 'mazo-estado-legal ' + (val.valido ? 'valido' : 'incompleto');
    estadoBox.textContent = uiEstado.mensajeValidacion || val.mensaje;
    colActivo.appendChild(estadoBox);

    // Distribución elemental con iconos pixel art
    const conteoElems = new Map();
    for (const cId of mazo) {
      const c = obtenerCartaConNivel(cId);
      if (!c) continue;
      for (const eId of obtenerElementosCarta(c)) {
        conteoElems.set(eId, (conteoElems.get(eId) || 0) + 1);
      }
    }
    const distBar = document.createElement('div');
    distBar.className = 'mazo-dist-elementos';
    if (conteoElems.size === 0) {
      const emptyDist = document.createElement('span');
      emptyDist.className = 'tarjeta-meta';
      emptyDist.textContent = 'Distribución elemental: sin cartas aún';
      distBar.appendChild(emptyDist);
    } else {
      for (const [eId, cnt] of conteoElems.entries()) {
        const chip = document.createElement('span');
        chip.className = 'mazo-dist-chip';
        chip.appendChild(crearIconoElemento(eId, 12));
        const sp = document.createElement('span');
        const elDef = Juego.datos && Juego.datos.ELEMENTOS_POR_ID && Juego.datos.ELEMENTOS_POR_ID[eId];
        sp.textContent = ((elDef && elDef.sigla) || eId) + ' x' + cnt;
        chip.appendChild(sp);
        distBar.appendChild(chip);
      }
    }
    colActivo.appendChild(distBar);

    // Ranuras visibles del mazo (ocupadas y vacías)
    const listaSlots = document.createElement('div');
    listaSlots.className = 'mazo-ranuras-lista';
    for (let i = 0; i < val.max; i++) {
      const cId = mazo[i] || null;
      const carta = cId ? obtenerCartaConNivel(cId) : null;

      const slot = document.createElement('div');
      slot.dataset.slotIdx = String(i);
      if (carta) {
        slot.dataset.cartaId = carta.id;
        slot.className = 'mazo-ranura marco-pixel-tarjeta ocupada rareza-' + (carta.rareza || 'comun');
        slot.title = 'Clic para quitar ' + carta.nombre + ' del mazo';

        const cv = document.createElement('canvas');
        cv.className = 'mazo-ranura-canvas';
        dibujarRetratoPixel(cv, carta.id, 42, 56);
        slot.appendChild(cv);

        const info = document.createElement('div');
        info.className = 'mazo-ranura-info';
        const nom = document.createElement('div');
        nom.className = 'mazo-ranura-nombre';
        nom.textContent = (i + 1) + '. ' + carta.nombre;

        const meta = document.createElement('div');
        meta.className = 'mazo-ranura-meta';
        for (const eId of obtenerElementosCarta(carta)) {
          meta.appendChild(crearIconoElemento(eId, 11));
        }
        const st = obtenerStats(carta);
        const spSt = document.createElement('span');
        spSt.textContent = 'C' + (st.costo !== undefined ? st.costo : 1) + ' · A' + st.ataque + ' · D' + st.defensa;
        meta.appendChild(spSt);

        info.appendChild(nom);
        info.appendChild(meta);
        slot.appendChild(info);

        const btnQ = document.createElement('button');
        btnQ.type = 'button';
        btnQ.className = 'btn-secundario mazo-ranura-quitar';
        btnQ.setAttribute('aria-label', 'Quitar ' + carta.nombre);
        btnQ.textContent = 'Quitar';
        btnQ.addEventListener('click', (e) => {
          e.stopPropagation();
          quitarCarta(carta.id);
        });
        slot.appendChild(btnQ);

        slot.addEventListener('click', () => {
          quitarCarta(carta.id);
        });
      } else {
        slot.className = 'mazo-ranura marco-pixel-tarjeta vacia';
        const cvVac = document.createElement('canvas');
        cvVac.className = 'mazo-ranura-canvas';
        dibujarRetratoPixel(cvVac, null, 42, 56);
        slot.appendChild(cvVac);

        const infoVac = document.createElement('div');
        infoVac.className = 'mazo-ranura-info';
        const nomVac = document.createElement('div');
        nomVac.className = 'mazo-ranura-nombre';
        nomVac.textContent = 'Ranura ' + (i + 1) + ' · Libre';
        const metaVac = document.createElement('div');
        metaVac.className = 'mazo-ranura-meta';
        metaVac.textContent = 'Listo para recibir una carta';
        infoVac.appendChild(nomVac);
        infoVac.appendChild(metaVac);
        slot.appendChild(infoVac);
      }

      listaSlots.appendChild(slot);
    }
    colActivo.appendChild(listaSlots);

    if (uiEstado.confirmandoLimpiar) {
      const confBox = document.createElement('div');
      confBox.className = 'mazo-confirmacion-limpiar';
      const txtC = document.createElement('span');
      txtC.textContent = '¿Vaciar las ' + mazo.length + ' cartas del mazo?';
      const accC = document.createElement('div');
      accC.className = 'mazo-filtros-fila';

      const btnSi = document.createElement('button');
      btnSi.type = 'button';
      btnSi.className = 'btn-primario mazo-btn-confirmar-limpiar';
      btnSi.textContent = 'Sí, limpiar';
      btnSi.addEventListener('click', limpiarMazo);

      const btnNo = document.createElement('button');
      btnNo.type = 'button';
      btnNo.className = 'btn-secundario mazo-btn-cancelar-limpiar';
      btnNo.textContent = 'Cancelar';
      btnNo.addEventListener('click', () => {
        uiEstado.confirmandoLimpiar = false;
        if (uiEstado.contenedorActivo) renderizarArmadoMazoEn(uiEstado.contenedorActivo);
      });

      accC.appendChild(btnSi);
      accC.appendChild(btnNo);
      confBox.appendChild(txtC);
      confBox.appendChild(accC);
      colActivo.appendChild(confBox);
    }

    // Acciones rápidas del panel derecho
    const accRap = document.createElement('div');
    accRap.className = 'mazo-acciones-rapidas';

    const btnValidar = document.createElement('button');
    btnValidar.type = 'button';
    btnValidar.className = 'btn-secundario mazo-btn-validar';
    btnValidar.textContent = 'Validar estado';
    btnValidar.addEventListener('click', () => {
      uiEstado.mensajeValidacion = validarMazoActual().mensaje;
      if (uiEstado.contenedorActivo) renderizarArmadoMazoEn(uiEstado.contenedorActivo);
    });

    const btnLimpiar = document.createElement('button');
    btnLimpiar.type = 'button';
    btnLimpiar.className = 'btn-secundario mazo-btn-limpiar';
    btnLimpiar.textContent = 'Limpiar mazo';
    btnLimpiar.disabled = mazo.length === 0;
    btnLimpiar.addEventListener('click', () => {
      uiEstado.confirmandoLimpiar = true;
      if (uiEstado.contenedorActivo) renderizarArmadoMazoEn(uiEstado.contenedorActivo);
    });

    const btnRestaurar = document.createElement('button');
    btnRestaurar.type = 'button';
    btnRestaurar.className = 'btn-secundario mazo-btn-restaurar';
    btnRestaurar.textContent = 'Restaurar válido';
    btnRestaurar.style.gridColumn = '1 / -1';
    const puedeRestaurar =
      Array.isArray(uiEstado.ultimoMazoValido) &&
      uiEstado.ultimoMazoValido.length === val.max &&
      JSON.stringify(uiEstado.ultimoMazoValido) !== JSON.stringify(mazo);
    btnRestaurar.disabled = !puedeRestaurar;
    btnRestaurar.addEventListener('click', restaurarUltimoValido);

    const btnDuelo = document.createElement('button');
    btnDuelo.type = 'button';
    btnDuelo.className = 'btn-primario mazo-btn-duelo';
    btnDuelo.textContent = val.valido ? 'Iniciar duelo con este mazo' : 'Completa ' + val.max + ' cartas para duelo';
    btnDuelo.disabled = !val.valido;
    btnDuelo.addEventListener('click', () => {
      if (Juego.ui && Juego.ui.secciones && typeof Juego.ui.secciones.cerrar === 'function') {
        Juego.ui.secciones.cerrar();
      }
      if (Juego.duelo && typeof Juego.duelo.iniciarDuelo === 'function' && Juego.datos && Juego.datos.ENEMIGO_PRUEBA) {
        Juego.duelo.iniciarDuelo(Juego.datos.ENEMIGO_PRUEBA);
      }
    });

    accRap.appendChild(btnValidar);
    accRap.appendChild(btnLimpiar);
    accRap.appendChild(btnRestaurar);
    accRap.appendChild(btnDuelo);
    colActivo.appendChild(accRap);
  }

  function renderizarArmadoMazoEn(cont) {
    if (typeof document === 'undefined' || !cont) return;
    uiEstado.renderEnCurso = true;
    uiEstado.contenedorActivo = cont;
    sincronizarRespaldoValidoSiAplica();

    const todas = obtenerCartasDesbloqueadas();
    const filtradas = filtrarCartasRoster(todas);
    const enfocada = asegurarCartaEnfocada(filtradas, todas);
    const mazoActual = (Juego.estado && Array.isArray(Juego.estado.mazo)) ? Juego.estado.mazo : [];

    cont.replaceChildren();
    const raiz = document.createElement('div');
    raiz.className = 'mazo-arcade-raiz';

    // Selector rápido móvil (mantiene siempre visible la vitrina central)
    const mobTabs = document.createElement('div');
    mobTabs.className = 'mazo-mobile-tabs';
    const bTabRoster = document.createElement('button');
    bTabRoster.type = 'button';
    bTabRoster.className = 'btn-secundario' + (uiEstado.tabMovil === 'roster' ? ' activa-filtro' : '');
    bTabRoster.textContent = 'Elenco (' + filtradas.length + ')';
    bTabRoster.addEventListener('click', () => {
      uiEstado.tabMovil = 'roster';
      layout.setAttribute('data-tab-movil', 'roster');
      bTabRoster.classList.add('activa-filtro');
      bTabActivo.classList.remove('activa-filtro');
    });

    const bTabActivo = document.createElement('button');
    bTabActivo.type = 'button';
    bTabActivo.className = 'btn-secundario' + (uiEstado.tabMovil === 'activo' ? ' activa-filtro' : '');
    bTabActivo.textContent = 'Mazo activo (' + mazoActual.length + '/' + obtenerMaxMazo() + ')';
    bTabActivo.addEventListener('click', () => {
      uiEstado.tabMovil = 'activo';
      layout.setAttribute('data-tab-movil', 'activo');
      bTabActivo.classList.add('activa-filtro');
      bTabRoster.classList.remove('activa-filtro');
    });
    mobTabs.appendChild(bTabRoster);
    mobTabs.appendChild(bTabActivo);
    raiz.appendChild(mobTabs);

    const layout = document.createElement('div');
    layout.className = 'mazo-arcade-layout';
    layout.setAttribute('data-tab-movil', uiEstado.tabMovil);

    const colRoster = document.createElement('section');
    colRoster.className = 'mazo-col-roster marco-pixel';
    colRoster.setAttribute('aria-label', 'Elenco de cartas');
    construirColumnaRoster(colRoster, todas, filtradas, mazoActual);

    const colVitrina = document.createElement('section');
    colVitrina.className = 'mazo-col-vitrina marco-pixel-oro';
    colVitrina.setAttribute('aria-label', 'Vitrina del personaje');
    construirVitrinaContenido(colVitrina, enfocada);

    const colActivo = document.createElement('section');
    colActivo.className = 'mazo-col-activo marco-pixel';
    colActivo.setAttribute('aria-label', 'Mazo activo');
    construirColumnaActivo(colActivo);

    layout.appendChild(colRoster);
    layout.appendChild(colVitrina);
    layout.appendChild(colActivo);
    raiz.appendChild(layout);
    cont.appendChild(raiz);

    if (uiEstado.animPendiente) {
      const anim = uiEstado.animPendiente;
      uiEstado.animPendiente = null;
      lanzarTransicionHaciaRanura(anim);
    }
  }

  function calcularColumnasGrid(grid) {
    const hijos = Array.from(grid.children);
    if (hijos.length <= 1) return 1;
    const top0 = hijos[0].offsetTop;
    let cols = 0;
    for (const h of hijos) {
      if (h.offsetTop === top0) cols++;
      else break;
    }
    if (cols >= 1 && hijos[1].offsetTop !== top0) return 1;
    if (cols > 1) return cols;
    const ancho = grid.clientWidth || 260;
    return Math.max(1, Math.floor(ancho / 73));
  }

  function manejarTecladoMazo(evento) {
    if (!Juego.ui || !Juego.ui.secciones || Juego.ui.secciones.activa() !== 'mazo') return;
    if (evento.ctrlKey || evento.altKey || evento.metaKey) return;
    const modalDet = typeof document !== 'undefined' ? document.getElementById('modal-detalle-carta') : null;
    if (modalDet && !modalDet.classList.contains('oculto')) return;

    const tag = evento.target && evento.target.tagName ? evento.target.tagName.toUpperCase() : '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

    const cont = uiEstado.contenedorActivo;
    if (!cont) return;

    const items = Array.from(cont.querySelectorAll('.mazo-roster-item'));
    const key = evento.key || '';
    const low = key.toLowerCase();

    if (low === 'arrowright' || low === 'd' || low === 'arrowleft' || low === 'a' || low === 'arrowdown' || low === 's' || low === 'arrowup' || low === 'w') {
      if (items.length === 0) return;
      evento.preventDefault();
      const idxAct = Math.max(0, items.findIndex((it) => it.dataset.cartaId === uiEstado.enfocadaId));
      const grid = cont.querySelector('.mazo-roster-grid');
      const cols = grid ? calcularColumnasGrid(grid) : 3;
      let nuevo = idxAct;
      if (low === 'arrowright' || low === 'd') nuevo = (idxAct + 1) % items.length;
      else if (low === 'arrowleft' || low === 'a') nuevo = (idxAct - 1 + items.length) % items.length;
      else if (low === 'arrowdown' || low === 's') nuevo = Math.min(items.length - 1, idxAct + cols);
      else if (low === 'arrowup' || low === 'w') nuevo = Math.max(0, idxAct - cols);

      const targetId = items[nuevo] && items[nuevo].dataset.cartaId;
      if (targetId) {
        actualizarCursorRosterYVitrina(cont, targetId);
      }
      return;
    }

    if (key === 'Enter') {
      if (evento.target && evento.target.tagName === 'BUTTON' && !evento.target.classList.contains('mazo-roster-item')) {
        return;
      }
      if (uiEstado.enfocadaId) {
        evento.preventDefault();
        intentarAnadirCarta(uiEstado.enfocadaId, null);
      }
      return;
    }

    if (key === 'Backspace' || key === 'Delete') {
      if (uiEstado.enfocadaId && Juego.estado && Array.isArray(Juego.estado.mazo) && Juego.estado.mazo.includes(uiEstado.enfocadaId)) {
        evento.preventDefault();
        quitarCarta(uiEstado.enfocadaId);
      }
    }
  }

  function vincularTeclado() {
    if (uiEstado.tecladoVinculado || typeof window === 'undefined') return;
    window.addEventListener('keydown', manejarTecladoMazo);
    uiEstado.tecladoVinculado = true;
  }

  function desvincularTeclado() {
    if (!uiEstado.tecladoVinculado || typeof window === 'undefined') return;
    window.removeEventListener('keydown', manejarTecladoMazo);
    uiEstado.tecladoVinculado = false;
  }

  function actualizarArmadoMazoUI() {
    const cuerpo = typeof document !== 'undefined' ? document.getElementById('panel-seccion-cuerpo') : null;
    if (
      cuerpo &&
      Juego.ui &&
      Juego.ui.secciones &&
      typeof Juego.ui.secciones.activa === 'function' &&
      Juego.ui.secciones.activa() === 'mazo'
    ) {
      renderizarArmadoMazoEn(cuerpo);
    } else if (uiEstado.contenedorActivo && uiEstado.contenedorActivo.isConnected) {
      renderizarArmadoMazoEn(uiEstado.contenedorActivo);
    }
  }

  function registrarSeccionMazo() {
    if (!Juego.ui || !Juego.ui.secciones || typeof Juego.ui.secciones.registrar !== 'function') {
      return false;
    }
    Juego.ui.secciones.registrar({
      id: 'mazo',
      titulo: 'Mazo',
      icono: 'mazo',
      atajo: 'K',
      insignia: () => {
        const tam = obtenerMaxMazo();
        const nov = Boolean(Juego.estado && Juego.estado.novedadesSecciones && Juego.estado.novedadesSecciones.mazo);
        return (
          nov ||
          Boolean(
            Juego.estado &&
              Array.isArray(Juego.estado.cartasObtenidas) &&
              Array.isArray(Juego.estado.mazo) &&
              Juego.estado.cartasObtenidas.length >= tam &&
              Juego.estado.mazo.length < tam
          )
        );
      },
      abrir: function (contenedor) {
        if (Juego.ui.mostrarAyudaContextual) {
          Juego.ui.mostrarAyudaContextual('mazo', 'Mazo: elige tus cartas del elenco con Flechas/WASD y pulsa Enter o Añadir.');
        }
        const marco = typeof document !== 'undefined' ? document.getElementById('panel-seccion-marco') : null;
        if (marco) marco.classList.add('seccion-mazo-panoramica');
        uiEstado.confirmandoLimpiar = false;
        uiEstado.detalleAbierto = false;
        uiEstado.mensajeValidacion = '';
        vincularTeclado();
        renderizarArmadoMazoEn(contenedor);
      },
      cerrar: function () {
        desvincularTeclado();
        const marco = typeof document !== 'undefined' ? document.getElementById('panel-seccion-marco') : null;
        if (marco) marco.classList.remove('seccion-mazo-panoramica');
        uiEstado.confirmandoLimpiar = false;
        uiEstado.animPendiente = null;
        uiEstado.contenedorActivo = null;
        if (typeof document !== 'undefined') {
          document.querySelectorAll('.mazo-carta-volando').forEach((n) => {
            if (n.parentNode) n.parentNode.removeChild(n);
          });
        }
      }
    });
    return true;
  }

  if (!Juego.ui) Juego.ui = {};
  Juego.ui.registrarSeccionMazo = registrarSeccionMazo;
  Juego.ui.renderizarArmadoMazoEn = renderizarArmadoMazoEn;
  Juego.ui.actualizarArmadoMazoUI = actualizarArmadoMazoUI;
  Juego.ui.mazo = {
    renderizar: renderizarArmadoMazoEn,
    enfocarCarta: enfocarCarta,
    intentarAnadirCarta: intentarAnadirCarta,
    quitarCarta: quitarCarta,
    limpiarMazo: limpiarMazo,
    restaurarUltimoValido: restaurarUltimoValido,
    validarMazoActual: validarMazoActual,
    obtenerMotivoBloqueo: obtenerMotivoBloqueo,
    obtenerEstadoUI: () => ({
      filtroElemento: uiEstado.filtroElemento,
      filtroRareza: uiEstado.filtroRareza,
      enfocadaId: uiEstado.enfocadaId,
      ultimoMazoValido: uiEstado.ultimoMazoValido ? uiEstado.ultimoMazoValido.slice() : null
    })
  };

  registrarSeccionMazo();
})();

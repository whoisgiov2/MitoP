// === PANTALLA DE COLECCION DE CARTAS Y MODAL DE DETALLE ===
(function () {
  'use strict';
  const Juego = window.Juego;

  const filtros = {
    cultura: 'todas',
    rareza: 'todas',
    origen: 'todos',
    seleccionadaId: null
  };

  let modalAbierto = false;

  function cerrarDetalleCarta() {
    modalAbierto = false;
    const modal = document.getElementById('modal-detalle-carta');
    if (modal) {
      modal.classList.add('oculto');
      modal.replaceChildren();
    }
  }

  function abrirDetalleCarta(cartaBase, obtenida) {
    const modal = document.getElementById('modal-detalle-carta');
    if (!modal || !cartaBase) return;

    modalAbierto = true;
    modal.classList.remove('oculto');
    modal.replaceChildren();

    const esObtenida = Boolean(obtenida);
    const carta = esObtenida
      ? Juego.mapa.obtenerCartaConNivel(cartaBase.id) || cartaBase
      : cartaBase;
    const stats = Juego.duelo.calcularStatsCarta(carta);
    const esJefe = Juego.ui.esCartaDeJefe(carta.id);

    const caja = document.createElement('div');
    caja.className = 'modal-carta-caja';
    caja.addEventListener('click', (e) => e.stopPropagation());

    const btnCerrar = document.createElement('button');
    btnCerrar.type = 'button';
    btnCerrar.className = 'btn-secundario modal-carta-cerrar';
    btnCerrar.textContent = 'Cerrar (Esc)';
    btnCerrar.addEventListener('click', cerrarDetalleCarta);
    caja.appendChild(btnCerrar);

    const cuerpo = document.createElement('div');
    cuerpo.className = 'modal-carta-cuerpo';

    const colArte = document.createElement('div');
    colArte.className = 'modal-carta-preview';
    let mostrandoReverso = false;

    const renderPreview = () => {
      colArte.replaceChildren();
      const cv = Juego.ui.crearCanvasCarta(carta, 1.4, {
        bloqueada: !esObtenida && !mostrandoReverso,
        reverso: mostrandoReverso
      });
      colArte.appendChild(cv);

      const btnGirar = document.createElement('button');
      btnGirar.type = 'button';
      btnGirar.className = 'btn-secundario';
      btnGirar.textContent = mostrandoReverso ? 'Ver anverso' : 'Ver reverso';
      btnGirar.addEventListener('click', () => {
        mostrandoReverso = !mostrandoReverso;
        renderPreview();
      });
      colArte.appendChild(btnGirar);
    };
    renderPreview();

    const colInfo = document.createElement('div');
    colInfo.className = 'modal-carta-info';

    const titulo = document.createElement('h3');
    titulo.className = 'modal-carta-titulo';
    titulo.textContent = esObtenida ? carta.nombre : 'Carta sin descubrir';

    const badges = document.createElement('div');
    badges.className = 'modal-carta-badges';
    const bCult = document.createElement('span');
    bCult.className = 'etiqueta-rareza';
    bCult.textContent = carta.cultura;
    badges.appendChild(bCult);

    if (esObtenida) {
      const bRar = document.createElement('span');
      bRar.className = 'etiqueta-rareza rareza-' + carta.rareza;
      bRar.textContent = esJefe ? carta.rareza + ' · jefe' : carta.rareza;
      const bOrig = document.createElement('span');
      bOrig.className = 'etiqueta-rareza';
      bOrig.textContent = carta.origen;
      badges.appendChild(bRar);
      badges.appendChild(bOrig);
      const elsDetalle =
        Juego.datos && typeof Juego.datos.obtenerElementosCarta === 'function'
          ? Juego.datos.obtenerElementosCarta(carta)
          : carta.elementos || [];
      for (const eId of elsDetalle) {
        const defE = Juego.datos.ELEMENTOS_POR_ID && Juego.datos.ELEMENTOS_POR_ID[eId];
        const bEl = document.createElement('span');
        bEl.className = 'etiqueta-rareza elemento-badge';
        bEl.textContent = defE ? defE.nombre : eId;
        if (defE && defE.color) {
          bEl.style.borderColor = defE.color;
          bEl.style.color = defE.color;
        }
        badges.appendChild(bEl);
      }
    }

    colInfo.appendChild(titulo);
    colInfo.appendChild(badges);

    if (!esObtenida) {
      const pista = document.createElement('p');
      pista.className = 'tarjeta-descripcion';
      pista.textContent =
        'Carta bloqueada (' +
        carta.cultura +
        '). Explora su territorio o derrota al jefe correspondiente para revelarla.';
      colInfo.appendChild(pista);
    } else {
      const desc = document.createElement('p');
      desc.className = 'tarjeta-descripcion';
      desc.textContent = carta.descripcion || '';

      const hab = document.createElement('div');
      hab.className = 'modal-carta-bloque';
      hab.textContent =
        'Nivel ' +
        stats.nivel +
        ' · Costo ' +
        stats.costo +
        ' · ATQ ' +
        stats.ataque +
        ' · DEF ' +
        stats.defensa +
        ' · VIDA ' +
        stats.vida +
        ' · Habilidad: ' +
        Juego.duelo.formatearHabilidad(stats.habilidad);

      colInfo.appendChild(desc);
      colInfo.appendChild(hab);

      if (carta.justificacionElemento) {
        const justEl = document.createElement('div');
        justEl.className = 'tarjeta-meta';
        justEl.textContent = 'Afinidad elemental: ' + carta.justificacionElemento;
        colInfo.appendChild(justEl);
      }

      if (carta.itemDesbloqueable) {
        const itemBox = document.createElement('div');
        itemBox.className = 'modal-carta-item';
        const miniItem = Juego.ui.obtenerCanvasItemMini(carta.itemDesbloqueable);
        if (miniItem) {
          const ic = document.createElement('canvas');
          ic.width = 32;
          ic.height = 32;
          ic.style.imageRendering = 'pixelated';
          const ictx = ic.getContext('2d');
          if (ictx) {
            ictx.imageSmoothingEnabled = false;
            ictx.drawImage(miniItem, 0, 0, 32, 32);
          }
          itemBox.appendChild(ic);
        }
        const itTxt = document.createElement('div');
        itTxt.textContent =
          'Ítem asociado (' +
          carta.itemDesbloqueable.categoria +
          '): ' +
          carta.itemDesbloqueable.nombre;
        itemBox.appendChild(itTxt);
        colInfo.appendChild(itemBox);
      }

      if (carta.fuente) {
        const fnt = document.createElement('div');
        fnt.className = 'tarjeta-meta';
        fnt.textContent = 'Fuente: ' + carta.fuente;
        colInfo.appendChild(fnt);
      }
      if (carta.nota) {
        const nt = document.createElement('div');
        nt.className = 'tarjeta-meta';
        nt.textContent = 'Nota: ' + carta.nota;
        colInfo.appendChild(nt);
      }
    }

    cuerpo.appendChild(colArte);
    cuerpo.appendChild(colInfo);
    caja.appendChild(cuerpo);
    modal.appendChild(caja);
  }

  function renderizarDetalleColeccion(panel, cartaBase, obtenida) {
    panel.replaceChildren();
    if (!cartaBase) {
      const vac = document.createElement('p');
      vac.className = 'inventario-vacio';
      vac.textContent = 'Selecciona una carta de la cuadrícula.';
      panel.appendChild(vac);
      return;
    }

    const esObtenida = Boolean(obtenida);
    const carta = esObtenida
      ? Juego.mapa.obtenerCartaConNivel(cartaBase.id) || cartaBase
      : cartaBase;
    const stats = Juego.duelo.calcularStatsCarta(carta);
    const esJefe = Juego.ui.esCartaDeJefe(carta.id);

    const head = document.createElement('div');
    head.className = 'detalle-lateral-cabecera';
    head.appendChild(
      Juego.ui.crearCanvasCarta(carta, 0.95, { bloqueada: !esObtenida })
    );

    const info = document.createElement('div');
    info.className = 'detalle-lateral-resumen';

    const tit = document.createElement('h3');
    tit.className = 'modal-carta-titulo';
    tit.textContent = esObtenida ? carta.nombre : 'Carta sin descubrir';

    const badges = document.createElement('div');
    badges.className = 'modal-carta-badges';
    const bCult = document.createElement('span');
    bCult.className = 'etiqueta-rareza';
    bCult.textContent = carta.cultura;
    badges.appendChild(bCult);
    if (esObtenida) {
      const bRar = document.createElement('span');
      bRar.className = 'etiqueta-rareza rareza-' + carta.rareza;
      bRar.textContent = esJefe ? carta.rareza + ' · jefe' : carta.rareza;
      badges.appendChild(bRar);
    }

    info.appendChild(tit);
    info.appendChild(badges);
    head.appendChild(info);
    panel.appendChild(head);

    if (!esObtenida) {
      const pista = document.createElement('p');
      pista.className = 'tarjeta-descripcion texto-legible';
      pista.textContent =
        'Carta bloqueada (' +
        carta.cultura +
        '). Explora su territorio o derrota al jefe correspondiente para revelarla.';
      panel.appendChild(pista);
      return;
    }

    const statsResumen = document.createElement('div');
    statsResumen.className = 'modal-carta-bloque';
    statsResumen.textContent =
      'Nv.' +
      stats.nivel +
      ' · Costo ' +
      stats.costo +
      ' · ATQ ' +
      stats.ataque +
      ' · DEF ' +
      stats.defensa +
      ' · VIDA ' +
      stats.vida;
    panel.appendChild(statsResumen);

    const det = document.createElement('details');
    det.className = 'detalle-plegable';
    const sum = document.createElement('summary');
    sum.textContent = 'Habilidad, afinidad y registro';
    det.appendChild(sum);

    const hab = document.createElement('div');
    hab.className = 'tarjeta-meta';
    hab.textContent = 'Habilidad: ' + Juego.duelo.formatearHabilidad(stats.habilidad);
    det.appendChild(hab);

    if (carta.justificacionElemento) {
      const just = document.createElement('div');
      just.className = 'tarjeta-meta';
      just.textContent = 'Afinidad elemental: ' + carta.justificacionElemento;
      det.appendChild(just);
    }
    if (carta.descripcion) {
      const d = document.createElement('p');
      d.className = 'tarjeta-descripcion texto-legible';
      d.textContent = carta.descripcion;
      det.appendChild(d);
    }
    if (carta.fuente) {
      const f = document.createElement('div');
      f.className = 'tarjeta-meta';
      f.textContent = 'Fuente: ' + carta.fuente;
      det.appendChild(f);
    }
    if (carta.nota) {
      const n = document.createElement('div');
      n.className = 'tarjeta-meta';
      n.textContent = 'Nota: ' + carta.nota;
      det.appendChild(n);
    }
    if (carta.itemDesbloqueable) {
      const it = document.createElement('div');
      it.className = 'tarjeta-meta';
      it.textContent =
        'Ítem (' +
        carta.itemDesbloqueable.categoria +
        '): ' +
        carta.itemDesbloqueable.nombre;
      det.appendChild(it);
    }
    panel.appendChild(det);

    const acc = document.createElement('div');
    acc.className = 'detalle-lateral-acciones';
    const btnAmpliar = document.createElement('button');
    btnAmpliar.type = 'button';
    btnAmpliar.className = 'btn-secundario';
    btnAmpliar.textContent = 'Ampliar / ver reverso';
    btnAmpliar.addEventListener('click', () => abrirDetalleCarta(carta, true));
    acc.appendChild(btnAmpliar);
    panel.appendChild(acc);
  }

  function renderizarColeccionEn(vista) {
    if (!vista) return;
    vista.replaceChildren();

    const obtenidasSet = new Set(Juego.estado.cartasObtenidas || []);
    const todas = Juego.datos.CARTAS || [];

    const resumen = document.createElement('div');
    resumen.className = 'coleccion-resumen marco-pixel';

    const totalEl = document.createElement('div');
    totalEl.className = 'coleccion-total';
    totalEl.textContent =
      'Colección total: ' + obtenidasSet.size + ' / ' + todas.length;
    resumen.appendChild(totalEl);

    const porCultura = new Map();
    for (const c of todas) {
      if (!porCultura.has(c.cultura)) {
        porCultura.set(c.cultura, { total: 0, obtenidas: 0 });
      }
      const reg = porCultura.get(c.cultura);
      reg.total += 1;
      if (obtenidasSet.has(c.id)) reg.obtenidas += 1;
    }

    const detCult = document.createElement('details');
    detCult.className = 'detalle-plegable';
    const sumCult = document.createElement('summary');
    sumCult.textContent = 'Progreso por cultura (' + porCultura.size + ')';
    detCult.appendChild(sumCult);

    const contCult = document.createElement('div');
    contCult.className = 'coleccion-culturas-progreso';
    for (const [cult, datos] of porCultura.entries()) {
      const chip = document.createElement('span');
      chip.className =
        'coleccion-cultura-chip' +
        (datos.obtenidas === datos.total ? ' completa' : '');
      chip.textContent = cult + ': ' + datos.obtenidas + '/' + datos.total;
      contCult.appendChild(chip);
    }
    detCult.appendChild(contCult);
    resumen.appendChild(detCult);
    vista.appendChild(resumen);

    const barraFiltros = document.createElement('div');
    barraFiltros.className = 'coleccion-filtros';

    const crearSelect = (clave, etiqueta, opciones) => {
      const wrap = document.createElement('label');
      wrap.className = 'coleccion-filtro-campo';
      const sp = document.createElement('span');
      sp.textContent = etiqueta;
      const sel = document.createElement('select');
      for (const [val, txt] of opciones) {
        const opt = document.createElement('option');
        opt.value = val;
        opt.textContent = txt;
        if (filtros[clave] === val) opt.selected = true;
        sel.appendChild(opt);
      }
      sel.addEventListener('change', () => {
        filtros[clave] = sel.value;
        renderizarColeccionEn(vista);
      });
      wrap.appendChild(sp);
      wrap.appendChild(sel);
      return wrap;
    };

    const optsCultura = [['todas', 'Todas']];
    for (const cult of porCultura.keys()) {
      optsCultura.push([cult, cult]);
    }
    barraFiltros.appendChild(crearSelect('cultura', 'Cultura', optsCultura));
    barraFiltros.appendChild(
      crearSelect('rareza', 'Rareza', [
        ['todas', 'Todas'],
        ['comun', 'Común'],
        ['rara', 'Rara'],
        ['epica', 'Épica'],
        ['jefe', 'Jefe']
      ])
    );
    barraFiltros.appendChild(
      crearSelect('origen', 'Origen', [
        ['todos', 'Todos'],
        ['mito', 'Mito'],
        ['leyenda', 'Leyenda'],
        ['folclore', 'Folclore']
      ])
    );
    vista.appendChild(barraFiltros);

    const filtradas = todas.filter((c) => {
      if (filtros.cultura !== 'todas' && c.cultura !== filtros.cultura) return false;
      if (filtros.rareza === 'jefe') {
        if (!Juego.ui.esCartaDeJefe(c.id)) return false;
      } else if (filtros.rareza !== 'todas' && c.rareza !== filtros.rareza) {
        return false;
      }
      if (filtros.origen !== 'todos' && c.origen !== filtros.origen) return false;
      return true;
    });

    if (filtradas.length === 0) {
      const vacio = document.createElement('p');
      vacio.className = 'inventario-vacio';
      vacio.textContent = 'Ninguna carta coincide con los filtros actuales.';
      vista.appendChild(vacio);
      return;
    }

    if (
      !filtros.seleccionadaId ||
      !filtradas.some((c) => c.id === filtros.seleccionadaId)
    ) {
      filtros.seleccionadaId = filtradas[0].id;
    }

    const split = document.createElement('div');
    split.className = 'panel-maestro-detalle';

    const grid = document.createElement('div');
    grid.className = 'coleccion-grid grid-iconos-compacto';

    const lateral = document.createElement('aside');
    lateral.className = 'panel-detalle-lateral';

    for (const c of filtradas) {
      const obtenida = obtenidasSet.has(c.id);
      const cartaVista = obtenida
        ? Juego.mapa.obtenerCartaConNivel(c.id) || c
        : c;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className =
        'coleccion-carta-btn' +
        (obtenida ? '' : ' bloqueada') +
        (c.id === filtros.seleccionadaId ? ' seleccionada' : '');
      btn.title = obtenida
        ? c.nombre + ' (' + c.cultura + ')'
        : 'Sin descubrir (' + c.cultura + ')';

      btn.appendChild(
        Juego.ui.crearCanvasCarta(cartaVista, 0.56, { bloqueada: !obtenida })
      );

      btn.addEventListener('click', () => {
        filtros.seleccionadaId = c.id;
        for (const ch of grid.children) ch.classList.remove('seleccionada');
        btn.classList.add('seleccionada');
        renderizarDetalleColeccion(lateral, cartaVista, obtenida);
      });
      grid.appendChild(btn);
    }

    const sel = filtradas.find((c) => c.id === filtros.seleccionadaId) || filtradas[0];
    const selObtenida = obtenidasSet.has(sel.id);
    const selVista = selObtenida ? Juego.mapa.obtenerCartaConNivel(sel.id) || sel : sel;
    renderizarDetalleColeccion(lateral, selVista, selObtenida);

    split.appendChild(grid);
    split.appendChild(lateral);
    vista.appendChild(split);
  }

  function actualizarColeccionUI() {
    const cuerpo = document.getElementById('panel-seccion-cuerpo');
    if (
      cuerpo &&
      Juego.ui.secciones &&
      typeof Juego.ui.secciones.activa === 'function' &&
      Juego.ui.secciones.activa() === 'coleccion'
    ) {
      renderizarColeccionEn(cuerpo);
    }
    const vista = document.getElementById('vista-coleccion');
    if (vista) renderizarColeccionEn(vista);
  }

  function inicializarModalColeccion() {
    const modal = document.getElementById('modal-detalle-carta');
    if (modal) {
      modal.addEventListener('click', cerrarDetalleCarta);
    }
    window.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape' && modalAbierto) {
        cerrarDetalleCarta();
      }
    });
  }

  Object.assign(Juego.ui, {
    renderizarColeccionEn: renderizarColeccionEn,
    actualizarColeccionUI: actualizarColeccionUI,
    abrirDetalleCarta: abrirDetalleCarta,
    cerrarDetalleCarta: cerrarDetalleCarta,
    inicializarModalColeccion: inicializarModalColeccion
  });
})();

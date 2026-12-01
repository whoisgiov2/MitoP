// === PANTALLA DE COLECCION DE CARTAS Y MODAL DE DETALLE ===
(function () {
  'use strict';
  const Juego = window.Juego;

  const filtros = {
    cultura: 'todas',
    rareza: 'todas',
    origen: 'todos'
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

  function actualizarColeccionUI() {
    const vista = document.getElementById('vista-coleccion');
    if (!vista) return;

    vista.replaceChildren();

    const obtenidasSet = new Set(Juego.estado.cartasObtenidas || []);
    const todas = Juego.datos.CARTAS || [];

    // Resumen total y por cultura
    const resumen = document.createElement('div');
    resumen.className = 'coleccion-resumen';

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
    resumen.appendChild(contCult);
    vista.appendChild(resumen);

    // Filtros: cultura, rareza, origen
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
        actualizarColeccionUI();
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

    const grid = document.createElement('div');
    grid.className = 'coleccion-grid';

    if (filtradas.length === 0) {
      const vacio = document.createElement('p');
      vacio.className = 'inventario-vacio';
      vacio.textContent = 'Ninguna carta coincide con los filtros actuales.';
      vista.appendChild(vacio);
      return;
    }

    for (const c of filtradas) {
      const obtenida = obtenidasSet.has(c.id);
      const cartaVista = obtenida
        ? Juego.mapa.obtenerCartaConNivel(c.id) || c
        : c;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'coleccion-carta-btn' + (obtenida ? '' : ' bloqueada');
      btn.title = obtenida
        ? c.nombre + ' (' + c.cultura + ')'
        : 'Sin descubrir (' + c.cultura + ')';

      btn.appendChild(
        Juego.ui.crearCanvasCarta(cartaVista, 0.72, { bloqueada: !obtenida })
      );

      btn.addEventListener('click', () => {
        abrirDetalleCarta(cartaVista, obtenida);
      });
      grid.appendChild(btn);
    }

    vista.appendChild(grid);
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
    actualizarColeccionUI: actualizarColeccionUI,
    abrirDetalleCarta: abrirDetalleCarta,
    cerrarDetalleCarta: cerrarDetalleCarta,
    inicializarModalColeccion: inicializarModalColeccion
  });
})();

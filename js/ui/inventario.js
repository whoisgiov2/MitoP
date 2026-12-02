// === INTERFAZ DE INVENTARIO Y ARMADO DE MAZO ===
(function () {
  'use strict';
  const Juego = window.Juego;

  const filtrosInv = {
    cultura: 'todas',
    rareza: 'todas',
    seleccionadaId: null
  };

  function alternarArmadoMazo(mostrar) {
    Juego.estado.mostrandoArmadoMazo = Boolean(mostrar);
    if (
      Juego.ui.secciones &&
      Juego.ui.secciones.obtener('mazo') &&
      Juego.estado.mostrandoArmadoMazo
    ) {
      Juego.ui.secciones.abrir('mazo');
      return;
    }
    actualizarInventarioUI();
  }

  function renderizarArmadoMazoEn(cont) {
    if (!cont) return;
    cont.replaceChildren();

    const tituloSlots = document.createElement('div');
    tituloSlots.className = 'tarjeta-nombre';
    tituloSlots.textContent =
      'Tu mazo (' + Juego.estado.mazo.length + ' / ' + Juego.config.DUELO_CONFIG.TAMANO_MAZO + ')';
    cont.appendChild(tituloSlots);

    const cajaSlots = document.createElement('div');
    cajaSlots.className = 'mazo-slots marco-pixel';

    for (let i = 0; i < Juego.config.DUELO_CONFIG.TAMANO_MAZO; i++) {
      const cartaId = Juego.estado.mazo[i];
      const carta = cartaId ? Juego.mapa.obtenerCartaPorId(cartaId) : null;

      const slot = document.createElement('div');
      slot.className = 'mazo-slot marco-pixel-tarjeta' + (carta ? ' ocupado' : '');

      const etiqueta = document.createElement('span');
      etiqueta.textContent = carta
        ? i + 1 + '. ' + carta.nombre + ' (' + carta.cultura + ')'
        : i + 1 + '. Espacio vacío';

      if (carta) {
        const mini = Juego.ui.crearCanvasCarta(carta, 0.36);
        slot.appendChild(mini);
      } else {
        const rev = Juego.ui.crearCanvasCarta(Juego.datos.CARTAS[0], 0.36, { reverso: true });
        rev.style.opacity = '0.35';
        slot.appendChild(rev);
      }

      slot.appendChild(etiqueta);

      if (carta) {
        const btnQuitar = document.createElement('button');
        btnQuitar.type = 'button';
        btnQuitar.className = 'btn-secundario';
        btnQuitar.textContent = 'Quitar';
        btnQuitar.addEventListener('click', () => {
          Juego.nucleo.quitarCartaDeMazo(carta.id);
        });
        slot.appendChild(btnQuitar);
      }

      cajaSlots.appendChild(slot);
    }

    cont.appendChild(cajaSlots);

    const listaDisponibles = document.createElement('div');
    listaDisponibles.id = 'lista-cartas-mazo';

    if (Juego.estado.cartasObtenidas.length === 0) {
      const vacio = document.createElement('p');
      vacio.className = 'inventario-vacio';
      vacio.textContent = 'Necesitas recoger cartas en el mapa para armar tu mazo.';
      listaDisponibles.appendChild(vacio);
    } else {
      for (const id of Juego.estado.cartasObtenidas) {
        const carta = Juego.mapa.obtenerCartaConNivel(id);
        if (!carta) continue;

        const stats = Juego.duelo.calcularStatsCarta(carta);
        const enMazo = Juego.estado.mazo.includes(carta.id);

        const tarjeta = document.createElement('div');
        tarjeta.className = 'carta-duelo rareza-borde-' + carta.rareza;

        const canvasWrap = document.createElement('div');
        canvasWrap.className = 'tarjeta-carta-canvas-wrap';
        canvasWrap.appendChild(Juego.ui.crearCanvasCarta(carta, 0.72));

        const lineaHab = document.createElement('div');
        lineaHab.className = 'tarjeta-meta';
        const xpTexto =
          stats.nivel >= Juego.balance.NIVEL_MAX_CARTA
            ? 'MAX'
            : carta.xp + '/' + Juego.duelo.calcularXpNecesaria(stats.nivel) + ' XP';
        const elsCard =
          Juego.datos && typeof Juego.datos.obtenerElementosCarta === 'function'
            ? Juego.datos.obtenerElementosCarta(carta)
            : carta.elementos || [];
        const elsNom = elsCard
          .map((eId) => (Juego.datos.ELEMENTOS_POR_ID && Juego.datos.ELEMENTOS_POR_ID[eId] ? Juego.datos.ELEMENTOS_POR_ID[eId].nombre : eId))
          .join(' / ');
        const numRel =
          Juego.estado.reliquiasEquipadas && Array.isArray(Juego.estado.reliquiasEquipadas[carta.id])
            ? Juego.estado.reliquiasEquipadas[carta.id].length
            : 0;
        lineaHab.textContent =
          'XP: ' +
          xpTexto +
          (elsNom ? ' · ' + elsNom : '') +
          (numRel > 0 ? ' · Rel:' + numRel : '');

        const btnAccion = document.createElement('button');
        btnAccion.type = 'button';
        if (enMazo) {
          btnAccion.className = 'btn-secundario';
          btnAccion.textContent = 'Quitar del mazo';
          btnAccion.addEventListener('click', () => {
            Juego.nucleo.quitarCartaDeMazo(carta.id);
          });
        } else {
          btnAccion.className = 'btn-primario';
          btnAccion.textContent = 'Añadir al mazo';
          btnAccion.disabled = Juego.estado.mazo.length >= Juego.config.DUELO_CONFIG.TAMANO_MAZO;
          btnAccion.addEventListener('click', () => {
            Juego.nucleo.agregarCartaAMazo(carta.id);
          });
        }

        tarjeta.appendChild(canvasWrap);
        tarjeta.appendChild(lineaHab);
        tarjeta.appendChild(btnAccion);
        listaDisponibles.appendChild(tarjeta);
      }
    }

    cont.appendChild(listaDisponibles);

    const footer = document.createElement('div');
    footer.className = 'mazo-footer';

    const btnVolver = document.createElement('button');
    btnVolver.type = 'button';
    btnVolver.className = 'btn-secundario';
    btnVolver.textContent = 'Ir a Mochila';
    btnVolver.addEventListener('click', () => {
      if (Juego.ui.secciones && Juego.ui.secciones.obtener('mochila')) {
        Juego.ui.secciones.abrir('mochila');
      } else {
        alternarArmadoMazo(false);
      }
    });

    const btnDueloMazo = document.createElement('button');
    btnDueloMazo.type = 'button';
    btnDueloMazo.className = 'btn-primario';
    btnDueloMazo.textContent = 'Iniciar duelo';
    btnDueloMazo.disabled = Juego.estado.mazo.length !== Juego.config.DUELO_CONFIG.TAMANO_MAZO;
    btnDueloMazo.addEventListener('click', () => {
      if (Juego.ui.secciones) Juego.ui.secciones.cerrar();
      Juego.duelo.iniciarDuelo(Juego.datos.ENEMIGO_PRUEBA);
    });

    footer.appendChild(btnVolver);
    footer.appendChild(btnDueloMazo);
    cont.appendChild(footer);
  }

  function actualizarArmadoMazoUI() {
    const fnRender = Juego.ui.renderizarArmadoMazoEn || renderizarArmadoMazoEn;
    const cuerpo = document.getElementById('panel-seccion-cuerpo');
    if (
      cuerpo &&
      Juego.ui.secciones &&
      typeof Juego.ui.secciones.activa === 'function' &&
      Juego.ui.secciones.activa() === 'mazo'
    ) {
      fnRender(cuerpo);
    }
    const cont = document.getElementById('vista-armado-mazo');
    if (cont) fnRender(cont);
  }

  function renderizarDetalleCartaLateral(panel, carta) {
    panel.replaceChildren();
    if (!carta) {
      const vacio = document.createElement('p');
      vacio.className = 'inventario-vacio';
      vacio.textContent = 'Selecciona una carta de la cuadrícula para ver su resumen y detalles.';
      panel.appendChild(vacio);
      return;
    }

    const stats = Juego.duelo.calcularStatsCarta(carta);
    const header = document.createElement('div');
    header.className = 'detalle-lateral-cabecera';

    const preview = Juego.ui.crearCanvasCarta(carta, 0.95);
    const datosBasicos = document.createElement('div');
    datosBasicos.className = 'detalle-lateral-resumen';

    const nom = document.createElement('h3');
    nom.className = 'modal-carta-titulo';
    nom.textContent = carta.nombre;

    const sub = document.createElement('div');
    sub.className = 'tarjeta-meta';
    sub.textContent =
      carta.cultura + ' · ' + carta.rareza + ' · Nv.' + stats.nivel;

    const nums = document.createElement('div');
    nums.className = 'modal-carta-bloque';
    nums.textContent =
      'ATQ ' +
      stats.ataque +
      ' · DEF ' +
      stats.defensa +
      ' · VIDA ' +
      stats.vida +
      ' · Costo ' +
      stats.costo;

    const xpLine = document.createElement('div');
    xpLine.className = 'tarjeta-meta';
    xpLine.textContent =
      stats.nivel >= Juego.balance.NIVEL_MAX_CARTA
        ? 'Nivel MÁX'
        : 'XP: ' + carta.xp + ' / ' + Juego.duelo.calcularXpNecesaria(stats.nivel);

    datosBasicos.appendChild(nom);
    datosBasicos.appendChild(sub);
    datosBasicos.appendChild(nums);
    datosBasicos.appendChild(xpLine);
    header.appendChild(preview);
    header.appendChild(datosBasicos);
    panel.appendChild(header);

    const elsCarta =
      Juego.datos && typeof Juego.datos.obtenerElementosCarta === 'function'
        ? Juego.datos.obtenerElementosCarta(carta)
        : carta.elementos || [];
    const elsTexto = elsCarta
      .map((eId) => (Juego.datos.ELEMENTOS_POR_ID && Juego.datos.ELEMENTOS_POR_ID[eId] ? Juego.datos.ELEMENTOS_POR_ID[eId].nombre : eId))
      .join(', ');
    if (elsTexto) {
      const elLinea = document.createElement('div');
      elLinea.className = 'tarjeta-meta';
      elLinea.textContent = 'Elementos: ' + elsTexto;
      panel.appendChild(elLinea);
    }

    const relIds =
      Juego.estado.reliquiasEquipadas && Array.isArray(Juego.estado.reliquiasEquipadas[carta.id])
        ? Juego.estado.reliquiasEquipadas[carta.id]
        : [];
    if (relIds.length > 0) {
      const relNoms = relIds
        .map((rId) => (Juego.economia && Juego.economia.obtenerReliquiaPorId(rId) ? Juego.economia.obtenerReliquiaPorId(rId).nombre : rId))
        .join(', ');
      const relLine = document.createElement('div');
      relLine.className = 'tarjeta-meta';
      relLine.textContent = 'Reliquias: ' + relNoms;
      panel.appendChild(relLine);
    }

    const det = document.createElement('details');
    det.className = 'detalle-plegable';
    const sum = document.createElement('summary');
    sum.textContent = 'Habilidad, historia e ítem asociado';
    det.appendChild(sum);

    const habDiv = document.createElement('div');
    habDiv.className = 'tarjeta-meta';
    habDiv.textContent = 'Habilidad: ' + Juego.duelo.formatearHabilidad(stats.habilidad);
    det.appendChild(habDiv);

    if (carta.descripcion) {
      const desc = document.createElement('p');
      desc.className = 'tarjeta-descripcion texto-legible';
      desc.textContent = carta.descripcion;
      det.appendChild(desc);
    }
    if (carta.fuente) {
      const fnt = document.createElement('div');
      fnt.className = 'tarjeta-meta';
      fnt.textContent = 'Fuente: ' + carta.fuente;
      det.appendChild(fnt);
    }
    if (carta.nota) {
      const nt = document.createElement('div');
      nt.className = 'tarjeta-meta';
      nt.textContent = 'Nota: ' + carta.nota;
      det.appendChild(nt);
    }
    if (carta.itemDesbloqueable) {
      const item = document.createElement('div');
      item.className = 'tarjeta-item';
      const muestra = document.createElement('span');
      muestra.className = 'muestra-color';
      muestra.style.backgroundColor = carta.itemDesbloqueable.color;
      const textoItem = document.createElement('span');
      textoItem.textContent =
        'Ítem (' + carta.itemDesbloqueable.categoria + '): ' + carta.itemDesbloqueable.nombre;
      item.appendChild(muestra);
      item.appendChild(textoItem);
      det.appendChild(item);
    }
    panel.appendChild(det);

    const acciones = document.createElement('div');
    acciones.className = 'detalle-lateral-acciones';
    const btnAmpliar = document.createElement('button');
    btnAmpliar.type = 'button';
    btnAmpliar.className = 'btn-secundario';
    btnAmpliar.textContent = 'Ampliar carta';
    btnAmpliar.addEventListener('click', () => {
      if (typeof Juego.ui.abrirDetalleCarta === 'function') {
        Juego.ui.abrirDetalleCarta(carta, true);
      }
    });
    acciones.appendChild(btnAmpliar);
    panel.appendChild(acciones);
  }

  function renderizarInventarioEn(cont) {
    if (!cont) return;
    cont.replaceChildren();

    const resumen = document.createElement('div');
    resumen.className = 'coleccion-resumen';
    const tot = document.createElement('div');
    tot.className = 'coleccion-total';
    tot.textContent =
      'Cartas obtenidas: ' +
      Juego.estado.cartasObtenidas.length +
      ' / ' +
      Juego.datos.CARTAS.length +
      ' · Mazo: ' +
      Juego.estado.mazo.length +
      ' / ' +
      Juego.config.DUELO_CONFIG.TAMANO_MAZO;
    resumen.appendChild(tot);

    const btnMazo = document.createElement('button');
    btnMazo.type = 'button';
    btnMazo.className = 'btn-primario';
    btnMazo.textContent = 'Armar mazo (3 cartas)';
    btnMazo.addEventListener('click', () => alternarArmadoMazo(true));
    resumen.appendChild(btnMazo);
    cont.appendChild(resumen);

    if (Juego.estado.cartasObtenidas.length === 0) {
      const vacio = document.createElement('p');
      vacio.className = 'inventario-vacio';
      vacio.textContent = 'Aún no has recogido cartas. Explora el mapa y pisa las cartas doradas.';
      cont.appendChild(vacio);
      return;
    }

    const cartasJugador = Juego.estado.cartasObtenidas
      .map((id) => Juego.mapa.obtenerCartaConNivel(id))
      .filter(Boolean);

    const culturasDisp = Array.from(new Set(cartasJugador.map((c) => c.cultura)));
    const barra = document.createElement('div');
    barra.className = 'coleccion-filtros';

    const crearSelect = (clave, etiqueta, opciones) => {
      const w = document.createElement('label');
      w.className = 'coleccion-filtro-campo';
      const s = document.createElement('span');
      s.textContent = etiqueta;
      const sel = document.createElement('select');
      for (const [v, t] of opciones) {
        const o = document.createElement('option');
        o.value = v;
        o.textContent = t;
        if (filtrosInv[clave] === v) o.selected = true;
        sel.appendChild(o);
      }
      sel.addEventListener('change', () => {
        filtrosInv[clave] = sel.value;
        renderizarInventarioEn(cont);
      });
      w.appendChild(s);
      w.appendChild(sel);
      return w;
    };

    barra.appendChild(
      crearSelect(
        'cultura',
        'Cultura',
        [['todas', 'Todas']].concat(culturasDisp.map((c) => [c, c]))
      )
    );
    barra.appendChild(
      crearSelect('rareza', 'Rareza', [
        ['todas', 'Todas'],
        ['comun', 'Común'],
        ['rara', 'Rara'],
        ['epica', 'Épica']
      ])
    );
    cont.appendChild(barra);

    const filtradas = cartasJugador.filter((c) => {
      if (filtrosInv.cultura !== 'todas' && c.cultura !== filtrosInv.cultura) return false;
      if (filtrosInv.rareza !== 'todas' && c.rareza !== filtrosInv.rareza) return false;
      return true;
    });

    if (
      !filtrosInv.seleccionadaId ||
      !filtradas.some((c) => c.id === filtrosInv.seleccionadaId)
    ) {
      filtrosInv.seleccionadaId = filtradas[0] ? filtradas[0].id : null;
    }

    const split = document.createElement('div');
    split.className = 'panel-maestro-detalle';

    const grid = document.createElement('div');
    grid.className = 'grid-iconos-compacto';

    const lateral = document.createElement('aside');
    lateral.className = 'panel-detalle-lateral';

    for (const c of filtradas) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className =
        'coleccion-carta-btn' + (c.id === filtrosInv.seleccionadaId ? ' seleccionada' : '');
      btn.title = c.nombre + ' (' + c.cultura + ')';
      btn.appendChild(Juego.ui.crearCanvasCarta(c, 0.56));
      btn.addEventListener('click', () => {
        filtrosInv.seleccionadaId = c.id;
        for (const child of grid.children) child.classList.remove('seleccionada');
        btn.classList.add('seleccionada');
        renderizarDetalleCartaLateral(lateral, c);
      });
      grid.appendChild(btn);
    }

    const selCarta = filtradas.find((c) => c.id === filtrosInv.seleccionadaId) || filtradas[0];
    renderizarDetalleCartaLateral(lateral, selCarta);

    split.appendChild(grid);
    split.appendChild(lateral);
    cont.appendChild(split);
  }

  function actualizarInventarioUI() {
    const contador = document.getElementById('contador-cartas');
    if (contador) {
      contador.textContent = Juego.estado.cartasObtenidas.length + ' / ' + Juego.datos.CARTAS.length;
    }
    const resumenMazo = document.getElementById('resumen-mazo');
    if (resumenMazo) {
      resumenMazo.textContent =
        'Mazo: ' + Juego.estado.mazo.length + ' / ' + Juego.config.DUELO_CONFIG.TAMANO_MAZO;
    }

    const fnRenderMazo = Juego.ui.renderizarArmadoMazoEn || renderizarArmadoMazoEn;
    const cuerpo = document.getElementById('panel-seccion-cuerpo');
    if (cuerpo && Juego.ui.secciones && typeof Juego.ui.secciones.activa === 'function') {
      const sec = Juego.ui.secciones.activa();
      if (sec === 'mazo') {
        fnRenderMazo(cuerpo);
      } else if (sec === 'mochila') {
        const subCuerpo = document.getElementById('mochila-subcuerpo');
        if (subCuerpo && subCuerpo.dataset.sub === 'cartas') {
          renderizarInventarioEn(subCuerpo);
        }
      }
    }

    const lista = document.getElementById('lista-inventario');
    const btnAbrirMazo = document.getElementById('btn-abrir-mazo');
    const vistaMazo = document.getElementById('vista-armado-mazo');
    if (btnAbrirMazo) {
      btnAbrirMazo.textContent = Juego.estado.mostrandoArmadoMazo
        ? 'Ver inventario'
        : 'Armar mazo';
    }
    if (lista && vistaMazo) {
      lista.classList.toggle('oculto', Juego.estado.mostrandoArmadoMazo);
      vistaMazo.classList.toggle('oculto', !Juego.estado.mostrandoArmadoMazo);
      if (Juego.estado.mostrandoArmadoMazo) {
        fnRenderMazo(vistaMazo);
      } else {
        renderizarInventarioEn(lista);
      }
    }

    if (typeof Juego.ui.actualizarColeccionUI === 'function') {
      Juego.ui.actualizarColeccionUI();
    }
  }

  Object.assign(Juego.ui, {
    alternarArmadoMazo: alternarArmadoMazo,
    renderizarArmadoMazoEn: renderizarArmadoMazoEn,
    renderizarInventarioEn: renderizarInventarioEn,
    actualizarArmadoMazoUI: actualizarArmadoMazoUI,
    actualizarInventarioUI: actualizarInventarioUI
  });
})();

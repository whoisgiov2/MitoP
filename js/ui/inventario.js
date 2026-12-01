// === INTERFAZ DE INVENTARIO Y ARMADO DE MAZO ===
(function () {
  'use strict';
  const Juego = window.Juego;

  function alternarArmadoMazo(mostrar) {
    Juego.estado.mostrandoArmadoMazo = Boolean(mostrar);
    actualizarInventarioUI();
  }

  function actualizarArmadoMazoUI() {
    const cont = document.getElementById('vista-armado-mazo');
    if (!cont) return;

    cont.replaceChildren();

    const tituloSlots = document.createElement('div');
    tituloSlots.className = 'tarjeta-nombre';
    tituloSlots.textContent =
      'Tu mazo (' + Juego.estado.mazo.length + ' / ' + Juego.config.DUELO_CONFIG.TAMANO_MAZO + ')';
    cont.appendChild(tituloSlots);

    const cajaSlots = document.createElement('div');
    cajaSlots.className = 'mazo-slots';

    for (let i = 0; i < Juego.config.DUELO_CONFIG.TAMANO_MAZO; i++) {
      const cartaId = Juego.estado.mazo[i];
      const carta = cartaId ? Juego.mapa.obtenerCartaPorId(cartaId) : null;

      const slot = document.createElement('div');
      slot.className = 'mazo-slot' + (carta ? ' ocupado' : '');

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
        canvasWrap.appendChild(Juego.ui.crearCanvasCarta(carta, 0.78));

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
    btnVolver.textContent = 'Volver';
    btnVolver.addEventListener('click', () => {
      alternarArmadoMazo(false);
    });

    const btnDueloMazo = document.createElement('button');
    btnDueloMazo.type = 'button';
    btnDueloMazo.className = 'btn-primario';
    btnDueloMazo.textContent = 'Iniciar duelo';
    btnDueloMazo.disabled = Juego.estado.mazo.length !== Juego.config.DUELO_CONFIG.TAMANO_MAZO;
    btnDueloMazo.addEventListener('click', () => {
      Juego.duelo.iniciarDuelo(Juego.datos.ENEMIGO_PRUEBA);
    });

    footer.appendChild(btnVolver);
    footer.appendChild(btnDueloMazo);
    cont.appendChild(footer);
  }

  function actualizarInventarioUI() {
    const lista = document.getElementById('lista-inventario');
    const contador = document.getElementById('contador-cartas');
    const resumenMazo = document.getElementById('resumen-mazo');
    const btnAbrirMazo = document.getElementById('btn-abrir-mazo');
    const vistaMazo = document.getElementById('vista-armado-mazo');
    if (!lista || !contador) return;

    contador.textContent = Juego.estado.cartasObtenidas.length + ' / ' + Juego.datos.CARTAS.length;
    if (resumenMazo) {
      resumenMazo.textContent =
        'Mazo: ' + Juego.estado.mazo.length + ' / ' + Juego.config.DUELO_CONFIG.TAMANO_MAZO;
    }
    if (btnAbrirMazo) {
      btnAbrirMazo.textContent = Juego.estado.mostrandoArmadoMazo
        ? 'Ver inventario'
        : 'Armar mazo';
    }

    if (vistaMazo) {
      lista.classList.toggle('oculto', Juego.estado.mostrandoArmadoMazo);
      vistaMazo.classList.toggle('oculto', !Juego.estado.mostrandoArmadoMazo);
      if (Juego.estado.mostrandoArmadoMazo) {
        actualizarArmadoMazoUI();
        if (typeof Juego.ui.actualizarColeccionUI === 'function') {
          Juego.ui.actualizarColeccionUI();
        }
        return;
      }
    }

    lista.replaceChildren();

    if (Juego.estado.cartasObtenidas.length === 0) {
      const vacio = document.createElement('p');
      vacio.className = 'inventario-vacio';
      vacio.textContent = 'Aún no has recogido cartas. Explora el mapa y pisa las cartas doradas.';
      lista.appendChild(vacio);
      if (typeof Juego.ui.actualizarColeccionUI === 'function') {
        Juego.ui.actualizarColeccionUI();
      }
      return;
    }

    for (const id of Juego.estado.cartasObtenidas) {
      const carta = Juego.mapa.obtenerCartaConNivel(id);
      if (!carta) continue;

      const stats = Juego.duelo.calcularStatsCarta(carta);
      const tarjeta = document.createElement('article');
      tarjeta.className = 'tarjeta-carta';

      const canvasWrap = document.createElement('div');
      canvasWrap.className = 'tarjeta-carta-canvas-wrap';
      canvasWrap.style.cursor = 'pointer';
      canvasWrap.title = 'Clic para ampliar detalles';
      canvasWrap.appendChild(Juego.ui.crearCanvasCarta(carta, 0.85));
      canvasWrap.addEventListener('click', () => {
        if (typeof Juego.ui.abrirDetalleCarta === 'function') {
          Juego.ui.abrirDetalleCarta(carta, true);
        }
      });

      const meta = document.createElement('div');
      meta.className = 'tarjeta-meta';
      const xpInv =
        stats.nivel >= Juego.balance.NIVEL_MAX_CARTA
          ? 'Nivel MÁX'
          : 'XP: ' + carta.xp + '/' + Juego.duelo.calcularXpNecesaria(stats.nivel);
      const elsCarta =
        Juego.datos && typeof Juego.datos.obtenerElementosCarta === 'function'
          ? Juego.datos.obtenerElementosCarta(carta)
          : carta.elementos || [];
      const elsTexto = elsCarta
        .map((eId) => (Juego.datos.ELEMENTOS_POR_ID && Juego.datos.ELEMENTOS_POR_ID[eId] ? Juego.datos.ELEMENTOS_POR_ID[eId].nombre : eId))
        .join(', ');
      const relIds =
        Juego.estado.reliquiasEquipadas && Array.isArray(Juego.estado.reliquiasEquipadas[carta.id])
          ? Juego.estado.reliquiasEquipadas[carta.id]
          : [];
      const relNoms = relIds
        .map((rId) => (Juego.economia && Juego.economia.obtenerReliquiaPorId(rId) ? Juego.economia.obtenerReliquiaPorId(rId).nombre : rId))
        .join(', ');
      meta.textContent =
        xpInv +
        ' · ' +
        (carta.origen || 'mito') +
        (elsTexto ? ' · Elem: ' + elsTexto : '') +
        (relNoms ? ' · Reliquias: ' + relNoms : '');

      const descripcion = document.createElement('p');
      descripcion.className = 'tarjeta-descripcion';
      descripcion.textContent = carta.descripcion;

      const item = document.createElement('div');
      item.className = 'tarjeta-item';

      const muestra = document.createElement('span');
      muestra.className = 'muestra-color';
      muestra.style.backgroundColor = carta.itemDesbloqueable.color;

      const textoItem = document.createElement('span');
      textoItem.textContent =
        'Ítem (' +
        carta.itemDesbloqueable.categoria +
        '): ' +
        carta.itemDesbloqueable.nombre;

      item.appendChild(muestra);
      item.appendChild(textoItem);

      tarjeta.appendChild(canvasWrap);
      tarjeta.appendChild(meta);
      tarjeta.appendChild(descripcion);

      if (carta.fuente) {
        const fuente = document.createElement('div');
        fuente.className = 'tarjeta-meta';
        fuente.textContent = 'Fuente: ' + carta.fuente;
        tarjeta.appendChild(fuente);
      }

      if (carta.nota) {
        const nota = document.createElement('div');
        nota.className = 'tarjeta-meta';
        nota.textContent = 'Nota: ' + carta.nota;
        tarjeta.appendChild(nota);
      }

      tarjeta.appendChild(item);

      lista.appendChild(tarjeta);
    }

    if (typeof Juego.ui.actualizarColeccionUI === 'function') {
      Juego.ui.actualizarColeccionUI();
    }
  }


  Object.assign(Juego.ui, {
    alternarArmadoMazo: alternarArmadoMazo,
    actualizarArmadoMazoUI: actualizarArmadoMazoUI,
    actualizarInventarioUI: actualizarInventarioUI
  });
})();

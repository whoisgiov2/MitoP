// === PESTANAS, RESUMEN DE MAPA E INICIALIZACION DE CONTROLES ===
(function () {
  'use strict';
  const Juego = window.Juego;

  function cambiarPestana(pestana) {
    Juego.estado.pestanaActiva = pestana;

    const tabInv = document.getElementById('tab-inventario');
    const tabVest = document.getElementById('tab-vestuario');
    const tabMapa = document.getElementById('tab-mapa');
    const tabCol = document.getElementById('tab-coleccion');
    const tabDiario = document.getElementById('tab-diario');
    const tabRel = document.getElementById('tab-reliquias');
    const vistaInv = document.getElementById('vista-inventario');
    const vistaVest = document.getElementById('vista-vestuario');
    const vistaMapa = document.getElementById('vista-mapa');
    const vistaCol = document.getElementById('vista-coleccion');
    const vistaDiario = document.getElementById('vista-diario');
    const vistaRel = document.getElementById('vista-reliquias');

    if (!tabInv || !tabVest || !vistaInv || !vistaVest) return;

    const esVestuario = pestana === 'vestuario';
    const esMapa = pestana === 'mapa';
    const esColeccion = pestana === 'coleccion';
    const esDiario = pestana === 'diario';
    const esReliquias = pestana === 'reliquias';
    const esInventario = !esVestuario && !esMapa && !esColeccion && !esDiario && !esReliquias;

    tabInv.classList.toggle('activa', esInventario);
    tabVest.classList.toggle('activa', esVestuario);
    if (tabMapa) tabMapa.classList.toggle('activa', esMapa);
    if (tabCol) tabCol.classList.toggle('activa', esColeccion);
    if (tabDiario) tabDiario.classList.toggle('activa', esDiario);
    if (tabRel) tabRel.classList.toggle('activa', esReliquias);

    vistaInv.classList.toggle('oculto', !esInventario);
    vistaVest.classList.toggle('oculto', !esVestuario);
    if (vistaMapa) vistaMapa.classList.toggle('oculto', !esMapa);
    if (vistaCol) vistaCol.classList.toggle('oculto', !esColeccion);
    if (vistaDiario) vistaDiario.classList.toggle('oculto', !esDiario);
    if (vistaRel) vistaRel.classList.toggle('oculto', !esReliquias);

    if (esVestuario) {
      Juego.ui.actualizarVestuarioUI();
    } else if (esMapa) {
      actualizarMapaUI();
    } else if (esColeccion && typeof Juego.ui.actualizarColeccionUI === 'function') {
      Juego.ui.actualizarColeccionUI();
    } else if (esDiario && typeof Juego.ui.actualizarDiarioUI === 'function') {
      Juego.ui.actualizarDiarioUI();
    } else if (esReliquias && typeof Juego.ui.actualizarReliquiasUI === 'function') {
      Juego.ui.actualizarReliquiasUI();
    }
  }

  function actualizarMapaUI() {
    const mapa = Juego.mapa.obtenerMapaActual();
    const nombreActual = document.getElementById('mapa-nombre-actual');
    const detalleActual = document.getElementById('mapa-detalle-actual');
    const badgeCartas = document.getElementById('mapa-contador-cartas');
    if (mapa && nombreActual && detalleActual) {
      nombreActual.textContent =
        mapa.nombre + (mapa.cultura ? ' (' + mapa.cultura + ')' : ' (Zona Central)');
      detalleActual.textContent =
        'Posición: (' +
        Juego.estado.jugador.x +
        ', ' +
        Juego.estado.jugador.y +
        ') · Tamaño: ' +
        mapa.ancho +
        'x' +
        mapa.alto;
    }

    if (mapa && badgeCartas) {
      const cartasDelMapa = (mapa.objetos || []).filter((o) => o.tipo === 'carta');
      const total = cartasDelMapa.length;
      const obtenidas = cartasDelMapa.filter((o) =>
        Juego.estado.cartasObtenidas.includes(o.cartaId)
      ).length;
      badgeCartas.textContent =
        total > 0 ? 'Cartas mapa: ' + obtenidas + ' / ' + total : 'Zona central';

      const prev = Juego.estado.contadorCartasMapaPrevio;
      if (
        prev.mapaId === mapa.id &&
        prev.obtenidas >= 0 &&
        obtenidas > prev.obtenidas &&
        !Juego.nucleo.estaEfectosReducidos()
      ) {
        badgeCartas.classList.remove('anim-pulso');
        void badgeCartas.offsetWidth;
        badgeCartas.classList.add('anim-pulso');
      }
      prev.mapaId = mapa.id;
      prev.obtenidas = obtenidas;
    }

    const vistaMapa = document.getElementById('vista-mapa');
    if (!vistaMapa) return;

    vistaMapa.replaceChildren();
    const resumen = Juego.mapa.obtenerResumenExploracion();

    const gridResumen = document.createElement('div');
    gridResumen.className = 'mapa-resumen-grid';

    const crearStat = (etiqueta, valor) => {
      const caja = document.createElement('div');
      caja.className = 'mapa-stat-caja';
      const spanE = document.createElement('span');
      spanE.textContent = etiqueta;
      const spanV = document.createElement('strong');
      spanV.textContent = valor;
      caja.appendChild(spanE);
      caja.appendChild(spanV);
      return caja;
    };

    gridResumen.appendChild(
      crearStat('Zonas visitadas', resumen.zonasVisitadas + ' / ' + resumen.totalZonas)
    );
    gridResumen.appendChild(
      crearStat(
        'Secretos descubiertos',
        resumen.secretosDescubiertos + ' / ' + resumen.totalSecretos
      )
    );
    gridResumen.appendChild(
      crearStat(
        'Atajos y puertas',
        resumen.atajosDescubiertos + ' / ' + resumen.totalAtajos
      )
    );
    vistaMapa.appendChild(gridResumen);

    const tituloZonas = document.createElement('div');
    tituloZonas.className = 'tarjeta-nombre';
    tituloZonas.textContent = 'Registro de zonas';
    vistaMapa.appendChild(tituloZonas);

    for (const m of Juego.datos.MAPAS) {
      const fila = document.createElement('div');
      fila.className = 'mapa-lista-item';
      if (m.id === Juego.estado.mapaActual) fila.classList.add('actual');

      const visitada = Juego.estado.zonasVisitadas.includes(m.id);
      const cartasMapa = (m.objetos || []).filter((o) => o.tipo === 'carta');
      const faltantes = cartasMapa.filter(
        (o) => !Juego.estado.cartasObtenidas.includes(o.cartaId)
      ).length;

      const izq = document.createElement('span');
      izq.textContent = m.nombre + (m.cultura ? ' (' + m.cultura + ')' : '');

      const der = document.createElement('span');
      der.className = 'tarjeta-meta';
      if (m.id === Juego.estado.mapaActual) {
        der.textContent = 'Actual · Cartas rest: ' + faltantes;
      } else if (visitada) {
        der.textContent = 'Visitada · Cartas rest: ' + faltantes;
      } else {
        der.textContent = 'Sin explorar';
      }

      fila.appendChild(izq);
      fila.appendChild(der);
      vistaMapa.appendChild(fila);
    }

    const tituloDesc = document.createElement('div');
    tituloDesc.className = 'tarjeta-nombre';
    tituloDesc.textContent = 'Secretos y atajos descubiertos';
    vistaMapa.appendChild(tituloDesc);

    const descubiertos = [];
    for (const m of Juego.datos.MAPAS) {
      for (const obj of m.objetos || []) {
        if (
          ((obj.tipo === 'muro_secreto' || obj.tipo === 'zona_secreta') &&
            Juego.mapa.esSecretoDescubierto(obj.id)) ||
          ((obj.tipo === 'atajo' || obj.tipo === 'puerta_condicional') &&
            Juego.mapa.esAtajoDescubierto(obj.id))
        ) {
          descubiertos.push(m.nombre + ': ' + obj.nombre);
        }
      }
    }

    if (descubiertos.length === 0) {
      const vacio = document.createElement('p');
      vacio.className = 'inventario-vacio';
      vacio.textContent = 'Aún no has descubierto pasadizos secretos ni atajos.';
      vistaMapa.appendChild(vacio);
    } else {
      for (const txt of descubiertos) {
        const itemDesc = document.createElement('div');
        itemDesc.className = 'mapa-lista-item';
        itemDesc.textContent = txt;
        vistaMapa.appendChild(itemDesc);
      }
    }
  }


  function inicializarUI() {
    const btnReiniciar = document.getElementById('btn-reiniciar');
    if (btnReiniciar) {
      btnReiniciar.addEventListener('click', () => {
        Juego.nucleo.reiniciarProgreso();
      });
    }

    const btnReducir = document.getElementById('btn-reducir-efectos');
    if (btnReducir) {
      btnReducir.addEventListener('click', () => {
        Juego.nucleo.alternarReducirEfectos();
      });
    }
    Juego.nucleo.aplicarModoReducirEfectos();

    const btnDuelo = document.getElementById('btn-duelo');
    if (btnDuelo) {
      btnDuelo.addEventListener('click', () => {
        Juego.duelo.iniciarDuelo(Juego.datos.ENEMIGO_PRUEBA);
      });
    }

    const btnSalirDuelo = document.getElementById('btn-salir-duelo');
    if (btnSalirDuelo) {
      btnSalirDuelo.addEventListener('click', () => {
        Juego.duelo.cerrarDuelo();
      });
    }

    const btnToggleRegistro = document.getElementById('btn-toggle-registro');
    if (btnToggleRegistro) {
      btnToggleRegistro.addEventListener('click', () => {
        Juego.duelo.toggleRegistroDuelo();
      });
    }

    const btnVelDuelo = document.getElementById('btn-velocidad-duelo');
    if (btnVelDuelo) {
      btnVelDuelo.addEventListener('click', () => {
        Juego.duelo.alternarVelocidadDuelo();
      });
    }

    const btnOmitirDuelo = document.getElementById('btn-omitir-duelo');
    if (btnOmitirDuelo) {
      btnOmitirDuelo.addEventListener('click', () => {
        Juego.duelo.omitirAnimacionDuelo();
      });
    }

    const btnReducirDuelo = document.getElementById('btn-reducir-efectos-duelo');
    if (btnReducirDuelo) {
      btnReducirDuelo.addEventListener('click', () => {
        Juego.nucleo.alternarReducirEfectos();
      });
    }
    Juego.nucleo.aplicarModoReducirEfectos();

    const btnAbrirMazo = document.getElementById('btn-abrir-mazo');
    if (btnAbrirMazo) {
      btnAbrirMazo.addEventListener('click', () => {
        Juego.ui.alternarArmadoMazo(!Juego.estado.mostrandoArmadoMazo);
      });
    }

    const tabInv = document.getElementById('tab-inventario');
    if (tabInv) {
      tabInv.addEventListener('click', () => {
        cambiarPestana('inventario');
      });
    }

    const tabVest = document.getElementById('tab-vestuario');
    if (tabVest) {
      tabVest.addEventListener('click', () => {
        cambiarPestana('vestuario');
      });
    }

    const tabMapa = document.getElementById('tab-mapa');
    if (tabMapa) {
      tabMapa.addEventListener('click', () => {
        cambiarPestana('mapa');
      });
    }

    const tabCol = document.getElementById('tab-coleccion');
    if (tabCol) {
      tabCol.addEventListener('click', () => {
        cambiarPestana('coleccion');
      });
    }

    const tabDiario = document.getElementById('tab-diario');
    if (tabDiario) {
      tabDiario.addEventListener('click', () => {
        cambiarPestana('diario');
      });
    }

    const tabRel = document.getElementById('tab-reliquias');
    if (tabRel) {
      tabRel.addEventListener('click', () => {
        cambiarPestana('reliquias');
      });
    }

    if (Juego.economia && typeof Juego.economia.actualizarBarraEconomiaUI === 'function') {
      Juego.economia.actualizarBarraEconomiaUI(false);
    }

    const modalPre = document.getElementById('modal-precombate-jefe');
    if (modalPre && Juego.duelo && typeof Juego.duelo.cerrarPreCombateJefe === 'function') {
      modalPre.addEventListener('click', Juego.duelo.cerrarPreCombateJefe);
    }

    if (typeof Juego.ui.inicializarModalColeccion === 'function') {
      Juego.ui.inicializarModalColeccion();
    }
    if (typeof Juego.mapa.inicializarModalPuzzle === 'function') {
      Juego.mapa.inicializarModalPuzzle();
    }
    if (typeof Juego.mapa.inicializarModalDialogo === 'function') {
      Juego.mapa.inicializarModalDialogo();
    }
  }

  Object.assign(Juego.ui, {
    cambiarPestana: cambiarPestana,
    actualizarMapaUI: actualizarMapaUI,
    inicializarUI: inicializarUI
  });
})();

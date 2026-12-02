// === PESTANAS, RESUMEN DE MAPA E INICIALIZACION DE CONTROLES ===
(function () {
  'use strict';
  const Juego = window.Juego;

  let ultimoMapaDestacadoId = '';

  const MAPA_PESTANA_A_SECCION = {
    inventario: 'mochila',
    mochila: 'mochila',
    vestuario: 'personaje',
    personaje: 'personaje',
    mazo: 'mazo',
    mapa: 'mundo',
    mundo: 'mundo',
    coleccion: 'coleccion',
    diario: 'diario',
    reliquias: 'mochila',
    tienda: 'tienda',
    ajustes: 'ajustes'
  };

  function cambiarPestana(pestana) {
    Juego.estado.pestanaActiva = pestana;
    const seccionId = MAPA_PESTANA_A_SECCION[pestana];
    if (
      seccionId &&
      Juego.ui.secciones &&
      typeof Juego.ui.secciones.obtener === 'function' &&
      Juego.ui.secciones.obtener(seccionId)
    ) {
      Juego.ui.secciones.abrir(seccionId);
      return;
    }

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

  function actualizarSemillaUI() {
    const valEl = document.getElementById('semilla-actual-valor');
    if (valEl && Juego.semilla) {
      valEl.textContent =
        typeof Juego.semilla.codigoCompartible === 'function'
          ? Juego.semilla.codigoCompartible()
          : Juego.semilla.actual();
    }
  }

  function copiarSemillaAlPortapapeles() {
    const seed = Juego.semilla && typeof Juego.semilla.actual === 'function' ? Juego.semilla.actual() : '';
    if (!seed) return;
    const confirmar = () => {
      if (Juego.ui && typeof Juego.ui.mostrarMensajeNotificacion === 'function') {
        Juego.ui.mostrarMensajeNotificacion('Semilla copiada', seed);
      }
    };
    if (typeof navigator !== 'undefined' && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(seed).then(confirmar).catch(() => {});
      return;
    }
    try {
      const ta = document.createElement('textarea');
      ta.value = seed;
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      confirmar();
    } catch (_err) {}
  }

  function renderizarMapaEn(contenedor) {
    if (!contenedor) return;
    const mapa = Juego.mapa.obtenerMapaActual();
    contenedor.replaceChildren();
    const resumen = Juego.mapa.obtenerResumenExploracion();

    const gridResumen = document.createElement('div');
    gridResumen.className = 'mapa-resumen-grid';

    const crearStat = (etiqueta, valor) => {
      const caja = document.createElement('div');
      caja.className = 'mapa-stat-caja marco-pixel-tarjeta';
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
    contenedor.appendChild(gridResumen);

    const contActual =
      mapa && typeof Juego.mapa.obtenerContadoresRestantesMapa === 'function'
        ? Juego.mapa.obtenerContadoresRestantesMapa(mapa.id)
        : null;
    if (contActual && Array.isArray(contActual.porZona) && contActual.porZona.length > 0) {
      const tituloZonas = document.createElement('div');
      tituloZonas.className = 'tarjeta-nombre';
      tituloZonas.textContent = 'Cartas restantes por zona (mapa actual)';
      contenedor.appendChild(tituloZonas);

      const wrapZ = document.createElement('div');
      wrapZ.className = 'mapa-zonas-restantes';
      for (const z of contActual.porZona) {
        const rowZ = document.createElement('div');
        rowZ.className = 'mapa-lista-item';
        const sNom = document.createElement('span');
        sNom.textContent = z.nombreZona;
        const sQ = document.createElement('span');
        sQ.className = 'tarjeta-meta';
        sQ.textContent = z.restantes > 0 ? 'quedan ' + z.restantes : 'completa';
        rowZ.appendChild(sNom);
        rowZ.appendChild(sQ);
        wrapZ.appendChild(rowZ);
      }
      contenedor.appendChild(wrapZ);
    }

    const tituloMapas = document.createElement('div');
    tituloMapas.className = 'tarjeta-nombre';
    tituloMapas.textContent = 'Registro de zonas';
    contenedor.appendChild(tituloMapas);

    if (mapa && Juego.mundo && typeof Juego.mundo.obtenerRutasDesde === 'function') {
      const rutas = Juego.mundo.obtenerRutasDesde(mapa.id);
      if (rutas.length > 0) {
        const detRutas = document.createElement('details');
        detRutas.className = 'detalle-plegable';
        detRutas.open = true;
        const sumR = document.createElement('summary');
        const infoM = Juego.mundo.obtenerEstadoMundo ? Juego.mundo.obtenerEstadoMundo() : null;
        sumR.textContent =
          'Rutas desde aquí (' +
          rutas.length +
          ')' +
          (infoM && infoM.esMundoClasico ? ' · Mundo clásico' : '');
        detRutas.appendChild(sumR);
        for (const r of rutas) {
          const itemR = document.createElement('div');
          itemR.className = 'mapa-lista-item';
          itemR.textContent = r.texto;
          detRutas.appendChild(itemR);
        }
        contenedor.appendChild(detRutas);
      }
    }

    for (const m of Juego.datos.MAPAS) {
      const fila = document.createElement('div');
      fila.className = 'mapa-lista-item';
      if (m.id === Juego.estado.mapaActual) fila.classList.add('actual');

      const visitada = Juego.estado.zonasVisitadas.includes(m.id);
      const contM =
        typeof Juego.mapa.obtenerContadoresRestantesMapa === 'function'
          ? Juego.mapa.obtenerContadoresRestantesMapa(m.id)
          : null;
      const faltantes = contM
        ? contM.restantes
        : (m.objetos || [])
            .filter((o) => o.tipo === 'carta')
            .filter((o) => !Juego.estado.cartasObtenidas.includes(o.cartaId)).length;

      const izq = document.createElement('span');
      izq.textContent = m.nombre + (m.cultura ? ' (' + m.cultura + ')' : '');

      const der = document.createElement('span');
      der.className = 'tarjeta-meta';
      if (m.id === Juego.estado.mapaActual) {
        der.textContent = 'Actual · quedan ' + faltantes;
      } else if (visitada) {
        der.textContent = 'Visitada · quedan ' + faltantes;
      } else {
        der.textContent = 'Sin explorar · quedan ' + faltantes;
      }

      fila.appendChild(izq);
      fila.appendChild(der);
      contenedor.appendChild(fila);
    }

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

    const detDesc = document.createElement('details');
    detDesc.className = 'detalle-plegable';
    detDesc.open = descubiertos.length > 0 && descubiertos.length <= 5;
    const sumDesc = document.createElement('summary');
    sumDesc.textContent = 'Secretos y atajos descubiertos (' + descubiertos.length + ')';
    detDesc.appendChild(sumDesc);

    if (descubiertos.length === 0) {
      const vacio = document.createElement('p');
      vacio.className = 'inventario-vacio';
      vacio.textContent = 'Aún no has descubierto pasadizos secretos ni atajos.';
      detDesc.appendChild(vacio);
    } else {
      for (const txt of descubiertos) {
        const itemDesc = document.createElement('div');
        itemDesc.className = 'mapa-lista-item';
        itemDesc.textContent = txt;
        detDesc.appendChild(itemDesc);
      }
    }
    contenedor.appendChild(detDesc);
  }

  function actualizarMapaUI() {
    actualizarSemillaUI();
    const mapa = Juego.mapa.obtenerMapaActual();
    const nombreActual = document.getElementById('mapa-nombre-actual');
    const detalleActual = document.getElementById('mapa-detalle-actual');
    const badgeCartas = document.getElementById('mapa-contador-cartas');
    if (mapa && nombreActual) {
      nombreActual.textContent =
        mapa.nombre + (mapa.cultura ? ' (' + mapa.cultura + ')' : ' (Zona Central)');
      if (ultimoMapaDestacadoId !== mapa.id) {
        ultimoMapaDestacadoId = mapa.id;
        if (typeof Juego.ui.destacarNombreMapaHUD === 'function') {
          Juego.ui.destacarNombreMapaHUD();
        }
      }
    }
    if (mapa && detalleActual) {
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
      const cont =
        typeof Juego.mapa.obtenerContadoresRestantesMapa === 'function'
          ? Juego.mapa.obtenerContadoresRestantesMapa(mapa.id)
          : null;
      const cartasDelMapa = (mapa.objetos || []).filter((o) => o.tipo === 'carta');
      const total = cont ? cont.total : cartasDelMapa.length;
      const obtenidas = cont
        ? cont.recogidas
        : cartasDelMapa.filter((o) => Juego.estado.cartasObtenidas.includes(o.cartaId)).length;
      const quedan = Math.max(0, total - obtenidas);
      badgeCartas.textContent =
        total > 0
          ? 'Cartas: ' + obtenidas + '/' + total + ' (quedan ' + quedan + ')'
          : 'Zona central';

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

    const cuerpoSeccion = document.getElementById('panel-seccion-cuerpo');
    if (
      cuerpoSeccion &&
      Juego.ui.secciones &&
      typeof Juego.ui.secciones.activa === 'function' &&
      Juego.ui.secciones.activa() === 'mundo'
    ) {
      renderizarMapaEn(cuerpoSeccion);
    }

    const vistaMapa = document.getElementById('vista-mapa');
    if (vistaMapa) renderizarMapaEn(vistaMapa);
  }


  function inicializarUI() {
    const btnReiniciar = document.getElementById('btn-reiniciar');
    if (btnReiniciar) {
      btnReiniciar.addEventListener('click', () => {
        Juego.nucleo.reiniciarProgreso();
      });
    }

    const btnCopiarSemilla = document.getElementById('btn-copiar-semilla');
    if (btnCopiarSemilla) {
      btnCopiarSemilla.addEventListener('click', copiarSemillaAlPortapapeles);
    }

    const btnNuevaSemilla = document.getElementById('btn-nueva-partida-semilla');
    if (btnNuevaSemilla) {
      btnNuevaSemilla.addEventListener('click', () => {
        const input = document.getElementById('input-semilla-nueva');
        const val = input ? input.value : '';
        if (input) input.value = '';
        Juego.nucleo.reiniciarProgreso(val);
      });
    }
    actualizarSemillaUI();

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
        if (Juego.ui.secciones && Juego.ui.secciones.obtener('mazo')) {
          Juego.ui.secciones.abrir('mazo');
        } else {
          Juego.ui.alternarArmadoMazo(!Juego.estado.mostrandoArmadoMazo);
        }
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
    renderizarMapaEn: renderizarMapaEn,
    actualizarMapaUI: actualizarMapaUI,
    actualizarSemillaUI: actualizarSemillaUI,
    copiarSemillaAlPortapapeles: copiarSemillaAlPortapapeles,
    inicializarUI: inicializarUI
  });
})();

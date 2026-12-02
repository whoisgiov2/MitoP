// === SISTEMA DE NPCS, DIALOGOS PROGRESIVOS Y MARCADORES ===
(function () {
  'use strict';
  const Juego = window.Juego;

  const ETIQUETAS_ROL = {
    guia_local: 'Guía local',
    erudito: 'Erudito',
    cartografo: 'Cartógrafo',
    guardian: 'Guardián',
    viajero: 'Viajero',
    estratega: 'Estratega',
    mercader: 'Mercader'
  };

  let dialogoActivo = null;

  function modalVisible(id) {
    if (typeof document === 'undefined') return false;
    const el = document.getElementById(id);
    return Boolean(el && !el.classList.contains('oculto'));
  }

  function estaDialogoAbierto() {
    return (
      Boolean(dialogoActivo) ||
      modalVisible('modal-dialogo') ||
      modalVisible('modal-tienda') ||
      modalVisible('modal-precombate-jefe')
    );
  }

  function resolverUbicacionNpc(npc) {
    if (!npc) return null;
    if (Array.isArray(npc.ubicacionesPorProgreso)) {
      for (const ub of npc.ubicacionesPorProgreso) {
        if (Juego.mapa.evaluarCondicionGenerica(ub.condicion, { npcId: npc.id })) {
          return { mapa: ub.mapa, x: ub.posicion.x, y: ub.posicion.y };
        }
      }
    }
    if (!npc.posicion) return null;
    return { mapa: npc.mapa, x: npc.posicion.x, y: npc.posicion.y };
  }

  function obtenerNpcsEnMapa(mapaId) {
    const targetMapa = mapaId || Juego.estado.mapaActual;
    const lista = [];
    for (const npc of Juego.datos.NPCS || []) {
      const ub = resolverUbicacionNpc(npc);
      if (ub && ub.mapa === targetMapa) {
        lista.push({
          ...npc,
          posicionActual: { x: ub.x, y: ub.y }
        });
      }
    }
    return lista;
  }

  function obtenerNpcEnTile(x, y, mapaId) {
    return (
      obtenerNpcsEnMapa(mapaId).find(
        (n) => n.posicionActual && n.posicionActual.x === x && n.posicionActual.y === y
      ) || null
    );
  }

  function seleccionarBloqueDialogo(npc) {
    const lista = Array.isArray(npc.dialogos) ? npc.dialogos : [];
    for (const d of lista) {
      if (Juego.mapa.evaluarCondicionGenerica(d.condicion, { npcId: npc.id })) {
        return d;
      }
    }
    return lista[lista.length - 1] || { lineas: ['...'], opciones: [] };
  }

  function cerrarDialogoNpc() {
    dialogoActivo = null;
    const modal = document.getElementById('modal-dialogo');
    if (modal) {
      modal.classList.add('oculto');
      modal.replaceChildren();
    }
  }

  function elegirOpcionDialogo(idx) {
    if (!dialogoActivo) return;
    const opciones = dialogoActivo.bloque.opciones || [];
    const opc = opciones[idx];
    if (!opc) return;

    const npc = dialogoActivo.npc;
    if (opc.establecerBandera) {
      Juego.mapa.establecerBanderaNpc(npc.id, opc.establecerBandera, true);
    }
    if (opc.registraDiario) {
      Juego.mapa.registrarEntradaDiario({
        id: opc.registraDiario.id,
        tipo: opc.registraDiario.tipo || 'pista',
        mapa: (npc.posicionActual && npc.mapa) || Juego.estado.mapaActual,
        titulo: opc.registraDiario.titulo,
        texto: opc.registraDiario.texto
      });
    }
    if (opc.marcarMinimapa) {
      const listaMk = Array.isArray(opc.marcarMinimapa)
        ? opc.marcarMinimapa
        : [opc.marcarMinimapa];
      for (const mk of listaMk) {
        Juego.mapa.agregarMarcadorMinimapa(mk);
      }
    }
    if (opc.recompensa) {
      Juego.mapa.otorgarRecompensaSitio(opc.recompensa, null);
    }

    Juego.nucleo.guardarProgreso();
    if (typeof Juego.ui.actualizarDiarioUI === 'function') {
      Juego.ui.actualizarDiarioUI();
    }
    Juego.mapa.renderizar();

    dialogoActivo.lineas = Array.isArray(opc.respuesta) && opc.respuesta.length > 0
      ? opc.respuesta
      : ['Entendido.'];
    dialogoActivo.indiceLinea = 0;
    dialogoActivo.enRespuesta = true;
    renderizarDialogoNpc();
  }

  function avanzarDialogoNpc() {
    if (!dialogoActivo) return;
    if (dialogoActivo.indiceLinea < dialogoActivo.lineas.length - 1) {
      dialogoActivo.indiceLinea += 1;
      renderizarDialogoNpc();
      return;
    }
    if (
      dialogoActivo.enRespuesta ||
      !dialogoActivo.bloque.opciones ||
      dialogoActivo.bloque.opciones.length === 0
    ) {
      cerrarDialogoNpc();
    }
  }

  function renderizarDialogoNpc() {
    const modal = document.getElementById('modal-dialogo');
    if (!modal || !dialogoActivo) return;
    const npc = dialogoActivo.npc;
    const textoActual = dialogoActivo.lineas[dialogoActivo.indiceLinea] || '';
    const esUltimaLinea = dialogoActivo.indiceLinea >= dialogoActivo.lineas.length - 1;
    const opciones =
      !dialogoActivo.enRespuesta && esUltimaLinea
        ? dialogoActivo.bloque.opciones || []
        : [];

    modal.classList.remove('oculto');
    modal.replaceChildren();

    const caja = document.createElement('div');
    caja.className = 'modal-exploracion-caja dialogo-caja';
    caja.addEventListener('click', (e) => e.stopPropagation());

    const cab = document.createElement('div');
    cab.className = 'dialogo-cabecera';

    if (npc.sprite) {
      const retrato = document.createElement('canvas');
      retrato.width = 48;
      retrato.height = 48;
      retrato.className = 'mini-sprite-canvas';
      const rctx = retrato.getContext('2d');
      if (rctx) {
        rctx.imageSmoothingEnabled = false;
        Juego.mapa.dibujarSprite(rctx, npc.sprite, 0, 0, 3);
      }
      cab.appendChild(retrato);
    }

    const idWrap = document.createElement('div');
    idWrap.className = 'dialogo-identidad';
    const nom = document.createElement('strong');
    nom.textContent = npc.nombre;
    const rol = document.createElement('span');
    rol.className = 'etiqueta-rareza';
    rol.textContent = ETIQUETAS_ROL[npc.rol] || npc.rol || 'Explorador';
    idWrap.appendChild(nom);
    idWrap.appendChild(rol);
    cab.appendChild(idWrap);

    const textoBox = document.createElement('p');
    textoBox.className = 'dialogo-texto';
    textoBox.textContent = textoActual;

    caja.appendChild(cab);
    caja.appendChild(textoBox);

    if (opciones.length > 0) {
      const listaOpc = document.createElement('div');
      listaOpc.className = 'dialogo-opciones';
      opciones.forEach((opc, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn-secundario dialogo-opc-btn';
        btn.textContent = idx + 1 + '. ' + opc.texto;
        btn.addEventListener('click', () => elegirOpcionDialogo(idx));
        listaOpc.appendChild(btn);
      });
      caja.appendChild(listaOpc);
    }

    const pie = document.createElement('div');
    pie.className = 'dialogo-pie';

    const btnSig = document.createElement('button');
    btnSig.type = 'button';
    btnSig.className = 'btn-primario';
    btnSig.textContent = !esUltimaLinea
      ? 'Siguiente (E / Espacio)'
      : opciones.length > 0
        ? 'Elige una opción (1-' + opciones.length + ')'
        : 'Finalizar (E / Esc)';
    btnSig.disabled = esUltimaLinea && opciones.length > 0;
    btnSig.addEventListener('click', avanzarDialogoNpc);

    const btnSalir = document.createElement('button');
    btnSalir.type = 'button';
    btnSalir.className = 'btn-secundario';
    btnSalir.textContent = 'Cerrar (Esc)';
    btnSalir.addEventListener('click', cerrarDialogoNpc);

    pie.appendChild(btnSig);
    pie.appendChild(btnSalir);
    caja.appendChild(pie);
    modal.appendChild(caja);
  }

  function iniciarDialogoNpc(npc) {
    if (!npc) return false;
    const visitasPrevias = Juego.mapa.obtenerVisitasNpc(npc.id);
    Juego.mapa.establecerBanderaNpc(npc.id, '_visitas', visitasPrevias + 1);
    Juego.mapa.establecerBanderaNpc(npc.id, 'hablado', true);

    const tipoNpc = npc.tipo || npc.rol;
    if (tipoNpc === 'estratega' && Juego.ui && typeof Juego.ui.abrirModalEstratega === 'function') {
      Juego.nucleo.guardarProgreso();
      Juego.ui.abrirModalEstratega(npc);
      return true;
    }
    if (tipoNpc === 'mercader' && Juego.ui && typeof Juego.ui.abrirModalTienda === 'function') {
      Juego.nucleo.guardarProgreso();
      Juego.ui.abrirModalTienda(npc);
      return true;
    }

    const bloque = seleccionarBloqueDialogo(npc);
    if (bloque.registraDiario) {
      Juego.mapa.registrarEntradaDiario({
        id: bloque.registraDiario.id,
        tipo: bloque.registraDiario.tipo || 'pista',
        mapa: Juego.estado.mapaActual,
        titulo: bloque.registraDiario.titulo,
        texto: bloque.registraDiario.texto
      });
    }
    Juego.nucleo.guardarProgreso();

    dialogoActivo = {
      npc: npc,
      bloque: bloque,
      lineas: Array.isArray(bloque.lineas) ? bloque.lineas : ['...'],
      indiceLinea: 0,
      enRespuesta: false
    };
    renderizarDialogoNpc();
    return true;
  }

  function manejarTecladoDialogo(evento) {
    if (evento.key === 'Escape') {
      if (modalVisible('modal-tienda') && Juego.ui && typeof Juego.ui.cerrarModalTienda === 'function') {
        evento.preventDefault();
        Juego.ui.cerrarModalTienda();
        return;
      }
      if (modalVisible('modal-precombate-jefe') && Juego.duelo && typeof Juego.duelo.cerrarPreCombateJefe === 'function') {
        evento.preventDefault();
        Juego.duelo.cerrarPreCombateJefe();
        return;
      }
      if (dialogoActivo || modalVisible('modal-dialogo')) {
        evento.preventDefault();
        cerrarDialogoNpc();
        return;
      }
    }
    if (!dialogoActivo) return;
    const esUltimaLinea = dialogoActivo.indiceLinea >= dialogoActivo.lineas.length - 1;
    const opciones =
      !dialogoActivo.enRespuesta && esUltimaLinea
        ? dialogoActivo.bloque.opciones || []
        : [];

    if (opciones.length > 0 && /^[1-4]$/.test(evento.key)) {
      const idx = Number(evento.key) - 1;
      if (idx < opciones.length) {
        evento.preventDefault();
        elegirOpcionDialogo(idx);
      }
      return;
    }

    if (Juego.nucleo.TECLAS_INTERACCION.has(evento.key)) {
      evento.preventDefault();
      avanzarDialogoNpc();
    }
  }

  function inicializarModalDialogo() {
    const modal = document.getElementById('modal-dialogo');
    if (modal) {
      modal.addEventListener('click', cerrarDialogoNpc);
    }
  }

  Object.assign(Juego.mapa, {
    obtenerNpcsEnMapa: obtenerNpcsEnMapa,
    obtenerNpcEnTile: obtenerNpcEnTile,
    estaDialogoAbierto: estaDialogoAbierto,
    iniciarDialogoNpc: iniciarDialogoNpc,
    avanzarDialogoNpc: avanzarDialogoNpc,
    cerrarDialogoNpc: cerrarDialogoNpc,
    manejarTecladoDialogo: manejarTecladoDialogo,
    inicializarModalDialogo: inicializarModalDialogo
  });
})();

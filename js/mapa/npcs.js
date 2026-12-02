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

  function enriquecerBloqueConHallazgosYPistas(npc, baseBloque) {
    const bloque = {
      lineas: Array.isArray(baseBloque.lineas) ? baseBloque.lineas.slice() : ['...'],
      opciones: Array.isArray(baseBloque.opciones) ? baseBloque.opciones.slice() : [],
      registraDiario: baseBloque.registraDiario || null
    };

    const hallazgosNpc =
      typeof Juego.mapa.obtenerHallazgosDeNpc === 'function'
        ? Juego.mapa.obtenerHallazgosDeNpc(npc.id)
        : [];
    for (const h of hallazgosNpc) {
      const carta = Juego.mapa.obtenerCartaPorId(h.cartaId);
      if (!carta) continue;
      const etiqueta = h.foranea
        ? 'Examinar carta viajera (' + carta.nombre + ')'
        : 'Aceptar carta: ' + carta.nombre;
      bloque.opciones.push({
        texto: etiqueta,
        hallazgoNpc: h,
        respuesta: h.foranea
          ? [
              'Traigo conmigo la carta de ' +
                carta.nombre +
                ', llegada desde tierras de ' +
                (h.origenViaje || carta.cultura) +
                '.',
              'He anotado la historia de su viaje en tu Diario.'
            ]
          : ['Guardo esta carta para quien sepa leer sus mitos: ' + carta.nombre + '.']
      });
    }

    const rolNpc = npc.tipo || npc.rol;
    if (Juego.puzles && typeof Juego.puzles.obtenerFragmentosDeNpc === 'function') {
      const fragsNpc = Juego.puzles.obtenerFragmentosDeNpc(npc.id);
      const descSet = new Set((Juego.estado && Juego.estado.fragmentosPistasDescubiertos) || []);
      for (const f of fragsNpc) {
        if (descSet.has(f.id)) continue;
        bloque.opciones.push({
          texto: 'Copiar apunte de mecanismo: ' + f.titulo,
          fragmentoPuzzle: f,
          respuesta: [
            f.texto,
            'He copiado este dibujo exacto en tu Diario del Explorador.'
          ]
        });
      }
    }

    if (rolNpc === 'cartografo' || rolNpc === 'guia_local' || rolNpc === 'erudito') {
      if (Juego.mundo && typeof Juego.mundo.obtenerRutasDesde === 'function') {
        const mapaIdActual = (npc.posicionActual && npc.mapa) || npc.mapa || Juego.estado.mapaActual;
        const rutas = Juego.mundo.obtenerRutasDesde(mapaIdActual);
        if (rutas.length > 0) {
          bloque.opciones.push({
            texto: 'Consultar rutas y salidas actuales',
            respuesta: rutas.slice(0, 6).map((r) => r.texto)
          });
        }
      }
      bloque.opciones.push({
        texto: 'Pedir pista de zona aproximada',
        pedirPistaAproximada: true,
        respuesta: ['Consulta tu Diario o el halo aproximado en el minimapa.']
      });
    }

    return bloque;
  }

  function seleccionarBloqueDialogo(npc) {
    const lista = Array.isArray(npc.dialogos) ? npc.dialogos : [];
    let elegido = lista[lista.length - 1] || { lineas: ['...'], opciones: [] };
    for (const d of lista) {
      if (Juego.mapa.evaluarCondicionGenerica(d.condicion, { npcId: npc.id })) {
        elegido = d;
        break;
      }
    }
    return enriquecerBloqueConHallazgosYPistas(npc, elegido);
  }

  function cerrarDialogoNpc() {
    dialogoActivo = null;
    const modal = document.getElementById('modal-dialogo');
    if (modal) {
      modal.classList.add('oculto');
      modal.replaceChildren();
    }
  }

  function maxLineasDialogo() {
    return (Juego.config && Juego.config.UI && Juego.config.UI.MAX_LINEAS_DIALOGO) || 3;
  }

  function paginarLineasDialogo(lineas) {
    const origen = Array.isArray(lineas) && lineas.length > 0 ? lineas : ['...'];
    const maxLineas = maxLineasDialogo();
    const maxChars = maxLineas * 64;
    const salida = [];
    for (const raw of origen) {
      const txt = String(raw || '').trim();
      if (!txt) continue;
      if (txt.length <= maxChars) {
        salida.push(txt);
        continue;
      }
      const palabras = txt.split(/\s+/);
      let actual = '';
      for (const p of palabras) {
        if ((actual + ' ' + p).trim().length > maxChars && actual) {
          salida.push(actual.trim());
          actual = p;
        } else {
          actual = actual ? actual + ' ' + p : p;
        }
      }
      if (actual.trim()) salida.push(actual.trim());
    }
    return salida.length > 0 ? salida : ['...'];
  }

  function registrarHistorialDialogo(npc, lineas) {
    if (!Juego.estado) return;
    if (!Array.isArray(Juego.estado.historialDialogos)) {
      Juego.estado.historialDialogos = [];
    }
    const texto = (Array.isArray(lineas) ? lineas : [lineas]).filter(Boolean).join(' ');
    if (!texto) return;
    const ult = Juego.estado.historialDialogos[Juego.estado.historialDialogos.length - 1];
    if (ult && ult.npcId === npc.id && ult.texto === texto) return;
    const mapaObj =
      Juego.mapa && typeof Juego.mapa.obtenerMapaActual === 'function'
        ? Juego.mapa.obtenerMapaActual()
        : null;
    Juego.estado.historialDialogos.push({
      npcId: npc.id,
      npc: npc.nombre || npc.id,
      mapa: Juego.estado.mapaActual,
      mapaNombre: mapaObj ? mapaObj.nombre : Juego.estado.mapaActual,
      texto: texto
    });
    if (Juego.estado.historialDialogos.length > 80) {
      Juego.estado.historialDialogos.shift();
    }
  }

  function registrarMercaderConocido(npc) {
    if (!Juego.estado || !npc || !npc.id) return;
    if (!Array.isArray(Juego.estado.mercaderesConocidos)) {
      Juego.estado.mercaderesConocidos = [];
    }
    if (!Juego.estado.mercaderesConocidos.includes(npc.id)) {
      Juego.estado.mercaderesConocidos.push(npc.id);
      if (Juego.ui && Juego.ui.secciones && typeof Juego.ui.secciones.marcarNovedad === 'function') {
        Juego.ui.secciones.marcarNovedad('tienda', true);
      }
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
    if (opc.fragmentoPuzzle) {
      const fp = opc.fragmentoPuzzle;
      if (!Array.isArray(Juego.estado.fragmentosPistasDescubiertos)) {
        Juego.estado.fragmentosPistasDescubiertos = [];
      }
      if (!Juego.estado.fragmentosPistasDescubiertos.includes(fp.id)) {
        Juego.estado.fragmentosPistasDescubiertos.push(fp.id);
      }
      Juego.mapa.registrarEntradaDiario({
        id: 'diario_' + fp.id,
        tipo: 'pista',
        mapa: (npc.posicionActual && npc.mapa) || Juego.estado.mapaActual,
        slotId: fp.slotId,
        dibujo: fp.dibujo || null,
        titulo: fp.titulo,
        texto: fp.texto + ' (Compartido por ' + npc.nombre + ')'
      });
    }
    if (opc.hallazgoNpc) {
      const h = opc.hallazgoNpc;
      if (!Array.isArray(Juego.estado.hallazgosRecogidos)) Juego.estado.hallazgosRecogidos = [];
      if (h.hallazgoId && !Juego.estado.hallazgosRecogidos.includes(h.hallazgoId)) {
        Juego.estado.hallazgosRecogidos.push(h.hallazgoId);
      }
      const res = Juego.mapa.otorgarCarta(h.cartaId);
      if (res) {
        if (h.foranea && typeof Juego.mapa.registrarNotaViajeSiForanea === 'function') {
          Juego.mapa.registrarNotaViajeSiForanea(
            res.carta,
            true,
            h.origenViaje || res.carta.cultura,
            (npc.posicionActual && npc.mapa) || Juego.estado.mapaActual
          );
        }
        Juego.ui.mostrarNotificacion(res.carta, res);
        Juego.ui.mostrarAnimacionCartaRecogida(res, Boolean(h.foranea));
        Juego.ui.actualizarInventarioUI();
        Juego.ui.actualizarVestuarioUI();
        Juego.ui.actualizarMapaUI();
      }
    }
    if (opc.pedirPistaAproximada && typeof Juego.mapa.obtenerPistaAproximadaMapa === 'function') {
      const pista = Juego.mapa.obtenerPistaAproximadaMapa(Juego.estado.mapaActual);
      if (pista) {
        Juego.mapa.agregarMarcadorMinimapa({
          id: 'pista_area_' + pista.mapaId + '_' + pista.zonaId,
          mapa: pista.mapaId,
          x: pista.centroAprox.x,
          y: pista.centroAprox.y,
          tipo: 'radio',
          radio: pista.radio,
          etiqueta: 'Zona aproximada: ' + pista.zonaNombre,
          color: '#22d3ee'
        });
        Juego.mapa.registrarEntradaDiario({
          id: 'pista_zona_' + pista.mapaId + '_' + pista.zonaId,
          tipo: 'pista',
          mapa: pista.mapaId,
          titulo: 'Pista de zona: ' + pista.zonaNombre,
          texto:
            'Según ' +
            npc.nombre +
            ', en la zona "' +
            pista.zonaNombre +
            '" aún quedan aproximadamente ' +
            pista.restantesEnZona +
            ' carta(s) por encontrar (área marcada en el minimapa, sin posición exacta).'
        });
        opc.respuesta = [
          'Mis mapas señalan movimientos recientes en la zona "' +
            pista.zonaNombre +
            '" (quedan ' +
            pista.restantesEnZona +
            ' allí). He marcado el área aproximada en tu minimapa.'
        ];
      } else {
        opc.respuesta = ['Ya has recogido todas las cartas registradas en este mapa.'];
      }
    }
    if (opc.abrirTiendaNpc && Juego.ui && typeof Juego.ui.abrirModalTienda === 'function') {
      cerrarDialogoNpc();
      Juego.ui.abrirModalTienda(npc);
      return;
    }

    const respLineas = Array.isArray(opc.respuesta) && opc.respuesta.length > 0
      ? opc.respuesta
      : ['Entendido.'];
    registrarHistorialDialogo(npc, respLineas);
    Juego.nucleo.guardarProgreso();
    if (typeof Juego.ui.actualizarDiarioUI === 'function') {
      Juego.ui.actualizarDiarioUI();
    }
    Juego.mapa.renderizar();

    dialogoActivo.lineas = paginarLineasDialogo(respLineas);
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
    if (tipoNpc === 'mercader') {
      registrarMercaderConocido(npc);
    }
    if (tipoNpc === 'mercader' && Juego.ui && typeof Juego.ui.abrirModalTienda === 'function') {
      const hallazgosMerc =
        typeof Juego.mapa.obtenerHallazgosDeNpc === 'function'
          ? Juego.mapa.obtenerHallazgosDeNpc(npc.id)
          : [];
      if (hallazgosMerc.length === 0) {
        Juego.nucleo.guardarProgreso();
        Juego.ui.abrirModalTienda(npc);
        return true;
      }
    }

    let bloque = seleccionarBloqueDialogo(npc);
    if (tipoNpc === 'mercader' && Juego.ui && typeof Juego.ui.abrirModalTienda === 'function') {
      bloque = {
        ...bloque,
        lineas: ['¡Bienvenido! Antes de ver mis mercancías, mira lo que llegó con las caravanas.'],
        opciones: [
          ...bloque.opciones.filter((o) => o.hallazgoNpc),
          { texto: 'Abrir tienda', abrirTiendaNpc: true }
        ]
      };
    }
    if (bloque.registraDiario) {
      Juego.mapa.registrarEntradaDiario({
        id: bloque.registraDiario.id,
        tipo: bloque.registraDiario.tipo || 'pista',
        mapa: Juego.estado.mapaActual,
        titulo: bloque.registraDiario.titulo,
        texto: bloque.registraDiario.texto
      });
    }
    const lineasBloque = Array.isArray(bloque.lineas) ? bloque.lineas : ['...'];
    registrarHistorialDialogo(npc, lineasBloque);
    Juego.nucleo.guardarProgreso();

    dialogoActivo = {
      npc: npc,
      bloque: bloque,
      lineas: paginarLineasDialogo(lineasBloque),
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

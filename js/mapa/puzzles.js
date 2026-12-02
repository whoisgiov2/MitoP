// === SISTEMA DE PUZZLES DATA-DRIVEN Y PISTAS GRADUALES ===
(function () {
  'use strict';
  const Juego = window.Juego;

  let estadoPuzzleActual = null;

  function estaPuzzleAbierto() {
    if (Juego.puzles && typeof Juego.puzles.estaPanelAbierto === 'function' && Juego.puzles.estaPanelAbierto()) {
      return true;
    }
    return Boolean(estadoPuzzleActual);
  }

  function obtenerPuzzlePorId(id) {
    if (Juego.estado && Juego.estado.puzlesInstancias && Juego.estado.puzlesInstancias[id]) {
      return Juego.estado.puzlesInstancias[id];
    }
    return (Juego.datos.PUZZLES || []).find((p) => p.id === id) || null;
  }

  function cerrarPuzzle() {
    estadoPuzzleActual = null;
    if (Juego.ui && Juego.ui.diario && typeof Juego.ui.diario.cerrarLateral === 'function') {
      Juego.ui.diario.cerrarLateral();
    }
    if (Juego.puzles && typeof Juego.puzles.cerrarPanel === 'function') {
      Juego.puzles.cerrarPanel();
    }
    const modal = document.getElementById('modal-puzzle');
    if (modal) {
      modal.classList.add('oculto');
      modal.classList.remove('vista-dividida');
      modal.replaceChildren();
    }
  }

  function obtenerProgresoPista(puzzleId) {
    const reg =
      Juego.estado.puzzlesProgreso && Juego.estado.puzzlesProgreso[puzzleId];
    return reg && typeof reg.pistaNivel === 'number' ? reg.pistaNivel : 0;
  }

  function revelarSiguientePista(puzzle) {
    if (!puzzle || !Array.isArray(puzzle.pistas)) return;
    if (!Juego.estado.puzzlesProgreso) Juego.estado.puzzlesProgreso = {};
    const actual = obtenerProgresoPista(puzzle.id);
    if (actual < puzzle.pistas.length) {
      const nuevoNivel = actual + 1;
      Juego.estado.puzzlesProgreso[puzzle.id] = { pistaNivel: nuevoNivel };
      Juego.mapa.registrarEntradaDiario({
        id: 'pista_' + puzzle.id + '_n' + nuevoNivel,
        tipo: 'pista',
        mapa: estadoPuzzleActual && estadoPuzzleActual.sitio ? estadoPuzzleActual.sitio.mapa : Juego.estado.mapaActual,
        titulo: 'Pista (' + puzzle.nombre + ' · Nv.' + nuevoNivel + ')',
        texto: puzzle.pistas[nuevoNivel - 1]
      });
      Juego.nucleo.guardarProgreso();
    }
    renderizarPuzzle();
  }

  function completarPuzzle(puzzle) {
    const sitio = estadoPuzzleActual ? estadoPuzzleActual.sitio : null;
    if (!Juego.mapa.estaPuzzleResuelto(puzzle.id)) {
      Juego.estado.puzzlesResueltos.push(puzzle.id);
    }
    const cartasOtorgadas = [];
    const premios = Juego.mapa.otorgarRecompensaSitio(puzzle.recompensa, sitio, {
      diferirAnimacionCarta: true,
      cartasOtorgadas: cartasOtorgadas
    });
    if (sitio && sitio.posicion) {
      const px = sitio.posicion.x * Juego.config.TILE_SIZE + 8;
      const py = sitio.posicion.y * Juego.config.TILE_SIZE + 8;
      Juego.nucleo.lanzarDestello(px, py, '#facc15', 22);
      Juego.nucleo.lanzarBrillos(px, py, '#38bdf8', 14);
      Juego.nucleo.sacudirMapa(2.0, 0.25);
    }
    cerrarPuzzle();
    let pistasArchivadas = 0;
    if (Juego.ui && Juego.ui.diario && typeof Juego.ui.diario.archivarPorPuzzle === 'function') {
      pistasArchivadas = Juego.ui.diario.archivarPorPuzzle(puzzle.id) || 0;
    }
    Juego.nucleo.marcarMinimapaSucio();
    Juego.nucleo.guardarProgreso();
    if (Juego.ui && Juego.ui.recompensas && typeof Juego.ui.recompensas.mostrarPuzzleCompletado === 'function') {
      const mapaObj = sitio && sitio.mapa && Juego.mapa.obtenerMapaPorId ? Juego.mapa.obtenerMapaPorId(sitio.mapa) : null;
      Juego.ui.recompensas.mostrarPuzzleCompletado({
        puzzleId: puzzle.id,
        nombre: puzzle.nombre,
        cultura: (mapaObj && mapaObj.cultura) || 'central',
        premios: premios,
        cartas: cartasOtorgadas,
        pistasArchivadas: pistasArchivadas,
        feedback: 'El mecanismo antiguo ha despertado.'
      });
    } else {
      Juego.ui.mostrarMensajeNotificacion(
        '¡Puzzle resuelto: ' + puzzle.nombre + '!',
        premios.length > 0 ? premios.join(' · ') : 'El mecanismo antiguo ha despertado.'
      );
    }
    Juego.ui.actualizarMapaUI();
    if (typeof Juego.ui.actualizarDiarioUI === 'function') {
      Juego.ui.actualizarDiarioUI();
    }
    Juego.mapa.renderizar();
  }

  function evaluarSolucionActual() {
    if (!estadoPuzzleActual) return;
    const puzzle = estadoPuzzleActual.puzzle;
    const tipo = puzzle.tipo;

    if (tipo === 'secuencia') {
      const seq = estadoPuzzleActual.secuencia;
      if (seq.length < puzzle.solucion.length) return;
      const ok = puzzle.solucion.every((val, i) => seq[i] === val);
      if (ok) {
        completarPuzzle(puzzle);
      } else {
        estadoPuzzleActual.secuencia = [];
        estadoPuzzleActual.errorMsg = 'El orden no coincide. Observa tus pistas e inténtalo de nuevo.';
        renderizarPuzzle();
      }
    } else if (tipo === 'alineacion') {
      const ok = puzzle.solucion.every(
        (val, i) => estadoPuzzleActual.alineacion[i] === val
      );
      if (ok) {
        completarPuzzle(puzzle);
      } else {
        estadoPuzzleActual.errorMsg = 'La alineación aún no encaja con la inscripción.';
        renderizarPuzzle();
      }
    } else if (tipo === 'ofrenda') {
      const cartaId = estadoPuzzleActual.cartaSeleccionada;
      if (!cartaId) return;
      const carta = Juego.mapa.obtenerCartaPorId(cartaId);
      const req = puzzle.solucion;
      const cumple =
        carta &&
        (Array.isArray(req)
          ? req.some((tok) => Juego.duelo.cartaCumpleToken(carta, tok))
          : Juego.duelo.cartaCumpleToken(carta, req));
      if (cumple) {
        completarPuzzle(puzzle);
      } else {
        estadoPuzzleActual.errorMsg = 'Esa carta no despierta el monumento.';
        estadoPuzzleActual.rechazoPendiente = true;
        renderizarPuzzle();
      }
    } else if (tipo === 'inscripcion') {
      const eleccion = estadoPuzzleActual.secuencia;
      if (eleccion.length < puzzle.solucion.length) return;
      const ok = puzzle.solucion.every((val, i) => eleccion[i] === val);
      if (ok) {
        completarPuzzle(puzzle);
      } else {
        estadoPuzzleActual.secuencia = [];
        estadoPuzzleActual.errorMsg = 'Los fragmentos combinados no concuerdan.';
        renderizarPuzzle();
      }
    }
  }

  function renderizarPuzzle() {
    const modal = document.getElementById('modal-puzzle');
    if (!modal || !estadoPuzzleActual) return;
    const puzzle = estadoPuzzleActual.puzzle;

    modal.classList.remove('oculto');
    modal.replaceChildren();

    const caja = document.createElement('div');
    caja.className = 'modal-exploracion-caja puzzle-columna-principal';
    caja.addEventListener('click', (e) => e.stopPropagation());

    const cab = document.createElement('div');
    cab.className = 'modal-exp-cabecera';
    const tit = document.createElement('strong');
    tit.textContent = puzzle.nombre + ' (' + puzzle.tipo + ')';
    const accCab = document.createElement('div');
    accCab.className = 'diario-filtros';
    const btnDiario = document.createElement('button');
    btnDiario.type = 'button';
    btnDiario.className = 'btn-secundario ico-pixel-wrap';
    if (Juego.ui && Juego.ui.iconos && typeof Juego.ui.iconos.obtener === 'function') {
      const icoD = Juego.ui.iconos.obtener('diario', { tamano: 14 });
      if (icoD && typeof icoD === 'object') btnDiario.appendChild(icoD);
    }
    const spD = document.createElement('span');
    spD.textContent = 'Diario [J]';
    btnDiario.appendChild(spD);
    btnDiario.addEventListener('click', alternarDiarioPuzzle);
    accCab.appendChild(btnDiario);

    const btnCerrar = document.createElement('button');
    btnCerrar.type = 'button';
    btnCerrar.className = 'btn-secundario';
    btnCerrar.textContent = 'Cerrar (Esc)';
    btnCerrar.addEventListener('click', cerrarPuzzle);
    accCab.appendChild(btnCerrar);
    cab.appendChild(tit);
    cab.appendChild(accCab);

    const desc = document.createElement('p');
    desc.className = 'tarjeta-descripcion';
    desc.textContent = puzzle.descripcion || '';

    caja.appendChild(cab);
    caja.appendChild(desc);

    // Inscripciones relacionadas ya leidas en el Diario
    if (Array.isArray(puzzle.inscripcionesRelacionadas) && puzzle.inscripcionesRelacionadas.length > 0) {
      const boxIns = document.createElement('div');
      boxIns.className = 'puzzle-notas-relacionadas';
      for (const insId of puzzle.inscripcionesRelacionadas) {
        const hallada = (Juego.estado.diario || []).find((d) => d.id === insId);
        const linea = document.createElement('div');
        linea.className = 'tarjeta-meta';
        linea.textContent = hallada
          ? 'Diario — ' + hallada.titulo + ': ' + hallada.texto
          : 'Diario: aún no has leído la inscripción vinculada (' + insId + ').';
        boxIns.appendChild(linea);
      }
      caja.appendChild(boxIns);
    }

    const zona = document.createElement('div');
    zona.className = 'puzzle-tablero';

    if (puzzle.tipo === 'secuencia' || puzzle.tipo === 'inscripcion') {
      const progreso = document.createElement('div');
      progreso.className = 'puzzle-estado-fila';
      const elegidosTxt = estadoPuzzleActual.secuencia
        .map((id) => {
          const el = (puzzle.elementos || []).find((item) => item.id === id);
          return el ? el.etiqueta : id;
        })
        .join(' -> ');
      progreso.textContent =
        'Orden elegido (' +
        estadoPuzzleActual.secuencia.length +
        '/' +
        puzzle.solucion.length +
        '): ' +
        (elegidosTxt || 'ninguno');
      zona.appendChild(progreso);

      const gridBtns = document.createElement('div');
      gridBtns.className = 'puzzle-botones-grid';
      for (const elem of puzzle.elementos || []) {
        const ya = estadoPuzzleActual.secuencia.includes(elem.id);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = ya ? 'btn-primario' : 'btn-secundario';
        btn.style.borderColor = elem.color || '#64748b';
        btn.textContent = elem.etiqueta;
        btn.disabled = ya;
        btn.addEventListener('click', () => {
          estadoPuzzleActual.errorMsg = '';
          estadoPuzzleActual.secuencia.push(elem.id);
          if (estadoPuzzleActual.secuencia.length >= puzzle.solucion.length) {
            evaluarSolucionActual();
          } else {
            renderizarPuzzle();
          }
        });
        gridBtns.appendChild(btn);
      }
      zona.appendChild(gridBtns);

      const btnReiniciar = document.createElement('button');
      btnReiniciar.type = 'button';
      btnReiniciar.className = 'btn-secundario';
      btnReiniciar.textContent = 'Reiniciar selección';
      btnReiniciar.addEventListener('click', () => {
        estadoPuzzleActual.secuencia = [];
        estadoPuzzleActual.errorMsg = '';
        renderizarPuzzle();
      });
      zona.appendChild(btnReiniciar);
    } else if (puzzle.tipo === 'alineacion') {
      const gridBtns = document.createElement('div');
      gridBtns.className = 'puzzle-botones-grid';
      (puzzle.elementos || []).forEach((elem, idx) => {
        const estados = elem.estados || ['Norte', 'Este', 'Sur', 'Oeste'];
        const actual = estadoPuzzleActual.alineacion[idx] || estados[0];
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn-secundario';
        btn.textContent = elem.etiqueta + ': ' + actual;
        btn.addEventListener('click', () => {
          const nextIdx = (estados.indexOf(actual) + 1) % estados.length;
          estadoPuzzleActual.alineacion[idx] = estados[nextIdx];
          estadoPuzzleActual.errorMsg = '';
          renderizarPuzzle();
        });
        gridBtns.appendChild(btn);
      });
      zona.appendChild(gridBtns);

      const btnComp = document.createElement('button');
      btnComp.type = 'button';
      btnComp.className = 'btn-primario';
      btnComp.textContent = 'Comprobar alineación';
      btnComp.addEventListener('click', evaluarSolucionActual);
      zona.appendChild(btnComp);
    } else if (puzzle.tipo === 'ofrenda') {
      const info = document.createElement('div');
      info.className = 'tarjeta-meta';
      info.textContent = 'Muestra una carta de tu colección (no la perderás):';
      zona.appendChild(info);

      const relIds = Array.isArray(puzzle.inscripcionesRelacionadas) ? puzzle.inscripcionesRelacionadas : [];
      const tieneInscripcionDiario = relIds.some((insId) =>
        (Juego.estado.diario || []).some((d) => d && d.id === insId)
      );
      const pistaDescubierta = obtenerProgresoPista(puzzle.id) >= 1 || tieneInscripcionDiario;
      const req = Array.isArray(puzzle.solucion)
        ? { tokens: puzzle.solucion }
        : { token: puzzle.solucion };
      const rechazar = Boolean(estadoPuzzleActual.rechazoPendiente);
      estadoPuzzleActual.rechazoPendiente = false;

      const selWrap = document.createElement('div');
      selWrap.className = 'puzle-altar-selector-wrap';
      const propsSelector = {
        cartasDisponibles: Juego.estado.cartasObtenidas || [],
        requisito: req,
        pistaDescubierta: pistaDescubierta,
        cartaSeleccionadaId: estadoPuzzleActual.cartaSeleccionada || null,
        mostrarRechazo: rechazar,
        textoConfirmar: 'Presentar carta',
        alAbrirDiario: alternarDiarioPuzzle,
        alCerrar: cerrarPuzzle,
        alSeleccionar: (carta) => {
          estadoPuzzleActual.cartaSeleccionada = carta ? carta.id : null;
          estadoPuzzleActual.errorMsg = '';
        },
        alConfirmar: (carta) => {
          estadoPuzzleActual.cartaSeleccionada = carta ? carta.id : null;
          estadoPuzzleActual.errorMsg = '';
          evaluarSolucionActual();
        }
      };

      const montado =
        Juego.ui &&
        Juego.ui.componentes &&
        Juego.ui.componentes.montar('selector-cartas-puzzle', selWrap, propsSelector);
      if (!montado && Juego.ui && Juego.ui.selectorCartasPuzzle) {
        Juego.ui.selectorCartasPuzzle.montar(selWrap, propsSelector);
      }
      zona.appendChild(selWrap);
    }

    caja.appendChild(zona);

    if (estadoPuzzleActual.errorMsg) {
      const err = document.createElement('div');
      err.className = 'puzzle-error';
      err.textContent = estadoPuzzleActual.errorMsg;
      caja.appendChild(err);
    }

    // Sistema de pistas gradual (3 niveles)
    if (Array.isArray(puzzle.pistas) && puzzle.pistas.length > 0) {
      const pistasBox = document.createElement('div');
      pistasBox.className = 'puzzle-pistas-caja';
      const nivelPista = obtenerProgresoPista(puzzle.id);

      for (let i = 0; i < nivelPista && i < puzzle.pistas.length; i++) {
        const pLine = document.createElement('div');
        pLine.className = 'tarjeta-meta';
        pLine.textContent = '• ' + puzzle.pistas[i];
        pistasBox.appendChild(pLine);
      }

      const btnPista = document.createElement('button');
      btnPista.type = 'button';
      btnPista.className = 'btn-secundario';
      btnPista.disabled = nivelPista >= puzzle.pistas.length;
      btnPista.textContent =
        nivelPista >= puzzle.pistas.length
          ? 'Todas las pistas mostradas (' + nivelPista + '/' + puzzle.pistas.length + ')'
          : 'Pedir pista (' + nivelPista + '/' + puzzle.pistas.length + ')';
      btnPista.addEventListener('click', () => revelarSiguientePista(puzzle));
      pistasBox.appendChild(btnPista);

      caja.appendChild(pistasBox);
    }

    modal.appendChild(caja);
  }

  function abrirPuzzle(puzzleId, sitio) {
    if (Juego.puzles && typeof Juego.puzles.abrirPanel === 'function') {
      return Juego.puzles.abrirPanel(puzzleId, sitio);
    }
    const puzzle = obtenerPuzzlePorId(puzzleId);
    if (!puzzle) return false;
    estadoPuzzleActual = {
      puzzle: puzzle,
      sitio: sitio || null,
      secuencia: [],
      alineacion: (puzzle.elementos || []).map((e) => (e.estados && e.estados[0]) || 'Norte'),
      cartaSeleccionada: null,
      errorMsg: ''
    };
    renderizarPuzzle();
    return true;
  }

  function inicializarModalPuzzle() {
    const modal = document.getElementById('modal-puzzle');
    if (modal) {
      modal.addEventListener('click', cerrarPuzzle);
    }
  }

  function alternarDiarioPuzzle() {
    if (Juego.puzles && typeof Juego.puzles.estaPanelAbierto === 'function' && Juego.puzles.estaPanelAbierto()) {
      return Juego.puzles.alternarDiarioLateral();
    }
    if (!estadoPuzzleActual || !Juego.ui || !Juego.ui.diario) return false;
    if (Juego.ui.diario.estaLateralAbierto()) {
      return !Juego.ui.diario.cerrarLateral();
    }
    const p = estadoPuzzleActual.puzzle;
    const mapa = estadoPuzzleActual.sitio && Juego.mapa.obtenerMapaPorId
      ? Juego.mapa.obtenerMapaPorId(estadoPuzzleActual.sitio.mapa)
      : Juego.mapa.obtenerMapaActual && Juego.mapa.obtenerMapaActual();
    return Juego.ui.diario.abrirLateral({
      puzzleId: p.id,
      culturaId: (mapa && mapa.cultura) || 'central'
    });
  }

  Object.assign(Juego.mapa, {
    estaPuzzleAbierto: estaPuzzleAbierto,
    obtenerPuzzlePorId: obtenerPuzzlePorId,
    abrirPuzzle: abrirPuzzle,
    cerrarPuzzle: cerrarPuzzle,
    alternarDiarioPuzzle: alternarDiarioPuzzle,
    inicializarModalPuzzle: inicializarModalPuzzle
  });
})();

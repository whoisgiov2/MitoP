// === PANEL GENERICO REUTILIZABLE DE PUZZLES (ACCESIBLE, SIN PENALIZACIONES NI TIEMPO REAL) ===
(function () {
  'use strict';
  const Juego = window.Juego;

  let sesion = null;

  function estaAbierto() {
    return Boolean(sesion);
  }

  function cerrar() {
    sesion = null;
    if (Juego.ui && Juego.ui.diario && typeof Juego.ui.diario.cerrarLateral === 'function') {
      Juego.ui.diario.cerrarLateral();
    }
    if (typeof document === 'undefined') return;
    const modal = document.getElementById('modal-puzzle');
    if (modal) {
      modal.classList.add('oculto');
      modal.classList.remove('vista-dividida');
      modal.replaceChildren();
    }
  }

  function crearGlifoNodo(glifoId, tam, color) {
    if (Juego.datos && typeof Juego.datos.crearGlifoDecorativoSVG === 'function') {
      const svg = Juego.datos.crearGlifoDecorativoSVG(glifoId, tam || 20, color || '#fde047');
      if (svg) return svg;
    }
    const span = document.createElement('span');
    const g = Juego.datos && Juego.datos.GLIFOS_POR_ID && Juego.datos.GLIFOS_POR_ID[glifoId];
    span.textContent = g ? g.simbolo : '◆';
    return span;
  }

  function crearIconoElem(elemId, tam) {
    const elInfo = Juego.datos && Juego.datos.ELEMENTOS_POR_ID && Juego.datos.ELEMENTOS_POR_ID[elemId];
    const color = elInfo ? elInfo.color : '#cbd5e1';
    if (Juego.ui && Juego.ui.iconos && typeof Juego.ui.iconos.obtener === 'function') {
      return Juego.ui.iconos.obtener(elemId, {
        tamano: tam || 16,
        color: color,
        titulo: elInfo ? elInfo.nombre : elemId
      });
    }
    if (Juego.datos && typeof Juego.datos.crearIconoElementoSVG === 'function') {
      return Juego.datos.crearIconoElementoSVG(elemId, tam || 16);
    }
    const span = document.createElement('span');
    span.textContent = '[' + elemId + ']';
    return span;
  }

  function normalizarClaveTexto(txt) {
    return String(txt || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  }

  function obtenerNombreElemento(elemId) {
    const elInfo = Juego.datos && Juego.datos.ELEMENTOS_POR_ID && Juego.datos.ELEMENTOS_POR_ID[elemId];
    return (elInfo && elInfo.nombre) || elemId || '';
  }

  function estaPistaAltarDescubierta(p, req) {
    if (!p || !req || !req.elemento) return false;
    const est = Juego.estado || {};
    const elemClave = normalizarClaveTexto(req.elemento);
    const nomClave = normalizarClaveTexto(obtenerNombreElemento(req.elemento));

    const mencionaElemento = (texto) => {
      const n = normalizarClaveTexto(texto);
      if (!n) return false;
      if (nomClave && n.includes(nomClave)) return true;
      return Boolean(elemClave && n.includes(elemClave));
    };

    const descubiertos = new Set(est.fragmentosPistasDescubiertos || []);
    for (const frag of p.fragmentos || []) {
      if (!frag || !descubiertos.has(frag.id)) continue;
      if (mencionaElemento(frag.texto) || (frag.dibujo && mencionaElemento(frag.dibujo.subtitulo))) {
        return true;
      }
    }

    const nivel = obtenerNivelPista(p.id);
    for (let i = 0; i < nivel && i < (p.pistas || []).length; i++) {
      if (mencionaElemento(p.pistas[i])) return true;
    }

    const relIds = new Set(Array.isArray(p.inscripcionesRelacionadas) ? p.inscripcionesRelacionadas : []);
    for (const d of est.diario || []) {
      if (!d) continue;
      const vinculado = d.slotId === p.id || d.puzzleId === p.id || relIds.has(d.id);
      if (vinculado && (mencionaElemento(d.texto) || mencionaElemento(d.titulo))) {
        return true;
      }
    }

    return false;
  }

  function algunAltarConPista(p) {
    const reqs = (p && p.instancia && p.instancia.requisitos) || [];
    return reqs.some((req) => estaPistaAltarDescubierta(p, req));
  }

  function obtenerNivelPista(slotId) {
    const reg = Juego.estado && Juego.estado.puzzlesProgreso && Juego.estado.puzzlesProgreso[slotId];
    return reg && typeof reg.pistaNivel === 'number' ? reg.pistaNivel : 0;
  }

  function obtenerCostoPistaNivel3() {
    const cfgP = Juego.puzles.obtenerCfgPuzles ? Juego.puzles.obtenerCfgPuzles() : {};
    if (!Juego.economia || typeof Juego.economia.gastarMonedas !== 'function') return 0;
    return typeof cfgP.COSTO_PISTA_NIVEL_3 === 'number' ? cfgP.COSTO_PISTA_NIVEL_3 : 10;
  }

  function desbloquearSiguientePista() {
    if (!sesion) return;
    const p = sesion.puzzle;
    const actual = obtenerNivelPista(p.id);
    if (!Array.isArray(p.pistas) || actual >= p.pistas.length) return;

    let siguienteNivel = actual + 1;
    if (actual === 0 && Juego.pasivas && typeof Juego.pasivas.modificador === 'function') {
      siguienteNivel = Math.min(
        p.pistas.length,
        Juego.pasivas.modificador('puzles', 'nivel_pista_primer_paso', siguienteNivel)
      );
    }
    if (siguienteNivel === 3) {
      const costo = obtenerCostoPistaNivel3();
      if (costo > 0 && Juego.economia && typeof Juego.economia.gastarMonedas === 'function') {
        if (!Juego.economia.gastarMonedas(costo)) {
          sesion.feedback = 'Necesitas ' + costo + ' monedas para revelar el paso concreto de la solución.';
          sesion.esError = true;
          renderizar();
          return;
        }
      }
    }

    if (!Juego.estado.puzzlesProgreso) Juego.estado.puzzlesProgreso = {};
    Juego.estado.puzzlesProgreso[p.id] = { pistaNivel: siguienteNivel };
    if (typeof Juego.mapa.registrarEntradaDiario === 'function') {
      for (let nv = actual + 1; nv <= siguienteNivel; nv++) {
        if (!p.pistas[nv - 1]) continue;
        Juego.mapa.registrarEntradaDiario({
          id: 'pista_' + p.id + '_n' + nv,
          tipo: 'pista',
          mapa: sesion.sitio ? sesion.sitio.mapa : Juego.estado.mapaActual,
          slotId: p.id,
          titulo: 'Pista (' + p.nombre + ' · Nv.' + nv + ')',
          texto: p.pistas[nv - 1]
        });
      }
    }
    Juego.nucleo.guardarProgreso();
    renderizar();
    if (Juego.ui && typeof Juego.ui.actualizarDiarioUI === 'function') {
      Juego.ui.actualizarDiarioUI();
    }
  }

  function finalizarResuelto(feedback) {
    if (!sesion) return;
    const p = sesion.puzzle;
    const sitio = sesion.sitio;

    if (!Array.isArray(Juego.estado.puzzlesResueltos)) Juego.estado.puzzlesResueltos = [];
    if (!Juego.estado.puzzlesResueltos.includes(p.id)) {
      Juego.estado.puzzlesResueltos.push(p.id);
    }

    // Buscar recompensa viva asignada al puzzle por el reparto (o la de base)
    const mapaPuz = (Juego.datos.PUZZLES || []).find((x) => x.id === p.id);
    const recompensa = (mapaPuz && mapaPuz.recompensa) || p.recompensa;
    const cartasOtorgadas = [];
    const premios =
      typeof Juego.mapa.otorgarRecompensaSitio === 'function'
        ? Juego.mapa.otorgarRecompensaSitio(recompensa, sitio, {
            diferirAnimacionCarta: true,
            cartasOtorgadas: cartasOtorgadas
          })
        : [];

    if (sitio && sitio.posicion && Juego.nucleo) {
      const ts = Juego.config.TILE_SIZE;
      const px = sitio.posicion.x * ts + 8;
      const py = sitio.posicion.y * ts + 8;
      if (typeof Juego.nucleo.lanzarDestello === 'function') {
        Juego.nucleo.lanzarDestello(px, py, '#facc15', 22);
      }
      if (typeof Juego.nucleo.lanzarBrillos === 'function') {
        Juego.nucleo.lanzarBrillos(px, py, '#38bdf8', 14);
      }
      if (typeof Juego.nucleo.sacudirMapa === 'function') {
        Juego.nucleo.sacudirMapa(2.0, 0.25);
      }
    }

    cerrar();
    let pistasArchivadas = 0;
    if (Juego.ui && Juego.ui.diario && typeof Juego.ui.diario.archivarPorPuzzle === 'function') {
      pistasArchivadas = Juego.ui.diario.archivarPorPuzzle(p.id) || 0;
    }
    if (Juego.nucleo) {
      if (typeof Juego.nucleo.marcarMinimapaSucio === 'function') Juego.nucleo.marcarMinimapaSucio();
      Juego.nucleo.guardarProgreso();
    }
    if (Juego.ui && Juego.ui.recompensas && typeof Juego.ui.recompensas.mostrarPuzzleCompletado === 'function') {
      Juego.ui.recompensas.mostrarPuzzleCompletado({
        puzzleId: p.id,
        nombre: p.nombre,
        cultura: p.cultura || 'central',
        deidadId: resolverDeidadPuzzle(p),
        dificultad: p.dificultad || 1,
        premios: premios,
        cartas: cartasOtorgadas,
        pistasArchivadas: pistasArchivadas,
        feedback: feedback || 'Mecanismo completado.'
      });
    } else if (Juego.ui && typeof Juego.ui.mostrarMensajeNotificacion === 'function') {
      Juego.ui.mostrarMensajeNotificacion(
        '¡Puzzle resuelto: ' + p.nombre + '!',
        premios.length > 0 ? premios.join(' · ') : feedback || 'Mecanismo completado.'
      );
    }
    if (Juego.ui && typeof Juego.ui.actualizarMapaUI === 'function') Juego.ui.actualizarMapaUI();
    if (Juego.ui && typeof Juego.ui.actualizarDiarioUI === 'function') Juego.ui.actualizarDiarioUI();
    if (Juego.mapa && typeof Juego.mapa.renderizar === 'function') Juego.mapa.renderizar();
  }

  function comprobarRespuesta() {
    if (!sesion) return;
    const p = sesion.puzzle;
    const plantilla = Juego.puzles.obtenerPlantilla(p.plantillaId);
    if (!plantilla) return;

    const res = plantilla.validar(p.instancia, sesion.entrada);
    if (res && res.correcto) {
      finalizarResuelto(res.retroalimentacion);
    } else {
      if (p.instancia && p.instancia.modo === 'elementos_cartas') {
        const ecMap = (Juego.datos && Juego.datos.ELEMENTOS_CARTAS) || {};
        const reqs = p.instancia.requisitos || [];
        sesion.altaresCorrectos = reqs.map((req, idx) => {
          const it = sesion.entrada && sesion.entrada[idx];
          if (!it) return false;
          const pr = it.elemento || (it.cartaId && ecMap[it.cartaId] && ecMap[it.cartaId].principal);
          const sec = it.cartaId && ecMap[it.cartaId] && ecMap[it.cartaId].secundario;
          return pr === req.elemento || sec === req.elemento || (Array.isArray(it.elementos) && it.elementos.includes(req.elemento));
        });
        sesion.rechazoPendiente = true;
        if (!algunAltarConPista(p)) {
          const act = sesion.altaresCorrectos.filter(Boolean).length;
          sesion.feedback =
            reqs.length > 1
              ? act + ' de ' + reqs.length + ' altares activados. Prueba otra combinación o consulta el Diario [J].'
              : 'El altar rechaza la carta presentada. Prueba otra carta o busca pistas en el Diario [J].';
        } else {
          sesion.feedback = (res && res.retroalimentacion) || 'Aún no coincide con la solución.';
        }
      } else {
        sesion.feedback = (res && res.retroalimentacion) || 'Aún no coincide con la solución.';
      }
      sesion.esError = true;
      renderizar();
    }
  }

  function inicializarEntrada(p) {
    const inst = p.instancia || {};
    const modo = inst.modo;
    if (modo === 'alineacion') {
      return (inst.losas || []).map((l) => l.inicial || 'Norte');
    }
    if (modo === 'espejos_luz') {
      return (inst.espejos || []).map((m) => m.inicial || '/');
    }
    if (modo === 'palancas_encadenadas') {
      return inst.estadoInicial || 0;
    }
    if (modo === 'secuencia_elementos') {
      return inst.inicioFijo ? [inst.inicioFijo] : [];
    }
    if (modo === 'elementos_cartas') {
      return new Array((inst.requisitos || []).length).fill(null);
    }
    if (modo === 'mosaico') {
      return Array.isArray(inst.inicialIds) ? inst.inicialIds.slice() : [];
    }
    if (modo === 'deduccion_testimonios') {
      return null;
    }
    if (modo === 'mapa_tesoro') {
      return null;
    }
    return [];
  }

  function resolverDeidadPuzzle(p) {
    if (p && p.deidadId) return p.deidadId;
    const cult = p && p.cultura;
    const jefe = (Juego.datos && Juego.datos.JEFES || []).find((j) => j.cultura === cult);
    return jefe ? jefe.id : null;
  }

  function dibujarFragmentosDescubiertos(caja, p) {
    const todos = p.fragmentos || [];
    if (todos.length === 0) return;
    const descubiertos = new Set((Juego.estado && Juego.estado.fragmentosPistasDescubiertos) || []);
    const frags = todos.filter((f) => descubiertos.has(f.id));
    const faltantes = todos.filter((f) => !descubiertos.has(f.id));

    const wrap = document.createElement('div');
    wrap.className = 'puzzle-notas-relacionadas';
    const sub = document.createElement('strong');
    sub.className = 'tarjeta-meta';
    sub.textContent = 'Pistas de la región (' + frags.length + '/' + todos.length + '):';
    wrap.appendChild(sub);

    for (const f of frags) {
      const fila = document.createElement('div');
      fila.className = 'puzle-frag-fila';
      if (f.dibujo && Array.isArray(f.dibujo.glifos)) {
        const iconBox = document.createElement('span');
        iconBox.className = 'puzle-frag-iconos';
        for (const gId of f.dibujo.glifos) {
          iconBox.appendChild(crearGlifoNodo(gId, 18, f.dibujo.color || p.colorAcento));
        }
        fila.appendChild(iconBox);
      }
      const txt = document.createElement('span');
      txt.className = 'tarjeta-meta';
      txt.textContent = f.titulo + ': ' + f.texto;
      fila.appendChild(txt);
      wrap.appendChild(fila);
    }

    const deidadId = resolverDeidadPuzzle(p);
    for (const fPend of faltantes) {
      const fila = document.createElement('div');
      fila.className = 'puzle-frag-fila';
      const lbl = document.createElement('span');
      lbl.className = 'etiqueta-rareza';
      lbl.textContent = fPend.titulo;
      fila.appendChild(lbl);
      if (Juego.escrituraAncestral && typeof Juego.escrituraAncestral.renderizarTexto === 'function') {
        fila.appendChild(
          Juego.escrituraAncestral.renderizarTexto({
            texto: fPend.texto || 'Inscripción sellada por descubrir',
            culturaId: p.cultura || 'central',
            deidadId: deidadId,
            nivelDescifrado: 0,
            semilla: fPend.id
          })
        );
      }
      wrap.appendChild(fila);
    }
    caja.appendChild(wrap);
  }

  function renderizarTableroModo(zona, p) {
    const inst = p.instancia;
    const modo = inst.modo;
    const acento = p.colorAcento || '#facc15';

    // Modos de secuencia ordenada por clics
    if (
      modo === 'secuencia' ||
      modo === 'cifrado_glifos' ||
      modo === 'secuencia_elementos' ||
      modo === 'serie_patron' ||
      modo === 'laberinto_camaras' ||
      modo === 'cadena_favores' ||
      modo === 'rondas_ciclo'
    ) {
      renderizarModoSecuencial(zona, p, acento);
      return;
    }

    if (modo === 'inscripcion') {
      const meta = document.createElement('div');
      meta.className = 'puzzle-estado-fila';
      meta.textContent = 'Seleccionados: ' + sesion.entrada.length + ' / ' + inst.objetivo.length;
      zona.appendChild(meta);
      const grid = document.createElement('div');
      grid.className = 'puzzle-botones-grid';
      for (const op of inst.opciones || []) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn-secundario puzle-btn-glifo' + (sesion.entrada.includes(op.id) ? ' activa-filtro' : '');
        btn.appendChild(crearGlifoNodo(op.glifoId, 18, acento));
        const sp = document.createElement('span');
        sp.textContent = op.etiqueta;
        btn.appendChild(sp);
        btn.addEventListener('click', () => {
          const i = sesion.entrada.indexOf(op.id);
          if (i >= 0) sesion.entrada.splice(i, 1);
          else if (sesion.entrada.length < inst.objetivo.length) sesion.entrada.push(op.id);
          sesion.feedback = '';
          renderizar();
        });
        grid.appendChild(btn);
      }
      zona.appendChild(grid);
      agregarAccionesValidacion(zona, true);
      return;
    }

    if (modo === 'alineacion') {
      const grid = document.createElement('div');
      grid.className = 'puzzle-botones-grid';
      (inst.losas || []).forEach((losa, idx) => {
        const cur = sesion.entrada[idx];
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn-secundario puzle-btn-glifo';
        btn.appendChild(crearGlifoNodo(losa.glifoId, 18, acento));
        const sp = document.createElement('span');
        sp.textContent = losa.etiqueta + ': ' + cur;
        btn.appendChild(sp);
        btn.addEventListener('click', () => {
          const nextIdx = (losa.estados.indexOf(cur) + 1) % losa.estados.length;
          sesion.entrada[idx] = losa.estados[nextIdx];
          sesion.feedback = '';
          renderizar();
        });
        grid.appendChild(btn);
      });
      zona.appendChild(grid);
      agregarAccionesValidacion(zona, false);
      return;
    }

    if (modo === 'espejos_luz') {
      const tam = inst.tam || 5;
      const sim = Juego.puzles._simularHazEspejos
        ? Juego.puzles._simularHazEspejos(inst, sesion.entrada)
        : { llego: false, trayecto: [] };
      const hazSet = new Set(sim.trayecto.map((t) => t.x + ',' + t.y));
      const obsSet = new Set((inst.obstaculos || []).map((o) => o.x + ',' + o.y));

      const info = document.createElement('div');
      info.className = 'puzzle-estado-fila';
      info.textContent =
        'Emisor desde (' + inst.emisor.x + ',' + inst.emisor.y + ') · Receptor en (' +
        inst.receptor.x + ',' + inst.receptor.y + ') · Haz: ' + sim.trayecto.length + ' casillas';
      zona.appendChild(info);

      const tablero = document.createElement('div');
      tablero.className = 'puzle-grid-cuadricula';
      tablero.style.gridTemplateColumns = 'repeat(' + tam + ', 44px)';
      for (let y = 0; y < tam; y++) {
        for (let x = 0; x < tam; x++) {
          const cell = document.createElement('button');
          cell.type = 'button';
          cell.className = 'puzle-celda';
          const espIdx = inst.espejos.findIndex((m) => m.x === x && m.y === y);
          const esRec = inst.receptor.x === x && inst.receptor.y === y;
          const esObs = obsSet.has(x + ',' + y);
          const enHaz = hazSet.has(x + ',' + y);
          if (enHaz) cell.classList.add('puzle-celda-haz');

          if (esObs) {
            cell.textContent = '■';
            cell.disabled = true;
            cell.title = 'Pilar sólido';
          } else if (esRec) {
            cell.textContent = sim.llego ? '★' : '◎';
            cell.disabled = true;
            cell.title = 'Receptor de luz';
          } else if (espIdx >= 0) {
            const rot = sesion.entrada[espIdx] || '/';
            cell.textContent = rot;
            cell.classList.add('puzle-celda-espejo');
            cell.title = 'Girar espejo (' + x + ',' + y + ')';
            cell.addEventListener('click', () => {
              sesion.entrada[espIdx] = rot === '/' ? '\\' : '/';
              sesion.feedback = '';
              renderizar();
            });
          } else {
            cell.textContent = enHaz ? '·' : '';
            cell.disabled = true;
          }
          tablero.appendChild(cell);
        }
      }
      zona.appendChild(tablero);
      agregarAccionesValidacion(zona, false);
      return;
    }

    if (modo === 'balanza_ofrendas') {
      const mapaOf = new Map(inst.ofrendas.map((o) => [o.id, o]));
      const suma = sesion.entrada.reduce((s, id) => s + (mapaOf.has(id) ? mapaOf.get(id).peso : 0), 0);
      const estado = document.createElement('div');
      estado.className = 'puzzle-estado-fila';
      estado.textContent =
        'Platillo: ' + sesion.entrada.length + '/' + inst.cantidadObjetivo +
        ' piezas · Peso actual: ' + suma + ' / ' + inst.pesoObjetivo;
      zona.appendChild(estado);

      const grid = document.createElement('div');
      grid.className = 'puzzle-botones-grid';
      for (const ofr of inst.ofrendas) {
        const activa = sesion.entrada.includes(ofr.id);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn-secundario puzle-btn-glifo' + (activa ? ' activa-filtro' : '');
        btn.appendChild(crearGlifoNodo(ofr.glifoId, 18, acento));
        const sp = document.createElement('span');
        sp.textContent = ofr.nombre + ' (' + ofr.peso + ')';
        btn.appendChild(sp);
        btn.addEventListener('click', () => {
          const i = sesion.entrada.indexOf(ofr.id);
          if (i >= 0) sesion.entrada.splice(i, 1);
          else if (sesion.entrada.length < inst.cantidadObjetivo) sesion.entrada.push(ofr.id);
          sesion.feedback = '';
          renderizar();
        });
        grid.appendChild(btn);
      }
      zona.appendChild(grid);
      agregarAccionesValidacion(zona, true);
      return;
    }

    if (modo === 'mapa_tesoro') {
      const info = document.createElement('div');
      info.className = 'puzzle-estado-fila';
      info.textContent =
        'Referencia A (' + inst.referencia.nombre + ') en (' + inst.referencia.x + ',' + inst.referencia.y + ')' +
        (sesion.entrada ? ' · Elegida: (' + sesion.entrada.x + ',' + sesion.entrada.y + ')' : '');
      zona.appendChild(info);

      const tab = document.createElement('div');
      tab.className = 'puzle-grid-cuadricula';
      tab.style.gridTemplateColumns = 'repeat(9, 34px)';
      for (const cel of inst.celdas || []) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'puzle-celda' + (cel.transitable ? '' : ' puzle-celda-muro');
        const sel = sesion.entrada && sesion.entrada.x === cel.x && sesion.entrada.y === cel.y;
        if (sel) btn.classList.add('puzle-celda-haz');
        btn.disabled = !cel.transitable;
        btn.textContent = sel ? '✕' : cel.esRefA ? 'A' : cel.esRefB ? 'B' : cel.transitable ? '·' : '#';
        btn.title = '(' + cel.x + ',' + cel.y + ')' + (cel.esRefA ? ' ' + inst.referencia.nombre : '');
        btn.addEventListener('click', () => {
          sesion.entrada = { x: cel.x, y: cel.y };
          sesion.feedback = '';
          renderizar();
        });
        tab.appendChild(btn);
      }
      zona.appendChild(tab);
      agregarAccionesValidacion(zona, true);
      return;
    }

    if (modo === 'deduccion_testimonios') {
      const listaT = document.createElement('div');
      listaT.className = 'puzzle-notas-relacionadas';
      for (const t of inst.testimonios || []) {
        const f = document.createElement('div');
        f.className = 'puzle-frag-fila';
        f.appendChild(crearGlifoNodo(t.glifoId, 16, acento));
        const tx = document.createElement('span');
        tx.className = 'tarjeta-meta';
        tx.textContent = t.guardian + ': "' + t.frase + '"';
        f.appendChild(tx);
        listaT.appendChild(f);
      }
      zona.appendChild(listaT);

      const grid = document.createElement('div');
      grid.className = 'puzzle-botones-grid';
      for (const c of inst.candidatos || []) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn-secundario puzle-btn-glifo' + (sesion.entrada === c.id ? ' activa-filtro' : '');
        btn.appendChild(crearGlifoNodo(c.glifoId, 18, acento));
        const sp = document.createElement('span');
        sp.textContent = c.nombre;
        btn.appendChild(sp);
        btn.addEventListener('click', () => {
          sesion.entrada = c.id;
          sesion.feedback = '';
          renderizar();
        });
        grid.appendChild(btn);
      }
      zona.appendChild(grid);
      agregarAccionesValidacion(zona, false);
      return;
    }

    if (modo === 'palancas_encadenadas') {
      const mask = typeof sesion.entrada === 'number' ? sesion.entrada : inst.estadoInicial;
      const fila = document.createElement('div');
      fila.className = 'puzzle-botones-grid';
      (inst.palancas || []).forEach((pal, idx) => {
        const enc = Boolean(mask & (1 << idx));
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn-secundario puzle-btn-glifo' + (enc ? ' activa-filtro' : '');
        btn.appendChild(crearGlifoNodo(pal.glifoId, 18, enc ? '#facc15' : '#64748b'));
        const sp = document.createElement('span');
        sp.textContent = pal.etiqueta + (enc ? ' [ENCENDIDA]' : ' [REPOSO]');
        btn.appendChild(sp);
        btn.addEventListener('click', () => {
          sesion.entrada = mask ^ inst.mascaras[idx];
          sesion.feedback = '';
          renderizar();
        });
        fila.appendChild(btn);
      });
      zona.appendChild(fila);
      agregarAccionesValidacion(zona, true);
      return;
    }

    if (modo === 'elementos_cartas') {
      const ecMap = (Juego.datos && Juego.datos.ELEMENTOS_CARTAS) || {};
      const poseidas = (Juego.estado && Juego.estado.cartasObtenidas) || [];
      const reqs = inst.requisitos || [];
      const rechazar = Boolean(sesion.rechazoPendiente);
      const correctos = Array.isArray(sesion.altaresCorrectos) ? sesion.altaresCorrectos : [];
      sesion.rechazoPendiente = false;

      reqs.forEach((req, idx) => {
        const descubierta = estaPistaAltarDescubierta(p, req);
        const fila = document.createElement('div');
        fila.className = 'puzle-altar-fila';
        const cab = document.createElement('div');
        cab.className = 'puzle-frag-fila puzle-altar-cabecera';
        const lbl = document.createElement('span');

        if (descubierta) {
          cab.appendChild(crearIconoElem(req.elemento, 16));
          const elNom = obtenerNombreElemento(req.elemento);
          lbl.textContent = 'Altar ' + (idx + 1) + ' (' + req.recipiente + ') · Pide: ' + elNom;
        } else {
          cab.appendChild(crearGlifoNodo(req.glifoId, 16, acento));
          lbl.textContent = 'Altar ' + (idx + 1) + ' (' + req.recipiente + ') · Elemento sin descifrar';
        }
        cab.appendChild(lbl);
        fila.appendChild(cab);

        const selWrap = document.createElement('div');
        selWrap.className = 'puzle-altar-selector-wrap';
        const cartaActualId = sesion.entrada[idx] ? sesion.entrada[idx].cartaId : null;
        const propsSelector = {
          cartasDisponibles: poseidas,
          requisito: { elemento: req.elemento },
          pistaDescubierta: descubierta,
          cartaSeleccionadaId: cartaActualId,
          mostrarRechazo: rechazar && !correctos[idx],
          alAbrirDiario: alternarDiarioLateral,
          alCerrar: cerrar,
          alSeleccionar: (carta) => {
            if (!carta) {
              sesion.entrada[idx] = null;
            } else {
              const ec = ecMap[carta.id];
              const els =
                Juego.ui &&
                Juego.ui.selectorCartasPuzzle &&
                typeof Juego.ui.selectorCartasPuzzle.obtenerElementosCarta === 'function'
                  ? Juego.ui.selectorCartasPuzzle.obtenerElementosCarta(carta)
                  : ec
                    ? [ec.principal, ec.secundario].filter(Boolean)
                    : [];
              sesion.entrada[idx] = {
                cartaId: carta.id,
                elemento: (ec && ec.principal) || els[0] || null,
                elementos: els
              };
            }
            sesion.feedback = '';
            sesion.esError = false;
            sesion.rechazoPendiente = false;
          }
        };

        if (reqs.length === 1) {
          propsSelector.textoConfirmar = 'Presentar carta al altar';
          propsSelector.alConfirmar = (carta) => {
            propsSelector.alSeleccionar(carta);
            comprobarRespuesta();
          };
        }

        const montado =
          Juego.ui &&
          Juego.ui.componentes &&
          Juego.ui.componentes.montar('selector-cartas-puzzle', selWrap, propsSelector);
        if (!montado && Juego.ui && Juego.ui.selectorCartasPuzzle) {
          Juego.ui.selectorCartasPuzzle.montar(selWrap, propsSelector);
        }

        fila.appendChild(selWrap);
        zona.appendChild(fila);
      });
      agregarAccionesValidacion(zona, false);
      return;
    }

    if (modo === 'mosaico') {
      const reglasBox = document.createElement('div');
      reglasBox.className = 'puzzle-notas-relacionadas';
      for (const r of inst.reglas || []) {
        const l = document.createElement('div');
        l.className = 'tarjeta-meta';
        l.textContent = '• ' + r.texto;
        reglasBox.appendChild(l);
      }
      zona.appendChild(reglasBox);

      const piezasPorId = new Map(inst.piezas.map((x) => [x.id, x]));
      const etiqPos = ['Arriba-Izq', 'Arriba-Der', 'Abajo-Izq', 'Abajo-Der'];
      const tab = document.createElement('div');
      tab.className = 'puzle-grid-cuadricula';
      tab.style.gridTemplateColumns = 'repeat(2, 1fr)';

      for (let i = 0; i < 4; i++) {
        const pz = piezasPorId.get(sesion.entrada[i]);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn-secundario puzle-btn-glifo' + (sesion.intercambioIdx === i ? ' activa-filtro' : '');
        if (pz) btn.appendChild(crearGlifoNodo(pz.glifoId, 18, acento));
        const sp = document.createElement('span');
        sp.textContent = etiqPos[i] + ': ' + (pz ? pz.nombre : '?');
        btn.appendChild(sp);
        btn.addEventListener('click', () => {
          if (sesion.intercambioIdx === null || sesion.intercambioIdx === undefined) {
            sesion.intercambioIdx = i;
          } else {
            const tmp = sesion.entrada[sesion.intercambioIdx];
            sesion.entrada[sesion.intercambioIdx] = sesion.entrada[i];
            sesion.entrada[i] = tmp;
            sesion.intercambioIdx = null;
          }
          sesion.feedback = '';
          renderizar();
        });
        tab.appendChild(btn);
      }
      zona.appendChild(tab);
      agregarAccionesValidacion(zona, false);
    }
  }

  function renderizarModoSecuencial(zona, p, acento) {
    const inst = p.instancia;
    const modo = inst.modo;

    if (modo === 'cifrado_glifos') {
      const codBar = document.createElement('div');
      codBar.className = 'puzle-frag-fila';
      const lbl = document.createElement('span');
      lbl.className = 'tarjeta-meta';
      lbl.textContent = 'Glifos grabados:';
      codBar.appendChild(lbl);
      for (const gId of inst.codigo) {
        codBar.appendChild(crearGlifoNodo(gId, 24, acento));
      }
      zona.appendChild(codBar);

      const dicBox = document.createElement('div');
      dicBox.className = 'puzzle-notas-relacionadas';
      for (const d of inst.diccionario) {
        const f = document.createElement('div');
        f.className = 'puzle-frag-fila';
        f.appendChild(crearGlifoNodo(d.glifoId, 16, acento));
        const t = document.createElement('span');
        t.className = 'tarjeta-meta';
        t.textContent = d.glifoNombre + ' = ' + d.palabra;
        f.appendChild(t);
        dicBox.appendChild(f);
      }
      zona.appendChild(dicBox);
    } else if (modo === 'serie_patron') {
      const serBar = document.createElement('div');
      serBar.className = 'puzle-frag-fila';
      for (const gId of inst.mostrados) {
        serBar.appendChild(crearGlifoNodo(gId, 22, acento));
      }
      const inc = document.createElement('span');
      inc.className = 'puzzle-estado-fila';
      inc.textContent = ' -> [ ? ] [ ? ]';
      serBar.appendChild(inc);
      zona.appendChild(serBar);
    } else if (modo === 'laberinto_camaras') {
      const pasoActual = Math.min(sesion.entrada.length, inst.niveles.length - 1);
      const niv = inst.niveles[pasoActual];
      const infoSala = document.createElement('div');
      infoSala.className = 'puzzle-estado-fila';
      infoSala.textContent = 'Sala ' + (pasoActual + 1) + '/' + inst.niveles.length + ': ' + niv.salaActual;
      zona.appendChild(infoSala);

      const grid = document.createElement('div');
      grid.className = 'puzzle-botones-grid';
      for (const pta of niv.puertas) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn-secundario puzle-btn-glifo';
        btn.appendChild(crearGlifoNodo(pta.glifoId, 18, acento));
        const sp = document.createElement('span');
        sp.textContent = 'Puerta: ' + pta.nombre;
        btn.appendChild(sp);
        btn.addEventListener('click', () => {
          if (sesion.entrada.length < inst.niveles.length) {
            sesion.entrada.push(pta.glifoId);
            sesion.feedback = '';
            renderizar();
          }
        });
        grid.appendChild(btn);
      }
      zona.appendChild(grid);
    }

    const totalMeta =
      modo === 'secuencia'
        ? inst.objetivoIds.length
        : modo === 'cifrado_glifos'
          ? inst.codigo.length
          : modo === 'secuencia_elementos'
            ? inst.candidatos.length
            : modo === 'serie_patron'
              ? 2
              : modo === 'laberinto_camaras'
                ? inst.niveles.length
                : modo === 'cadena_favores'
                  ? inst.ofertas.length
                  : inst.numRondas;

    const progreso = document.createElement('div');
    progreso.className = 'puzzle-estado-fila';
    progreso.textContent =
      'Elegidos (' + sesion.entrada.length + '/' + totalMeta + '): ' + (sesion.entrada.join(' -> ') || 'ninguno');
    zona.appendChild(progreso);

    if (modo !== 'laberinto_camaras') {
      const grid = document.createElement('div');
      grid.className = 'puzzle-botones-grid';
      const botones = obtenerBotonesModoSecuencial(inst);
      for (const b of botones) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn-secundario puzle-btn-glifo';
        if (b.elemId) btn.appendChild(crearIconoElem(b.elemId, 16));
        else if (b.glifoId) btn.appendChild(crearGlifoNodo(b.glifoId, 18, acento));
        const sp = document.createElement('span');
        sp.textContent = b.etiqueta;
        btn.appendChild(sp);
        btn.addEventListener('click', () => {
          if (sesion.entrada.length < totalMeta) {
            if (modo === 'secuencia_elementos' && sesion.entrada.includes(b.valor)) return;
            sesion.entrada.push(b.valor);
            sesion.feedback = '';
            renderizar();
          }
        });
        grid.appendChild(btn);
      }
      zona.appendChild(grid);
    }

    agregarAccionesValidacion(zona, true);
  }

  function obtenerBotonesModoSecuencial(inst) {
    const modo = inst.modo;
    if (modo === 'secuencia' || modo === 'serie_patron') {
      return (inst.opciones || []).map((o) => ({ valor: o.id, etiqueta: o.etiqueta, glifoId: o.glifoId }));
    }
    if (modo === 'cifrado_glifos') {
      return (inst.palabrasDisponibles || []).map((w) => ({ valor: w, etiqueta: w }));
    }
    if (modo === 'secuencia_elementos') {
      return (inst.candidatos || []).map((elId) => {
        const el = Juego.datos.ELEMENTOS_POR_ID && Juego.datos.ELEMENTOS_POR_ID[elId];
        return { valor: elId, etiqueta: el ? el.nombre : elId, elemId: elId };
      });
    }
    if (modo === 'cadena_favores') {
      return (inst.ofertas || []).map((o) => ({
        valor: o.id,
        etiqueta: o.personaje + ': ' + o.pide + ' -> ' + o.entrega,
        glifoId: o.glifoId
      }));
    }
    if (modo === 'rondas_ciclo') {
      return (inst.fases || []).map((f) => ({ valor: f.id, etiqueta: f.nombre, glifoId: f.glifoId }));
    }
    return [];
  }

  function agregarAccionesValidacion(zona, conReiniciar) {
    const fila = document.createElement('div');
    fila.className = 'puzzle-botones-grid';

    const btnValidar = document.createElement('button');
    btnValidar.type = 'button';
    btnValidar.className = 'btn-primario';
    btnValidar.textContent = 'Comprobar';
    btnValidar.addEventListener('click', comprobarRespuesta);
    fila.appendChild(btnValidar);

    if (conReiniciar) {
      const btnLimpiar = document.createElement('button');
      btnLimpiar.type = 'button';
      btnLimpiar.className = 'btn-secundario';
      btnLimpiar.textContent = 'Reiniciar intento';
      btnLimpiar.addEventListener('click', () => {
        sesion.entrada = inicializarEntrada(sesion.puzzle);
        sesion.intercambioIdx = null;
        sesion.feedback = '';
        renderizar();
      });
      fila.appendChild(btnLimpiar);
    }

    zona.appendChild(fila);
  }

  function alternarDiarioLateral() {
    if (!sesion || !Juego.ui || !Juego.ui.diario) return false;
    if (Juego.ui.diario.estaLateralAbierto()) {
      Juego.ui.diario.cerrarLateral();
      renderizar();
      return false;
    }
    const p = sesion.puzzle;
    const ok = Juego.ui.diario.abrirLateral({
      puzzleId: p.id,
      culturaId: p.cultura || 'central',
      deidadId: resolverDeidadPuzzle(p)
    });
    renderizar();
    return ok;
  }

  function renderizar() {
    if (typeof document === 'undefined' || !sesion) return;
    const modal = document.getElementById('modal-puzzle');
    if (!modal) return;
    const p = sesion.puzzle;

    modal.classList.remove('oculto');
    const lateralPrev = modal.querySelector('.grimorio-lateral');
    const cajaPrev = modal.querySelector('.modal-exploracion-caja');
    if (cajaPrev && cajaPrev.parentNode) {
      cajaPrev.parentNode.removeChild(cajaPrev);
    } else if (!lateralPrev) {
      modal.replaceChildren();
    }

    const caja = document.createElement('div');
    caja.className = 'modal-exploracion-caja puzzle-columna-principal';
    caja.addEventListener('click', (e) => e.stopPropagation());

    const cab = document.createElement('div');
    cab.className = 'modal-exp-cabecera';
    const tit = document.createElement('strong');
    const ocultarTituloElemento =
      p.instancia &&
      p.instancia.modo === 'elementos_cartas' &&
      p.plantillaId === 'ofrenda_clasica' &&
      !algunAltarConPista(p);
    tit.textContent = (ocultarTituloElemento ? 'Altar de Afinidad' : p.nombre) + ' · Dif.' + (p.dificultad || 1);

    const accCab = document.createElement('div');
    accCab.className = 'diario-filtros';
    const latAbierto = Boolean(Juego.ui && Juego.ui.diario && Juego.ui.diario.estaLateralAbierto());
    const btnDiario = document.createElement('button');
    btnDiario.type = 'button';
    btnDiario.id = 'btn-puzzle-diario-lateral';
    btnDiario.className = 'btn-secundario ico-pixel-wrap' + (latAbierto ? ' activa-filtro' : '');
    if (Juego.ui && Juego.ui.iconos && typeof Juego.ui.iconos.obtener === 'function') {
      const icoD = Juego.ui.iconos.obtener('diario', { tamano: 14 });
      if (icoD && typeof icoD === 'object') btnDiario.appendChild(icoD);
    }
    const spD = document.createElement('span');
    spD.textContent = latAbierto ? 'Ocultar diario [J]' : 'Diario [J]';
    btnDiario.appendChild(spD);
    btnDiario.addEventListener('click', alternarDiarioLateral);
    accCab.appendChild(btnDiario);

    const btnCerrar = document.createElement('button');
    btnCerrar.type = 'button';
    btnCerrar.className = 'btn-secundario ico-pixel-wrap';
    if (Juego.ui && Juego.ui.iconos && typeof Juego.ui.iconos.obtener === 'function') {
      const icoC = Juego.ui.iconos.obtener('cerrar', { tamano: 12 });
      if (icoC && typeof icoC === 'object') btnCerrar.appendChild(icoC);
    }
    const spCer = document.createElement('span');
    spCer.textContent = 'Cerrar (Esc)';
    btnCerrar.appendChild(spCer);
    btnCerrar.addEventListener('click', cerrar);
    accCab.appendChild(btnCerrar);

    cab.appendChild(tit);
    cab.appendChild(accCab);

    const desc = document.createElement('p');
    desc.className = 'tarjeta-descripcion';
    desc.textContent = p.descripcion || '';

    caja.appendChild(cab);
    caja.appendChild(desc);

    if (p.instancia && p.instancia.notaDecorativa) {
      const nota = document.createElement('div');
      nota.className = 'tarjeta-meta';
      nota.textContent = p.instancia.notaDecorativa;
      caja.appendChild(nota);
    }

    dibujarFragmentosDescubiertos(caja, p);

    const zona = document.createElement('div');
    zona.className = 'puzzle-tablero';
    renderizarTableroModo(zona, p);
    caja.appendChild(zona);

    if (sesion.feedback) {
      const fb = document.createElement('div');
      fb.className = sesion.esError ? 'puzzle-error' : 'tarjeta-meta';
      fb.textContent = sesion.feedback;
      caja.appendChild(fb);
    }

    // Sistema de pistas en 3 niveles (nivel 3 con costo configurable si existe economía)
    if (Array.isArray(p.pistas) && p.pistas.length > 0) {
      const pistasBox = document.createElement('div');
      pistasBox.className = 'puzzle-pistas-caja';
      const nivel = obtenerNivelPista(p.id);
      for (let i = 0; i < nivel && i < p.pistas.length; i++) {
        const line = document.createElement('div');
        line.className = 'tarjeta-meta';
        line.textContent = 'Nv.' + (i + 1) + ': ' + p.pistas[i];
        pistasBox.appendChild(line);
      }
      const btnPista = document.createElement('button');
      btnPista.type = 'button';
      btnPista.className = 'btn-secundario';
      btnPista.disabled = nivel >= p.pistas.length;
      const prox = nivel + 1;
      const costo3 = prox === 3 ? obtenerCostoPistaNivel3() : 0;
      btnPista.textContent =
        nivel >= p.pistas.length
          ? 'Todas las pistas desbloqueadas (' + nivel + '/' + p.pistas.length + ')'
          : 'Pedir pista Nv.' + prox + (costo3 > 0 ? ' (' + costo3 + ' monedas)' : ' (Gratis)');
      btnPista.addEventListener('click', desbloquearSiguientePista);
      pistasBox.appendChild(btnPista);
      caja.appendChild(pistasBox);
    }

    // Anotación libre por puzzle guardada en localStorage
    const notaWrap = document.createElement('div');
    notaWrap.className = 'puzzle-pistas-caja';
    const notaLbl = document.createElement('label');
    notaLbl.className = 'tarjeta-meta';
    notaLbl.textContent = 'Notas personales de este puzzle:';
    const area = document.createElement('textarea');
    area.className = 'puzle-notas-textarea';
    area.rows = 2;
    area.maxLength = 600;
    area.placeholder = 'Escribe aquí tus apuntes o deducciones...';
    area.value = (Juego.estado && Juego.estado.puzlesNotas && Juego.estado.puzlesNotas[p.id]) || '';
    area.addEventListener('input', () => {
      if (!Juego.estado.puzlesNotas) Juego.estado.puzlesNotas = {};
      Juego.estado.puzlesNotas[p.id] = area.value;
      Juego.nucleo.guardarProgreso();
    });
    notaWrap.appendChild(notaLbl);
    notaWrap.appendChild(area);
    caja.appendChild(notaWrap);

    if (lateralPrev && lateralPrev.parentNode === modal) {
      modal.insertBefore(caja, lateralPrev);
    } else {
      modal.appendChild(caja);
    }
  }

  function abrir(slotId, sitio) {
    const instancia = Juego.puzles.obtenerInstanciaActiva(slotId);
    if (!instancia) return false;
    sesion = {
      puzzle: instancia,
      sitio: sitio || null,
      entrada: inicializarEntrada(instancia),
      intercambioIdx: null,
      feedback: '',
      esError: false
    };
    renderizar();
    return true;
  }

  Juego.puzles = Object.assign(Juego.puzles || {}, {
    abrirPanel: abrir,
    cerrarPanel: cerrar,
    estaPanelAbierto: estaAbierto,
    alternarDiarioLateral: alternarDiarioLateral
  });
})();

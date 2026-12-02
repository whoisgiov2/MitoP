// === GRIMORIO PIXEL ART DEL DIARIO, ARCHIVO DE PROGRESO Y DESPLIEGUE LATERAL ===
(function () {
  'use strict';
  const Juego = window.Juego;

  let seccionActiva = 'activas';
  let subBestiario = 'bestiario';
  let paginaActiva = 0;
  let filtroMapa = 'todos';
  let filtroPuzzle = 'todos';
  let contenedorPrincipal = null;
  let contenedorLateral = null;
  let contextoLateral = null;
  let cacheAnimacionPorId = {};

  function claveEntradaDiario(ent) {
    return ent.id || (String(ent.mapa || '') + ':' + String(ent.titulo || ''));
  }

  function esEntradaVista(ent) {
    const vistas = Juego.estado && Array.isArray(Juego.estado.pistasVistas)
      ? Juego.estado.pistasVistas
      : [];
    return vistas.includes(claveEntradaDiario(ent));
  }

  function marcarEntradaVista(ent) {
    if (!Juego.estado) return;
    if (!Array.isArray(Juego.estado.pistasVistas)) Juego.estado.pistasVistas = [];
    const k = claveEntradaDiario(ent);
    if (!Juego.estado.pistasVistas.includes(k)) {
      Juego.estado.pistasVistas.push(k);
      if (Juego.nucleo && typeof Juego.nucleo.guardarProgreso === 'function') {
        Juego.nucleo.guardarProgreso();
      }
    }
  }

  function esUsado(entOrId) {
    const id = typeof entOrId === 'string' ? entOrId : claveEntradaDiario(entOrId || {});
    const usadas = (Juego.estado && Array.isArray(Juego.estado.entradasDiarioUsadas))
      ? Juego.estado.entradasDiarioUsadas
      : [];
    if (usadas.includes(id)) return true;
    if (entOrId && typeof entOrId === 'object') {
      const pRef = entOrId.puzzleId || entOrId.slotId;
      const resueltos = (Juego.estado && Juego.estado.puzzlesResueltos) || [];
      if (pRef && resueltos.includes(pRef)) return true;
    }
    return false;
  }

  function marcarUsado(entradaId) {
    if (!entradaId || !Juego.estado) return false;
    if (!Array.isArray(Juego.estado.entradasDiarioUsadas)) Juego.estado.entradasDiarioUsadas = [];
    const agregado = !Juego.estado.entradasDiarioUsadas.includes(entradaId);
    if (agregado) Juego.estado.entradasDiarioUsadas.push(entradaId);
    if (!Array.isArray(Juego.estado.pistasVistas)) Juego.estado.pistasVistas = [];
    if (!Juego.estado.pistasVistas.includes(entradaId)) Juego.estado.pistasVistas.push(entradaId);

    if (Juego.nucleo && typeof Juego.nucleo.guardarProgreso === 'function') {
      Juego.nucleo.guardarProgreso();
    }
    actualizarDiarioUI();
    if (Juego.ui && Juego.ui.secciones && typeof Juego.ui.secciones.refrescarBarra === 'function') {
      Juego.ui.secciones.refrescarBarra();
    }
    return agregado;
  }

  function archivarPorPuzzle(puzzleId) {
    if (!puzzleId || !Juego.estado) return 0;
    if (!Array.isArray(Juego.estado.entradasDiarioUsadas)) Juego.estado.entradasDiarioUsadas = [];
    if (!Array.isArray(Juego.estado.pistasVistas)) Juego.estado.pistasVistas = [];

    const inst =
      (Juego.estado.puzlesInstancias && Juego.estado.puzlesInstancias[puzzleId]) ||
      (Juego.datos && Array.isArray(Juego.datos.PUZZLES) ? Juego.datos.PUZZLES.find((p) => p.id === puzzleId) : null);
    const insRel = new Set((inst && Array.isArray(inst.inscripcionesRelacionadas)) ? inst.inscripcionesRelacionadas : []);

    let movidas = 0;
    for (const ent of Juego.estado.diario || []) {
      const id = claveEntradaDiario(ent);
      const pRef = ent.puzzleId || ent.slotId;
      const coincide =
        pRef === puzzleId ||
        id.indexOf('pista_' + puzzleId + '_') === 0 ||
        insRel.has(id);
      if (coincide && !Juego.estado.entradasDiarioUsadas.includes(id)) {
        Juego.estado.entradasDiarioUsadas.push(id);
        if (!Juego.estado.pistasVistas.includes(id)) Juego.estado.pistasVistas.push(id);
        movidas++;
      }
    }
    if (movidas > 0 && Juego.nucleo && typeof Juego.nucleo.guardarProgreso === 'function') {
      Juego.nucleo.guardarProgreso();
    }
    actualizarDiarioUI();
    if (Juego.ui && Juego.ui.secciones && typeof Juego.ui.secciones.refrescarBarra === 'function') {
      Juego.ui.secciones.refrescarBarra();
    }
    return movidas;
  }

  function iconoUI(nombre, tam, color) {
    if (Juego.ui && Juego.ui.iconos && typeof Juego.ui.iconos.obtener === 'function') {
      const svg = Juego.ui.iconos.obtener(nombre, { tamano: tam || 14, color: color });
      if (svg && typeof svg === 'object') return svg;
    }
    const sp = document.createElement('span');
    sp.textContent = '*';
    return sp;
  }

  function culturaDeMapa(mapaId) {
    const mo = mapaId && Juego.mapa && typeof Juego.mapa.obtenerMapaPorId === 'function'
      ? Juego.mapa.obtenerMapaPorId(mapaId)
      : null;
    return (mo && mo.cultura) || 'central';
  }

  function construirTextoAncestral(texto, opts) {
    const EA = Juego.escrituraAncestral;
    if (EA && typeof EA.renderizarTexto === 'function') {
      return EA.renderizarTexto({
        texto: texto,
        culturaId: opts.culturaId || 'central',
        deidadId: opts.deidadId || null,
        nivelDescifrado: typeof opts.nivelDescifrado === 'number' ? opts.nivelDescifrado : 0,
        animarNuevos: Boolean(opts.animarNuevos),
        semilla: opts.semilla || texto,
        tamano: opts.tamano || 12
      });
    }
    const p = document.createElement('span');
    p.textContent = texto;
    return p;
  }

  function renderizarSeccionActivas(izq, der, esLateral) {
    const entradas = (Array.isArray(Juego.estado.diario) ? Juego.estado.diario : []).filter((e) => !esUsado(e));
    const instancias = (Juego.estado && Juego.estado.puzlesInstancias) || {};
    const resueltos = new Set((Juego.estado && Juego.estado.puzzlesResueltos) || []);
    const descSet = new Set((Juego.estado && Juego.estado.fragmentosPistasDescubiertos) || []);
    const pCtx = contextoLateral && contextoLateral.puzzleId ? contextoLateral.puzzleId : null;

    // 1. Puzles pendientes (con glifos encriptados para fragmentos aún no hallados)
    const puzPendientes = Object.values(instancias).filter((inst) => inst && !resueltos.has(inst.id));
    if (pCtx) {
      puzPendientes.sort((a, b) => (a.id === pCtx ? -1 : b.id === pCtx ? 1 : 0));
    }

    const titIzq = document.createElement('strong');
    titIzq.className = 'tarjeta-nombre ico-pixel-wrap';
    titIzq.appendChild(iconoUI('pista', 14, '#fde047'));
    const spIzq = document.createElement('span');
    spIzq.textContent = pCtx ? 'Pistas del mecanismo y región' : 'Mecanismos y pistas pendientes (' + puzPendientes.length + ')';
    titIzq.appendChild(spIzq);
    izq.appendChild(titIzq);

    if (puzPendientes.length === 0) {
      const vP = document.createElement('p');
      vP.className = 'inventario-vacio';
      vP.textContent = 'Todos los mecanismos conocidos están resueltos.';
      izq.appendChild(vP);
    } else {
      const listaP = esLateral && pCtx
        ? puzPendientes.slice(0, 2)
        : puzPendientes.slice(0, 5);
      for (const inst of listaP) {
        const card = document.createElement('article');
        card.className = 'grimorio-entrada' + (inst.id === pCtx ? ' prioridad-puzle' : '');
        const h = document.createElement('strong');
        h.textContent = inst.nombre + (inst.cultura ? ' · ' + inst.cultura : '');
        card.appendChild(h);

        const frags = inst.fragmentos || [];
        const cantDesc = frags.filter((f) => descSet.has(f.id)).length;
        const nivelBase = frags.length > 0 ? cantDesc / frags.length : 0;
        const jefeRel = (Juego.datos && Juego.datos.JEFES || []).find((j) => j.cultura === inst.cultura);
        const deidadId = (contextoLateral && contextoLateral.deidadId) || (jefeRel && jefeRel.id) || null;

        for (const f of frags) {
          const desb = descSet.has(f.id);
          const wrapF = document.createElement('div');
          wrapF.className = 'puzle-frag-fila';
          const badgeF = document.createElement('span');
          badgeF.className = 'etiqueta-rareza';
          badgeF.textContent = f.titulo;
          wrapF.appendChild(badgeF);

          const pTxt = document.createElement('div');
          pTxt.className = 'grimorio-texto';
          if (desb) {
            const recien = !cacheAnimacionPorId[f.id];
            cacheAnimacionPorId[f.id] = true;
            pTxt.appendChild(construirTextoAncestral(f.texto, {
              culturaId: inst.cultura || 'central',
              deidadId: deidadId,
              nivelDescifrado: 1,
              animarNuevos: recien,
              semilla: f.id
            }));
          } else {
            pTxt.appendChild(construirTextoAncestral(f.texto || 'Fragmento sellado en la región', {
              culturaId: inst.cultura || 'central',
              deidadId: deidadId,
              nivelDescifrado: Math.min(0.35, nivelBase * 0.4),
              semilla: f.id
            }));
          }
          wrapF.appendChild(pTxt);
          card.appendChild(wrapF);
        }
        izq.appendChild(card);
      }
    }

    // 2. Entradas activas paginadas (con filtro compacto si está abierto)
    const filtradas = entradas.filter((e) => {
      if (filtroMapa !== 'todos' && e.mapa !== filtroMapa) return false;
      const pRef = e.puzzleId || e.slotId;
      if (filtroPuzzle !== 'todos' && pRef !== filtroPuzzle) return false;
      return true;
    });
    if (pCtx) {
      filtradas.sort((a, b) => {
        const ma = (a.puzzleId || a.slotId) === pCtx ? -1 : 0;
        const mb = (b.puzzleId || b.slotId) === pCtx ? -1 : 0;
        return ma - mb;
      });
    } else {
      filtradas.reverse();
    }

    const cabDer = document.createElement('div');
    cabDer.className = 'tarjeta-cabecera';
    const titDer = document.createElement('strong');
    titDer.className = 'tarjeta-nombre';
    titDer.textContent = 'Registros y pistas activas (' + filtradas.length + ')';
    cabDer.appendChild(titDer);

    if (!esLateral && entradas.length > 0) {
      const mapasIds = Array.from(new Set(entradas.map((e) => e.mapa).filter(Boolean)));
      if (mapasIds.length > 1) {
        const sel = document.createElement('select');
        sel.className = 'puzle-select';
        const o0 = document.createElement('option');
        o0.value = 'todos';
        o0.textContent = 'Todas las zonas';
        sel.appendChild(o0);
        for (const mId of mapasIds) {
          const mo = Juego.mapa && Juego.mapa.obtenerMapaPorId ? Juego.mapa.obtenerMapaPorId(mId) : null;
          const o = document.createElement('option');
          o.value = mId;
          o.textContent = mo ? mo.nombre : mId;
          if (filtroMapa === mId) o.selected = true;
          sel.appendChild(o);
        }
        sel.addEventListener('change', () => {
          filtroMapa = sel.value;
          paginaActiva = 0;
          refrescarContenedores();
        });
        cabDer.appendChild(sel);
      }
    }
    der.appendChild(cabDer);

    const porPagina = esLateral ? 3 : 4;
    const totalPags = Math.max(1, Math.ceil(filtradas.length / porPagina));
    if (paginaActiva >= totalPags) paginaActiva = totalPags - 1;
    const slice = filtradas.slice(paginaActiva * porPagina, (paginaActiva + 1) * porPagina);

    if (slice.length === 0) {
      const vac = document.createElement('p');
      vac.className = 'inventario-vacio';
      vac.textContent = 'No hay pistas activas pendientes en este filtro.';
      der.appendChild(vac);
    } else {
      for (const ent of slice) {
        const entId = claveEntradaDiario(ent);
        const pRef = ent.puzzleId || ent.slotId;
        const esDelPuzle = pCtx && pRef === pCtx;
        const cult = ent.cultura || culturaDeMapa(ent.mapa);
        const card = document.createElement('article');
        card.className = 'grimorio-entrada' + (esDelPuzle ? ' prioridad-puzle' : '');

        const rowTop = document.createElement('div');
        rowTop.className = 'tarjeta-cabecera';
        const h = document.createElement('strong');
        h.textContent = ent.titulo;
        const badge = document.createElement('span');
        badge.className = 'etiqueta-rareza';
        badge.textContent = ent.tipo || 'nota';
        rowTop.appendChild(h);
        rowTop.appendChild(badge);
        card.appendChild(rowTop);

        // Si está vinculada a un puzle con fragmentos faltantes y no se ha visto aún, cifrar parcialmente con glifos ancestrales
        const pObj = pRef && instancias[pRef] ? instancias[pRef] : null;
        let nivelEnt = 1;
        if (pObj && Array.isArray(pObj.fragmentos) && pObj.fragmentos.length > 0 && ent.tipo === 'inscripcion') {
          const decC = pObj.fragmentos.filter((f) => descSet.has(f.id)).length;
          nivelEnt = Math.min(1, Math.max(0.4, decC / pObj.fragmentos.length));
        }

        const cuerpoTxt = document.createElement('div');
        cuerpoTxt.className = 'grimorio-texto';
        cuerpoTxt.appendChild(construirTextoAncestral(ent.texto || '', {
          culturaId: cult,
          deidadId: ent.deidadId || null,
          nivelDescifrado: nivelEnt,
          semilla: entId
        }));
        card.appendChild(cuerpoTxt);

        const pie = document.createElement('div');
        pie.className = 'grimorio-pie-pagina';
        const btnUsar = document.createElement('button');
        btnUsar.type = 'button';
        btnUsar.className = 'btn-secundario';
        btnUsar.textContent = 'Archivar pista';
        btnUsar.addEventListener('click', () => {
          card.classList.add('sellando');
          setTimeout(() => marcarUsado(entId), 120);
        });
        const metaZ = document.createElement('span');
        metaZ.className = 'tarjeta-meta';
        metaZ.textContent = cult;
        pie.appendChild(metaZ);
        pie.appendChild(btnUsar);
        card.appendChild(pie);

        if (!esEntradaVista(ent)) marcarEntradaVista(ent);
        der.appendChild(card);
      }
    }

    if (totalPags > 1) {
      const pagBar = document.createElement('div');
      pagBar.className = 'grimorio-pie-pagina';
      const bPrev = document.createElement('button');
      bPrev.type = 'button';
      bPrev.className = 'btn-secundario';
      bPrev.textContent = 'Página anterior';
      bPrev.disabled = paginaActiva <= 0;
      bPrev.addEventListener('click', () => {
        if (paginaActiva > 0) {
          paginaActiva--;
          refrescarContenedores(true);
        }
      });

      const bInfo = document.createElement('span');
      bInfo.textContent = 'Pág. ' + (paginaActiva + 1) + ' / ' + totalPags;

      const bNext = document.createElement('button');
      bNext.type = 'button';
      bNext.className = 'btn-secundario';
      bNext.textContent = 'Página siguiente';
      bNext.disabled = paginaActiva >= totalPags - 1;
      bNext.addEventListener('click', () => {
        if (paginaActiva < totalPags - 1) {
          paginaActiva++;
          refrescarContenedores(true);
        }
      });
      pagBar.appendChild(bPrev);
      pagBar.appendChild(bInfo);
      pagBar.appendChild(bNext);
      der.appendChild(pagBar);
    }
  }

  function renderizarSeccionCulturas(izq, der) {
    const EA = Juego.escrituraAncestral;
    const alfabetos = EA ? EA.listarAlfabetos() : [];
    const deidades = EA ? EA.listarDeidades() : [];
    const cCtx = contextoLateral && contextoLateral.culturaId && EA
      ? EA.resolverCulturaId(contextoLateral.culturaId)
      : null;

    const titC = document.createElement('strong');
    titC.className = 'tarjeta-nombre ico-pixel-wrap';
    titC.appendChild(iconoUI('mundo', 14, '#38bdf8'));
    const spC = document.createElement('span');
    spC.textContent = 'Alfabetos antiguos (' + alfabetos.length + ')';
    titC.appendChild(spC);
    izq.appendChild(titC);

    const cartasObs = new Set((Juego.estado && Juego.estado.cartasObtenidas) || []);
    const allCartas = (Juego.datos && Juego.datos.CARTAS) || [];

    for (const alf of alfabetos) {
      const card = document.createElement('article');
      card.className = 'grimorio-entrada' + (cCtx === alf.id ? ' prioridad-puzle' : '');
      const h = document.createElement('strong');
      h.textContent = alf.nombre + ' (' + alf.id + ')';
      const meta = document.createElement('div');
      meta.className = 'tarjeta-meta';
      meta.textContent = alf.escritura + ' · ' + alf.epoca;
      card.appendChild(h);
      card.appendChild(meta);

      const tira = document.createElement('div');
      tira.className = 'grimorio-tira-glifos';
      for (let idx = 0; idx < alf.glifos.length; idx++) {
        tira.appendChild(EA.crearGlifoSVG(alf.id, idx, { tamano: 15, color: alf.color }));
      }
      card.appendChild(tira);

      const cCult = allCartas.filter((c) => EA.resolverCulturaId(c.cultura) === alf.id);
      const tenidas = cCult.filter((c) => cartasObs.has(c.id)).length;
      const nivelLore = cCult.length > 0 ? Math.min(1, tenidas / Math.max(1, Math.min(3, cCult.length))) : 0.5;

      const pLore = document.createElement('div');
      pLore.className = 'grimorio-texto';
      pLore.appendChild(EA.renderizarTexto({
        texto: alf.descripcion,
        culturaId: alf.id,
        nivelDescifrado: nivelLore,
        semilla: 'lore_' + alf.id
      }));
      card.appendChild(pLore);
      izq.appendChild(card);
    }

    const titD = document.createElement('strong');
    titD.className = 'tarjeta-nombre ico-pixel-wrap';
    titD.appendChild(iconoUI('pasiva', 14, '#facc15'));
    const spD = document.createElement('span');
    spD.textContent = 'Deidades y sellos sagrados (' + deidades.length + ')';
    titD.appendChild(spD);
    der.appendChild(titD);

    for (const d of deidades) {
      const card = document.createElement('article');
      card.className = 'grimorio-entrada';
      const cab = document.createElement('div');
      cab.className = 'tarjeta-cabecera';
      const h = document.createElement('strong');
      h.textContent = d.nombre;
      const sealBox = document.createElement('span');
      sealBox.className = 'puzle-frag-iconos';
      for (let g = 0; g < d.glifos.length; g++) {
        sealBox.appendChild(EA.crearGlifoSVG(d.culturaId, g, { deidadId: d.id, tamano: 16, color: d.color }));
      }
      cab.appendChild(h);
      cab.appendChild(sealBox);
      const sub = document.createElement('div');
      sub.className = 'grimorio-texto';
      sub.textContent = d.titulo + ' · Cultura: ' + d.culturaId;
      card.appendChild(cab);
      card.appendChild(sub);
      der.appendChild(card);
    }
  }

  function renderizarSeccionBestiarioNotas(izq, der) {
    const navSub = document.createElement('div');
    navSub.className = 'diario-filtros';
    for (const [clv, lbl] of [
      ['bestiario', 'Bestiario'],
      ['dialogos', 'Diálogos'],
      ['notas', 'Notas personales'],
      ['exploracion', 'Exploración']
    ]) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'btn-secundario' + (subBestiario === clv ? ' activa-filtro' : '');
      b.textContent = lbl;
      b.addEventListener('click', () => {
        subBestiario = clv;
        refrescarContenedores();
      });
      navSub.appendChild(b);
    }
    izq.appendChild(navSub);

    if (subBestiario === 'bestiario') {
      if (Juego.ui && typeof Juego.ui.renderizarBestiario === 'function') {
        Juego.ui.renderizarBestiario(izq);
      }
    } else if (subBestiario === 'dialogos') {
      const hist = Array.isArray(Juego.estado.historialDialogos) ? Juego.estado.historialDialogos : [];
      if (hist.length === 0) {
        const p = document.createElement('p');
        p.className = 'inventario-vacio';
        p.textContent = 'Aún no has conversado con ningún personaje.';
        izq.appendChild(p);
      } else {
        for (let i = hist.length - 1; i >= Math.max(0, hist.length - 12); i--) {
          const h = hist[i];
          const card = document.createElement('article');
          card.className = 'grimorio-entrada';
          const cab = document.createElement('strong');
          cab.textContent = (h.npc || 'Personaje') + (h.mapaNombre ? ' · ' + h.mapaNombre : '');
          const txt = document.createElement('p');
          txt.className = 'grimorio-texto';
          txt.textContent = h.texto || '';
          card.appendChild(cab);
          card.appendChild(txt);
          izq.appendChild(card);
        }
      }
    } else if (subBestiario === 'exploracion') {
      const expRes = document.createElement('div');
      expRes.className = 'diario-exploracion-resumen';
      for (const m of Juego.datos.MAPAS || []) {
        if (m.esSubzona) continue;
        const pct = typeof Juego.mapa.obtenerPorcentajeExploradoMapa === 'function'
          ? Juego.mapa.obtenerPorcentajeExploradoMapa(m.id)
          : 0;
        const chip = document.createElement('div');
        chip.className = 'diario-exp-chip';
        chip.innerHTML = '<span>' + (m.cultura || m.nombre) + '</span><strong>' + pct + '%</strong>';
        expRes.appendChild(chip);
      }
      izq.appendChild(expRes);
    }

    // Columna derecha: notas personales persistentes por puzzle
    const titN = document.createElement('strong');
    titN.className = 'tarjeta-nombre';
    titN.textContent = 'Apuntes de campo por mecanismo';
    der.appendChild(titN);
    const instancias = (Juego.estado && Juego.estado.puzlesInstancias) || {};
    const notas = (Juego.estado && Juego.estado.puzlesNotas) || {};
    const keys = Object.keys(instancias);
    if (keys.length === 0) {
      const p0 = document.createElement('p');
      p0.className = 'inventario-vacio';
      p0.textContent = 'Los mecanismos aparecerán aquí en cuanto explores.';
      der.appendChild(p0);
    } else {
      for (const slotId of keys.slice(0, 6)) {
        const inst = instancias[slotId];
        const card = document.createElement('div');
        card.className = 'grimorio-entrada';
        const lbl = document.createElement('strong');
        lbl.textContent = inst.nombre;
        const area = document.createElement('textarea');
        area.className = 'puzle-notas-textarea';
        area.rows = 2;
        area.maxLength = 600;
        area.placeholder = 'Nota breve...';
        area.value = notas[slotId] || '';
        area.addEventListener('input', () => {
          if (!Juego.estado.puzlesNotas) Juego.estado.puzlesNotas = {};
          Juego.estado.puzlesNotas[slotId] = area.value;
          if (Juego.nucleo && typeof Juego.nucleo.guardarProgreso === 'function') {
            Juego.nucleo.guardarProgreso();
          }
        });
        card.appendChild(lbl);
        card.appendChild(area);
        der.appendChild(card);
      }
    }
  }

  function renderizarSeccionCompletado(izq, der) {
    const todas = Array.isArray(Juego.estado.diario) ? Juego.estado.diario : [];
    const archivadas = todas.filter((e) => esUsado(e));
    const resueltos = Array.isArray(Juego.estado.puzzlesResueltos) ? Juego.estado.puzzlesResueltos : [];
    const instancias = (Juego.estado && Juego.estado.puzlesInstancias) || {};

    const titA = document.createElement('strong');
    titA.className = 'tarjeta-nombre ico-pixel-wrap';
    titA.appendChild(iconoUI('escudo', 14, '#fca5a5'));
    const spA = document.createElement('span');
    spA.textContent = 'Progreso completado (' + archivadas.length + ' pistas · ' + resueltos.length + ' puzles)';
    titA.appendChild(spA);
    izq.appendChild(titA);

    if (archivadas.length === 0 && resueltos.length === 0) {
      const vac = document.createElement('p');
      vac.className = 'inventario-vacio';
      vac.textContent = 'Las pistas utilizadas y puzles resueltos se archivarán aquí automáticamente.';
      izq.appendChild(vac);
      return;
    }

    // Agrupar por zona/cultura colapsado por defecto para no saturar lectura activa
    const grupos = new Map();
    for (const ent of archivadas) {
      const mo = ent.mapa && Juego.mapa.obtenerMapaPorId ? Juego.mapa.obtenerMapaPorId(ent.mapa) : null;
      const gKey = (mo && (mo.cultura || mo.nombre)) || ent.mapa || 'General';
      if (!grupos.has(gKey)) grupos.set(gKey, { pistas: [], puzles: [] });
      grupos.get(gKey).pistas.push(ent);
    }
    for (const pId of resueltos) {
      const inst = instancias[pId];
      const gKey = (inst && inst.cultura) || 'Mecanismos resueltos';
      if (!grupos.has(gKey)) grupos.set(gKey, { pistas: [], puzles: [] });
      grupos.get(gKey).puzles.push(inst ? inst.nombre : pId);
    }

    const entriesGrupos = Array.from(grupos.entries());
    entriesGrupos.forEach(([zona, datos], idx) => {
      const det = document.createElement('details');
      det.className = 'grimorio-grupo-archivo';
      det.open = false; // Colapsado por defecto
      const sum = document.createElement('summary');
      sum.textContent = zona + ' (' + datos.pistas.length + ' pistas, ' + datos.puzles.length + ' resueltos)';
      det.appendChild(sum);

      for (const pNom of datos.puzles) {
        const dP = document.createElement('div');
        dP.className = 'grimorio-entrada';
        dP.innerHTML = '<div class="tarjeta-cabecera"><strong>' + pNom + '</strong><span class="grimorio-sello">Resuelto</span></div>';
        det.appendChild(dP);
      }
      for (const ent of datos.pistas) {
        const card = document.createElement('article');
        card.className = 'grimorio-entrada';
        const cab = document.createElement('div');
        cab.className = 'tarjeta-cabecera';
        const nom = document.createElement('strong');
        nom.textContent = ent.titulo;
        const sello = document.createElement('span');
        sello.className = 'grimorio-sello';
        sello.textContent = 'Archivado';
        cab.appendChild(nom);
        cab.appendChild(sello);
        const p = document.createElement('p');
        p.className = 'grimorio-texto';
        p.textContent = ent.texto || '';
        card.appendChild(cab);
        card.appendChild(p);
        det.appendChild(card);
      }

      if (idx % 2 === 0) izq.appendChild(det);
      else der.appendChild(det);
    });
  }

  function renderizarGrimorio(vista, opciones) {
    if (!vista) return;
    const esLateral = Boolean(opciones && opciones.esLateral);
    const conAnim = Boolean(opciones && opciones.animarPagina);
    vista.replaceChildren();

    const libro = document.createElement('section');
    libro.className = 'grimorio-libro marco-pixel-oro' + (esLateral ? ' modo-lateral' : '');
    libro.setAttribute('aria-label', 'Grimorio del Explorador');

    const cab = document.createElement('header');
    cab.className = 'grimorio-cabecera';
    const tit = document.createElement('div');
    tit.className = 'grimorio-titulo';
    tit.appendChild(iconoUI('diario', 16, '#fde047'));
    const spTit = document.createElement('span');
    spTit.textContent = esLateral ? 'Diario de Campo' : 'Grimorio del Explorador';
    tit.appendChild(spTit);
    cab.appendChild(tit);

    if (esLateral) {
      const btnCerLat = document.createElement('button');
      btnCerLat.type = 'button';
      btnCerLat.className = 'btn-secundario ico-pixel-wrap';
      btnCerLat.appendChild(iconoUI('cerrar', 12));
      const spC = document.createElement('span');
      spC.textContent = 'Ocultar [J]';
      btnCerLat.appendChild(spC);
      btnCerLat.addEventListener('click', cerrarLateral);
      cab.appendChild(btnCerLat);
    }

    const tabs = [
      ['activas', 'Pistas activas', 'pista'],
      ['culturas', 'Culturas y Deidades', 'mundo'],
      ['bestiario', 'Bestiario y Notas', 'coleccion'],
      ['completado', 'Progreso completado', 'escudo']
    ];
    const barTabs = document.createElement('nav');
    barTabs.className = 'grimorio-marcadores';
    for (const [idT, lbl, ico] of tabs) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'grimorio-marcador' + (seccionActiva === idT ? ' activo' : '');
      b.dataset.seccion = idT;
      b.appendChild(iconoUI(ico, 14));
      const sp = document.createElement('span');
      sp.textContent = lbl;
      b.appendChild(sp);
      b.addEventListener('click', () => {
        if (seccionActiva !== idT) {
          seccionActiva = idT;
          paginaActiva = 0;
          refrescarContenedores(true);
        }
      });
      barTabs.appendChild(b);
    }
    cab.appendChild(barTabs);
    libro.appendChild(cab);

    const marco = document.createElement('div');
    marco.className = 'grimorio-paginas-marco' + (esLateral ? ' una-pagina' : '');

    const pagIzq = document.createElement('div');
    pagIzq.className = 'grimorio-pagina' + (conAnim ? ' grimorio-cambio-pagina' : '');
    const lomo = document.createElement('div');
    lomo.className = 'grimorio-lomo';
    const pagDer = esLateral ? pagIzq : document.createElement('div');
    if (!esLateral) pagDer.className = 'grimorio-pagina' + (conAnim ? ' grimorio-cambio-pagina' : '');

    if (seccionActiva === 'culturas') {
      renderizarSeccionCulturas(pagIzq, pagDer);
    } else if (seccionActiva === 'bestiario') {
      renderizarSeccionBestiarioNotas(pagIzq, pagDer);
    } else if (seccionActiva === 'completado') {
      renderizarSeccionCompletado(pagIzq, pagDer);
    } else {
      renderizarSeccionActivas(pagIzq, pagDer, esLateral);
    }

    marco.appendChild(pagIzq);
    if (!esLateral) {
      marco.appendChild(lomo);
      marco.appendChild(pagDer);
    }
    libro.appendChild(marco);
    vista.appendChild(libro);
  }

  function refrescarContenedores(animarPagina) {
    if (contenedorPrincipal && contenedorPrincipal.isConnected) {
      renderizarGrimorio(contenedorPrincipal, { esLateral: false, animarPagina: animarPagina });
    }
    if (contenedorLateral && contenedorLateral.isConnected) {
      renderizarGrimorio(contenedorLateral, { esLateral: true, animarPagina: animarPagina });
    }
  }

  function renderizarDiarioEn(vista) {
    contenedorPrincipal = vista;
    renderizarGrimorio(vista, { esLateral: false, animarPagina: false });
  }

  function actualizarDiarioUI() {
    const cuerpo = document.getElementById('panel-seccion-cuerpo');
    if (
      cuerpo &&
      Juego.ui.secciones &&
      typeof Juego.ui.secciones.activa === 'function' &&
      Juego.ui.secciones.activa() === 'diario'
    ) {
      renderizarDiarioEn(cuerpo);
    }
    const vista = document.getElementById('vista-diario');
    if (vista) renderizarDiarioEn(vista);
    if (contenedorLateral && contenedorLateral.isConnected) {
      renderizarGrimorio(contenedorLateral, { esLateral: true, animarPagina: false });
    }
  }

  // Contrato público: Juego.ui.diario.abrirLateral({ puzzleId, culturaId, deidadId })
  function abrirLateral(opts) {
    if (typeof document === 'undefined') return false;
    const modal = document.getElementById('modal-puzzle');
    if (!modal || modal.classList.contains('oculto')) return false;

    contextoLateral = {
      puzzleId: (opts && opts.puzzleId) || null,
      culturaId: (opts && opts.culturaId) || null,
      deidadId: (opts && opts.deidadId) || null
    };
    seccionActiva = 'activas';
    paginaActiva = 0;

    modal.classList.add('vista-dividida');
    const cajaPuzle = modal.querySelector('.modal-exploracion-caja');
    if (cajaPuzle) cajaPuzle.classList.add('puzzle-columna-principal');

    let drawer = modal.querySelector('.grimorio-lateral');
    if (!drawer) {
      drawer = document.createElement('aside');
      drawer.className = 'grimorio-lateral';
      drawer.setAttribute('aria-label', 'Diario lateral del puzzle');
      drawer.addEventListener('click', (e) => e.stopPropagation());
      modal.appendChild(drawer);
    }
    contenedorLateral = drawer;
    renderizarGrimorio(drawer, { esLateral: true, animarPagina: true });
    return true;
  }

  function cerrarLateral() {
    contextoLateral = null;
    if (typeof document === 'undefined') {
      contenedorLateral = null;
      return false;
    }
    const modal = document.getElementById('modal-puzzle');
    if (modal) {
      modal.classList.remove('vista-dividida');
      const drawer = modal.querySelector('.grimorio-lateral');
      if (drawer && drawer.parentNode) drawer.parentNode.removeChild(drawer);
      const cajaPuzle = modal.querySelector('.modal-exploracion-caja');
      if (cajaPuzle) cajaPuzle.classList.remove('puzzle-columna-principal');
    }
    contenedorLateral = null;
    return true;
  }

  function estaLateralAbierto() {
    if (typeof document === 'undefined') return Boolean(contenedorLateral);
    const modal = document.getElementById('modal-puzzle');
    return Boolean(modal && !modal.classList.contains('oculto') && modal.querySelector('.grimorio-lateral'));
  }

  Juego.ui.diario = {
    abrirLateral: abrirLateral,
    cerrarLateral: cerrarLateral,
    estaLateralAbierto: estaLateralAbierto,
    marcarUsado: marcarUsado,
    archivarPorPuzzle: archivarPorPuzzle,
    esUsado: esUsado,
    cambiarSeccion: function (id) {
      seccionActiva = id || 'activas';
      paginaActiva = 0;
      refrescarContenedores(true);
    },
    obtenerSeccionActiva: function () {
      return seccionActiva;
    }
  };

  Object.assign(Juego.ui, {
    renderizarDiarioEn: renderizarDiarioEn,
    actualizarDiarioUI: actualizarDiarioUI
  });
})();

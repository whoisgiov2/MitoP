// === LOGICA DE SITIOS DE INTERES, RECOMPENSAS Y DIARIO ===
(function () {
  'use strict';
  const Juego = window.Juego;

  const TIPOS_SOLIDOS = new Set(['vestigio', 'runa', 'monumento', 'mirador']);

  function obtenerSitiosEnMapa(mapaId) {
    const idBuscado = mapaId || Juego.estado.mapaActual;
    return (Juego.datos.SITIOS || []).filter((s) => s.mapa === idBuscado);
  }

  function obtenerSitioEnTile(x, y, mapaId) {
    return (
      obtenerSitiosEnMapa(mapaId).find(
        (s) => s.posicion && s.posicion.x === x && s.posicion.y === y
      ) || null
    );
  }

  function esSitioSolido(sitio) {
    return Boolean(sitio && TIPOS_SOLIDOS.has(sitio.tipo));
  }

  function esSitioDescubierto(sitioId) {
    return (Juego.estado.sitiosDescubiertos || []).includes(sitioId);
  }

  function estaPuzzleResuelto(puzzleId) {
    return (Juego.estado.puzzlesResueltos || []).includes(puzzleId);
  }

  function tieneMejoraExploracion(mejoraId) {
    return (Juego.estado.mejorasExploracion || []).includes(mejoraId);
  }

  function obtenerVisitasNpc(npcId) {
    const reg = Juego.estado.banderasNpc && Juego.estado.banderasNpc[npcId];
    return reg && typeof reg._visitas === 'number' ? reg._visitas : 0;
  }

  function tieneBanderaNpc(npcId, bandera) {
    const reg = Juego.estado.banderasNpc && Juego.estado.banderasNpc[npcId];
    return Boolean(reg && reg[bandera]);
  }

  function establecerBanderaNpc(npcId, bandera, valor) {
    if (!Juego.estado.banderasNpc) Juego.estado.banderasNpc = {};
    if (!Juego.estado.banderasNpc[npcId]) Juego.estado.banderasNpc[npcId] = {};
    Juego.estado.banderasNpc[npcId][bandera] = valor;
  }

  function evaluarCondicionGenerica(condicion, contexto) {
    if (!condicion) return true;
    const t = condicion.tipo;
    if (t === 'carta') {
      return Juego.estado.cartasObtenidas.includes(condicion.id);
    }
    if (t === 'jefe') {
      const pj = Juego.estado.progresoJefes && Juego.estado.progresoJefes[condicion.id];
      return Boolean(pj && pj.derrotado);
    }
    if (t === 'sitio') {
      return esSitioDescubierto(condicion.id);
    }
    if (t === 'puzzle') {
      return estaPuzzleResuelto(condicion.id);
    }
    if (t === 'mejora') {
      return tieneMejoraExploracion(condicion.id);
    }
    if (t === 'bandera') {
      const npcId = condicion.npcId || (contexto && contexto.npcId);
      return Boolean(npcId && tieneBanderaNpc(npcId, condicion.bandera));
    }
    if (t === 'conversacionesMin') {
      const npcId = condicion.npcId || (contexto && contexto.npcId);
      return npcId ? obtenerVisitasNpc(npcId) >= (condicion.cantidad || 1) : false;
    }
    if (t === 'cartasMin') {
      return Juego.estado.cartasObtenidas.length >= (condicion.cantidad || 1);
    }
    if (t === 'secretosMin') {
      return Juego.estado.secretosDescubiertos.length >= (condicion.cantidad || 1);
    }
    if (t === 'cualquierJefe') {
      return Object.values(Juego.estado.progresoJefes || {}).some((p) => p && p.derrotado);
    }
    return true;
  }

  function registrarEntradaDiario(entrada) {
    if (!entrada || !entrada.id) return false;
    if (!Array.isArray(Juego.estado.diario)) Juego.estado.diario = [];
    if (Juego.estado.diario.some((e) => e.id === entrada.id)) return false;
    Juego.estado.diario.push({
      id: entrada.id,
      tipo: entrada.tipo || 'nota',
      mapa: entrada.mapa || Juego.estado.mapaActual,
      cultura: entrada.cultura || null,
      deidadId: entrada.deidadId || null,
      puzzleId: entrada.puzzleId || entrada.slotId || null,
      slotId: entrada.slotId || entrada.puzzleId || null,
      fragmentoId: entrada.fragmentoId || null,
      dibujo: entrada.dibujo || null,
      titulo: entrada.titulo || 'Nota de exploración',
      texto: entrada.texto || ''
    });
    if (typeof Juego.ui.actualizarDiarioUI === 'function') {
      Juego.ui.actualizarDiarioUI();
    }
    return true;
  }

  function agregarMarcadorMinimapa(marcador) {
    if (!marcador || !marcador.mapa) return false;
    if (!Array.isArray(Juego.estado.marcadoresMinimapa)) {
      Juego.estado.marcadoresMinimapa = [];
    }
    const existe = Juego.estado.marcadoresMinimapa.some(
      (m) => m.id === marcador.id || (m.mapa === marcador.mapa && m.x === marcador.x && m.y === marcador.y)
    );
    if (existe) return false;
    Juego.estado.marcadoresMinimapa.push({
      id: marcador.id || 'mk_' + marcador.mapa + '_' + marcador.x + '_' + marcador.y,
      mapa: marcador.mapa,
      x: marcador.x,
      y: marcador.y,
      tipo: marcador.tipo || 'punto',
      radio: marcador.radio || 0,
      etiqueta: marcador.etiqueta || 'Punto de interés',
      color: marcador.color || '#22d3ee'
    });
    Juego.nucleo.marcarMinimapaSucio();
    return true;
  }

  function esCartaRecompensaJefe(cartaId) {
    return (Juego.datos.JEFES || []).some((j) => j.recompensa === cartaId);
  }

  function otorgarRecompensaSitio(recompensa, sitio, opciones) {
    if (!recompensa) return [];
    const mensajes = [];

    if (recompensa.cartaId && !esCartaRecompensaJefe(recompensa.cartaId)) {
      const res = Juego.mapa.otorgarCarta(recompensa.cartaId);
      if (res) {
        if (recompensa.hallazgoId) {
          if (!Array.isArray(Juego.estado.hallazgosRecogidos)) Juego.estado.hallazgosRecogidos = [];
          if (!Juego.estado.hallazgosRecogidos.includes(recompensa.hallazgoId)) {
            Juego.estado.hallazgosRecogidos.push(recompensa.hallazgoId);
          }
        }
        if (recompensa.foranea && typeof Juego.mapa.registrarNotaViajeSiForanea === 'function') {
          Juego.mapa.registrarNotaViajeSiForanea(
            res.carta,
            true,
            recompensa.culturaCarta || res.carta.cultura,
            sitio ? sitio.mapa : Juego.estado.mapaActual
          );
        }
        mensajes.push('Carta: ' + res.carta.nombre);
        if (opciones && opciones.diferirAnimacionCarta && Array.isArray(opciones.cartasOtorgadas)) {
          opciones.cartasOtorgadas.push(res);
        } else {
          Juego.ui.mostrarAnimacionCartaRecogida(res, true);
        }
        Juego.ui.actualizarInventarioUI();
      }
    }

    if (recompensa.itemId) {
      const desbl = Juego.mapa.desbloquearItem(recompensa.itemId);
      const item = Juego.mapa.obtenerItemPorId(recompensa.itemId);
      if (item) {
        if (desbl) Juego.ui.mostrarAvisoItemDesbloqueado(item);
        mensajes.push('Ítem: ' + item.nombre);
        Juego.ui.actualizarVestuarioUI();
      }
    }

    if (recompensa.mejoraId) {
      const mej = Juego.datos.MEJORAS_EXPLORACION && Juego.datos.MEJORAS_EXPLORACION[recompensa.mejoraId];
      if (!tieneMejoraExploracion(recompensa.mejoraId)) {
        Juego.estado.mejorasExploracion.push(recompensa.mejoraId);
        if (mej) mensajes.push('Mejora: ' + mej.nombre);
      }
    }

    if (recompensa.atajoId && !Juego.estado.atajosDescubiertos.includes(recompensa.atajoId)) {
      Juego.estado.atajosDescubiertos.push(recompensa.atajoId);
      mensajes.push('Atajo desbloqueado');
    }

    if (recompensa.lore && recompensa.lore.id) {
      const reg = registrarEntradaDiario({
        id: recompensa.lore.id,
        tipo: 'lore',
        mapa: sitio ? sitio.mapa : Juego.estado.mapaActual,
        titulo: recompensa.lore.titulo,
        texto: recompensa.lore.texto
      });
      if (reg) mensajes.push('Diario: ' + recompensa.lore.titulo);
    }

    // Recompensas de tesoro / economía (contrato: { tipo: 'moneda'|'esencia'|'reliquia', id?, cantidad })
    if (Juego.economia && typeof Juego.economia.cobrarTesoro === 'function') {
      if (!Array.isArray(Juego.estado.tesorosCobrados)) Juego.estado.tesorosCobrados = [];
      const claveTesoro = sitio && sitio.id ? 'sitio_' + sitio.id : null;
      const listaTesoros = [];
      if (recompensa.tesoro) listaTesoros.push(recompensa.tesoro);
      if (Array.isArray(recompensa.tesoros)) listaTesoros.push(...recompensa.tesoros);
      if (recompensa.tipo === 'moneda' || recompensa.tipo === 'esencia' || recompensa.tipo === 'reliquia') {
        listaTesoros.push(recompensa);
      }
      if (listaTesoros.length > 0 && (!claveTesoro || !Juego.estado.tesorosCobrados.includes(claveTesoro))) {
        if (claveTesoro) Juego.estado.tesorosCobrados.push(claveTesoro);
        for (const tes of listaTesoros) {
          const resT = Juego.economia.cobrarTesoro(tes, claveTesoro);
          if (resT && resT.mensaje) mensajes.push(resT.mensaje);
        }
      }
    }

    return mensajes;
  }

  function emitirEfectosSitio(sitio) {
    const px = sitio.posicion.x * Juego.config.TILE_SIZE + 8;
    const py = sitio.posicion.y * Juego.config.TILE_SIZE + 8;
    const color = (sitio.aspecto && sitio.aspecto.icono) || '#facc15';
    Juego.nucleo.lanzarDestello(px, py, color, 18);
    if (sitio.tipo === 'runa' || sitio.tipo === 'monumento') {
      Juego.nucleo.lanzarBrillos(px, py, color, 10);
      Juego.nucleo.sacudirMapa(1.5, 0.18);
    } else if (sitio.tipo === 'vestigio' || sitio.tipo === 'cueva' || sitio.tipo === 'camara') {
      Juego.nucleo.lanzarPolvo(px, py, '#cbd5e1', 8);
      Juego.nucleo.sacudirMapa(1.3, 0.16);
    } else {
      Juego.nucleo.lanzarBrillos(px, py, '#fef08a', 9);
    }
  }

  function interactuarConSitio(sitio) {
    if (!sitio) return false;
    const px = sitio.posicion.x * Juego.config.TILE_SIZE + 8;
    const py = sitio.posicion.y * Juego.config.TILE_SIZE + 8;

    if (!evaluarCondicionGenerica(sitio.condicion)) {
      Juego.nucleo.lanzarChispas(px, py, '#f87171', 6);
      Juego.nucleo.sacudirMapa(1.1, 0.14);
      Juego.ui.mostrarMensajeNotificacion(
        sitio.nombre,
        (sitio.condicion && sitio.condicion.mensajeBloqueo) || 'No cumples la condición todavía.'
      );
      return true;
    }

    const primeraVez = !esSitioDescubierto(sitio.id);
    if (primeraVez) {
      Juego.estado.sitiosDescubiertos.push(sitio.id);
      Juego.nucleo.activarAnimacionApertura(sitio.id, 'sitio', sitio.posicion.x, sitio.posicion.y);
      Juego.nucleo.marcarMinimapaSucio();
      registrarEntradaDiario({
        id: 'sitio_' + sitio.id,
        tipo: 'sitio',
        mapa: sitio.mapa,
        titulo: 'Sitio: ' + sitio.nombre,
        texto:
          (sitio.interaccion && sitio.interaccion.textoDetalle) ||
          'Sitio descubierto (' + sitio.tipo + ').'
      });
    }

    emitirEfectosSitio(sitio);

    if (sitio.interaccion && sitio.interaccion.inscripcion) {
      const ins = sitio.interaccion.inscripcion;
      registrarEntradaDiario({
        id: ins.id,
        tipo: 'inscripcion',
        mapa: sitio.mapa,
        titulo: ins.titulo,
        texto: ins.texto
      });
      if (Array.isArray(ins.revelaRasgos) && typeof Juego.nucleo.revelarRasgoBestiario === 'function') {
        for (const rev of ins.revelaRasgos) {
          Juego.nucleo.revelarRasgoBestiario(rev.jefeId, rev.rasgoId, rev.nivel || 'pista');
        }
      }
    }

    if (sitio.interaccion && Array.isArray(sitio.interaccion.marcadores)) {
      for (const mk of sitio.interaccion.marcadores) {
        agregarMarcadorMinimapa(mk);
      }
    }
    if (sitio.interaccion && sitio.interaccion.pistaDiario) {
      const pD = sitio.interaccion.pistaDiario;
      registrarEntradaDiario({
        id: pD.id,
        tipo: 'pista',
        mapa: sitio.mapa,
        titulo: pD.titulo,
        texto: pD.texto
      });
    }

    // Fragmentos de pista distribuidos por semilla (Fase 3 Prompt D)
    const mensajesFrag = [];
    if (Juego.puzles && typeof Juego.puzles.obtenerFragmentosDeSitio === 'function') {
      const fragsSitio = Juego.puzles.obtenerFragmentosDeSitio(sitio.id);
      if (!Array.isArray(Juego.estado.fragmentosPistasDescubiertos)) {
        Juego.estado.fragmentosPistasDescubiertos = [];
      }
      for (const f of fragsSitio) {
        if (!Juego.estado.fragmentosPistasDescubiertos.includes(f.id)) {
          Juego.estado.fragmentosPistasDescubiertos.push(f.id);
        }
        registrarEntradaDiario({
          id: 'diario_' + f.id,
          tipo: 'pista',
          mapa: sitio.mapa,
          slotId: f.slotId,
          dibujo: f.dibujo || null,
          titulo: f.titulo,
          texto: f.texto + ' (Hallado en ' + sitio.nombre + ')'
        });
        mensajesFrag.push('Pista: ' + f.titulo);
      }
    }

    if (sitio.puzzleId && !estaPuzzleResuelto(sitio.puzzleId)) {
      Juego.nucleo.guardarProgreso();
      Juego.ui.actualizarMapaUI();
      if (typeof Juego.ui.actualizarDiarioUI === 'function') Juego.ui.actualizarDiarioUI();
      Juego.mapa.abrirPuzzle(sitio.puzzleId, sitio);
      return true;
    }

    if (sitio.destinoMapa) {
      Juego.nucleo.guardarProgreso();
      Juego.ui.actualizarMapaUI();
      if (typeof Juego.ui.actualizarDiarioUI === 'function') Juego.ui.actualizarDiarioUI();
      Juego.mapa.transicionarMapa(sitio.destinoMapa, sitio.destinoSpawn || 'entrada');
      return true;
    }

    const premios = otorgarRecompensaSitio(sitio.recompensa, sitio);
    if (mensajesFrag.length > 0) {
      premios.push(...mensajesFrag);
    }
    const titulo =
      (sitio.interaccion && sitio.interaccion.textoTitulo) || sitio.nombre;
    let detalle =
      (sitio.interaccion && sitio.interaccion.textoDetalle) || '';
    if (sitio.puzzleId && estaPuzzleResuelto(sitio.puzzleId)) {
      detalle = 'El mecanismo del altar ya fue activado y su recompensa recuperada.';
    } else if (premios.length > 0) {
      detalle += (detalle ? ' · ' : '') + premios.join(' · ');
    }

    Juego.nucleo.guardarProgreso();
    Juego.ui.mostrarMensajeNotificacion(titulo, detalle);
    Juego.ui.actualizarMapaUI();
    if (typeof Juego.ui.actualizarDiarioUI === 'function') Juego.ui.actualizarDiarioUI();
    Juego.mapa.renderizar();
    return true;
  }

  Object.assign(Juego.mapa, {
    obtenerSitiosEnMapa: obtenerSitiosEnMapa,
    obtenerSitioEnTile: obtenerSitioEnTile,
    esSitioSolido: esSitioSolido,
    esSitioDescubierto: esSitioDescubierto,
    estaPuzzleResuelto: estaPuzzleResuelto,
    tieneMejoraExploracion: tieneMejoraExploracion,
    obtenerVisitasNpc: obtenerVisitasNpc,
    tieneBanderaNpc: tieneBanderaNpc,
    establecerBanderaNpc: establecerBanderaNpc,
    evaluarCondicionGenerica: evaluarCondicionGenerica,
    registrarEntradaDiario: registrarEntradaDiario,
    agregarMarcadorMinimapa: agregarMarcadorMinimapa,
    otorgarRecompensaSitio: otorgarRecompensaSitio,
    interactuarConSitio: interactuarConSitio
  });
})();

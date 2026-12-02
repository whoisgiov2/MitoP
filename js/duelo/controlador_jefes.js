// === CONTROLADOR DE PELEAS CONTRA JEFES Y PERSISTENCIA ===
(function () {
  'use strict';
  const Juego = window.Juego;

  function cerrarPreCombateJefe() {
    const modal = document.getElementById('modal-precombate-jefe');
    if (modal) {
      modal.classList.add('oculto');
      modal.replaceChildren();
    }
  }

  function abrirPreCombateJefe(jefeId) {
    if (Juego.estado.mazo.length !== Juego.balance.TAMANO_MAZO) {
      Juego.ui.mostrarMensajeNotificacion(
        'Mazo incompleto (' + Juego.estado.mazo.length + '/' + Juego.balance.TAMANO_MAZO + ')',
        'Arma un mazo de 3 cartas en el Inventario antes de desafiar a un jefe.'
      );
      return false;
    }
    const jefe = Juego.mapa.obtenerJefePorId(jefeId);
    if (!jefe) return false;
    const modal = document.getElementById('modal-precombate-jefe');
    if (!modal) return iniciarDueloJefe(jefeId, { omitirPrecombate: true });

    const mazoCartas = Juego.estado.mazo.map(Juego.mapa.obtenerCartaConNivel).filter(Boolean);
    const nivelEscalado = Juego.mapa.obtenerNivelEscaladoJefe(jefe.id);
    const best =
      (Juego.estado.bestiario && Juego.estado.bestiario[jefe.id]) || {
        derrotasSeguidas: 0,
        victorias: 0,
        rasgos: {}
      };
    const cob =
      typeof Juego.duelo.evaluarCoberturaTrioContraJefe === 'function'
        ? Juego.duelo.evaluarCoberturaTrioContraJefe(mazoCartas, jefe, best)
        : { conocidos: 0, cubiertosConocidos: 0, totalRasgos: (jefe.rasgos || []).length, cubiertosTotales: 0, detalle: [] };

    modal.replaceChildren();
    modal.classList.remove('oculto');

    const caja = document.createElement('div');
    caja.className = 'modal-exploracion-caja';
    caja.addEventListener('click', (e) => e.stopPropagation());

    const tit = document.createElement('h3');
    tit.className = 'modal-carta-titulo';
    tit.textContent = 'Preparación: ' + jefe.nombre + ' (Escalado Nv.' + nivelEscalado + '/' + jefe.topeEscalado + ')';
    caja.appendChild(tit);

    const resumenCob = document.createElement('div');
    resumenCob.className = 'coleccion-total';
    resumenCob.textContent =
      cob.conocidos > 0
        ? 'Cobertura del trío: cubre ' + cob.cubiertosConocidos + ' de ' + cob.conocidos + ' rasgos conocidos (' + cob.totalRasgos + ' totales)'
        : 'Rasgos conocidos: 0 de ' + cob.totalRasgos + ' (habla con un estratega o combate para descubrirlos)';
    caja.appendChild(resumenCob);

    const detRasgos = document.createElement('details');
    detRasgos.className = 'detalle-plegable';
    const sumRasgos = document.createElement('summary');
    sumRasgos.textContent =
      'Ver rasgos conocidos del jefe (' + cob.conocidos + '/' + cob.totalRasgos + ')';
    detRasgos.appendChild(sumRasgos);

    const listaRasgos = document.createElement('div');
    listaRasgos.className = 'jefe-escudos-lista';
    for (const r of cob.detalle) {
      const fila = document.createElement('div');
      fila.className = 'jefe-escudo' + (r.pistaConocida && r.cubierto ? ' roto' : '');
      const nom = document.createElement('strong');
      nom.textContent = r.pistaConocida ? r.nombre : 'Rasgo desconocido';
      fila.appendChild(nom);

      const desc = document.createElement('div');
      desc.className = 'tarjeta-meta';
      desc.textContent = r.pistaConocida
        ? r.pista
        : 'Investiga inscripciones, estrategas o enfréntate al jefe para observar este rasgo.';
      fila.appendChild(desc);

      if (r.elementoConocido && Juego.datos.ELEMENTOS_POR_ID) {
        const elsWrap = document.createElement('div');
        elsWrap.className = 'escudo-reqs';
        for (const elId of r.elementosCounter) {
          const elInfo = Juego.datos.ELEMENTOS_POR_ID[elId];
          const chip = document.createElement('span');
          chip.className = 'escudo-req-tag' + (r.cubierto ? ' cumplido' : '');
          if (elInfo && typeof elInfo.crearIconoSVG === 'function') {
            chip.appendChild(elInfo.crearIconoSVG(12));
          }
          const tx = document.createElement('span');
          tx.textContent = ' ' + (elInfo ? elInfo.nombre : elId);
          chip.appendChild(tx);
          elsWrap.appendChild(chip);
        }
        fila.appendChild(elsWrap);
      }
      listaRasgos.appendChild(fila);
    }
    detRasgos.appendChild(listaRasgos);
    caja.appendChild(detRasgos);

    const filaCartas = document.createElement('div');
    filaCartas.className = 'duelo-cartas-fila';
    for (const c of mazoCartas) {
      const wrap = document.createElement('div');
      wrap.className = 'carta-duelo rareza-borde-' + c.rareza;
      wrap.appendChild(Juego.ui.crearCanvasCarta(c, 0.62));
      const rels =
        (Juego.estado.reliquiasEquipadas && Juego.estado.reliquiasEquipadas[c.id]) || [];
      if (rels.length > 0) {
        const rm = document.createElement('div');
        rm.className = 'tarjeta-meta';
        rm.textContent = 'Reliquias: ' + rels.length;
        wrap.appendChild(rm);
      }
      filaCartas.appendChild(wrap);
    }
    caja.appendChild(filaCartas);

    const pie = document.createElement('div');
    pie.className = 'dialogo-pie';

    const btnCambiar = document.createElement('button');
    btnCambiar.type = 'button';
    btnCambiar.className = 'btn-secundario';
    btnCambiar.textContent = 'Cambiar trío';
    btnCambiar.addEventListener('click', () => {
      cerrarPreCombateJefe();
      if (typeof Juego.ui.cambiarPestana === 'function') {
        Juego.ui.cambiarPestana('inventario');
      }
      if (typeof Juego.ui.alternarArmadoMazo === 'function') {
        Juego.ui.alternarArmadoMazo(true);
      }
    });

    const btnIniciar = document.createElement('button');
    btnIniciar.type = 'button';
    btnIniciar.className = 'btn-primario';
    btnIniciar.textContent = 'Iniciar combate';
    btnIniciar.addEventListener('click', () => {
      cerrarPreCombateJefe();
      iniciarDueloJefe(jefe.id, { omitirPrecombate: true });
    });

    const btnCerrar = document.createElement('button');
    btnCerrar.type = 'button';
    btnCerrar.className = 'btn-secundario';
    btnCerrar.textContent = 'Cancelar';
    btnCerrar.addEventListener('click', cerrarPreCombateJefe);

    pie.appendChild(btnCambiar);
    pie.appendChild(btnIniciar);
    pie.appendChild(btnCerrar);
    caja.appendChild(pie);
    modal.appendChild(caja);
    return true;
  }

  function iniciarDueloJefe(jefeId, opciones) {
    if (Juego.estado.mazo.length !== Juego.balance.TAMANO_MAZO) {
      Juego.ui.mostrarMensajeNotificacion(
        'Mazo incompleto (' + Juego.estado.mazo.length + '/' + Juego.balance.TAMANO_MAZO + ')',
        'Arma un mazo de 3 cartas en el Inventario antes de desafiar a un jefe.'
      );
      return false;
    }

    const jefe = Juego.mapa.obtenerJefePorId(jefeId);
    if (!jefe) return false;

    if (!opciones || !opciones.omitirPrecombate) {
      const modalPre =
        typeof document !== 'undefined' ? document.getElementById('modal-precombate-jefe') : null;
      if (modalPre) {
        return abrirPreCombateJefe(jefeId);
      }
    }

    const mazoJugadorCartas = Juego.estado.mazo.map(Juego.mapa.obtenerCartaConNivel).filter(Boolean);
    if (mazoJugadorCartas.length !== Juego.balance.TAMANO_MAZO) return false;

    const nivelEscalado = Juego.mapa.obtenerNivelEscaladoJefe(jefe.id);
    Juego.duelo.estadoDuelo = Juego.duelo.crearEstadoDueloJefe(
      mazoJugadorCartas,
      jefe,
      nivelEscalado,
      Juego.balance,
      null,
      Juego.mapa.obtenerResumenEquipoCombate()
    );
    Juego.estado.combateJefeActivo = Juego.duelo.estadoDuelo;
    Juego.nucleo.guardarProgreso();
    Juego.duelo.reiniciarDueloUI();

    const pantalla = document.getElementById('pantalla-duelo');
    if (pantalla) pantalla.classList.remove('oculto');
    Juego.duelo.mostrarIntroJefeDuelo(Juego.duelo.estadoDuelo.jefe);
    Juego.duelo.renderizarDuelo();
    Juego.duelo.renderizarEscenarioDuelo();
    return true;
  }

  function restaurarCombateJefeActivo() {
    if (!Juego.estado.combateJefeActivo) return;
    const combate = Juego.estado.combateJefeActivo;
    if (
      combate.combateId &&
      Juego.estado.victoriasJefesRegistradas.includes(combate.combateId)
    ) {
      Juego.estado.combateJefeActivo = null;
      Juego.nucleo.guardarProgreso();
      return;
    }
    if (combate.jugador) {
      const equipo = Juego.mapa.obtenerResumenEquipoCombate();
      if (!combate.jugador.statsEquipo) combate.jugador.statsEquipo = equipo.statsTotales;
      if (!Array.isArray(combate.jugador.habilidadesActivas)) {
        combate.jugador.habilidadesActivas = equipo.habilidadesActivas;
      }
      if (!Array.isArray(combate.jugador.habilidadesPasivas)) {
        combate.jugador.habilidadesPasivas = equipo.habilidadesPasivas;
      }
      if (!Array.isArray(combate.jugador.efectos)) combate.jugador.efectos = [];
      if (!combate.jugador.enfriamientos) combate.jugador.enfriamientos = {};
    }
    if (combate.jefe && !Array.isArray(combate.jefe.efectos)) {
      combate.jefe.efectos = [];
    }
    if (!Array.isArray(combate.ultimosEventosEfectos)) {
      combate.ultimosEventosEfectos = [];
    }
    Juego.duelo.estadoDuelo = combate;
    Juego.duelo.reiniciarDueloUI();
    const pantalla = document.getElementById('pantalla-duelo');
    if (pantalla) pantalla.classList.remove('oculto');
    Juego.duelo.renderizarDuelo();
  }

  function alternarSeleccionCartaJefe(cartaId) {
    if (
      !Juego.duelo.estadoDuelo ||
      Juego.duelo.estadoDuelo.modo !== 'jefe' ||
      !Juego.duelo.estadoDuelo.activo ||
      Juego.duelo.estadoDuelo.terminado ||
      Juego.duelo.UI.animando
    ) {
      return;
    }

    Juego.duelo.UI.cartaInspeccionId = cartaId;
    const idx = Juego.duelo.estadoDuelo.seleccionadas.indexOf(cartaId);
    if (idx !== -1) {
      Juego.duelo.estadoDuelo.seleccionadas.splice(idx, 1);
      Juego.duelo.UI.fase = Juego.duelo.estadoDuelo.seleccionadas.length > 0 ? 'confirmacion' : 'seleccion';
      Juego.duelo.renderizarDuelo();
      return;
    }

    const carta = Juego.duelo.estadoDuelo.jugador.mazo.find((c) => c.id === cartaId);
    if (!carta) return;

    const costoActual = Juego.duelo.estadoDuelo.seleccionadas.reduce((sum, id) => {
      const c = Juego.duelo.estadoDuelo.jugador.mazo.find((item) => item.id === id);
      return sum + (c ? c.costo : 0);
    }, 0);

    if (costoActual + carta.costo > Juego.duelo.estadoDuelo.jugador.energia) return;

    Juego.duelo.estadoDuelo.seleccionadas.push(cartaId);
    Juego.duelo.UI.fase = 'confirmacion';
    Juego.duelo.renderizarDuelo();
  }

  function finalizarPeleaJefe() {
    if (!Juego.duelo.estadoDuelo || Juego.duelo.estadoDuelo.modo !== 'jefe' || Juego.duelo.estadoDuelo.recompensaAplicada) {
      return;
    }
    Juego.duelo.estadoDuelo.recompensaAplicada = true;
    Juego.estado.combateJefeActivo = null;

    const jefe = Juego.mapa.obtenerJefePorId(Juego.duelo.estadoDuelo.jefe.id);
    if (!jefe) {
      Juego.nucleo.guardarProgreso();
      return;
    }

    const gano = Juego.duelo.estadoDuelo.ganador === 'jugador';
    if (!Juego.estado.bestiario) Juego.estado.bestiario = {};
    if (!Juego.estado.bestiario[jefe.id]) {
      Juego.estado.bestiario[jefe.id] = { derrotasSeguidas: 0, victorias: 0, rasgos: {} };
    }
    const regBest = Juego.estado.bestiario[jefe.id];

    if (!gano) {
      // En derrota no cambia el escalado del jefe ni se otorga XP ni niveles a las cartas.
      regBest.derrotasSeguidas = (regBest.derrotasSeguidas || 0) + 1;
      const umbral = Juego.balance.DERROTAS_PARA_REVELAR_ELEMENTO || 2;
      const revelaElem = regBest.derrotasSeguidas >= umbral;
      Juego.duelo.estadoDuelo.reveladoElementoEnDerrota = revelaElem;

      for (const esc of Juego.duelo.estadoDuelo.jefe.escudos || []) {
        if (typeof Juego.nucleo.revelarRasgoBestiario === 'function') {
          Juego.nucleo.revelarRasgoBestiario(
            jefe.id,
            esc.id,
            !esc.activo || revelaElem ? 'elemento' : 'pista'
          );
        }
      }

      Juego.duelo.estadoDuelo.resumenPostCombate = [
        'Derrota: no cambia el escalado del jefe ni el nivel o XP de tus cartas.',
        revelaElem
          ? 'Tras ' + regBest.derrotasSeguidas + ' derrotas seguidas, el bestiario reveló qué elementos rompen los escudos restantes.'
          : 'Los rasgos observados quedaron registrados en tu Bestiario.'
      ];
      Juego.nucleo.guardarProgreso();
      if (typeof Juego.ui.actualizarDiarioUI === 'function') Juego.ui.actualizarDiarioUI();
      return;
    }

    regBest.derrotasSeguidas = 0;
    regBest.victorias = (regBest.victorias || 0) + 1;
    for (const esc of Juego.duelo.estadoDuelo.jefe.escudos || []) {
      if (typeof Juego.nucleo.revelarRasgoBestiario === 'function') {
        Juego.nucleo.revelarRasgoBestiario(jefe.id, esc.id, !esc.activo ? 'elemento' : 'pista');
      }
    }

    const combateId = Juego.duelo.estadoDuelo.combateId;
    if (combateId && Juego.estado.victoriasJefesRegistradas.includes(combateId)) {
      Juego.nucleo.guardarProgreso();
      return;
    }
    if (combateId) {
      Juego.estado.victoriasJefesRegistradas.push(combateId);
    }

    const resumen = [];

    // 1. Escalado del jefe (solo aumenta en 1 cuando el jugador lo derrota, hasta su tope)
    const progJefe = Juego.estado.progresoJefes[jefe.id] || {
      nivelEscalado: jefe.nivelEscalado,
      derrotado: false
    };
    const nuevoEscalado = Math.min(jefe.topeEscalado, progJefe.nivelEscalado + 1);
    Juego.estado.progresoJefes[jefe.id] = {
      nivelEscalado: nuevoEscalado,
      derrotado: true
    };
    resumen.push(
      jefe.nombre + ' escala a Nv.' + nuevoEscalado + '/' + jefe.topeEscalado + '.'
    );

    // 2. XP para las cartas usadas durante la pelea (solo al derrotar al jefe) + bono counter completo
    const counterCompleto = Boolean(Juego.duelo.estadoDuelo.jefe.counterCompleto);
    const bonoCounterXp = counterCompleto ? Juego.balance.BONO_COUNTER_COMPLETO_XP || 0 : 0;
    const xpBase = Juego.balance.XP_VICTORIA_JEFE + bonoCounterXp;
    if (counterCompleto) {
      resumen.push('¡Bono Counter completo! +' + bonoCounterXp + ' XP adicional.');
    }
    if (Juego.duelo.estadoDuelo.cartasUsadas.length > 0) {
      for (const cartaId of Juego.duelo.estadoDuelo.cartasUsadas) {
        const base = Juego.mapa.obtenerCartaPorId(cartaId);
        if (!base) continue;
        const statsCarta = Juego.duelo.calcularStatsCarta(base, Juego.balance);
        const xpReliquia = Math.round(xpBase * (1 + (statsCarta.bonoXpPct || 0) / 100));
        const xpOtorgada =
          Juego.pasivas && typeof Juego.pasivas.modificador === 'function'
            ? Juego.pasivas.modificador('progresion', 'xp_jefe', xpReliquia, {
                xpBaseSinBonos: xpBase
              })
            : xpReliquia;
        const antes = Juego.mapa.obtenerProgresoCarta(cartaId);
        const despues = Juego.duelo.aplicarXpACarta(antes, xpOtorgada, Juego.balance);
        Juego.estado.progresoCartas[cartaId] = {
          nivel: despues.nivel,
          xp: despues.xp
        };
        resumen.push(
          base.nombre +
            ' +' +
            xpOtorgada +
            ' XP' +
            (despues.subioNivel ? ' (¡subió a Nv.' + despues.nivel + '!)' : '')
        );
      }
    } else {
      resumen.push('No se usaron cartas en combate (0 XP).');
    }

    // 2b. Botín económico del jefe (Fase 4)
    if (Juego.economia && typeof Juego.economia.otorgarBotinJefe === 'function') {
      const botin = Juego.economia.otorgarBotinJefe(jefe, counterCompleto);
      if (botin && botin.texto) resumen.push(botin.texto);
    }

    // 3. Recompensa épica + ítem cosmético y habilidad al derrotar al jefe
    const resCarta = Juego.mapa.otorgarCarta(jefe.recompensa);
    if (resCarta) {
      const itemDesc =
        resCarta.carta.itemDesbloqueable && resCarta.carta.itemDesbloqueable.id
          ? Juego.mapa.obtenerItemPorId(resCarta.carta.itemDesbloqueable.id)
          : null;
      Juego.duelo.estadoDuelo.recompensaDesbloqueada = {
        nueva: resCarta.nueva,
        subioNivel: resCarta.subioNivel,
        nivel: resCarta.nivel,
        cartaNombre: resCarta.carta.nombre,
        cartaRareza: resCarta.carta.rareza,
        cartaCultura: resCarta.carta.cultura,
        itemId: itemDesc ? itemDesc.id : resCarta.carta.itemDesbloqueable.id,
        itemNombre: itemDesc ? itemDesc.nombre : resCarta.carta.itemDesbloqueable.nombre,
        categoria: itemDesc ? itemDesc.categoria : resCarta.carta.itemDesbloqueable.categoria,
        stats: itemDesc ? itemDesc.stats : null,
        habilidad: itemDesc ? itemDesc.habilidad : null
      };
      if (resCarta.nueva) {
        resumen.push(
          '¡Recompensa desbloqueada! Carta épica ' +
            resCarta.carta.nombre +
            ' e ítem "' +
            resCarta.carta.itemDesbloqueable.nombre +
            '"' +
            (itemDesc && itemDesc.habilidad
              ? ' (Habilidad: ' + itemDesc.habilidad.nombre + ').'
              : '.')
        );
      } else if (resCarta.subioNivel) {
        resumen.push(
          resCarta.carta.nombre +
            ' ya estaba en tu colección: sube a Nv.' +
            resCarta.nivel +
            '.'
        );
      } else {
        resumen.push(resCarta.carta.nombre + ' ya está al nivel máximo.');
      }
    }

    Juego.duelo.estadoDuelo.resumenPostCombate = resumen;
    Juego.nucleo.guardarProgreso();
    Juego.ui.actualizarInventarioUI();
    Juego.ui.actualizarVestuarioUI();
    Juego.mapa.renderizar();
  }

  function ejecutarTurnoJefe(usarRecarga) {
    if (
      !Juego.duelo.estadoDuelo ||
      Juego.duelo.estadoDuelo.modo !== 'jefe' ||
      !Juego.duelo.estadoDuelo.activo ||
      Juego.duelo.estadoDuelo.terminado ||
      Juego.duelo.UI.animando
    ) {
      return;
    }

    const ids = usarRecarga ? [] : [...Juego.duelo.estadoDuelo.seleccionadas];
    if (!usarRecarga && ids.length === 0) return;

    const vidaJugAntes = Juego.duelo.estadoDuelo.jugador.vida;
    const vidaRivAntes = Juego.duelo.estadoDuelo.jefe.vida;
    const pctJugAntes =
      Juego.duelo.estadoDuelo.jugador.vidaMax > 0
        ? (vidaJugAntes / Juego.duelo.estadoDuelo.jugador.vidaMax) * 100
        : 0;
    const pctRivAntes =
      Juego.duelo.estadoDuelo.jefe.vidaMax > 0
        ? (vidaRivAntes / Juego.duelo.estadoDuelo.jefe.vidaMax) * 100
        : 0;
    const escudosAntes = Juego.duelo.estadoDuelo.jefe.escudos.map((e) => e.activo);
    const turnoAntes = Juego.duelo.estadoDuelo.turno;
    const cartasJugadasNombres = ids
      .map((id) => Juego.duelo.estadoDuelo.jugador.mazo.find((c) => c.id === id))
      .filter(Boolean)
      .map((c) => c.nombre);

    Juego.duelo.estadoDuelo = Juego.duelo.resolverTurnoJefe(Juego.duelo.estadoDuelo, ids, Juego.balance);
    if (Juego.duelo.estadoDuelo.terminado) {
      finalizarPeleaJefe();
    } else {
      Juego.estado.combateJefeActivo = Juego.duelo.estadoDuelo;
      Juego.nucleo.guardarProgreso();
    }

    const danoAlRival = Math.max(0, vidaRivAntes - Juego.duelo.estadoDuelo.jefe.vida);
    const danoAlJugador = Math.max(0, vidaJugAntes - Juego.duelo.estadoDuelo.jugador.vida);
    const escudosRotosObjs = Juego.duelo.estadoDuelo.jefe.escudos.filter(
      (e, i) => escudosAntes[i] && !e.activo
    );
    const escudosRotosAhora = escudosRotosObjs.map((e) => e.id);
    let colorEscudoRoto = '#facc15';
    if (escudosRotosObjs.length > 0 && Juego.datos.ELEMENTOS_POR_ID) {
      const elRoto = escudosRotosObjs[0].rotoPorElemento;
      if (elRoto && Juego.datos.ELEMENTOS_POR_ID[elRoto]) {
        colorEscudoRoto = Juego.datos.ELEMENTOS_POR_ID[elRoto].color;
      }
    }
    const todosRotosAhora =
      escudosRotosAhora.length > 0 &&
      Juego.duelo.estadoDuelo.jefe.escudos.every((e) => !e.activo);

    const visualEfectos = Juego.duelo.construirVisualEventosEfectos(
      Juego.duelo.estadoDuelo.ultimosEventosEfectos
    );
    const pistaAntes = Juego.duelo.estadoDuelo.ultimaPista;
    const flotJug = [...visualEfectos.flotJug];
    const flotRiv = [...visualEfectos.flotRiv];
    const esVulnerableAntes = escudosAntes.every((a) => !a);
    const cartasJugadasObjs = ids
      .map((id) => Juego.duelo.estadoDuelo.jugador.mazo.find((c) => c.id === id))
      .filter(Boolean);
    const tieneEpica = cartasJugadasObjs.some((c) => c.rareza === 'epica');

    if (danoAlRival > 0) {
      const esCrit = esVulnerableAntes || todosRotosAhora || danoAlRival >= 10;
      const esAbs = !esCrit && Juego.duelo.estadoDuelo.jefe.escudos.some((e) => e.activo);
      flotRiv.push({
        texto: (esAbs ? 'ABS ' : '') + '-' + danoAlRival + (esCrit ? '!' : ''),
        clase: esCrit ? 'critico' : esAbs ? 'absorbido' : 'dano'
      });
    } else if (!usarRecarga && ids.length > 0) {
      flotRiv.push({ texto: 'Fallo', clase: 'fallo' });
    }
    if (escudosRotosAhora.length > 0) {
      flotRiv.push({ texto: '¡COUNTER!', clase: 'escudo' });
    }
    if (danoAlJugador > 0) {
      const esCritJ = turnoAntes % Juego.balance.TURNO_ATAQUE_ESPECIAL_CADA === 0 || danoAlJugador >= 10;
      flotJug.push({
        texto: '-' + danoAlJugador + (esCritJ ? '!' : ''),
        clase: esCritJ ? 'critico' : 'dano'
      });
    } else if (Juego.duelo.estadoDuelo.jugador.vida > vidaJugAntes) {
      flotJug.push({
        texto: '+' + (Juego.duelo.estadoDuelo.jugador.vida - vidaJugAntes),
        clase: 'cura'
      });
    }

    Juego.duelo.activarAnimacionResolucion(
      {
        cartasEnCampo: {
          jugador:
            cartasJugadasObjs.length > 0
              ? cartasJugadasObjs.map((c) => ({ nombre: c.nombre, rareza: c.rareza }))
              : [{ nombre: 'Recarga de energía', rareza: 'comun' }],
          rival: Juego.duelo.estadoDuelo.jefe.nombre
        },
        cartasAtacandoIds: ids,
        tieneEpica: tieneEpica,
        danoAlRival: danoAlRival,
        danoAlJugador: danoAlJugador,
        rivalActuo: true,
        eventosEfectos: Juego.duelo.estadoDuelo.ultimosEventosEfectos,
        flotantes: { jugador: flotJug, rival: flotRiv },
        destello: { jugador: danoAlJugador > 0, rival: danoAlRival > 0 },
        destelloBlanco: { jugador: danoAlJugador > 0, rival: danoAlRival > 0 },
        destelloEfecto: visualEfectos.destelloEfecto,
        sacudida: {
          jugador:
            danoAlJugador >= 8 ||
            turnoAntes % Juego.balance.TURNO_ATAQUE_ESPECIAL_CADA === 0 ||
            visualEfectos.sacudida.jugador,
          rival:
            danoAlRival >= 8 ||
            escudosRotosAhora.length > 0 ||
            visualEfectos.sacudida.rival
        },
        escudosRotosAnim: escudosRotosAhora,
        colorEscudoRoto: colorEscudoRoto,
        vulnerableAnim: todosRotosAhora,
        cambioTurnoAnim: Juego.duelo.estadoDuelo.turno !== turnoAntes,
        nuevaPistaAnim:
          turnoAntes % Juego.balance.TURNO_ATAQUE_ESPECIAL_CADA === 0 && Boolean(pistaAntes)
      },
      pctJugAntes,
      pctRivAntes
    );
  }


  Object.assign(Juego.duelo, {
    abrirPreCombateJefe: abrirPreCombateJefe,
    cerrarPreCombateJefe: cerrarPreCombateJefe,
    iniciarDueloJefe: iniciarDueloJefe,
    restaurarCombateJefeActivo: restaurarCombateJefeActivo,
    alternarSeleccionCartaJefe: alternarSeleccionCartaJefe,
    finalizarPeleaJefe: finalizarPeleaJefe,
    ejecutarTurnoJefe: ejecutarTurnoJefe
  });
})();

// === PANELES DE PARTICIPANTES, JEFES Y CAMPO CENTRAL ===
(function () {
  'use strict';
  const Juego = window.Juego;

  function crearBloqueParticipanteDuelo(participante, esEnemigo) {
    const bloque = document.createElement('div');
    bloque.className = 'duelo-lado';
    const clave = esEnemigo ? 'rival' : 'jugador';
    if (Juego.duelo.UI.destello[clave]) bloque.classList.add('destello-golpe');
    if (Juego.duelo.UI.destelloBlanco && Juego.duelo.UI.destelloBlanco[clave]) {
      bloque.classList.add('destello-blanco');
    }
    if (Juego.duelo.UI.destelloEfecto && Juego.duelo.UI.destelloEfecto[clave]) {
      bloque.classList.add('destello-' + Juego.duelo.UI.destelloEfecto[clave]);
    }
    if (Juego.duelo.UI.sacudida[clave]) bloque.classList.add('sacudida-fuerte');

    const capaFlot = Juego.duelo.crearCapaFlotantes(Juego.duelo.UI.flotantes[clave]);
    if (capaFlot) bloque.appendChild(capaFlot);

    const estadoFila = document.createElement('div');
    estadoFila.className = 'duelo-estado-fila';

    const identidad = document.createElement('div');
    identidad.className = 'duelo-zona-identidad';

    const titulo = document.createElement('strong');
    titulo.textContent = participante.nombre;

    const mazoEmblema = document.createElement('span');
    mazoEmblema.className = 'duelo-mazo-emblema';
    const cartaDorso =
      (participante.mazo && participante.mazo[0]) ||
      (Juego.datos.CARTAS && Juego.datos.CARTAS[0]);
    if (cartaDorso) {
      mazoEmblema.appendChild(
        Juego.ui.crearCanvasCarta(cartaDorso, 0.2, { reverso: true })
      );
    }

    const mazoChip = document.createElement('span');
    mazoChip.className = 'duelo-mazo-chip';
    mazoChip.textContent = 'Mazo: ' + participante.mazo.length;
    mazoEmblema.appendChild(mazoChip);

    const energiaChip = document.createElement('span');
    energiaChip.className = 'duelo-energia-chip';
    energiaChip.textContent =
      'Energía: ' + participante.energia + '/' + participante.energiaMax;

    identidad.appendChild(titulo);
    identidad.appendChild(mazoEmblema);
    identidad.appendChild(energiaChip);

    const prevPct = esEnemigo
      ? Juego.duelo.UI.prevVidaRivalPct
      : Juego.duelo.UI.prevVidaJugadorPct;
    const marco = Juego.duelo.crearBarraVidaDuelo(
      participante.vida,
      participante.vidaMax,
      prevPct,
      esEnemigo
    );

    estadoFila.appendChild(identidad);
    estadoFila.appendChild(marco);
    bloque.appendChild(estadoFila);

    const listaEfectos = Juego.duelo.crearListaEfectosEstado(participante.efectos);
    if (listaEfectos) bloque.appendChild(listaEfectos);

    const filaCartas = document.createElement('div');
    filaCartas.className = 'duelo-cartas-fila';
    const iluminadasEscudo =
      Juego.duelo.estadoDuelo.modo === 'jefe' && !esEnemigo
        ? Juego.duelo.obtenerIdsCartasCompletanEscudo(
            participante.mazo,
            Juego.duelo.estadoDuelo.seleccionadas,
            Juego.duelo.estadoDuelo.jefe.escudos
          )
        : null;

    participante.mazo.forEach((carta, indice) => {
      const atacando =
        !esEnemigo &&
        Juego.duelo.UI.pasoSecuencia === 'ataque' &&
        Juego.duelo.UI.cartasAtacandoIds.includes(carta.id);
      const impacto =
        !esEnemigo &&
        Juego.duelo.UI.pasoSecuencia === 'rival' &&
        Juego.duelo.UI.jugadorRecibioDano;

      if (Juego.duelo.estadoDuelo.modo === 'jefe' && !esEnemigo) {
        const seleccionada = Juego.duelo.estadoDuelo.seleccionadas.includes(carta.id);
        const costoSel = Juego.duelo.estadoDuelo.seleccionadas.reduce((sum, id) => {
          const c = participante.mazo.find((item) => item.id === id);
          return sum + (c ? c.costo : 0);
        }, 0);
        const deshabilitada =
          Juego.duelo.estadoDuelo.terminado ||
          Juego.duelo.UI.animando ||
          (!seleccionada && costoSel + carta.costo > participante.energia);
        filaCartas.appendChild(
          Juego.duelo.crearTarjetaCartaDuelo(carta, {
            interactiva: true,
            modoSeleccion: true,
            seleccionada: seleccionada,
            enfocada: Juego.duelo.UI.indiceFoco === indice,
            atacando: atacando,
            impacto: impacto,
            iluminada: Boolean(iluminadasEscudo && iluminadasEscudo.has(carta.id)),
            indice: indice,
            deshabilitada: deshabilitada
          })
        );
      } else if (!esEnemigo) {
        const deshabilitada =
          Juego.duelo.estadoDuelo.terminado ||
          Juego.duelo.UI.animando ||
          carta.costo > participante.energia;
        filaCartas.appendChild(
          Juego.duelo.crearTarjetaCartaDuelo(carta, {
            interactiva: true,
            pendiente: Juego.duelo.UI.cartaPendienteId === carta.id,
            enfocada: Juego.duelo.UI.indiceFoco === indice,
            atacando: atacando,
            impacto: impacto,
            indice: indice,
            deshabilitada: deshabilitada
          })
        );
      } else {
        filaCartas.appendChild(
          Juego.duelo.crearTarjetaCartaDuelo(carta, {
            interactiva: false,
            impacto: Juego.duelo.UI.pasoSecuencia === 'ataque' && Juego.duelo.UI.destello.rival
          })
        );
      }
    });

    if (!esEnemigo) {
      const contMano = document.createElement('div');
      contMano.className = 'duelo-mano-y-habilidades';
      contMano.appendChild(filaCartas);
      contMano.appendChild(Juego.duelo.crearPanelHabilidadesActivas(participante));
      bloque.appendChild(contMano);
    } else {
      bloque.appendChild(filaCartas);
    }
    return bloque;
  }

  function crearBloqueJefeDuelo(jefeEstado) {
    const bloque = document.createElement('div');
    bloque.className = 'duelo-lado';
    if (Juego.duelo.UI.destello.rival) bloque.classList.add('destello-golpe');
    if (Juego.duelo.UI.destelloBlanco && Juego.duelo.UI.destelloBlanco.rival) {
      bloque.classList.add('destello-blanco');
    }
    if (Juego.duelo.UI.destelloEfecto && Juego.duelo.UI.destelloEfecto.rival) {
      bloque.classList.add('destello-' + Juego.duelo.UI.destelloEfecto.rival);
    }
    if (Juego.duelo.UI.sacudida.rival) bloque.classList.add('sacudida-fuerte');
    if (Juego.duelo.UI.vulnerableAnim) bloque.classList.add('jefe-vulnerable-anim');

    const capaFlot = Juego.duelo.crearCapaFlotantes(Juego.duelo.UI.flotantes.rival);
    if (capaFlot) bloque.appendChild(capaFlot);

    const estadoFila = document.createElement('div');
    estadoFila.className = 'duelo-estado-fila';

    const identidad = document.createElement('div');
    identidad.className = 'duelo-zona-identidad';

    const titulo = document.createElement('strong');
    titulo.textContent = jefeEstado.nombre + ' (' + jefeEstado.cultura + ')';

    const chipEsc = document.createElement('span');
    chipEsc.className = 'duelo-mazo-chip';
    chipEsc.textContent =
      'Escalado Nv.' + jefeEstado.nivelEscalado + '/' + jefeEstado.topeEscalado;

    const chipStats = document.createElement('span');
    chipStats.className = 'duelo-energia-chip';
    chipStats.textContent =
      'ATQ ' + jefeEstado.ataque + ' · DEF ' + jefeEstado.defensa;

    identidad.appendChild(titulo);
    identidad.appendChild(chipEsc);
    identidad.appendChild(chipStats);

    const marco = Juego.duelo.crearBarraVidaDuelo(
      jefeEstado.vida,
      jefeEstado.vidaMax,
      Juego.duelo.UI.prevVidaRivalPct,
      true
    );

    estadoFila.appendChild(identidad);
    estadoFila.appendChild(marco);
    bloque.appendChild(estadoFila);

    const listaEfectos = Juego.duelo.crearListaEfectosEstado(jefeEstado.efectos);
    if (listaEfectos) bloque.appendChild(listaEfectos);

    const cartasSel = (Juego.duelo.estadoDuelo.seleccionadas || [])
      .map((id) => Juego.duelo.estadoDuelo.jugador.mazo.find((c) => c.id === id))
      .filter(Boolean);

    const bestJefe =
      (Juego.estado && Juego.estado.bestiario && Juego.estado.bestiario[jefeEstado.id]) || null;
    const elsSel = new Set();
    for (const cs of cartasSel) {
      const els =
        cs.elementos && cs.elementos.length > 0
          ? cs.elementos
          : Juego.datos && typeof Juego.datos.obtenerElementosCarta === 'function'
            ? Juego.datos.obtenerElementosCarta(cs)
            : [];
      els.forEach((e) => elsSel.add(e));
    }

    const activosCount = (jefeEstado.escudos || []).filter((e) => e.activo).length;
    const detEscudos = document.createElement('details');
    detEscudos.className = 'detalle-plegable jefe-escudos-plegable';
    const sumEscudos = document.createElement('summary');
    sumEscudos.textContent =
      'Rasgos / Escudos del jefe (' +
      activosCount +
      ' activos de ' +
      (jefeEstado.escudos || []).length +
      ')';
    detEscudos.appendChild(sumEscudos);

    const listaEscudos = document.createElement('div');
    listaEscudos.className = 'jefe-escudos-lista';
    for (const escudo of jefeEstado.escudos) {
      const cardEscudo = document.createElement('div');
      cardEscudo.className = 'jefe-escudo' + (escudo.activo ? '' : ' roto');
      if (Juego.duelo.UI.escudosRotosAnim.includes(escudo.id)) {
        cardEscudo.classList.add('anim-roto');
      }

      const regRasgo = bestJefe && bestJefe.rasgos && bestJefe.rasgos[escudo.id];
      const elemRevelado = Boolean(!escudo.activo || (regRasgo && regRasgo.elementoConocido));
      if (typeof Juego.duelo.resaltarCartasPorRasgo === 'function') {
        cardEscudo.addEventListener('mouseenter', () => {
          if (escudo.activo && elemRevelado) {
            Juego.duelo.resaltarCartasPorRasgo(escudo.elementosCounter || [], true);
          }
        });
        cardEscudo.addEventListener('mouseleave', () => {
          Juego.duelo.resaltarCartasPorRasgo([], false);
        });
      }

      const cabEsc = document.createElement('strong');
      cabEsc.textContent =
        (escudo.activo
          ? '[ESCUDO ' + (escudo.resistenciaActual || 1) + '/' + (escudo.resistenciaMax || 1) + '] '
          : '[ESCUDO ROTO] ') + escudo.nombre;
      cardEscudo.appendChild(cabEsc);

      const pistaEsc = document.createElement('div');
      pistaEsc.className = 'tarjeta-meta';
      pistaEsc.textContent = escudo.pista;
      cardEscudo.appendChild(pistaEsc);

      const contReqs = document.createElement('div');
      contReqs.className = 'escudo-reqs';
      if (elemRevelado && Juego.datos.ELEMENTOS_POR_ID) {
        for (const elId of escudo.elementosCounter || []) {
          const elInfo = Juego.datos.ELEMENTOS_POR_ID[elId];
          const tag = document.createElement('span');
          tag.className = 'escudo-req-tag' + (!escudo.activo || elsSel.has(elId) ? ' cumplido' : '');
          if (elInfo && typeof elInfo.crearIconoSVG === 'function') {
            tag.appendChild(elInfo.crearIconoSVG(11));
          }
          const sp = document.createElement('span');
          sp.textContent = ' ' + (elInfo ? elInfo.nombre : elId);
          tag.appendChild(sp);
          contReqs.appendChild(tag);
        }
      } else {
        const tag = document.createElement('span');
        tag.className = 'escudo-req-tag';
        tag.textContent = 'Elemento counter: ?';
        contReqs.appendChild(tag);
      }
      cardEscudo.appendChild(contReqs);

      listaEscudos.appendChild(cardEscudo);
    }
    detEscudos.appendChild(listaEscudos);
    bloque.appendChild(detEscudos);

    if (Juego.duelo.estadoDuelo.ultimaPista) {
      const pista = document.createElement('div');
      pista.className = 'jefe-pista' + (Juego.duelo.UI.nuevaPistaAnim ? ' nueva-pista' : '');
      pista.textContent = 'Pista activa: ' + Juego.duelo.estadoDuelo.ultimaPista;
      bloque.appendChild(pista);
    }

    return bloque;
  }

  function crearCampoCentralDuelo() {
    const campo = document.createElement('div');
    campo.id = 'duelo-campo-central';

    const zonaCartas = document.createElement('div');
    zonaCartas.className = 'campo-cartas-jugadas';

    if (
      Juego.duelo.UI.cartasEnCampo.jugador.length === 0 &&
      !Juego.duelo.UI.cartasEnCampo.rival
    ) {
      const info = document.createElement('span');
      info.className = 'tarjeta-meta';
      info.textContent = 'Campo de combate: elige una acción para este turno.';
      zonaCartas.appendChild(info);
    } else {
      const buscarCartaPorNombre = (nombreCarta) => {
        const jMazo =
          (Juego.duelo.estadoDuelo.jugador && Juego.duelo.estadoDuelo.jugador.mazo) || [];
        const eMazo =
          (Juego.duelo.estadoDuelo.enemigo && Juego.duelo.estadoDuelo.enemigo.mazo) || [];
        return (
          jMazo.find((c) => c.nombre === nombreCarta) ||
          eMazo.find((c) => c.nombre === nombreCarta) ||
          (Juego.datos.CARTAS || []).find((c) => c.nombre === nombreCarta) ||
          null
        );
      };

      for (const entry of Juego.duelo.UI.cartasEnCampo.jugador) {
        const esObj = entry && typeof entry === 'object';
        const nom = esObj ? entry.nombre : String(entry);
        const rar = esObj && entry.rareza ? entry.rareza : 'comun';
        const cartaObj = buscarCartaPorNombre(nom);
        if (cartaObj) {
          const chip = document.createElement('div');
          chip.className =
            'carta-campo-canvas-chip desde-jugador' +
            (rar === 'epica' ? ' entrada-epica' : '');
          chip.appendChild(Juego.ui.crearCanvasCarta(cartaObj, 0.44));
          const lbl = document.createElement('span');
          lbl.textContent = 'Viajero';
          chip.appendChild(lbl);
          zonaCartas.appendChild(chip);
        } else {
          const chip = document.createElement('div');
          chip.className =
            'carta-campo-mini desde-jugador estela-' +
            rar +
            (rar === 'epica' ? ' entrada-epica' : '');
          chip.textContent = 'Viajero: ' + nom;
          zonaCartas.appendChild(chip);
        }
      }
      if (Juego.duelo.UI.cartasEnCampo.rival) {
        const cartaRiv = buscarCartaPorNombre(Juego.duelo.UI.cartasEnCampo.rival);
        if (cartaRiv) {
          const chipR = document.createElement('div');
          chipR.className = 'carta-campo-canvas-chip desde-rival';
          chipR.appendChild(Juego.ui.crearCanvasCarta(cartaRiv, 0.44));
          const lblR = document.createElement('span');
          lblR.textContent = 'Rival';
          chipR.appendChild(lblR);
          zonaCartas.appendChild(chipR);
        } else {
          const chipR = document.createElement('div');
          chipR.className = 'carta-campo-mini desde-rival';
          chipR.textContent = 'Rival: ' + Juego.duelo.UI.cartasEnCampo.rival;
          zonaCartas.appendChild(chipR);
        }
      }
    }
    campo.appendChild(zonaCartas);

    const habPend = Juego.duelo.UI.habilidadPendienteId
      ? (Juego.duelo.estadoDuelo.jugador.habilidadesActivas || []).find(
          (h) => h.id === Juego.duelo.UI.habilidadPendienteId
        ) || null
      : null;

    if (habPend) {
      const barraHab = document.createElement('div');
      barraHab.className = 'duelo-confirmacion-caja';

      const textoHab = document.createElement('span');
      textoHab.textContent =
        'Confirmar habilidad: ' +
        habPend.nombre +
        ' (Costo ' +
        (habPend.costoEnergia || 0) +
        ' · ' +
        habPend.descripcion +
        ')';

      const botonesHab = document.createElement('div');
      botonesHab.className = 'barra-botones';

      const btnConfHab = document.createElement('button');
      btnConfHab.type = 'button';
      btnConfHab.className = 'btn-primario';
      btnConfHab.textContent = 'Confirmar habilidad (Enter)';
      btnConfHab.disabled = Juego.duelo.UI.animando;
      btnConfHab.addEventListener('click', () => {
        Juego.duelo.usarHabilidadActivaDuelo(habPend.id);
      });

      const btnCancHab = document.createElement('button');
      btnCancHab.type = 'button';
      btnCancHab.className = 'btn-secundario';
      btnCancHab.textContent = 'Cancelar (Esc)';
      btnCancHab.disabled = Juego.duelo.UI.animando;
      btnCancHab.addEventListener('click', () => {
        Juego.duelo.UI.habilidadPendienteId = null;
        Juego.duelo.UI.fase =
          Juego.duelo.estadoDuelo.modo === 'jefe' &&
          Juego.duelo.estadoDuelo.seleccionadas &&
          Juego.duelo.estadoDuelo.seleccionadas.length > 0
            ? 'confirmacion'
            : 'seleccion';
        Juego.duelo.renderizarDuelo();
      });

      botonesHab.appendChild(btnConfHab);
      botonesHab.appendChild(btnCancHab);
      barraHab.appendChild(textoHab);
      barraHab.appendChild(botonesHab);
      campo.appendChild(barraHab);
    } else if (Juego.duelo.estadoDuelo.modo === 'jefe') {
      const costoSeleccion = Juego.duelo.estadoDuelo.seleccionadas.reduce((sum, id) => {
        const c = Juego.duelo.estadoDuelo.jugador.mazo.find((item) => item.id === id);
        return sum + (c ? c.costo : 0);
      }, 0);
      const nombresSel = Juego.duelo.estadoDuelo.seleccionadas
        .map((id) => Juego.duelo.estadoDuelo.jugador.mazo.find((c) => c.id === id))
        .filter(Boolean)
        .map((c) => c.nombre);

      const barra = document.createElement('div');
      barra.className = 'duelo-confirmacion-caja';

      const texto = document.createElement('span');
      texto.textContent =
        nombresSel.length > 0
          ? 'Confirmar jugada: [' +
            nombresSel.join(' + ') +
            '] (Costo ' +
            costoSeleccion +
            '/' +
            Juego.duelo.estadoDuelo.jugador.energia +
            ')'
          : 'Selecciona 1 o más cartas para combinarlas en este turno (Energía: ' +
            Juego.duelo.estadoDuelo.jugador.energia +
            ').';

      const botones = document.createElement('div');
      botones.className = 'barra-botones';

      const btnLanzar = document.createElement('button');
      btnLanzar.type = 'button';
      btnLanzar.className = 'btn-primario';
      btnLanzar.textContent = 'Confirmar jugada (Enter)';
      btnLanzar.disabled = Juego.duelo.estadoDuelo.seleccionadas.length === 0 || Juego.duelo.UI.animando;
      btnLanzar.addEventListener('click', () => {
        Juego.duelo.ejecutarTurnoJefe(false);
      });

      const btnCancelar = document.createElement('button');
      btnCancelar.type = 'button';
      btnCancelar.className = 'btn-secundario';
      btnCancelar.textContent = 'Limpiar';
      btnCancelar.disabled = Juego.duelo.estadoDuelo.seleccionadas.length === 0 || Juego.duelo.UI.animando;
      btnCancelar.addEventListener('click', () => {
        Juego.duelo.estadoDuelo.seleccionadas = [];
        Juego.duelo.UI.fase = 'seleccion';
        Juego.duelo.renderizarDuelo();
      });

      const btnRecargar = document.createElement('button');
      btnRecargar.type = 'button';
      btnRecargar.className = 'btn-secundario';
      btnRecargar.textContent =
        'Recargar +' + Juego.balance.ENERGIA_RECARGA + ' (R)';
      btnRecargar.disabled = Juego.duelo.UI.animando;
      btnRecargar.addEventListener('click', () => {
        Juego.duelo.ejecutarTurnoJefe(true);
      });

      botones.appendChild(btnLanzar);
      botones.appendChild(btnCancelar);
      botones.appendChild(btnRecargar);
      barra.appendChild(texto);
      barra.appendChild(botones);
      campo.appendChild(barra);
    } else {
      const barra = document.createElement('div');
      barra.className = 'duelo-confirmacion-caja';

      const cartaPend = Juego.duelo.UI.cartaPendienteId
        ? Juego.duelo.estadoDuelo.jugador.mazo.find((c) => c.id === Juego.duelo.UI.cartaPendienteId)
        : null;

      const texto = document.createElement('span');
      texto.textContent = cartaPend
        ? 'Confirmar carta: ' + cartaPend.nombre + ' (Costo ' + cartaPend.costo + ')'
        : 'Elige una carta de tu mano o recarga energía para este turno.';

      const botones = document.createElement('div');
      botones.className = 'barra-botones';

      if (cartaPend) {
        const btnConfirmar = document.createElement('button');
        btnConfirmar.type = 'button';
        btnConfirmar.className = 'btn-primario';
        btnConfirmar.textContent = 'Confirmar jugada (Enter)';
        btnConfirmar.disabled = Juego.duelo.UI.animando;
        btnConfirmar.addEventListener('click', () => {
          Juego.duelo.jugarTurnoDuelo(cartaPend.id);
        });

        const btnCancelar = document.createElement('button');
        btnCancelar.type = 'button';
        btnCancelar.className = 'btn-secundario';
        btnCancelar.textContent = 'Cancelar (Esc)';
        btnCancelar.disabled = Juego.duelo.UI.animando;
        btnCancelar.addEventListener('click', () => {
          Juego.duelo.UI.cartaPendienteId = null;
          Juego.duelo.UI.fase = 'seleccion';
          Juego.duelo.renderizarDuelo();
        });

        botones.appendChild(btnConfirmar);
        botones.appendChild(btnCancelar);
      }

      const btnRecargar = document.createElement('button');
      btnRecargar.type = 'button';
      btnRecargar.className = 'btn-secundario';
      btnRecargar.textContent =
        'Recargar +' + Juego.config.DUELO_CONFIG.ENERGIA_RECARGA + ' (R)';
      btnRecargar.disabled = Juego.duelo.UI.animando;
      btnRecargar.addEventListener('click', () => {
        Juego.duelo.jugarTurnoDuelo(null);
      });

      botones.appendChild(btnRecargar);
      barra.appendChild(texto);
      barra.appendChild(botones);
      campo.appendChild(barra);
    }

    return campo;
  }


  Object.assign(Juego.duelo, {
    crearBloqueParticipanteDuelo: crearBloqueParticipanteDuelo,
    crearBloqueJefeDuelo: crearBloqueJefeDuelo,
    crearCampoCentralDuelo: crearCampoCentralDuelo
  });
})();

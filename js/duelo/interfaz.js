// === PANTALLA FIN DE DUELO, PANEL DE PERSONAJE Y RENDER DOM ===
(function () {
  'use strict';
  const Juego = window.Juego;

  function crearPantallaFinDuelo(esJefe) {
    const gano = Juego.duelo.estadoDuelo.ganador === 'jugador';
    const caja = document.createElement('div');
    caja.className = 'duelo-pantalla-fin ' + (gano ? 'victoria' : 'derrota');

    const cab = document.createElement('div');
    cab.className = 'duelo-fin-cabecera';

    const texto = document.createElement('span');
    texto.textContent = gano
      ? esJefe
        ? '¡VICTORIA! Has derrotado al jefe ' + Juego.duelo.estadoDuelo.jefe.nombre
        : '¡VICTORIA! Has ganado el duelo'
      : esJefe
        ? 'DERROTA: Has caído ante ' + Juego.duelo.estadoDuelo.jefe.nombre
        : 'DERROTA: Tu vida llegó a 0';

    const botones = document.createElement('div');
    botones.className = 'barra-botones';

    const btnRevancha = document.createElement('button');
    btnRevancha.type = 'button';
    btnRevancha.className = 'btn-primario';
    btnRevancha.textContent = esJefe ? 'Reintentar (Enter)' : 'Reintentar (Enter)';
    btnRevancha.addEventListener('click', () => {
      if (esJefe) {
        Juego.duelo.iniciarDueloJefe(Juego.duelo.estadoDuelo.jefe.id);
      } else if (Juego.duelo.ultimoEnemigo) {
        Juego.duelo.iniciarDuelo(Juego.duelo.ultimoEnemigo);
      }
    });

    const btnVolver = document.createElement('button');
    btnVolver.type = 'button';
    btnVolver.className = 'btn-secundario';
    btnVolver.textContent = 'Volver al mapa (Esc)';
    btnVolver.addEventListener('click', () => {
      Juego.duelo.cerrarDuelo();
    });

    botones.appendChild(btnRevancha);
    botones.appendChild(btnVolver);
    cab.appendChild(texto);
    cab.appendChild(botones);
    caja.appendChild(cab);

    const resumen = document.createElement('div');
    resumen.className = 'resumen-post-combate';

    if (esJefe) {
      const usadas = Juego.duelo.estadoDuelo.cartasUsadas
        .map((id) => Juego.mapa.obtenerCartaPorId(id))
        .filter(Boolean)
        .map((c) => c.nombre);
      const lUsadas = document.createElement('div');
      lUsadas.textContent =
        'Cartas usadas: ' + (usadas.length > 0 ? usadas.join(', ') : 'Ninguna');
      resumen.appendChild(lUsadas);

      for (const linea of Juego.duelo.estadoDuelo.resumenPostCombate || []) {
        const d = document.createElement('div');
        d.textContent = '• ' + linea;
        resumen.appendChild(d);
      }

      const recCaja = document.createElement('div');
      recCaja.className = 'duelo-recompensa-caja';
      const recTitulo = document.createElement('strong');
      const rec = Juego.duelo.estadoDuelo.recompensaDesbloqueada;
      if (gano && rec) {
        recTitulo.textContent = rec.nueva
          ? 'Recompensa revelada: ¡Nueva carta épica e ítem!'
          : 'Recompensa de equipo ya desbloqueada';
        const recItem = document.createElement('div');
        recItem.textContent =
          'Ítem: ' + rec.itemNombre + ' (' + rec.categoria + ') · Carta: ' + rec.cartaNombre;
        const recHab = document.createElement('div');
        recHab.textContent = rec.habilidad
          ? 'Habilidad: ' + rec.habilidad.nombre + ' — ' + rec.habilidad.descripcion
          : 'Sin habilidad asociada.';
        recCaja.appendChild(recTitulo);
        recCaja.appendChild(recItem);
        recCaja.appendChild(recHab);

        const revCard = document.createElement('div');
        revCard.className = 'recompensa-carta-revelacion';
        const cartaRecObj = rec.cartaId
          ? Juego.mapa.obtenerCartaPorId(rec.cartaId)
          : (Juego.datos.CARTAS || []).find((c) => c.nombre === rec.cartaNombre);
        if (cartaRecObj) {
          revCard.appendChild(Juego.ui.crearCanvasCarta(cartaRecObj, 0.72));
        }
        const itemObj = rec.itemId ? Juego.mapa.obtenerItemPorId(rec.itemId) : null;
        if (itemObj && itemObj.sprite) {
          const mini = document.createElement('canvas');
          mini.width = 48;
          mini.height = 48;
          mini.className = 'mini-sprite-canvas';
          const mctx = mini.getContext('2d');
          if (mctx) {
            mctx.imageSmoothingEnabled = false;
            Juego.mapa.dibujarSprite(mctx, itemObj.sprite, 0, 0, 3);
          }
          revCard.appendChild(mini);
        }
        const revInfo = document.createElement('div');
        const revNom = document.createElement('strong');
        revNom.textContent =
          rec.cartaNombre + (rec.cartaCultura ? ' (' + rec.cartaCultura + ')' : '');
        const revMeta = document.createElement('div');
        revMeta.className = 'tarjeta-meta';
        revMeta.textContent =
          'Rareza: ' + (rec.cartaRareza || 'epica') + ' · Desbloquea: ' + rec.itemNombre;
        revInfo.appendChild(revNom);
        revInfo.appendChild(revMeta);
        revCard.appendChild(revInfo);
        recCaja.appendChild(revCard);
      } else {
        recTitulo.textContent = gano
          ? 'Ítem / habilidad desbloqueada'
          : 'Sin pérdidas · Debilidades pendientes';
        const recNada = document.createElement('div');
        recNada.textContent = gano
          ? 'Sin recompensa nueva en este combate.'
          : 'No pierdes escalado del jefe ni XP o niveles de tus cartas.';
        recCaja.appendChild(recTitulo);
        recCaja.appendChild(recNada);

        if (!gano && Juego.duelo.estadoDuelo.jefe && Array.isArray(Juego.duelo.estadoDuelo.jefe.escudos)) {
          const pendientes = Juego.duelo.estadoDuelo.jefe.escudos.filter((e) => e.activo);
          const revelaElem = Boolean(Juego.duelo.estadoDuelo.reveladoElementoEnDerrota);
          for (const escPend of pendientes) {
            const lDeb = document.createElement('div');
            lDeb.className = 'tarjeta-meta';
            let txt = '• Escudo sin romper (' + escPend.nombre + '): ' + escPend.pista;
            if (revelaElem && Array.isArray(escPend.elementosCounter) && escPend.elementosCounter.length > 0) {
              const noms = escPend.elementosCounter.map((idEl) =>
                Juego.datos.ELEMENTOS_POR_ID && Juego.datos.ELEMENTOS_POR_ID[idEl]
                  ? Juego.datos.ELEMENTOS_POR_ID[idEl].nombre
                  : idEl
              );
              txt += ' [Elemento counter revelado: ' + noms.join(' o ') + ']';
            }
            lDeb.textContent = txt;
            recCaja.appendChild(lDeb);
          }
        }
      }
      resumen.appendChild(recCaja);
    } else {
      const lUsadas = document.createElement('div');
      lUsadas.textContent =
        'Cartas usadas: ' +
        (Juego.duelo.UI.cartasUsadasPractica.length > 0
          ? Juego.duelo.UI.cartasUsadasPractica.join(', ')
          : 'Ninguna');
      const lInfo = document.createElement('div');
      lInfo.textContent = 'Duelo finalizado (sin cambios en XP o escalado).';
      const recCaja = document.createElement('div');
      recCaja.className = 'duelo-recompensa-caja';
      const recTitulo = document.createElement('strong');
      recTitulo.textContent = gano ? 'Botín de duelo' : 'Resultado';
      const recNada = document.createElement('div');
      recNada.textContent =
        gano && Juego.duelo.estadoDuelo.botinResumen && Juego.duelo.estadoDuelo.botinResumen.texto
          ? Juego.duelo.estadoDuelo.botinResumen.texto
          : 'Sin botín nuevo en este encuentro.';
      recCaja.appendChild(recTitulo);
      recCaja.appendChild(recNada);
      resumen.appendChild(lUsadas);
      resumen.appendChild(lInfo);
      resumen.appendChild(recCaja);
    }

    caja.appendChild(resumen);
    return caja;
  }

  function actualizarPanelPersonajeDuelo() {
    const panel = document.getElementById('duelo-personaje-panel');
    if (!panel || !Juego.duelo.estadoDuelo || !Juego.duelo.estadoDuelo.jugador) return;
    panel.replaceChildren();

    const jug = Juego.duelo.estadoDuelo.jugador;
    const statsEq = jug.statsEquipo || { ataque: 0, defensa: 0, vida: 0 };
    const mod = Juego.duelo.calcularModificadoresEstado(jug.efectos, statsEq);

    const titulo = document.createElement('strong');
    titulo.className = 'tarjeta-nombre';
    titulo.textContent = 'Personaje (Equipo)';
    panel.appendChild(titulo);

    if (Juego.pasivas && typeof Juego.pasivas.obtenerResumenPasivaUI === 'function') {
      const pasUI = Juego.pasivas.obtenerResumenPasivaUI();
      if (pasUI && pasUI.id) {
        const badgePas = document.createElement('div');
        badgePas.className = 'duelo-pasiva-chip';
        badgePas.title = pasUI.descripcion + ' (' + pasUI.tope + ')';
        badgePas.textContent = pasUI.icono + ' ' + pasUI.nombre;
        panel.appendChild(badgePas);
      }
    }

    const grid = document.createElement('div');
    grid.className = 'carta-stats-grid';
    const pares = [
      ['atq', 'ATQ +' + mod.bonoAtaque],
      ['def', 'DEF +' + mod.bonoDefensa],
      ['vida', 'VIDA +' + (statsEq.vida || 0)],
      ['costo', 'E ' + jug.energia + '/' + jug.energiaMax]
    ];
    for (const [ico, txt] of pares) {
      const chip = document.createElement('span');
      chip.className = 'stat-chip';
      chip.appendChild(Juego.duelo.crearIconoStat(ico));
      const sp = document.createElement('span');
      sp.textContent = txt;
      chip.appendChild(sp);
      grid.appendChild(chip);
    }
    panel.appendChild(grid);

    const lblEf = document.createElement('div');
    lblEf.className = 'tarjeta-meta';
    lblEf.textContent = 'Efectos activos';
    panel.appendChild(lblEf);

    const listaEf = Juego.duelo.crearListaEfectosEstado(jug.efectos);
    if (listaEf) {
      panel.appendChild(listaEf);
    } else {
      const sinEf = document.createElement('div');
      sinEf.className = 'tarjeta-meta';
      sinEf.textContent = 'Sin efectos activos.';
      panel.appendChild(sinEf);
    }

    const lblCd = document.createElement('div');
    lblCd.className = 'tarjeta-meta';
    lblCd.textContent = 'Enfriamientos';
    panel.appendChild(lblCd);

    const listaCd = document.createElement('div');
    listaCd.className = 'duelo-enfriamientos-lista';
    const activas = jug.habilidadesActivas || [];
    if (activas.length === 0) {
      const vacio = document.createElement('div');
      vacio.className = 'tarjeta-meta';
      vacio.textContent = 'Sin habilidades activas.';
      listaCd.appendChild(vacio);
    } else {
      for (const hab of activas) {
        const cd = (jug.enfriamientos && jug.enfriamientos[hab.id]) || 0;
        const fila = document.createElement('div');
        fila.className = 'enfriamiento-item ' + (cd > 0 ? 'activo' : 'listo');
        const nom = document.createElement('span');
        nom.textContent = hab.nombre;
        const val = document.createElement('span');
        val.textContent = cd > 0 ? cd + 't' : 'Lista';
        fila.appendChild(nom);
        fila.appendChild(val);
        listaCd.appendChild(fila);
      }
    }
    panel.appendChild(listaCd);
  }

  function renderizarDuelo() {
    if (!Juego.duelo.estadoDuelo) return;

    const titulo = document.getElementById('duelo-titulo');
    const turno = document.getElementById('duelo-turno');
    const fase = document.getElementById('duelo-fase');
    const cuerpo = document.getElementById('duelo-cuerpo');
    const registro = document.getElementById('duelo-registro');
    const registroPanel = document.getElementById('duelo-registro-panel');
    const btnToggleReg = document.getElementById('btn-toggle-registro');
    if (!titulo || !turno || !cuerpo || !registro) return;

    const esJefe = Juego.duelo.estadoDuelo.modo === 'jefe';
    titulo.textContent = esJefe
      ? 'Jefe: ' +
        Juego.duelo.estadoDuelo.jefe.nombre +
        ' (Escalado Nv.' +
        Juego.duelo.estadoDuelo.jefe.nivelEscalado +
        ')'
      : 'Duelo: Viajero vs ' + Juego.duelo.estadoDuelo.enemigoNombre;

    turno.textContent = Juego.duelo.estadoDuelo.terminado
      ? 'Fin del combate'
      : 'Turno ' + Juego.duelo.estadoDuelo.turno;
    turno.classList.toggle('anim-cambio', Juego.duelo.UI.cambioTurnoAnim);

    if (fase) {
      const mapaFases = {
        seleccion: 'Fase: Selección',
        confirmacion: 'Fase: Confirmación',
        resolviendo:
          Juego.duelo.UI.pasoSecuencia === 'ataque'
            ? 'Fase: Ataque'
            : Juego.duelo.UI.pasoSecuencia === 'habilidad'
              ? 'Fase: Habilidades'
              : Juego.duelo.UI.pasoSecuencia === 'rival'
                ? 'Fase: Respuesta rival'
                : 'Fase: Resolviendo',
        fin: 'Fase: Resultado'
      };
      const faseActual = Juego.duelo.estadoDuelo.terminado ? 'fin' : Juego.duelo.UI.fase;
      fase.textContent = mapaFases[faseActual] || 'Fase: Selección';
    }

    const pantalla = document.getElementById('pantalla-duelo');
    if (pantalla) {
      pantalla.classList.toggle(
        'derrota-activa',
        Boolean(Juego.duelo.estadoDuelo.terminado && Juego.duelo.estadoDuelo.ganador !== 'jugador')
      );
    }
    const btnVel = document.getElementById('btn-velocidad-duelo');
    if (btnVel) {
      btnVel.textContent = 'Velocidad: ' + Juego.duelo.UI.velocidad + 'x (V)';
    }
    const btnOmitir = document.getElementById('btn-omitir-duelo');
    if (btnOmitir) {
      btnOmitir.disabled = !Juego.duelo.UI.animando && !Juego.duelo.UI.introActiva;
    }

    if (registroPanel) {
      registroPanel.classList.toggle('oculto', !Juego.duelo.UI.registroAbierto);
    }
    if (btnToggleReg) {
      btnToggleReg.textContent = Juego.duelo.UI.registroAbierto
        ? 'Ocultar registro (L)'
        : 'Mostrar registro (L)';
    }

    cuerpo.replaceChildren();
    if (esJefe) {
      cuerpo.appendChild(Juego.duelo.crearBloqueJefeDuelo(Juego.duelo.estadoDuelo.jefe));
    } else {
      cuerpo.appendChild(Juego.duelo.crearBloqueParticipanteDuelo(Juego.duelo.estadoDuelo.enemigo, true));
    }

    if (Juego.duelo.estadoDuelo.terminado) {
      cuerpo.appendChild(crearPantallaFinDuelo(esJefe));
    } else {
      cuerpo.appendChild(Juego.duelo.crearCampoCentralDuelo());
    }

    cuerpo.appendChild(Juego.duelo.crearBloqueParticipanteDuelo(Juego.duelo.estadoDuelo.jugador, false));

    actualizarPanelPersonajeDuelo();

    const cartaDetalle =
      Juego.duelo.estadoDuelo.jugador.mazo.find((c) => c.id === Juego.duelo.UI.cartaInspeccionId) ||
      Juego.duelo.estadoDuelo.jugador.mazo[Juego.duelo.UI.indiceFoco] ||
      Juego.duelo.estadoDuelo.jugador.mazo[0] ||
      null;
    Juego.duelo.actualizarDetalleCartaDuelo(cartaDetalle);

    registro.replaceChildren();
    for (const linea of Juego.duelo.estadoDuelo.registro) {
      const p = document.createElement('div');
      const cls = Juego.duelo.clasificarLineaRegistro(linea);
      if (cls) p.className = cls;
      p.textContent = linea;
      registro.appendChild(p);
    }
    registro.scrollTop = registro.scrollHeight;
  }


  Object.assign(Juego.duelo, {
    crearPantallaFinDuelo: crearPantallaFinDuelo,
    actualizarPanelPersonajeDuelo: actualizarPanelPersonajeDuelo,
    renderizarDuelo: renderizarDuelo
  });
})();

// === CONTROLADOR DE DUELO ESTANDAR Y TECLADO EN COMBATE ===
(function () {
  'use strict';
  const Juego = window.Juego;

  function manejarTecladoDuelo(evento) {
    if (!Juego.duelo.estadoDuelo || !Juego.duelo.estadoDuelo.activo) return;
    if (evento.ctrlKey || evento.altKey || evento.metaKey) return;

    const tecla = evento.key;
    if (
      tecla === 'ArrowLeft' ||
      tecla === 'ArrowRight' ||
      tecla === ' ' ||
      tecla === 'Enter'
    ) {
      evento.preventDefault();
    }

    if (tecla === 'l' || tecla === 'L') {
      Juego.duelo.toggleRegistroDuelo();
      return;
    }

    if (tecla === 'v' || tecla === 'V') {
      Juego.duelo.alternarVelocidadDuelo();
      return;
    }

    if (tecla === 's' || tecla === 'S') {
      Juego.duelo.omitirAnimacionDuelo();
      return;
    }

    if (Juego.duelo.UI.animando || Juego.duelo.UI.introActiva) {
      if (tecla === ' ' || tecla === 'Enter') {
        Juego.duelo.omitirAnimacionDuelo();
        return;
      }
    }

    if (tecla === 'Escape') {
      if (Juego.duelo.UI.habilidadPendienteId && !Juego.duelo.estadoDuelo.terminado) {
        Juego.duelo.UI.habilidadPendienteId = null;
        Juego.duelo.UI.fase =
          Juego.duelo.estadoDuelo.modo === 'jefe' && Juego.duelo.estadoDuelo.seleccionadas.length > 0
            ? 'confirmacion'
            : 'seleccion';
        Juego.duelo.renderizarDuelo();
      } else if (Juego.duelo.estadoDuelo.modo === 'jefe' && Juego.duelo.estadoDuelo.seleccionadas.length > 0 && !Juego.duelo.estadoDuelo.terminado) {
        Juego.duelo.estadoDuelo.seleccionadas = [];
        Juego.duelo.UI.fase = 'seleccion';
        Juego.duelo.renderizarDuelo();
      } else if (Juego.duelo.UI.cartaPendienteId) {
        Juego.duelo.UI.cartaPendienteId = null;
        Juego.duelo.UI.fase = 'seleccion';
        Juego.duelo.renderizarDuelo();
      } else {
        cerrarDuelo();
      }
      return;
    }

    if (Juego.duelo.estadoDuelo.terminado) {
      if (tecla === 'Enter') {
        if (Juego.duelo.estadoDuelo.modo === 'jefe') {
          Juego.duelo.iniciarDueloJefe(Juego.duelo.estadoDuelo.jefe.id);
        } else if (Juego.duelo.ultimoEnemigo) {
          iniciarDuelo(Juego.duelo.ultimoEnemigo);
        }
      }
      return;
    }

    if (Juego.duelo.UI.animando) return;

    const mano = Juego.duelo.estadoDuelo.jugador.mazo || [];
    if (mano.length === 0) return;

    if (tecla === 'ArrowLeft' || tecla === 'a' || tecla === 'A') {
      Juego.duelo.UI.indiceFoco = (Juego.duelo.UI.indiceFoco - 1 + mano.length) % mano.length;
      Juego.duelo.UI.cartaInspeccionId = mano[Juego.duelo.UI.indiceFoco].id;
      Juego.duelo.renderizarDuelo();
      return;
    }

    if (tecla === 'ArrowRight' || tecla === 'd' || tecla === 'D') {
      Juego.duelo.UI.indiceFoco = (Juego.duelo.UI.indiceFoco + 1) % mano.length;
      Juego.duelo.UI.cartaInspeccionId = mano[Juego.duelo.UI.indiceFoco].id;
      Juego.duelo.renderizarDuelo();
      return;
    }

    if (tecla === '1' || tecla === '2' || tecla === '3') {
      const idx = Number(tecla) - 1;
      if (mano[idx]) {
        Juego.duelo.UI.indiceFoco = idx;
        Juego.duelo.UI.cartaInspeccionId = mano[idx].id;
        if (Juego.duelo.estadoDuelo.modo === 'jefe') {
          Juego.duelo.alternarSeleccionCartaJefe(mano[idx].id);
        } else {
          Juego.duelo.seleccionarCartaConfirmacionDuelo(mano[idx].id);
        }
      }
      return;
    }

    if (tecla === ' ') {
      const cartaFoco = mano[Juego.duelo.UI.indiceFoco];
      if (cartaFoco) {
        if (Juego.duelo.estadoDuelo.modo === 'jefe') {
          Juego.duelo.alternarSeleccionCartaJefe(cartaFoco.id);
        } else {
          Juego.duelo.seleccionarCartaConfirmacionDuelo(cartaFoco.id);
        }
      }
      return;
    }

    if (tecla === 'Enter') {
      if (Juego.duelo.UI.habilidadPendienteId) {
        Juego.duelo.usarHabilidadActivaDuelo(Juego.duelo.UI.habilidadPendienteId);
        return;
      }
      if (Juego.duelo.estadoDuelo.modo === 'jefe') {
        if (Juego.duelo.estadoDuelo.seleccionadas.length > 0) {
          Juego.duelo.ejecutarTurnoJefe(false);
        } else if (mano[Juego.duelo.UI.indiceFoco]) {
          Juego.duelo.alternarSeleccionCartaJefe(mano[Juego.duelo.UI.indiceFoco].id);
        }
      } else {
        if (Juego.duelo.UI.cartaPendienteId) {
          jugarTurnoDuelo(Juego.duelo.UI.cartaPendienteId);
        } else if (mano[Juego.duelo.UI.indiceFoco]) {
          Juego.duelo.seleccionarCartaConfirmacionDuelo(mano[Juego.duelo.UI.indiceFoco].id);
        }
      }
      return;
    }

    if (tecla === 'r' || tecla === 'R') {
      if (Juego.duelo.estadoDuelo.modo === 'jefe') {
        Juego.duelo.ejecutarTurnoJefe(true);
      } else {
        jugarTurnoDuelo(null);
      }
    }
  }

  function iniciarDuelo(enemigo) {
    if (Juego.estado.mazo.length !== Juego.config.DUELO_CONFIG.TAMANO_MAZO) {
      Juego.ui.mostrarMensajeNotificacion(
        'Mazo incompleto (' + Juego.estado.mazo.length + '/' + Juego.config.DUELO_CONFIG.TAMANO_MAZO + ')',
        'Abre "Armar mazo" en el Inventario y selecciona 3 cartas obtenidas para iniciar un duelo.'
      );
      return false;
    }

    const mazoJugadorCartas = Juego.estado.mazo.map(Juego.mapa.obtenerCartaConNivel).filter(Boolean);
    const mazoEnemigoCartas = enemigo.mazoIds.map(Juego.mapa.obtenerCartaPorId).filter(Boolean);
    if (
      mazoJugadorCartas.length !== Juego.config.DUELO_CONFIG.TAMANO_MAZO ||
      mazoEnemigoCartas.length === 0
    ) {
      return false;
    }

    Juego.duelo.ultimoEnemigo = enemigo;
    Juego.duelo.estadoDuelo = Juego.duelo.crearEstadoDuelo(
      mazoJugadorCartas,
      enemigo,
      mazoEnemigoCartas,
      Juego.config.DUELO_CONFIG,
      Juego.mapa.obtenerResumenEquipoCombate()
    );
    Juego.duelo.estadoDuelo.modo = 'duelo';
    Juego.duelo.reiniciarDueloUI();

    const pantalla = document.getElementById('pantalla-duelo');
    if (pantalla) pantalla.classList.remove('oculto');
    Juego.duelo.mostrarIntroJefeDuelo(Juego.duelo.estadoDuelo.jefe);
    Juego.duelo.renderizarDuelo();
    Juego.duelo.renderizarEscenarioDuelo();
    return true;
  }


  function jugarTurnoDuelo(cartaJugadorId) {
    if (
      !Juego.duelo.estadoDuelo ||
      !Juego.duelo.estadoDuelo.activo ||
      Juego.duelo.estadoDuelo.terminado ||
      Juego.duelo.UI.animando
    ) {
      return;
    }

    if (cartaJugadorId !== null) {
      const carta = Juego.duelo.estadoDuelo.jugador.mazo.find((c) => c.id === cartaJugadorId);
      if (!carta || carta.costo > Juego.duelo.estadoDuelo.jugador.energia) return;
      if (!Juego.duelo.UI.cartasUsadasPractica.includes(carta.nombre)) {
        Juego.duelo.UI.cartasUsadasPractica.push(carta.nombre);
      }
    }

    const vidaJugAntes = Juego.duelo.estadoDuelo.jugador.vida;
    const vidaRivAntes = Juego.duelo.estadoDuelo.enemigo.vida;
    const pctJugAntes =
      Juego.duelo.estadoDuelo.jugador.vidaMax > 0
        ? (vidaJugAntes / Juego.duelo.estadoDuelo.jugador.vidaMax) * 100
        : 0;
    const pctRivAntes =
      Juego.duelo.estadoDuelo.enemigo.vidaMax > 0
        ? (vidaRivAntes / Juego.duelo.estadoDuelo.enemigo.vidaMax) * 100
        : 0;
    const turnoAntes = Juego.duelo.estadoDuelo.turno;

    const cartaEnemigoId = Juego.duelo.elegirCartaIA(Juego.duelo.estadoDuelo);
    const cartaJugObj =
      cartaJugadorId !== null
        ? Juego.duelo.estadoDuelo.jugador.mazo.find((c) => c.id === cartaJugadorId)
        : null;
    const cartaRivObj =
      cartaEnemigoId !== null
        ? Juego.duelo.estadoDuelo.enemigo.mazo.find((c) => c.id === cartaEnemigoId)
        : null;

    Juego.duelo.estadoDuelo = Juego.duelo.resolverTurnoDuelo(
      Juego.duelo.estadoDuelo,
      cartaJugadorId,
      cartaEnemigoId,
      Juego.config.DUELO_CONFIG
    );

    if (
      Juego.duelo.estadoDuelo.terminado &&
      Juego.duelo.estadoDuelo.ganador === 'jugador' &&
      !Juego.duelo.estadoDuelo.botinAplicado &&
      Juego.economia &&
      typeof Juego.economia.otorgarBotinDuelo === 'function'
    ) {
      Juego.duelo.estadoDuelo.botinAplicado = true;
      Juego.duelo.estadoDuelo.botinResumen = Juego.economia.otorgarBotinDuelo(
        Juego.duelo.estadoDuelo
      );
    }

    const danoAlRival = Math.max(0, vidaRivAntes - Juego.duelo.estadoDuelo.enemigo.vida);
    const danoAlJugador = Math.max(0, vidaJugAntes - Juego.duelo.estadoDuelo.jugador.vida);

    const visualEfectos = Juego.duelo.construirVisualEventosEfectos(
      Juego.duelo.estadoDuelo.ultimosEventosEfectos
    );
    const flotJug = [...visualEfectos.flotJug];
    const flotRiv = [...visualEfectos.flotRiv];
    if (danoAlRival > 0) {
      const esCritR = danoAlRival >= 8 || (cartaJugObj && cartaJugObj.rareza === 'epica');
      flotRiv.push({
        texto: '-' + danoAlRival + (esCritR ? '!' : ''),
        clase: esCritR ? 'critico' : 'dano'
      });
    } else if (cartaJugObj) {
      flotRiv.push({ texto: 'Fallo', clase: 'fallo' });
    }
    if (danoAlJugador > 0) {
      const esCritJ = danoAlJugador >= 8;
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
    if (Juego.duelo.estadoDuelo.enemigo.vida > vidaRivAntes) {
      flotRiv.push({
        texto: '+' + (Juego.duelo.estadoDuelo.enemigo.vida - vidaRivAntes),
        clase: 'cura'
      });
    }

    Juego.duelo.activarAnimacionResolucion(
      {
        cartasEnCampo: {
          jugador: [
            cartaJugObj
              ? { nombre: cartaJugObj.nombre, rareza: cartaJugObj.rareza }
              : { nombre: 'Recarga de energía', rareza: 'comun' }
          ],
          rival: cartaRivObj ? cartaRivObj.nombre : 'Recarga de energía'
        },
        cartasAtacandoIds: cartaJugObj ? [cartaJugObj.id] : [],
        tieneEpica: Boolean(cartaJugObj && cartaJugObj.rareza === 'epica'),
        danoAlRival: danoAlRival,
        danoAlJugador: danoAlJugador,
        rivalActuo: Boolean(cartaRivObj),
        eventosEfectos: Juego.duelo.estadoDuelo.ultimosEventosEfectos,
        flotantes: { jugador: flotJug, rival: flotRiv },
        destello: { jugador: danoAlJugador > 0, rival: danoAlRival > 0 },
        destelloBlanco: { jugador: danoAlJugador > 0, rival: danoAlRival > 0 },
        destelloEfecto: visualEfectos.destelloEfecto,
        sacudida: {
          jugador: danoAlJugador >= 8 || visualEfectos.sacudida.jugador,
          rival: danoAlRival >= 8 || visualEfectos.sacudida.rival
        },
        escudosRotosAnim: [],
        vulnerableAnim: false,
        cambioTurnoAnim: Juego.duelo.estadoDuelo.turno !== turnoAntes
      },
      pctJugAntes,
      pctRivAntes
    );
  }

  function cerrarDuelo() {
    Juego.duelo.limpiarSecuenciaDueloUI();
    Juego.duelo.UI.animando = false;
    Juego.duelo.limpiarEfectosDueloFX();
    if (Juego.duelo.estadoDuelo) {
      Juego.duelo.estadoDuelo.activo = false;
      if (Juego.duelo.estadoDuelo.modo === 'jefe' && Juego.estado.combateJefeActivo) {
        Juego.estado.combateJefeActivo = null;
        Juego.nucleo.guardarProgreso();
      }
    }
    const pantalla = document.getElementById('pantalla-duelo');
    if (pantalla) {
      pantalla.classList.remove('derrota-activa');
      pantalla.classList.add('oculto');
    }
  }


  Object.assign(Juego.duelo, {
    manejarTecladoDuelo: manejarTecladoDuelo,
    iniciarDuelo: iniciarDuelo,
    jugarTurnoDuelo: jugarTurnoDuelo,
    cerrarDuelo: cerrarDuelo
  });
})();

// === REGLAS PURAS, STATS, XP E IA DE DUELO 1 VS 1 ===
(function () {
  'use strict';
  const Juego = window.Juego;

  window.Juego.duelo.estadoDuelo = null;
  window.Juego.duelo.ultimoEnemigo = null;

  function formatearHabilidad(habilidad) {
    if (!habilidad) return 'Sin habilidad';
    if (habilidad.tipo === 'dano_extra') return 'Daño extra +' + habilidad.valor;
    if (habilidad.tipo === 'curar') return 'Curar +' + habilidad.valor;
    if (habilidad.tipo === 'escudo') return 'Escudo +' + habilidad.valor;
    return habilidad.tipo + ' +' + habilidad.valor;
  }

  function calcularStatsCarta(carta, balance = Juego.balance) {
    const nivel = Math.max(1, carta.nivel || 1);
    const nivelesExtra = nivel - 1;

    // Fórmula de progresión por nivel (fácil de ajustar desde Juego.balance):
    // cada nivel extra incrementa los stats base de forma proporcional al factor configurado.
    let ataque =
      carta.ataque +
      Math.floor(carta.ataque * balance.CRECIMIENTO_ATAQUE_POR_NIVEL * nivelesExtra);
    let defensa =
      carta.defensa +
      Math.floor(carta.defensa * balance.CRECIMIENTO_DEFENSA_POR_NIVEL * nivelesExtra);
    let vida =
      carta.vida +
      Math.floor(carta.vida * balance.CRECIMIENTO_VIDA_POR_NIVEL * nivelesExtra);
    let valorHab =
      carta.habilidad.valor +
      Math.floor(
        carta.habilidad.valor * balance.CRECIMIENTO_HABILIDAD_POR_NIVEL * nivelesExtra
      );

    // Mejoras permanentes de carta (Fase 4)
    const mejNivel =
      Juego.estado &&
      Juego.estado.mejorasCartas &&
      Number.isInteger(Juego.estado.mejorasCartas[carta.id])
        ? Juego.estado.mejorasCartas[carta.id]
        : 0;
    if (mejNivel > 0) {
      ataque += mejNivel;
      defensa += Math.floor((mejNivel + 1) / 2);
      vida += mejNivel * 2;
      valorHab += Math.floor(mejNivel / 2);
    }

    // Reliquias equipadas en la carta (Fase 4)
    let bonoDanoRasgo = 0;
    let bonoXpPct = 0;
    let menosEnfriamiento = 0;
    if (
      Juego.estado &&
      Juego.estado.reliquiasEquipadas &&
      Array.isArray(Juego.estado.reliquiasEquipadas[carta.id]) &&
      Array.isArray(Juego.datos.RELIQUIAS)
    ) {
      for (const relId of Juego.estado.reliquiasEquipadas[carta.id]) {
        const rel = Juego.datos.RELIQUIAS.find((r) => r.id === relId);
        if (!rel || !rel.efecto) continue;
        const ef = rel.efecto;
        if (ef.tipo === 'ataque') ataque += ef.valor || 0;
        else if (ef.tipo === 'defensa') defensa += ef.valor || 0;
        else if (ef.tipo === 'vida') vida += ef.valor || 0;
        else if (ef.tipo === 'potencia_habilidad') valorHab += ef.valor || 0;
        else if (ef.tipo === 'dano_rasgo') bonoDanoRasgo += ef.valor || 0;
        else if (ef.tipo === 'bono_xp') bonoXpPct += ef.valor || 0;
        else if (ef.tipo === 'menos_enfriamiento') menosEnfriamiento += ef.valor || 0;
      }
    }

    // Mejoras permanentes del viajero (Fase 4)
    if (
      Juego.estado &&
      Array.isArray(Juego.estado.mejorasPersonaje) &&
      Juego.datos.MEJORAS_PERSONAJE
    ) {
      for (const mId of Juego.estado.mejorasPersonaje) {
        const mp = Juego.datos.MEJORAS_PERSONAJE[mId];
        if (!mp || !mp.bonos) continue;
        ataque += mp.bonos.ataqueCarta || 0;
        defensa += mp.bonos.defensaCarta || 0;
        vida += mp.bonos.vidaCarta || 0;
      }
    }

    const elementos =
      Juego.datos && typeof Juego.datos.obtenerElementosCarta === 'function'
        ? Juego.datos.obtenerElementosCarta(carta)
        : carta.elementos || (carta.elemento ? [carta.elemento] : []);

    return {
      nivel: nivel,
      ataque: ataque,
      defensa: defensa,
      vida: vida,
      costo: carta.costo,
      elementos: elementos,
      bonoDanoRasgo: bonoDanoRasgo,
      bonoXpPct: bonoXpPct,
      menosEnfriamiento: menosEnfriamiento,
      habilidad: {
        tipo: carta.habilidad.tipo,
        valor: valorHab
      }
    };
  }

  function calcularXpNecesaria(nivel, balance = Juego.balance) {
    return balance.XP_BASE_POR_NIVEL * Math.max(1, nivel);
  }

  function aplicarXpACarta(progreso, xpGanada, balance = Juego.balance) {
    let nivel = Math.max(1, progreso && progreso.nivel ? progreso.nivel : 1);
    let xp = Math.max(0, (progreso && progreso.xp ? progreso.xp : 0) + xpGanada);
    let nivelesGanados = 0;

    while (nivel < balance.NIVEL_MAX_CARTA) {
      const necesaria = calcularXpNecesaria(nivel, balance);
      if (xp < necesaria) break;
      xp -= necesaria;
      nivel += 1;
      nivelesGanados += 1;
    }

    if (nivel >= balance.NIVEL_MAX_CARTA) {
      xp = 0;
    }

    return {
      nivel: nivel,
      xp: xp,
      subioNivel: nivelesGanados > 0,
      nivelesGanados: nivelesGanados
    };
  }

  function calcularStatsJefe(jefe, nivelEscalado) {
    const esc = Math.max(0, Math.min(jefe.topeEscalado, nivelEscalado || 0));
    return {
      nivelEscalado: esc,
      vida: jefe.statsBase.vida + jefe.statsPorEscalado.vida * esc,
      ataque: jefe.statsBase.ataque + jefe.statsPorEscalado.ataque * esc,
      defensa: jefe.statsBase.defensa + jefe.statsPorEscalado.defensa * esc
    };
  }

  function normalizarTextoToken(texto) {
    return String(texto || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  }

  function cartaCumpleToken(carta, token) {
    const t = normalizarTextoToken(token);
    if (normalizarTextoToken(carta.id) === t) return true;
    if (normalizarTextoToken(carta.origen) === t) return true;
    if (normalizarTextoToken(carta.cultura) === t) return true;
    if (
      carta.itemDesbloqueable &&
      normalizarTextoToken(carta.itemDesbloqueable.categoria) === t
    ) {
      return true;
    }
    if (carta.habilidad && normalizarTextoToken(carta.habilidad.tipo) === t) {
      return true;
    }
    return false;
  }

  function cumpleRequisitoEscudo(cartasJugadas, requisito) {
    if (!Array.isArray(requisito) || requisito.length === 0) return false;
    if (!Array.isArray(cartasJugadas) || cartasJugadas.length < requisito.length) {
      return false;
    }

    const usadas = new Array(cartasJugadas.length).fill(false);
    function buscarEmparejamiento(idxReq) {
      if (idxReq >= requisito.length) return true;
      const token = requisito[idxReq];
      for (let i = 0; i < cartasJugadas.length; i++) {
        if (usadas[i]) continue;
        if (cartaCumpleToken(cartasJugadas[i], token)) {
          usadas[i] = true;
          if (buscarEmparejamiento(idxReq + 1)) return true;
          usadas[i] = false;
        }
      }
      return false;
    }

    return buscarEmparejamiento(0);
  }

  function calcularVidaTotalMazo(cartas) {
    return cartas.reduce((total, carta) => total + calcularStatsCarta(carta).vida, 0);
  }

  function calcularDano(ataqueTotal, defensaTotal) {
    return Math.max(1, ataqueTotal - defensaTotal);
  }


  function crearEstadoDuelo(
    mazoJugadorCartas,
    enemigo,
    mazoEnemigoCartas,
    config,
    resumenEquipo
  ) {
    const equipo = Juego.duelo.clonarResumenEquipo(resumenEquipo);
    const vidaJugador =
      calcularVidaTotalMazo(mazoJugadorCartas) + equipo.statsTotales.vida;
    const vidaEnemigo = calcularVidaTotalMazo(mazoEnemigoCartas);

    const clonarCartaDuelo = (carta) => ({
      id: carta.id,
      nombre: carta.nombre,
      cultura: carta.cultura,
      rareza: carta.rareza,
      nivel: carta.nivel,
      ataque: carta.ataque,
      defensa: carta.defensa,
      vida: carta.vida,
      costo: carta.costo,
      habilidad: { ...carta.habilidad }
    });

    const estado = {
      activo: true,
      turno: 1,
      terminado: false,
      ganador: null,
      enemigoId: enemigo.id,
      enemigoNombre: enemigo.nombre,
      ultimosEventosEfectos: [],
      recompensaDesbloqueada: null,
      jugador: {
        nombre: 'Viajero',
        vida: vidaJugador,
        vidaMax: vidaJugador,
        energia: config.ENERGIA_INICIAL,
        energiaMax: config.ENERGIA_MAX,
        statsEquipo: equipo.statsTotales,
        habilidadesActivas: equipo.habilidadesActivas,
        habilidadesPasivas: equipo.habilidadesPasivas,
        efectos: [],
        enfriamientos: {},
        mazo: mazoJugadorCartas.map(clonarCartaDuelo)
      },
      enemigo: {
        nombre: enemigo.nombre,
        vida: vidaEnemigo,
        vidaMax: vidaEnemigo,
        energia: config.ENERGIA_INICIAL,
        energiaMax: config.ENERGIA_MAX,
        efectos: [],
        mazo: mazoEnemigoCartas.map(clonarCartaDuelo)
      },
      registro: [
        'Comienza el duelo contra ' + enemigo.nombre + ' (' + vidaEnemigo + ' HP).'
      ]
    };

    Juego.duelo.aplicarPasivasInicioDuelo(estado.jugador, estado.registro);
    return estado;
  }

  /**
   * Regla sencilla de IA enemiga:
   * 1. Filtra las cartas del mazo cuya energía actual alcanza para pagar su costo.
   * 2. Si no puede pagar ninguna, devuelve null para recargar energía en este turno.
   * 3. Si su vida está por debajo del 50% y tiene una carta pagable con habilidad "curar", la prioriza.
   * 4. En otro caso, elige la carta pagable con mayor ataque efectivo (ataque + daño_extra).
   */
  function elegirCartaIA(estadoDuelo) {
    const energia = estadoDuelo.enemigo.energia;
    const pagables = estadoDuelo.enemigo.mazo.filter((carta) => carta.costo <= energia);
    if (pagables.length === 0) return null;

    const vidaBaja = estadoDuelo.enemigo.vida < estadoDuelo.enemigo.vidaMax * 0.5;
    if (vidaBaja) {
      const cartaCuracion = pagables.find(
        (carta) => carta.habilidad && carta.habilidad.tipo === 'curar'
      );
      if (cartaCuracion) return cartaCuracion.id;
    }

    let mejorCarta = pagables[0];
    let mejorPoder = -1;
    for (const carta of pagables) {
      const stats = calcularStatsCarta(carta);
      const poder =
        stats.ataque + (stats.habilidad.tipo === 'dano_extra' ? stats.habilidad.valor : 0);
      if (poder > mejorPoder) {
        mejorPoder = poder;
        mejorCarta = carta;
      }
    }
    return mejorCarta.id;
  }

  function resolverTurnoDuelo(estadoDuelo, cartaJugadorId, cartaEnemigoId, config) {
    const nuevo = {
      ...estadoDuelo,
      ultimosEventosEfectos: [],
      jugador: {
        ...estadoDuelo.jugador,
        efectos: (estadoDuelo.jugador.efectos || []).map((e) => ({ ...e })),
        enfriamientos: { ...(estadoDuelo.jugador.enfriamientos || {}) }
      },
      enemigo: {
        ...estadoDuelo.enemigo,
        efectos: (estadoDuelo.enemigo.efectos || []).map((e) => ({ ...e }))
      },
      registro: [...estadoDuelo.registro]
    };

    const cartaJug =
      cartaJugadorId !== null
        ? nuevo.jugador.mazo.find((c) => c.id === cartaJugadorId) || null
        : null;
    const cartaEne =
      cartaEnemigoId !== null
        ? nuevo.enemigo.mazo.find((c) => c.id === cartaEnemigoId) || null
        : null;

    const statsJug = cartaJug ? calcularStatsCarta(cartaJug) : null;
    const statsEne = cartaEne ? calcularStatsCarta(cartaEne) : null;

    if (cartaJug) {
      nuevo.jugador.energia = Math.max(0, nuevo.jugador.energia - statsJug.costo);
    } else {
      nuevo.jugador.energia = Math.min(
        nuevo.jugador.energiaMax,
        nuevo.jugador.energia + config.ENERGIA_RECARGA
      );
    }

    if (cartaEne) {
      nuevo.enemigo.energia = Math.max(0, nuevo.enemigo.energia - statsEne.costo);
    } else {
      nuevo.enemigo.energia = Math.min(
        nuevo.enemigo.energiaMax,
        nuevo.enemigo.energia + config.ENERGIA_RECARGA
      );
    }

    const modJug = Juego.duelo.calcularModificadoresEstado(
      nuevo.jugador.efectos,
      nuevo.jugador.statsEquipo
    );
    const modEne = Juego.duelo.calcularModificadoresEstado(nuevo.enemigo.efectos, null);

    const defensaJug = Math.max(
      0,
      (statsJug
        ? statsJug.defensa +
          (statsJug.habilidad.tipo === 'escudo' ? statsJug.habilidad.valor : 0)
        : 0) + modJug.bonoDefensa
    );
    const defensaEne = Math.max(
      0,
      (statsEne
        ? statsEne.defensa +
          (statsEne.habilidad.tipo === 'escudo' ? statsEne.habilidad.valor : 0)
        : 0) + modEne.bonoDefensa
    );

    nuevo.registro.push('--- Turno ' + nuevo.turno + ' ---');

    // Resolución del jugador
    if (cartaJug && statsJug) {
      let ataqueJug = Math.max(
        1,
        statsJug.ataque +
          (statsJug.habilidad.tipo === 'dano_extra' ? statsJug.habilidad.valor : 0) +
          modJug.bonoAtaque
      );
      const elsJug = statsJug.elementos || [];
      const elsEne = statsEne ? statsEne.elementos || [] : [];
      const ventJug =
        Juego.datos && typeof Juego.datos.obtenerVentajaElemental === 'function'
          ? Juego.datos.obtenerVentajaElemental(elsJug, elsEne)
          : { tieneVentaja: false };
      if (ventJug.tieneVentaja) {
        ataqueJug = Math.round(
          ataqueJug * (Juego.balance.MULTIPLICADOR_VENTAJA_DUELO_NORMAL || 1.15)
        );
      }
      const danoAlEnemigo = calcularDano(ataqueJug, defensaEne);
      nuevo.enemigo.vida = Math.max(0, nuevo.enemigo.vida - danoAlEnemigo);
      nuevo.registro.push(
        'Juegas ' +
          cartaJug.nombre +
          ' (ATQ ' +
          ataqueJug +
          ' vs DEF ' +
          defensaEne +
          ') e infliges ' +
          danoAlEnemigo +
          ' de daño' +
          (ventJug.tieneVentaja ? ' [Ventaja elemental].' : '.')
      );

      if (statsJug.habilidad.tipo === 'curar') {
        const antes = nuevo.jugador.vida;
        nuevo.jugador.vida = Math.min(
          nuevo.jugador.vidaMax,
          nuevo.jugador.vida + statsJug.habilidad.valor
        );
        nuevo.registro.push(
          cartaJug.nombre + ' te cura +' + (nuevo.jugador.vida - antes) + ' HP.'
        );
      }
    } else {
      nuevo.registro.push(
        'Recargas +' + config.ENERGIA_RECARGA + ' de energía (defensa base).'
      );
    }

    if (nuevo.enemigo.vida <= 0) {
      nuevo.terminado = true;
      nuevo.ganador = 'jugador';
      nuevo.registro.push('¡Victoria! Has derrotado a ' + nuevo.enemigo.nombre + '.');
      return nuevo;
    }

    // Resolución del enemigo
    if (cartaEne && statsEne) {
      let ataqueEne = Math.max(
        1,
        statsEne.ataque +
          (statsEne.habilidad.tipo === 'dano_extra' ? statsEne.habilidad.valor : 0) +
          modEne.bonoAtaque
      );
      const elsEne = statsEne.elementos || [];
      const elsJug = statsJug ? statsJug.elementos || [] : [];
      const ventEne =
        Juego.datos && typeof Juego.datos.obtenerVentajaElemental === 'function'
          ? Juego.datos.obtenerVentajaElemental(elsEne, elsJug)
          : { tieneVentaja: false };
      if (ventEne.tieneVentaja) {
        ataqueEne = Math.round(
          ataqueEne * (Juego.balance.MULTIPLICADOR_VENTAJA_DUELO_NORMAL || 1.15)
        );
      }
      const danoAlJugador = calcularDano(ataqueEne, defensaJug);
      nuevo.jugador.vida = Math.max(0, nuevo.jugador.vida - danoAlJugador);
      nuevo.registro.push(
        nuevo.enemigo.nombre +
          ' juega ' +
          cartaEne.nombre +
          ' (ATQ ' +
          ataqueEne +
          ' vs DEF ' +
          defensaJug +
          ') e inflige ' +
          danoAlJugador +
          ' de daño.'
      );

      if (statsEne.habilidad.tipo === 'curar') {
        const antesE = nuevo.enemigo.vida;
        nuevo.enemigo.vida = Math.min(
          nuevo.enemigo.vidaMax,
          nuevo.enemigo.vida + statsEne.habilidad.valor
        );
        nuevo.registro.push(
          cartaEne.nombre +
            ' cura +' +
            (nuevo.enemigo.vida - antesE) +
            ' HP a ' +
            nuevo.enemigo.nombre +
            '.'
        );
      }
    } else {
      nuevo.registro.push(
        nuevo.enemigo.nombre + ' recarga +' + config.ENERGIA_RECARGA + ' de energía.'
      );
    }

    if (nuevo.jugador.vida <= 0) {
      nuevo.terminado = true;
      nuevo.ganador = 'enemigo';
      nuevo.registro.push('Derrota: ' + nuevo.enemigo.nombre + ' redujo tu vida a 0.');
      return nuevo;
    }

    // Efectos de estado al final del turno y enfriamientos
    Juego.duelo.procesarEfectosFinTurno(
      nuevo.jugador,
      nuevo.jugador.nombre,
      nuevo.registro,
      nuevo.ultimosEventosEfectos,
      'jugador',
      false
    );
    Juego.duelo.procesarEfectosFinTurno(
      nuevo.enemigo,
      nuevo.enemigo.nombre,
      nuevo.registro,
      nuevo.ultimosEventosEfectos,
      'rival',
      false
    );

    if (nuevo.enemigo.vida <= 0) {
      nuevo.terminado = true;
      nuevo.ganador = 'jugador';
      nuevo.registro.push('¡Victoria! Has derrotado a ' + nuevo.enemigo.nombre + '.');
      return nuevo;
    }
    if (nuevo.jugador.vida <= 0) {
      nuevo.terminado = true;
      nuevo.ganador = 'enemigo';
      nuevo.registro.push('Derrota: ' + nuevo.enemigo.nombre + ' redujo tu vida a 0.');
      return nuevo;
    }

    nuevo.jugador.enfriamientos = Juego.duelo.reducirEnfriamientos(nuevo.jugador.enfriamientos);
    nuevo.turno += 1;
    nuevo.jugador.energia = Math.min(
      nuevo.jugador.energiaMax,
      nuevo.jugador.energia + config.ENERGIA_POR_TURNO
    );
    nuevo.enemigo.energia = Math.min(
      nuevo.enemigo.energiaMax,
      nuevo.enemigo.energia + config.ENERGIA_POR_TURNO
    );

    return nuevo;
  }


  Object.assign(Juego.duelo, {
    formatearHabilidad: formatearHabilidad,
    calcularStatsCarta: calcularStatsCarta,
    calcularXpNecesaria: calcularXpNecesaria,
    aplicarXpACarta: aplicarXpACarta,
    calcularStatsJefe: calcularStatsJefe,
    normalizarTextoToken: normalizarTextoToken,
    cartaCumpleToken: cartaCumpleToken,
    cumpleRequisitoEscudo: cumpleRequisitoEscudo,
    calcularVidaTotalMazo: calcularVidaTotalMazo,
    calcularDano: calcularDano,
    crearEstadoDuelo: crearEstadoDuelo,
    elegirCartaIA: elegirCartaIA,
    resolverTurnoDuelo: resolverTurnoDuelo
  });
})();

// === REGLAS PURAS DE COMBATE Y ESCUDOS CONTRA JEFES ===
(function () {
  'use strict';
  const Juego = window.Juego;

  function crearEstadoDueloJefe(
    mazoJugadorCartas,
    jefe,
    nivelEscalado,
    balance,
    combateId,
    resumenEquipo
  ) {
    const equipo = Juego.duelo.clonarResumenEquipo(resumenEquipo);
    const vidaJugador =
      Juego.duelo.calcularVidaTotalMazo(mazoJugadorCartas) + equipo.statsTotales.vida;
    const statsJefe = Juego.duelo.calcularStatsJefe(jefe, nivelEscalado);
    const idCombate =
      combateId ||
      jefe.id + '_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8);

    const clonarCartaDuelo = (carta) => {
      const elementos =
        Juego.datos && typeof Juego.datos.obtenerElementosCarta === 'function'
          ? Juego.datos.obtenerElementosCarta(carta)
          : carta.elementos || (carta.elemento ? [carta.elemento] : []);
      return {
        id: carta.id,
        nombre: carta.nombre,
        cultura: carta.cultura,
        origen: carta.origen,
        rareza: carta.rareza,
        nivel: carta.nivel,
        ataque: carta.ataque,
        defensa: carta.defensa,
        vida: carta.vida,
        costo: carta.costo,
        elemento: elementos[0] || carta.elemento || null,
        elementoSecundario: elementos[1] || null,
        elementos: [...elementos],
        habilidad: { ...carta.habilidad },
        itemDesbloqueable: carta.itemDesbloqueable
          ? { categoria: carta.itemDesbloqueable.categoria }
          : null
      };
    };

    const pasoRes = Math.max(1, balance.ESCALADO_POR_RESISTENCIA_ESCUDO || 2);
    const listaRasgos = Array.isArray(jefe.rasgos) ? jefe.rasgos.slice(0, 3) : [];
    const escudos = listaRasgos.map((rasgo) => {
      const resMax = (rasgo.resistenciaBase || 1) + Math.floor(statsJefe.nivelEscalado / pasoRes);
      return {
        id: rasgo.id,
        nombre: rasgo.nombre,
        pista: rasgo.pista,
        elementosCounter: [...(rasgo.elementosCounter || [])],
        resistenciaMax: resMax,
        resistenciaActual: resMax,
        activo: true,
        rotoPorElemento: null
      };
    });

    const pistasIniciales = escudos.map((e) => 'Rasgo (' + e.nombre + '): ' + e.pista);

    const estado = {
      modo: 'jefe',
      combateId: idCombate,
      activo: true,
      turno: 1,
      terminado: false,
      ganador: null,
      recompensaAplicada: false,
      recompensaDesbloqueada: null,
      enemigoId: jefe.id,
      enemigoNombre: jefe.nombre,
      seleccionadas: [],
      cartasUsadas: [],
      escudosRotosPorElemento: [],
      resumenPostCombate: [],
      ultimosEventosEfectos: [],
      ultimaPista: escudos.length > 0 ? escudos[0].pista : '',
      jugador: {
        nombre: 'Viajero',
        vida: vidaJugador,
        vidaMax: vidaJugador,
        energia: balance.ENERGIA_JEFE_INICIAL,
        energiaMax: balance.ENERGIA_JEFE_MAX,
        statsEquipo: equipo.statsTotales,
        habilidadesActivas: equipo.habilidadesActivas,
        habilidadesPasivas: equipo.habilidadesPasivas,
        efectos: [],
        enfriamientos: {},
        mazo: mazoJugadorCartas.map(clonarCartaDuelo)
      },
      jefe: {
        id: jefe.id,
        nombre: jefe.nombre,
        cultura: jefe.cultura,
        nivelEscalado: statsJefe.nivelEscalado,
        topeEscalado: jefe.topeEscalado,
        vida: statsJefe.vida,
        vidaMax: statsJefe.vida,
        ataque: statsJefe.ataque,
        defensa: statsJefe.defensa,
        recompensa: jefe.recompensa,
        counterCompleto: false,
        efectoEspecial: jefe.efectoEspecial ? { ...jefe.efectoEspecial } : null,
        efectoPropioEspecial: jefe.efectoPropioEspecial
          ? { ...jefe.efectoPropioEspecial }
          : null,
        efectos: [],
        escudos: escudos
      },
      registro: [
        '¡Combate contra el jefe ' +
          jefe.nombre +
          ' (' +
          jefe.cultura +
          ', Escalado Nv.' +
          statsJefe.nivelEscalado +
          ')!',
        ...pistasIniciales
      ]
    };

    Juego.duelo.aplicarPasivasInicioDuelo(estado.jugador, estado.registro);
    return estado;
  }


  function resolverTurnoJefe(estadoDuelo, idsCartasJugadas, balance) {
    const nuevo = {
      ...estadoDuelo,
      ultimosEventosEfectos: [],
      seleccionadas: [],
      cartasUsadas: [...estadoDuelo.cartasUsadas],
      resumenPostCombate: [...estadoDuelo.resumenPostCombate],
      jugador: {
        ...estadoDuelo.jugador,
        efectos: (estadoDuelo.jugador.efectos || []).map((e) => ({ ...e })),
        enfriamientos: { ...(estadoDuelo.jugador.enfriamientos || {}) }
      },
      jefe: {
        ...estadoDuelo.jefe,
        efectos: (estadoDuelo.jefe.efectos || []).map((e) => ({ ...e })),
        escudos: estadoDuelo.jefe.escudos.map((e) => ({
          ...e,
          elementosCounter: [...(e.elementosCounter || [])]
        }))
      },
      escudosRotosPorElemento: [...(estadoDuelo.escudosRotosPorElemento || [])],
      registro: [...estadoDuelo.registro]
    };

    const cartasJugadas = (idsCartasJugadas || [])
      .map((id) => nuevo.jugador.mazo.find((c) => c.id === id))
      .filter(Boolean);

    const modJug = Juego.duelo.calcularModificadoresEstado(
      nuevo.jugador.efectos,
      nuevo.jugador.statsEquipo
    );
    const modJefe = Juego.duelo.calcularModificadoresEstado(nuevo.jefe.efectos, null);

    const costoTotal = cartasJugadas.reduce((acc, c) => acc + c.costo, 0);
    nuevo.registro.push('--- Turno ' + nuevo.turno + ' ---');

    let defensaJugador = Math.max(0, modJug.bonoDefensa);
    const defensaJefeEfectiva = Math.max(0, nuevo.jefe.defensa + modJefe.bonoDefensa);

    if (cartasJugadas.length === 0 || costoTotal > nuevo.jugador.energia) {
      nuevo.jugador.energia = Math.min(
        nuevo.jugador.energiaMax,
        nuevo.jugador.energia + balance.ENERGIA_RECARGA
      );
      nuevo.registro.push(
        'Recargas +' + balance.ENERGIA_RECARGA + ' de energía (defensa base).'
      );
    } else {
      nuevo.jugador.energia = Math.max(0, nuevo.jugador.energia - costoTotal);

      for (const c of cartasJugadas) {
        if (!nuevo.cartasUsadas.includes(c.id)) {
          nuevo.cartasUsadas.push(c.id);
        }
      }

      // Mecánica elemental de rasgos: cada elemento de una carta golpea un escudo activo distinto que lo acepte.
      // Una carta de dos elementos puede golpear/romper dos escudos distintos en la misma jugada.
      const escudosActivosAntes = nuevo.jefe.escudos.filter((e) => e.activo).length;
      const rasgosConAfinidad = new Set();

      for (const c of cartasJugadas) {
        const els =
          c.elementos && c.elementos.length > 0
            ? c.elementos
            : Juego.datos && typeof Juego.datos.obtenerElementosCarta === 'function'
              ? Juego.datos.obtenerElementosCarta(c)
              : [];
        const escudosGolpeadosPorCarta = new Set();

        for (const el of els) {
          // Afinidad de daño si algún rasgo (activo o recién roto) coincide con este elemento
          for (const esc of nuevo.jefe.escudos) {
            if ((esc.elementosCounter || []).includes(el)) {
              rasgosConAfinidad.add(c.id);
            }
          }
          // Buscar un escudo activo distinto aún no golpeado por esta carta con este elemento
          const objetivo = nuevo.jefe.escudos.find(
            (e) =>
              e.activo &&
              !escudosGolpeadosPorCarta.has(e.id) &&
              (e.elementosCounter || []).includes(el)
          );
          if (objetivo) {
            escudosGolpeadosPorCarta.add(objetivo.id);
            objetivo.resistenciaActual = Math.max(0, (objetivo.resistenciaActual || 1) - 1);
            const elInfo = Juego.datos.ELEMENTOS_POR_ID && Juego.datos.ELEMENTOS_POR_ID[el];
            const nomEl = elInfo ? elInfo.nombre : el;
            if (objetivo.resistenciaActual <= 0) {
              objetivo.activo = false;
              objetivo.rotoPorElemento = el;
              nuevo.escudosRotosPorElemento.push({
                escudoId: objetivo.id,
                elemento: el,
                color: elInfo ? elInfo.color : '#facc15'
              });
              nuevo.registro.push(
                '¡COUNTER! ' + c.nombre + ' (' + nomEl + ') rompió el escudo "' + objetivo.nombre + '".'
              );
            } else {
              nuevo.registro.push(
                '¡IMPACTO! ' +
                  c.nombre +
                  ' (' +
                  nomEl +
                  ') debilita "' +
                  objetivo.nombre +
                  '" (' +
                  objetivo.resistenciaActual +
                  '/' +
                  objetivo.resistenciaMax +
                  ').'
              );
            }
          }
        }
      }

      const escudosActivosDespues = nuevo.jefe.escudos.filter((e) => e.activo).length;
      if (escudosActivosDespues === 0 && !nuevo.jefe.counterCompleto) {
        nuevo.jefe.counterCompleto = true;
      }
      if (escudosActivosAntes > 0 && escudosActivosDespues === 0) {
        nuevo.registro.push(
          '¡Counter completo! Todos los escudos han caído y ' +
            nuevo.jefe.nombre +
            ' queda vulnerable.'
        );
      }

      let ataqueTotal = modJug.bonoAtaque;
      let curacionTotal = 0;
      for (const carta of cartasJugadas) {
        const stats = Juego.duelo.calcularStatsCarta(carta, balance);
        let atqCarta =
          stats.ataque +
          (stats.habilidad.tipo === 'dano_extra' ? stats.habilidad.valor : 0);
        if (rasgosConAfinidad.has(carta.id)) {
          atqCarta = Math.round(
            atqCarta * (balance.MULTIPLICADOR_AFINIDAD_RASGO || 1.3) + (stats.bonoDanoRasgo || 0)
          );
        }
        ataqueTotal += atqCarta;
        defensaJugador +=
          stats.defensa +
          (stats.habilidad.tipo === 'escudo' ? stats.habilidad.valor : 0);
        if (stats.habilidad.tipo === 'curar') {
          curacionTotal += stats.habilidad.valor;
        }
      }
      ataqueTotal = Math.max(1, ataqueTotal);
      defensaJugador = Math.max(0, defensaJugador);

      const danoBase = Juego.duelo.calcularDano(ataqueTotal, defensaJefeEfectiva);
      const tieneEscudos = escudosActivosDespues > 0;
      const reduccion = tieneEscudos
        ? Math.min(
            balance.TOPE_REDUCCION_ESCUDOS || 0.8,
            escudosActivosDespues * (balance.REDUCCION_POR_ESCUDO_ACTIVO || 0.28)
          )
        : 0;
      const multiplicador = tieneEscudos
        ? Math.max(0.05, 1 - reduccion)
        : balance.MULTIPLICADOR_VULNERABLE_SIN_ESCUDOS || 1.35;
      const danoFinal = Math.max(1, Math.floor(danoBase * multiplicador));

      if (tieneEscudos) {
        nuevo.jefe.vida = Math.max(0, nuevo.jefe.vida - danoFinal);
        nuevo.registro.push(
          'Juegas [' +
            cartasJugadas.map((c) => c.nombre).join(' + ') +
            '] e infliges ' +
            danoFinal +
            ' de daño (escudos reducen ' +
            Math.round(reduccion * 100) +
            '%).'
        );
      } else {
        nuevo.jefe.vida = Math.max(0, nuevo.jefe.vida - danoFinal);
        nuevo.registro.push(
          'Juegas [' +
            cartasJugadas.map((c) => c.nombre).join(' + ') +
            '] e infliges ' +
            danoFinal +
            ' de daño aumentado al jefe vulnerable.'
        );
      }

      if (curacionTotal > 0) {
        const vidaAntes = nuevo.jugador.vida;
        nuevo.jugador.vida = Math.min(
          nuevo.jugador.vidaMax,
          nuevo.jugador.vida + curacionTotal
        );
        nuevo.registro.push(
          'Recuperas +' + (nuevo.jugador.vida - vidaAntes) + ' HP con tus habilidades.'
        );
      }
    }

    if (nuevo.jefe.vida <= 0) {
      nuevo.terminado = true;
      nuevo.ganador = 'jugador';
      nuevo.registro.push('¡Has derrotado a ' + nuevo.jefe.nombre + '!');
      return nuevo;
    }

    // Turno del jefe
    const esAtaqueEspecial =
      nuevo.turno % balance.TURNO_ATAQUE_ESPECIAL_CADA === 0;
    const ataqueBaseJefe = Math.max(1, nuevo.jefe.ataque + modJefe.bonoAtaque);
    const ataqueJefe = esAtaqueEspecial
      ? Math.round(ataqueBaseJefe * balance.MULTIPLICADOR_ATAQUE_ESPECIAL)
      : ataqueBaseJefe;
    const danoJefe = Juego.duelo.calcularDano(ataqueJefe, defensaJugador);

    nuevo.jugador.vida = Math.max(0, nuevo.jugador.vida - danoJefe);
    nuevo.registro.push(
      nuevo.jefe.nombre +
        (esAtaqueEspecial ? ' lanza ATAQUE ESPECIAL ' : ' ataca ') +
        '(ATQ ' +
        ataqueJefe +
        ' vs DEF ' +
        defensaJugador +
        ') e inflige ' +
        danoJefe +
        ' de daño.'
    );

    if (esAtaqueEspecial) {
      if (nuevo.jefe.efectoEspecial) {
        const efJ = nuevo.jefe.efectoEspecial;
        const infoEf = Juego.duelo.obtenerInfoEfecto(efJ.tipo);
        nuevo.jugador.efectos = Juego.duelo.aplicarEfectoEstado(nuevo.jugador.efectos, {
          tipo: efJ.tipo,
          nombre: efJ.nombre || infoEf.nombre,
          valor: efJ.valor,
          turnosRestantes: efJ.duracion
        });
        nuevo.registro.push(
          '[Efecto: ' +
            infoEf.nombre +
            '] ' +
            nuevo.jefe.nombre +
            ' te aplica ' +
            efJ.nombre +
            ' (' +
            efJ.valor +
            ', ' +
            efJ.duracion +
            't).'
        );
        nuevo.ultimosEventosEfectos.push({
          lado: 'jugador',
          tipo: efJ.tipo,
          texto: infoEf.sigla + ' ' + efJ.duracion + 't',
          destello: true,
          sacudida: true
        });
      }

      if (nuevo.jefe.efectoPropioEspecial) {
        const efP = nuevo.jefe.efectoPropioEspecial;
        const infoP = Juego.duelo.obtenerInfoEfecto(efP.tipo);
        nuevo.jefe.efectos = Juego.duelo.aplicarEfectoEstado(nuevo.jefe.efectos, {
          tipo: efP.tipo,
          nombre: efP.nombre || infoP.nombre,
          valor: efP.valor,
          turnosRestantes: efP.duracion
        });
        nuevo.registro.push(
          '[Efecto: ' +
            infoP.nombre +
            '] ' +
            nuevo.jefe.nombre +
            ' obtiene ' +
            efP.nombre +
            ' (+' +
            efP.valor +
            ', ' +
            efP.duracion +
            't).'
        );
        nuevo.ultimosEventosEfectos.push({
          lado: 'rival',
          tipo: efP.tipo,
          texto: '+' + efP.valor + ' ' + infoP.sigla,
          destello: true,
          sacudida: false
        });
      }

      const escudosRestantes = nuevo.jefe.escudos.filter((e) => e.activo);
      if (escudosRestantes.length > 0) {
        const indicePista =
          Math.floor(nuevo.turno / balance.TURNO_ATAQUE_ESPECIAL_CADA - 1) %
          escudosRestantes.length;
        const elegido = escudosRestantes[indicePista];
        nuevo.ultimaPista = elegido.pista;
        nuevo.registro.push('Pista (' + elegido.nombre + '): ' + elegido.pista);
      } else {
        nuevo.ultimaPista = 'Todos los escudos están rotos: ¡ataca con todo!';
      }
    }

    if (nuevo.jugador.vida <= 0) {
      nuevo.terminado = true;
      nuevo.ganador = 'enemigo';
      nuevo.registro.push(
        'Has caído ante ' +
          nuevo.jefe.nombre +
          '. No cambia el escalado del jefe ni el nivel o XP de tus cartas.'
      );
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
      nuevo.jefe,
      nuevo.jefe.nombre,
      nuevo.registro,
      nuevo.ultimosEventosEfectos,
      'rival',
      false
    );

    if (nuevo.jefe.vida <= 0) {
      nuevo.terminado = true;
      nuevo.ganador = 'jugador';
      nuevo.registro.push('¡Has derrotado a ' + nuevo.jefe.nombre + '!');
      return nuevo;
    }
    if (nuevo.jugador.vida <= 0) {
      nuevo.terminado = true;
      nuevo.ganador = 'enemigo';
      nuevo.registro.push(
        'Has caído ante ' +
          nuevo.jefe.nombre +
          '. No cambia el escalado del jefe ni el nivel o XP de tus cartas.'
      );
      return nuevo;
    }

    nuevo.jugador.enfriamientos = Juego.duelo.reducirEnfriamientos(nuevo.jugador.enfriamientos);
    nuevo.turno += 1;
    nuevo.jugador.energia = Math.min(
      nuevo.jugador.energiaMax,
      nuevo.jugador.energia + balance.ENERGIA_JEFE_POR_TURNO
    );

    return nuevo;
  }

  // --- Estado activo y render propio del duelo ---

  function evaluarCoberturaTrioContraJefe(cartas, jefe, bestiarioJefe) {
    const rasgos = Array.isArray(jefe && jefe.rasgos) ? jefe.rasgos : [];
    const rasgosEstado = (bestiarioJefe && bestiarioJefe.rasgos) || {};
    const elsTrio = new Set();
    for (const c of cartas || []) {
      const els =
        Juego.datos && typeof Juego.datos.obtenerElementosCarta === 'function'
          ? Juego.datos.obtenerElementosCarta(c)
          : c.elementos || (c.elemento ? [c.elemento] : []);
      els.forEach((e) => elsTrio.add(e));
    }
    let conocidos = 0;
    let cubiertosConocidos = 0;
    let cubiertosTotales = 0;
    const detalle = rasgos.map((r) => {
      const reg = rasgosEstado[r.id] || {};
      const pistaConocida = Boolean(reg.pistaConocida || reg.elementoConocido);
      const elementoConocido = Boolean(reg.elementoConocido);
      const cubierto = (r.elementosCounter || []).some((e) => elsTrio.has(e));
      if (cubierto) cubiertosTotales++;
      if (pistaConocida) {
        conocidos++;
        if (cubierto) cubiertosConocidos++;
      }
      return {
        id: r.id,
        nombre: r.nombre,
        pista: r.pista,
        elementosCounter: [...(r.elementosCounter || [])],
        pistaConocida: pistaConocida,
        elementoConocido: elementoConocido,
        cubierto: cubierto
      };
    });
    return {
      conocidos: conocidos,
      cubiertosConocidos: cubiertosConocidos,
      totalRasgos: rasgos.length,
      cubiertosTotales: cubiertosTotales,
      detalle: detalle
    };
  }

  Object.assign(Juego.duelo, {
    crearEstadoDueloJefe: crearEstadoDueloJefe,
    resolverTurnoJefe: resolverTurnoJefe,
    evaluarCoberturaTrioContraJefe: evaluarCoberturaTrioContraJefe
  });
})();

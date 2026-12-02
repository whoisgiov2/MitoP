// === MOTOR DE EFECTOS DE ESTADO Y HABILIDADES ACTIVAS ===
(function () {
  'use strict';
  const Juego = window.Juego;

  function obtenerInfoEfecto(tipo) {
    if (Juego.datos.EFECTOS_ESTADO && Juego.datos.EFECTOS_ESTADO[tipo]) {
      return Juego.datos.EFECTOS_ESTADO[tipo];
    }
    return { id: tipo, nombre: tipo, sigla: tipo, color: '#cbd5e0', descripcion: '' };
  }

  function clonarResumenEquipo(resumenEquipo) {
    const base = resumenEquipo || {};
    const st = base.statsTotales || {};
    return {
      statsTotales: {
        ataque: st.ataque || 0,
        defensa: st.defensa || 0,
        vida: st.vida || 0
      },
      habilidadesActivas: Array.isArray(base.habilidadesActivas)
        ? base.habilidadesActivas.map((h) => ({ ...h }))
        : [],
      habilidadesPasivas: Array.isArray(base.habilidadesPasivas)
        ? base.habilidadesPasivas.map((h) => ({ ...h }))
        : []
    };
  }

  function aplicarEfectoEstado(listaEfectos, nuevoEfecto) {
    const lista = Array.isArray(listaEfectos)
      ? listaEfectos.map((e) => ({ ...e }))
      : [];
    if (!nuevoEfecto || !nuevoEfecto.tipo) return lista;
    const existente = lista.find((e) => e.tipo === nuevoEfecto.tipo);
    if (existente) {
      existente.valor = Math.max(existente.valor || 0, nuevoEfecto.valor || 0);
      existente.turnosRestantes = Math.max(
        existente.turnosRestantes || 0,
        nuevoEfecto.turnosRestantes || 1
      );
      existente.nombre = nuevoEfecto.nombre || existente.nombre;
    } else {
      lista.push({
        tipo: nuevoEfecto.tipo,
        nombre: nuevoEfecto.nombre || obtenerInfoEfecto(nuevoEfecto.tipo).nombre,
        valor: nuevoEfecto.valor || 0,
        turnosRestantes: nuevoEfecto.turnosRestantes || 1
      });
    }
    return lista;
  }

  function calcularModificadoresEstado(efectos, statsEquipo) {
    const st = statsEquipo || {};
    let bonoAtaque = st.ataque || 0;
    let bonoDefensa = st.defensa || 0;
    for (const ef of efectos || []) {
      if (ef.tipo === 'berserk') bonoAtaque += ef.valor || 0;
      else if (ef.tipo === 'debilitar') bonoAtaque -= ef.valor || 0;
      else if (ef.tipo === 'escudo') bonoDefensa += ef.valor || 0;
    }
    return { bonoAtaque: bonoAtaque, bonoDefensa: bonoDefensa };
  }

  function aplicarPasivasInicioDuelo(jugador, registro) {
    for (const pasiva of jugador.habilidadesPasivas || []) {
      const info = obtenerInfoEfecto(pasiva.efecto);
      jugador.efectos = aplicarEfectoEstado(jugador.efectos, {
        tipo: pasiva.efecto,
        nombre: pasiva.nombre || info.nombre,
        valor: pasiva.valor,
        turnosRestantes: pasiva.duracion
      });
      registro.push(
        '[Habilidad] Pasiva ' +
          pasiva.nombre +
          ' (' +
          pasiva.itemNombre +
          '): activa [Efecto: ' +
          info.nombre +
          '] +' +
          pasiva.valor +
          ' (' +
          pasiva.duracion +
          ' turnos).'
      );
    }
  }

  function reducirEnfriamientos(enfriamientos) {
    const siguiente = {};
    for (const [habId, turnos] of Object.entries(enfriamientos || {})) {
      const restante = Math.max(0, (turnos || 0) - 1);
      if (restante > 0) {
        siguiente[habId] = restante;
      }
    }
    return siguiente;
  }

  function procesarEfectosFinTurno(
    entidad,
    nombreEntidad,
    registro,
    eventos,
    lado,
    bloquearMuertePorEscudos
  ) {
    const restantes = [];
    for (const ef of entidad.efectos || []) {
      const info = obtenerInfoEfecto(ef.tipo);
      if (ef.tipo === 'regeneracion') {
        const antes = entidad.vida;
        entidad.vida = Math.min(entidad.vidaMax, entidad.vida + (ef.valor || 0));
        const curado = entidad.vida - antes;
        registro.push(
          '[Efecto: ' +
            info.nombre +
            '] ' +
            nombreEntidad +
            ' recupera +' +
            curado +
            ' HP.'
        );
        if (curado > 0) {
          eventos.push({
            lado: lado,
            tipo: 'regeneracion',
            texto: '+' + curado + ' REGEN',
            destello: true,
            sacudida: false
          });
        }
      } else if (ef.tipo === 'veneno' || ef.tipo === 'quemadura') {
        const dano = Math.max(1, ef.valor || 1);
        const vidaMin = bloquearMuertePorEscudos ? 1 : 0;
        entidad.vida = Math.max(vidaMin, entidad.vida - dano);
        registro.push(
          '[Efecto: ' +
            info.nombre +
            '] ' +
            nombreEntidad +
            ' sufre ' +
            dano +
            ' de daño.'
        );
        eventos.push({
          lado: lado,
          tipo: ef.tipo,
          texto: '-' + dano + ' ' + info.sigla,
          destello: true,
          sacudida: dano >= 3
        });
      }

      const turnos = (ef.turnosRestantes || 1) - 1;
      if (turnos > 0) {
        restantes.push({ ...ef, turnosRestantes: turnos });
      } else {
        registro.push(
          '[Efecto: ' +
            info.nombre +
            '] Finaliza en ' +
            nombreEntidad +
            '.'
        );
      }
    }
    entidad.efectos = restantes;
  }


  function ejecutarHabilidadActivaEstado(estadoDuelo, habilidadId) {
    if (!estadoDuelo || estadoDuelo.terminado) return null;
    const hab = (estadoDuelo.jugador.habilidadesActivas || []).find(
      (h) => h.id === habilidadId
    );
    if (!hab) return null;

    const cdActual =
      (estadoDuelo.jugador.enfriamientos &&
        estadoDuelo.jugador.enfriamientos[hab.id]) ||
      0;
    if (cdActual > 0) return null;
    if (estadoDuelo.jugador.energia < (hab.costoEnergia || 0)) return null;

    const esJefe = estadoDuelo.modo === 'jefe';
    const rivalClave = esJefe ? 'jefe' : 'enemigo';
    const nuevo = {
      ...estadoDuelo,
      ultimosEventosEfectos: [],
      seleccionadas: Array.isArray(estadoDuelo.seleccionadas)
        ? [...estadoDuelo.seleccionadas]
        : [],
      jugador: {
        ...estadoDuelo.jugador,
        efectos: (estadoDuelo.jugador.efectos || []).map((e) => ({ ...e })),
        enfriamientos: { ...(estadoDuelo.jugador.enfriamientos || {}) }
      },
      [rivalClave]: {
        ...estadoDuelo[rivalClave],
        efectos: (estadoDuelo[rivalClave].efectos || []).map((e) => ({ ...e }))
      },
      registro: [...estadoDuelo.registro]
    };

    nuevo.jugador.energia = Math.max(
      0,
      nuevo.jugador.energia - (hab.costoEnergia || 0)
    );
    if (hab.enfriamiento > 0) {
      let reduccion = 0;
      if (Array.isArray(nuevo.jugador.mazo)) {
        for (const c of nuevo.jugador.mazo) {
          if (c && typeof c.menosEnfriamiento === 'number') {
            reduccion += c.menosEnfriamiento;
          } else if (Juego.duelo && typeof Juego.duelo.calcularStatsCarta === 'function' && c) {
            const st = Juego.duelo.calcularStatsCarta(c, Juego.balance);
            if (st && st.menosEnfriamiento) reduccion += st.menosEnfriamiento;
          }
        }
      }
      nuevo.jugador.enfriamientos[hab.id] = Math.max(1, hab.enfriamiento - reduccion);
    }

    if (esJefe && Array.isArray(nuevo.seleccionadas) && nuevo.seleccionadas.length > 0) {
      const costoSel = nuevo.seleccionadas.reduce((sum, id) => {
        const c = nuevo.jugador.mazo.find((item) => item.id === id);
        return sum + (c ? c.costo : 0);
      }, 0);
      if (costoSel > nuevo.jugador.energia) {
        nuevo.seleccionadas = [];
      }
    }

    const info = obtenerInfoEfecto(hab.efecto);
    const lado = hab.objetivo === 'rival' ? 'rival' : 'jugador';
    const entidadObj = lado === 'rival' ? nuevo[rivalClave] : nuevo.jugador;

    entidadObj.efectos = aplicarEfectoEstado(entidadObj.efectos, {
      tipo: hab.efecto,
      nombre: info.nombre,
      valor: hab.valor,
      turnosRestantes: hab.duracion
    });

    if (hab.efecto === 'regeneracion') {
      const antes = entidadObj.vida;
      entidadObj.vida = Math.min(entidadObj.vidaMax, entidadObj.vida + hab.valor);
      const curado = entidadObj.vida - antes;
      nuevo.registro.push(
        '[Habilidad] Activas ' +
          hab.nombre +
          ' (' +
          hab.itemNombre +
          '): curas +' +
          curado +
          ' HP y aplicas [Efecto: ' +
          info.nombre +
          '] +' +
          hab.valor +
          ' (' +
          hab.duracion +
          't).'
      );
      nuevo.ultimosEventosEfectos.push({
        lado: lado,
        tipo: hab.efecto,
        texto: '+' + Math.max(curado, hab.valor) + ' ' + info.sigla,
        destello: true,
        sacudida: false
      });
    } else {
      nuevo.registro.push(
        '[Habilidad] Activas ' +
          hab.nombre +
          ' (' +
          hab.itemNombre +
          '): aplicas [Efecto: ' +
          info.nombre +
          '] sobre ' +
          entidadObj.nombre +
          ' (' +
          hab.valor +
          ', ' +
          hab.duracion +
          't).'
      );
      nuevo.ultimosEventosEfectos.push({
        lado: lado,
        tipo: hab.efecto,
        texto: info.sigla + ' ' + (hab.efecto === 'debilitar' ? '-' : '+') + hab.valor,
        destello: true,
        sacudida:
          hab.efecto === 'berserk' ||
          hab.efecto === 'veneno' ||
          hab.efecto === 'quemadura'
      });
    }

    return nuevo;
  }


  function construirVisualEventosEfectos(eventos) {
    const flotJug = [];
    const flotRiv = [];
    const destelloEfecto = { jugador: null, rival: null };
    const sacudida = { jugador: false, rival: false };
    for (const ev of eventos || []) {
      const destino = ev.lado === 'rival' ? flotRiv : flotJug;
      destino.push({ texto: ev.texto, clase: 'efecto-' + ev.tipo });
      if (ev.destello) {
        destelloEfecto[ev.lado === 'rival' ? 'rival' : 'jugador'] = ev.tipo;
      }
      if (ev.sacudida) {
        sacudida[ev.lado === 'rival' ? 'rival' : 'jugador'] = true;
      }
    }
    return {
      flotJug: flotJug,
      flotRiv: flotRiv,
      destelloEfecto: destelloEfecto,
      sacudida: sacudida
    };
  }

  function usarHabilidadActivaDuelo(habilidadId) {
    if (
      !Juego.duelo.estadoDuelo ||
      !Juego.duelo.estadoDuelo.activo ||
      Juego.duelo.estadoDuelo.terminado ||
      Juego.duelo.UI.animando
    ) {
      return;
    }

    const vidaJugAntes = Juego.duelo.estadoDuelo.jugador.vida;
    const rivAntes = Juego.duelo.estadoDuelo.modo === 'jefe' ? Juego.duelo.estadoDuelo.jefe : Juego.duelo.estadoDuelo.enemigo;
    const pctJugAntes =
      Juego.duelo.estadoDuelo.jugador.vidaMax > 0
        ? (vidaJugAntes / Juego.duelo.estadoDuelo.jugador.vidaMax) * 100
        : 0;
    const pctRivAntes =
      rivAntes && rivAntes.vidaMax > 0
        ? (rivAntes.vida / rivAntes.vidaMax) * 100
        : 0;

    const hab = (Juego.duelo.estadoDuelo.jugador.habilidadesActivas || []).find(
      (h) => h.id === habilidadId
    );
    const siguiente = ejecutarHabilidadActivaEstado(Juego.duelo.estadoDuelo, habilidadId);
    if (!siguiente) return;

    Juego.duelo.estadoDuelo = siguiente;
    if (Juego.duelo.estadoDuelo.modo === 'jefe') {
      Juego.estado.combateJefeActivo = Juego.duelo.estadoDuelo;
      Juego.nucleo.guardarProgreso();
    }

    const visual = construirVisualEventosEfectos(Juego.duelo.estadoDuelo.ultimosEventosEfectos);
    Juego.duelo.activarAnimacionResolucion(
      {
        cartasEnCampo: {
          jugador: [
            {
              nombre: hab ? 'Habilidad: ' + hab.nombre : 'Habilidad activa',
              rareza: 'rara'
            }
          ],
          rival: null
        },
        eventosEfectos: Juego.duelo.estadoDuelo.ultimosEventosEfectos,
        flotantes: { jugador: visual.flotJug, rival: visual.flotRiv },
        destello: { jugador: false, rival: false },
        destelloBlanco: { jugador: false, rival: false },
        destelloEfecto: visual.destelloEfecto,
        sacudida: visual.sacudida,
        escudosRotosAnim: [],
        vulnerableAnim: false,
        cambioTurnoAnim: false
      },
      pctJugAntes,
      pctRivAntes
    );
  }


  Object.assign(Juego.duelo, {
    obtenerInfoEfecto: obtenerInfoEfecto,
    clonarResumenEquipo: clonarResumenEquipo,
    aplicarEfectoEstado: aplicarEfectoEstado,
    calcularModificadoresEstado: calcularModificadoresEstado,
    aplicarPasivasInicioDuelo: aplicarPasivasInicioDuelo,
    reducirEnfriamientos: reducirEnfriamientos,
    procesarEfectosFinTurno: procesarEfectosFinTurno,
    ejecutarHabilidadActivaEstado: ejecutarHabilidadActivaEstado,
    construirVisualEventosEfectos: construirVisualEventosEfectos,
    usarHabilidadActivaDuelo: usarHabilidadActivaDuelo
  });
})();

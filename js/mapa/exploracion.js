// === MAPAS, CONEXIONES, SECRETOS Y EXPLORACION ===
(function () {
  'use strict';
  const Juego = window.Juego;

  window.Juego.mapa.mapaTiles = [];
  window.Juego.mapa.mapaVariacion = [];

  function obtenerMapaPorId(id) {
    return Juego.datos.MAPAS.find((mapa) => mapa.id === id) || null;
  }

  function obtenerMapaActual() {
    return obtenerMapaPorId(Juego.estado.mapaActual) || Juego.datos.MAPAS[0] || null;
  }

  function cargarMapaActivo(mapaId) {
    if (typeof Juego.mapa.invalidarCacheEstaticoMapa === 'function') {
      Juego.mapa.invalidarCacheEstaticoMapa();
    }
    const mapa = obtenerMapaPorId(mapaId) || Juego.datos.MAPAS[0];
    if (!mapa) {
      Juego.mapa.mapaTiles = [];
      Juego.mapa.mapaVariacion = [];
      return null;
    }
    Juego.mapa.mapaTiles = mapa.tiles.map((fila) =>
      fila.split('').map((ch) =>
        Object.prototype.hasOwnProperty.call(Juego.config.TILE_CHARS, ch)
          ? Juego.config.TILE_CHARS[ch]
          : Juego.config.TILES.MURO
      )
    );
    Juego.mapa.mapaVariacion = new Array(mapa.alto);
    for (let y = 0; y < mapa.alto; y++) {
      const filaVar = new Array(mapa.ancho);
      for (let x = 0; x < mapa.ancho; x++) {
        filaVar[x] = (((x + 1) * 73856093) ^ ((y + 1) * 19349663)) & 3;
      }
      Juego.mapa.mapaVariacion[y] = filaVar;
    }
    return mapa;
  }

  function generarMapa() {
    cargarMapaActivo(Juego.estado.mapaActual);
  }

  function obtenerTile(x, y) {
    const mapa = obtenerMapaActual();
    if (!mapa || y < 0 || y >= mapa.alto || x < 0 || x >= mapa.ancho) {
      return null;
    }
    return Juego.mapa.mapaTiles[y] ? Juego.mapa.mapaTiles[y][x] : null;
  }

  function esSecretoDescubierto(id) {
    return Juego.estado.secretosDescubiertos.includes(id);
  }

  function esAtajoDescubierto(id) {
    return Juego.estado.atajosDescubiertos.includes(id);
  }

  function obtenerObjetoEnTile(x, y, tipoOpcional) {
    const mapa = obtenerMapaActual();
    if (!mapa || !Array.isArray(mapa.objetos)) return null;
    return (
      mapa.objetos.find(
        (obj) =>
          obj.x === x &&
          obj.y === y &&
          (!tipoOpcional || obj.tipo === tipoOpcional)
      ) || null
    );
  }

  function obtenerConexionEnTile(x, y) {
    const mapa = obtenerMapaActual();
    if (!mapa || !Array.isArray(mapa.conexiones)) return null;
    return mapa.conexiones.find((con) => con.x === x && con.y === y) || null;
  }

  function cumpleCondicion(condicion) {
    if (!condicion) return true;
    if (condicion.tipo === 'carta') {
      return Juego.estado.cartasObtenidas.includes(condicion.id);
    }
    if (condicion.tipo === 'jefe') {
      const pj = Juego.estado.progresoJefes[condicion.id];
      return Boolean(pj && pj.derrotado);
    }
    if (typeof Juego.mapa.evaluarCondicionGenerica === 'function') {
      return Juego.mapa.evaluarCondicionGenerica(condicion);
    }
    return false;
  }

  function esTransitable(x, y) {
    const tile = obtenerTile(x, y);
    if (tile === null) return false;

    const muroSecreto = obtenerObjetoEnTile(x, y, 'muro_secreto');
    if (muroSecreto) {
      return esSecretoDescubierto(muroSecreto.id);
    }

    const puerta = obtenerObjetoEnTile(x, y, 'puerta_condicional');
    if (puerta && !esAtajoDescubierto(puerta.id) && !cumpleCondicion(puerta.condicion)) {
      return false;
    }

    const info = Juego.config.TILE_INFO[tile];
    if (!info || info.solido) return false;

    if (typeof Juego.mapa.obtenerNpcEnTile === 'function' && Juego.mapa.obtenerNpcEnTile(x, y)) {
      return false;
    }
    if (typeof Juego.mapa.obtenerSitioEnTile === 'function') {
      const sitio = Juego.mapa.obtenerSitioEnTile(x, y);
      if (sitio && Juego.mapa.esSitioSolido(sitio)) return false;
    }
    return true;
  }

  function obtenerCartaPorId(id) {
    return Juego.datos.CARTAS.find((carta) => carta.id === id) || null;
  }

  function obtenerCartaEnTile(x, y) {
    const obj = obtenerObjetoEnTile(x, y, 'carta');
    if (!obj || Juego.estado.cartasObtenidas.includes(obj.cartaId)) return null;
    return obj;
  }

  function obtenerJefePorId(id) {
    return Juego.datos.JEFES.find((jefe) => jefe.id === id) || null;
  }

  function obtenerJefeEnTile(x, y) {
    const obj = obtenerObjetoEnTile(x, y, 'jefe');
    if (!obj) return null;
    return obtenerJefePorId(obj.jefeId);
  }

  function obtenerResumenExploracion() {
    let totalSecretos = 0;
    let totalAtajos = 0;
    for (const mapa of Juego.datos.MAPAS) {
      for (const obj of mapa.objetos || []) {
        if (obj.tipo === 'muro_secreto' || obj.tipo === 'zona_secreta') {
          totalSecretos += 1;
        } else if (obj.tipo === 'atajo' || obj.tipo === 'puerta_condicional') {
          totalAtajos += 1;
        }
      }
    }
    return {
      zonasVisitadas: Juego.estado.zonasVisitadas.length,
      totalZonas: Juego.datos.MAPAS.length,
      secretosDescubiertos: Juego.estado.secretosDescubiertos.length,
      totalSecretos: totalSecretos,
      atajosDescubiertos: Juego.estado.atajosDescubiertos.length,
      totalAtajos: totalAtajos
    };
  }


  function transicionarMapa(destinoMapaId, destinoSpawnKey) {
    const destinoMapa = obtenerMapaPorId(destinoMapaId);
    if (!destinoMapa || Juego.estado.transicionEnCurso) return;

    const spawn =
      (destinoMapa.spawns && destinoMapa.spawns[destinoSpawnKey]) ||
      destinoMapa.spawns.inicio;

    const capaFundido = document.getElementById('transicion-fundido');
    const miniCanvas = document.getElementById('minimapa-canvas');
    Juego.estado.transicionEnCurso = true;
    if (capaFundido) capaFundido.classList.add('activa');
    if (miniCanvas && !Juego.nucleo.estaEfectosReducidos()) miniCanvas.classList.add('actualizando');

    setTimeout(() => {
      Juego.estado.mapaActual = destinoMapa.id;
      cargarMapaActivo(destinoMapa.id);
      Juego.estado.jugador = { x: spawn.x, y: spawn.y };
      Juego.nucleo.sincronizarPosicionVisualPersonaje(spawn.x, spawn.y);
      Juego.nucleo.limpiarEfectosMapa();
      Juego.nucleo.marcarMinimapaSucio();
      if (!Juego.estado.zonasVisitadas.includes(destinoMapa.id)) {
        Juego.estado.zonasVisitadas.push(destinoMapa.id);
      }
      if (Juego.pasivas && typeof Juego.pasivas.aplicarEfectoEntradaMapa === 'function') {
        Juego.pasivas.aplicarEfectoEntradaMapa(destinoMapa);
      }
      Juego.nucleo.guardarProgreso();
      Juego.ui.actualizarMapaUI();
      Juego.ui.mostrarBannerMapa(destinoMapa);
      Juego.mapa.renderizar();

      if (capaFundido) capaFundido.classList.remove('activa');
      if (miniCanvas) miniCanvas.classList.remove('actualizando');
      setTimeout(() => {
        Juego.estado.transicionEnCurso = false;
      }, 160);
    }, 160);
  }


  function interactuarEnMapa() {
    if (Juego.estado.transicionEnCurso || (Juego.duelo.estadoDuelo && Juego.duelo.estadoDuelo.activo)) return;

    const candidatas = [
      { x: Juego.estado.jugador.x + Juego.estado.direccion.dx, y: Juego.estado.jugador.y + Juego.estado.direccion.dy },
      { x: Juego.estado.jugador.x, y: Juego.estado.jugador.y - 1 },
      { x: Juego.estado.jugador.x, y: Juego.estado.jugador.y + 1 },
      { x: Juego.estado.jugador.x - 1, y: Juego.estado.jugador.y },
      { x: Juego.estado.jugador.x + 1, y: Juego.estado.jugador.y }
    ];
    const tileSize = Juego.config.TILE_SIZE;

    for (const pos of candidatas) {
      if (typeof Juego.mapa.obtenerNpcEnTile === 'function') {
        const npc = Juego.mapa.obtenerNpcEnTile(pos.x, pos.y);
        if (npc && Juego.mapa.iniciarDialogoNpc(npc)) return;
      }

      if (typeof Juego.mapa.obtenerSitioEnTile === 'function') {
        const sitio = Juego.mapa.obtenerSitioEnTile(pos.x, pos.y);
        if (sitio && Juego.mapa.interactuarConSitio(sitio)) return;
      }

      const hallazgo = obtenerHallazgoInteractuableEnTile(pos.x, pos.y);
      if (hallazgo && recogerHallazgoObjeto(hallazgo)) return;

      const muro = obtenerObjetoEnTile(pos.x, pos.y, 'muro_secreto');
      if (muro && !esSecretoDescubierto(muro.id)) {
        Juego.estado.secretosDescubiertos.push(muro.id);
        Juego.nucleo.marcarMinimapaSucio();
        Juego.nucleo.activarAnimacionApertura(muro.id, 'secreto', muro.x, muro.y);
        Juego.nucleo.lanzarPolvo(muro.x * tileSize + 8, muro.y * tileSize + 8, '#cbd5e1', 10);
        Juego.nucleo.lanzarBrillos(muro.x * tileSize + 8, muro.y * tileSize + 8, '#fef08a', 8);
        Juego.nucleo.lanzarDestello(muro.x * tileSize + 8, muro.y * tileSize + 8, '#fef08a', 18);
        Juego.nucleo.sacudirMapa(2.5, 0.28);
        Juego.mapa.revelarCartasSecretasCercanas(muro.x, muro.y, 6);
        Juego.nucleo.guardarProgreso();
        Juego.ui.mostrarMensajeNotificacion(
          '¡Pasadizo secreto abierto!',
          'Has descubierto: ' + muro.nombre + '.'
        );
        Juego.ui.actualizarMapaUI();
        Juego.mapa.renderizar();
        return;
      }

      const puerta = obtenerObjetoEnTile(pos.x, pos.y, 'puerta_condicional');
      if (puerta && !esAtajoDescubierto(puerta.id)) {
        if (cumpleCondicion(puerta.condicion)) {
          Juego.estado.atajosDescubiertos.push(puerta.id);
          Juego.nucleo.marcarMinimapaSucio();
          Juego.nucleo.activarAnimacionApertura(puerta.id, 'puerta', puerta.x, puerta.y);
          Juego.nucleo.lanzarDestello(puerta.x * tileSize + 8, puerta.y * tileSize + 8, '#facc15', 16);
          Juego.nucleo.lanzarChispas(puerta.x * tileSize + 8, puerta.y * tileSize + 8, '#facc15', 10);
          Juego.nucleo.sacudirMapa(1.5, 0.18);
          Juego.nucleo.guardarProgreso();
          Juego.ui.mostrarMensajeNotificacion(
            'Puerta desbloqueada',
            'Has abierto: ' + puerta.nombre + '.'
          );
          Juego.ui.actualizarMapaUI();
          Juego.mapa.renderizar();
        } else {
          Juego.nucleo.lanzarChispas(puerta.x * tileSize + 8, puerta.y * tileSize + 8, '#f87171', 6);
          Juego.nucleo.sacudirMapa(1.2, 0.14);
          Juego.ui.mostrarMensajeNotificacion(
            puerta.nombre,
            puerta.condicion
              ? puerta.condicion.mensajeBloqueo
              : 'Esta puerta está cerrada.'
          );
        }
        return;
      }
    }

    // Revisar también la casilla actual del jugador para hallazgos bajo los pies (oculto/excavación/cofre)
    const hallazgoBajoPies = obtenerHallazgoInteractuableEnTile(
      Juego.estado.jugador.x,
      Juego.estado.jugador.y
    );
    if (hallazgoBajoPies) {
      recogerHallazgoObjeto(hallazgoBajoPies);
    }
  }

  function esHallazgoYaRecogido(obj) {
    if (!obj) return true;
    if (obj.cartaId) {
      return Juego.estado.cartasObtenidas.includes(obj.cartaId);
    }
    if (obj.hallazgoId && Array.isArray(Juego.estado.hallazgosRecogidos)) {
      return Juego.estado.hallazgosRecogidos.includes(obj.hallazgoId);
    }
    return false;
  }

  function obtenerHallazgoInteractuableEnTile(x, y) {
    const mapa = obtenerMapaActual();
    if (!mapa || !Array.isArray(mapa.objetos)) return null;
    return (
      mapa.objetos.find(
        (obj) =>
          obj.x === x &&
          obj.y === y &&
          (obj.tipo === 'hallazgo_cofre' ||
            obj.tipo === 'hallazgo_excavacion' ||
            obj.tipo === 'hallazgo_oculto') &&
          !esHallazgoYaRecogido(obj)
      ) || null
    );
  }

  function registrarNotaViajeSiForanea(carta, foranea, origenViaje, mapaId) {
    if (!foranea || !carta || typeof Juego.mapa.registrarEntradaDiario !== 'function') return;
    const m = obtenerMapaPorId(mapaId || Juego.estado.mapaActual);
    const nomMapa = m ? m.nombre : Juego.estado.mapaActual;
    Juego.mapa.registrarEntradaDiario({
      id: 'viaje_' + carta.id,
      tipo: 'lore',
      mapa: mapaId || Juego.estado.mapaActual,
      titulo: 'Carta viajera: ' + carta.nombre,
      texto:
        carta.nombre +
        ' pertenece originalmente a la mitología ' +
        (origenViaje || carta.cultura) +
        ', pero su rastro viajó hasta ' +
        nomMapa +
        '.'
    });
  }

  function recogerHallazgoObjeto(obj) {
    if (!obj || esHallazgoYaRecogido(obj)) return false;
    if (!Array.isArray(Juego.estado.hallazgosRecogidos)) Juego.estado.hallazgosRecogidos = [];
    if (obj.hallazgoId && !Juego.estado.hallazgosRecogidos.includes(obj.hallazgoId)) {
      Juego.estado.hallazgosRecogidos.push(obj.hallazgoId);
    }

    const tileSize = Juego.config.TILE_SIZE;
    const px = obj.x * tileSize + 8;
    const py = obj.y * tileSize + 8;

    if (obj.cartaId) {
      const secreta = obj.tipo === 'hallazgo_oculto' || esCartaEnZonaSecreta(obj.x, obj.y);
      const resultado = Juego.mapa.otorgarCarta(obj.cartaId);
      if (!resultado) return false;
      registrarNotaViajeSiForanea(
        resultado.carta,
        obj.foranea,
        obj.origenViaje,
        Juego.estado.mapaActual
      );
      const colorRar = Juego.config.COLORES_RAREZA[resultado.carta.rareza] || '#ecc94b';
      Juego.nucleo.lanzarDestello(px, py, colorRar, 20);
      Juego.nucleo.lanzarBrillos(px, py, colorRar, 12);
      Juego.nucleo.lanzarChispas(px, py, '#ffffff', 10);
      if (obj.tipo === 'hallazgo_excavacion') {
        Juego.nucleo.lanzarPolvo(px, py, '#d6d3d1', 10);
      }
      Juego.nucleo.marcarMinimapaSucio();
      Juego.nucleo.guardarProgreso();
      Juego.ui.mostrarNotificacion(resultado.carta, resultado);
      Juego.ui.mostrarAnimacionCartaRecogida(resultado, secreta);
      Juego.ui.actualizarInventarioUI();
      Juego.ui.actualizarVestuarioUI();
      Juego.ui.actualizarMapaUI();
      if (typeof Juego.ui.actualizarDiarioUI === 'function') Juego.ui.actualizarDiarioUI();
      Juego.mapa.renderizar();
      return true;
    }

    if (obj.tesoro && Juego.economia && typeof Juego.economia.cobrarTesoro === 'function') {
      const claveT = 'hall_' + (obj.hallazgoId || obj.x + '_' + obj.y);
      const resT = Juego.economia.cobrarTesoro(obj.tesoro, claveT);
      Juego.nucleo.lanzarDestello(px, py, '#facc15', 16);
      Juego.nucleo.lanzarBrillos(px, py, '#fef08a', 9);
      Juego.nucleo.marcarMinimapaSucio();
      Juego.nucleo.guardarProgreso();
      const tituloT =
        obj.tipo === 'hallazgo_cofre'
          ? 'Cofre abierto'
          : obj.tipo === 'hallazgo_excavacion'
            ? 'Tesoro desenterrado'
            : 'Hallazgo oculto';
      Juego.ui.mostrarMensajeNotificacion(
        tituloT,
        (resT && resT.mensaje) || 'Has encontrado un tesoro.'
      );
      Juego.ui.actualizarMapaUI();
      Juego.mapa.renderizar();
      return true;
    }
    return false;
  }

  function verificarZonaSecreta() {
    const zona = obtenerObjetoEnTile(Juego.estado.jugador.x, Juego.estado.jugador.y, 'zona_secreta');
    if (!zona) return;
    if (!esSecretoDescubierto(zona.id)) {
      Juego.estado.secretosDescubiertos.push(zona.id);
      Juego.nucleo.marcarMinimapaSucio();
      const px = zona.x * Juego.config.TILE_SIZE + 8;
      const py = zona.y * Juego.config.TILE_SIZE + 8;
      Juego.nucleo.lanzarDestello(px, py, '#38bdf8', 20);
      Juego.nucleo.lanzarBrillos(px, py, '#fef08a', 12);
      Juego.nucleo.sacudirMapa(2.2, 0.25);
      Juego.mapa.revelarCartasSecretasCercanas(zona.x, zona.y, 5);
      Juego.ui.mostrarMensajeNotificacion(
        '¡Zona secreta descubierta!',
        zona.nombre
      );
    }
  }

  function verificarConexionOAtajo() {
    const conexion = obtenerConexionEnTile(Juego.estado.jugador.x, Juego.estado.jugador.y);
    if (conexion) {
      transicionarMapa(conexion.destinoMapa, conexion.destinoSpawn);
      return true;
    }

    const atajo = obtenerObjetoEnTile(Juego.estado.jugador.x, Juego.estado.jugador.y, 'atajo');
    if (atajo) {
      if (!esAtajoDescubierto(atajo.id)) {
        Juego.estado.atajosDescubiertos.push(atajo.id);
        Juego.nucleo.marcarMinimapaSucio();
        const px = atajo.x * Juego.config.TILE_SIZE + 8;
        const py = atajo.y * Juego.config.TILE_SIZE + 8;
        Juego.nucleo.lanzarDestello(px, py, '#38bdf8', 18);
        Juego.nucleo.lanzarBrillos(px, py, '#7dd3fc', 8);
        Juego.nucleo.sacudirMapa(1.6, 0.2);
        Juego.ui.mostrarMensajeNotificacion('Atajo descubierto', atajo.nombre);
      }
      transicionarMapa(atajo.destinoMapa, atajo.destinoSpawn);
      return true;
    }
    return false;
  }

  function esCartaEnZonaSecreta(x, y) {
    const mapa = obtenerMapaActual();
    if (!mapa || !Array.isArray(mapa.objetos)) return false;
    for (const obj of mapa.objetos) {
      if (obj.tipo === 'zona_secreta') {
        if (Math.abs(obj.x - x) + Math.abs(obj.y - y) <= 5) return true;
      }
    }
    return false;
  }

  function verificarRecoleccionCarta() {
    const entrada = obtenerCartaEnTile(Juego.estado.jugador.x, Juego.estado.jugador.y);
    if (!entrada) {
      const oculto = obtenerHallazgoInteractuableEnTile(
        Juego.estado.jugador.x,
        Juego.estado.jugador.y
      );
      if (oculto && oculto.tipo === 'hallazgo_oculto') {
        recogerHallazgoObjeto(oculto);
      }
      return;
    }

    const secreta = esCartaEnZonaSecreta(entrada.x, entrada.y);
    const resultado = Juego.mapa.otorgarCarta(entrada.cartaId);
    if (!resultado) return;
    if (entrada.hallazgoId) {
      if (!Array.isArray(Juego.estado.hallazgosRecogidos)) Juego.estado.hallazgosRecogidos = [];
      if (!Juego.estado.hallazgosRecogidos.includes(entrada.hallazgoId)) {
        Juego.estado.hallazgosRecogidos.push(entrada.hallazgoId);
      }
    }
    registrarNotaViajeSiForanea(
      resultado.carta,
      entrada.foranea,
      entrada.origenViaje,
      Juego.estado.mapaActual
    );

    const px = entrada.x * Juego.config.TILE_SIZE + 8;
    const py = entrada.y * Juego.config.TILE_SIZE + 8;
    const colorRar =
      Juego.config.COLORES_RAREZA[resultado.carta.rareza] || '#ecc94b';
    Juego.nucleo.lanzarDestello(px, py, colorRar, secreta ? 22 : 16);
    Juego.nucleo.lanzarBrillos(px, py, colorRar, secreta ? 14 : 9);
    Juego.nucleo.lanzarChispas(px, py, '#ffffff', secreta ? 12 : 8);
    if (secreta) Juego.nucleo.sacudirMapa(1.8, 0.2);

    Juego.nucleo.marcarMinimapaSucio();
    Juego.nucleo.guardarProgreso();
    Juego.ui.mostrarNotificacion(resultado.carta, resultado);
    Juego.ui.mostrarAnimacionCartaRecogida(resultado, secreta);
    Juego.ui.actualizarInventarioUI();
    Juego.ui.actualizarVestuarioUI();
    Juego.ui.actualizarMapaUI();
  }

  function verificarEncuentroJefe() {
    const jefe = obtenerJefeEnTile(Juego.estado.jugador.x, Juego.estado.jugador.y);
    if (!jefe) return;
    Juego.duelo.iniciarDueloJefe(jefe.id);
  }


  Object.assign(Juego.mapa, {
    obtenerMapaPorId: obtenerMapaPorId,
    obtenerMapaActual: obtenerMapaActual,
    cargarMapaActivo: cargarMapaActivo,
    generarMapa: generarMapa,
    obtenerTile: obtenerTile,
    esSecretoDescubierto: esSecretoDescubierto,
    esAtajoDescubierto: esAtajoDescubierto,
    obtenerObjetoEnTile: obtenerObjetoEnTile,
    obtenerConexionEnTile: obtenerConexionEnTile,
    cumpleCondicion: cumpleCondicion,
    esTransitable: esTransitable,
    obtenerCartaPorId: obtenerCartaPorId,
    obtenerCartaEnTile: obtenerCartaEnTile,
    obtenerHallazgoInteractuableEnTile: obtenerHallazgoInteractuableEnTile,
    esHallazgoYaRecogido: esHallazgoYaRecogido,
    recogerHallazgoObjeto: recogerHallazgoObjeto,
    registrarNotaViajeSiForanea: registrarNotaViajeSiForanea,
    obtenerJefePorId: obtenerJefePorId,
    obtenerJefeEnTile: obtenerJefeEnTile,
    obtenerResumenExploracion: obtenerResumenExploracion,
    transicionarMapa: transicionarMapa,
    interactuarEnMapa: interactuarEnMapa,
    verificarZonaSecreta: verificarZonaSecreta,
    verificarConexionOAtajo: verificarConexionOAtajo,
    esCartaEnZonaSecreta: esCartaEnZonaSecreta,
    verificarRecoleccionCarta: verificarRecoleccionCarta,
    verificarEncuentroJefe: verificarEncuentroJefe
  });
})();

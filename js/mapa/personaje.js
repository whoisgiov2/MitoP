// === PERSONAJE, EQUIPO, PROGRESION Y MOVIMIENTO ===
(function () {
  'use strict';
  const Juego = window.Juego;

  let catalogoItemsCache = null;
  let itemsPorIdCache = null;
  window.Juego.mapa.equipoSpritesCache = [];

  function obtenerAtributosItem(itemId) {
    const atr =
      Juego.datos.ATRIBUTOS_ITEMS && Juego.datos.ATRIBUTOS_ITEMS[itemId]
        ? Juego.datos.ATRIBUTOS_ITEMS[itemId]
        : null;
    return {
      stats:
        atr && atr.stats
          ? { ...atr.stats }
          : { ataque: 0, defensa: 0, vida: 0 },
      habilidad: atr && atr.habilidad ? { ...atr.habilidad } : null
    };
  }


  function obtenerCatalogoItems() {
    if (catalogoItemsCache) return catalogoItemsCache;
    const lista = Juego.datos.ITEMS_DEFAULT.map((item) => {
      const atr = obtenerAtributosItem(item.id);
      return {
        ...item,
        stats: atr.stats,
        habilidad: atr.habilidad,
        cartaId: null,
        cartaNombre: null
      };
    });
    for (const carta of Juego.datos.CARTAS) {
      if (carta.itemDesbloqueable) {
        const atr = obtenerAtributosItem(carta.itemDesbloqueable.id);
        lista.push({
          ...carta.itemDesbloqueable,
          stats: atr.stats,
          habilidad: atr.habilidad,
          esDefault: false,
          cartaId: carta.id,
          cartaNombre: carta.nombre
        });
      }
    }
    for (const itemExp of Juego.datos.ITEMS_EXPLORACION || []) {
      const atr = obtenerAtributosItem(itemExp.id);
      lista.push({
        ...itemExp,
        stats: atr.stats,
        habilidad: atr.habilidad,
        esDefault: false,
        cartaId: null,
        cartaNombre: null
      });
    }
    catalogoItemsCache = lista;
    itemsPorIdCache = new Map();
    for (const item of lista) {
      itemsPorIdCache.set(item.id, item);
    }
    return catalogoItemsCache;
  }

  function actualizarCacheSpritesEquipo() {
    obtenerCatalogoItems();
    Juego.mapa.equipoSpritesCache.length = 0;
    for (const categoria of Juego.config.ORDEN_CAPAS) {
      const itemId = Juego.estado.equipo[categoria];
      const item = itemsPorIdCache ? itemsPorIdCache.get(itemId) : null;
      if (item && item.sprite) {
        Juego.mapa.equipoSpritesCache.push(item.sprite);
      }
    }
  }

  function obtenerDetalleItemVestuario(itemId) {
    const det = Juego.datos.VESTUARIO_DETALLE && Juego.datos.VESTUARIO_DETALLE[itemId];
    if (det) return det;
    const item = itemsPorIdCache ? itemsPorIdCache.get(itemId) : null;
    if (!item && Array.isArray(obtenerCatalogoItems())) {
      const encontrado = itemsPorIdCache ? itemsPorIdCache.get(itemId) : null;
      if (encontrado && Juego.datos.VESTUARIO_DETALLE) return Juego.datos.VESTUARIO_DETALLE[encontrado.id] || null;
    }
    return null;
  }

  function obtenerEquipoActualDetalle() {
    const resultado = {};
    for (const categoria of Juego.config.CATEGORIAS_VESTUARIO) {
      const itemId = Juego.estado.equipo[categoria];
      resultado[categoria] = obtenerItemPorId(itemId);
    }
    return resultado;
  }

  function calcularStatsTotalesPersonaje() {
    const totales = { ataque: 0, defensa: 0, vida: 0 };
    const detalle = obtenerEquipoActualDetalle();
    for (const categoria of Juego.config.CATEGORIAS_VESTUARIO) {
      const item = detalle[categoria];
      if (item && item.stats) {
        totales.ataque += item.stats.ataque || 0;
        totales.defensa += item.stats.defensa || 0;
        totales.vida += item.stats.vida || 0;
      }
    }
    return totales;
  }

  function obtenerResumenEquipoCombate() {
    const statsTotales = calcularStatsTotalesPersonaje();
    const habilidadesActivas = [];
    const habilidadesPasivas = [];
    const detalle = obtenerEquipoActualDetalle();
    for (const categoria of Juego.config.CATEGORIAS_VESTUARIO) {
      const item = detalle[categoria];
      if (!item || !item.habilidad) continue;
      const hab = {
        ...item.habilidad,
        categoria: categoria,
        itemId: item.id,
        itemNombre: item.nombre
      };
      if (hab.tipo === 'activa') {
        habilidadesActivas.push(hab);
      } else {
        habilidadesPasivas.push(hab);
      }
    }
    const resumen = {
      statsTotales: statsTotales,
      habilidadesActivas: habilidadesActivas,
      habilidadesPasivas: habilidadesPasivas
    };
    if (Juego.pasivas && typeof Juego.pasivas.inyectarPasivaEnResumenCombate === 'function') {
      return Juego.pasivas.inyectarPasivaEnResumenCombate(resumen);
    }
    return resumen;
  }

  function obtenerItemPorId(id) {
    obtenerCatalogoItems();
    return (itemsPorIdCache && itemsPorIdCache.get(id)) || null;
  }

  function obtenerItemsPorCategoria(categoria) {
    return obtenerCatalogoItems().filter((item) => item.categoria === categoria);
  }

  function estaItemDesbloqueado(itemId) {
    return Juego.estado.itemsDesbloqueados.includes(itemId);
  }

  function desbloquearItem(itemId) {
    if (!obtenerItemPorId(itemId)) return false;
    if (!Juego.estado.itemsDesbloqueados.includes(itemId)) {
      Juego.estado.itemsDesbloqueados.push(itemId);
    }
    return true;
  }

  function equiparItem(itemId) {
    const item = obtenerItemPorId(itemId);
    if (!item || !estaItemDesbloqueado(item.id)) return false;

    Juego.estado.equipo[item.categoria] = item.id;
    Juego.estado.categoriaVestuario = item.categoria;
    Juego.estado.itemVestuarioSeleccionado = item.id;
    actualizarCacheSpritesEquipo();
    Juego.nucleo.guardarProgreso();
    Juego.ui.actualizarVestuarioUI();
    Juego.mapa.renderizar();
    return true;
  }

  function obtenerProgresoCarta(cartaId) {
    return Juego.estado.progresoCartas[cartaId] || { nivel: 1, xp: 0 };
  }

  function obtenerCartaConNivel(cartaId) {
    const base = Juego.mapa.obtenerCartaPorId(cartaId);
    if (!base) return null;
    const prog = obtenerProgresoCarta(cartaId);
    return {
      ...base,
      nivel: prog.nivel,
      xp: prog.xp
    };
  }

  function obtenerNivelEscaladoJefe(jefeId) {
    const jefe = Juego.mapa.obtenerJefePorId(jefeId);
    const prog = Juego.estado.progresoJefes[jefeId];
    if (!jefe) return 0;
    if (!prog) return jefe.nivelEscalado;
    return Math.max(0, Math.min(jefe.topeEscalado, prog.nivelEscalado));
  }

  function otorgarCarta(cartaId) {
    const carta = Juego.mapa.obtenerCartaPorId(cartaId);
    if (!carta) return null;

    if (carta.itemDesbloqueable && carta.itemDesbloqueable.id) {
      desbloquearItem(carta.itemDesbloqueable.id);
    }

    if (!Juego.estado.cartasObtenidas.includes(carta.id)) {
      Juego.estado.cartasObtenidas.push(carta.id);
      Juego.estado.progresoCartas[carta.id] = { nivel: 1, xp: 0 };
      return { nueva: true, subioNivel: false, nivel: 1, carta: carta };
    }

    const prog = obtenerProgresoCarta(carta.id);
    if (prog.nivel < Juego.balance.NIVEL_MAX_CARTA) {
      const nuevoNivel = prog.nivel + 1;
      Juego.estado.progresoCartas[carta.id] = { nivel: nuevoNivel, xp: prog.xp };
      return { nueva: false, subioNivel: true, nivel: nuevoNivel, carta: carta };
    }

    return { nueva: false, subioNivel: false, nivel: prog.nivel, carta: carta };
  }


  function emitirPasosEnTile(x, y) {
    const tileSize = Juego.config.TILE_SIZE;
    const px = x * tileSize + 8;
    const py = y * tileSize + 13;
    const tile = Juego.mapa.obtenerTile(x, y);
    const adyAgua =
      Juego.mapa.obtenerTile(x + 1, y) === Juego.config.TILES.AGUA ||
      Juego.mapa.obtenerTile(x - 1, y) === Juego.config.TILES.AGUA ||
      Juego.mapa.obtenerTile(x, y + 1) === Juego.config.TILES.AGUA ||
      Juego.mapa.obtenerTile(x, y - 1) === Juego.config.TILES.AGUA;

    if (tile === Juego.config.TILES.AGUA || adyAgua) {
      Juego.nucleo.lanzarSalpicadura(px, py, '#7dd3fc', 5);
    } else if (tile === Juego.config.TILES.PASTO) {
      Juego.nucleo.lanzarPolvo(px, py, '#86efac', 4);
    } else {
      Juego.nucleo.lanzarPolvo(px, py, '#d6d3d1', 4);
    }
  }

  function revelarCartasSecretasCercanas(x, y, radio) {
    const mapa = Juego.mapa.obtenerMapaActual();
    if (!mapa || !Array.isArray(mapa.objetos)) return;
    for (const obj of mapa.objetos) {
      if (
        (obj.tipo !== 'carta' && obj.tipo !== 'hallazgo_oculto' && obj.tipo !== 'hallazgo_excavacion') ||
        !obj.cartaId ||
        Juego.estado.cartasObtenidas.includes(obj.cartaId)
      ) {
        continue;
      }
      const dist = Math.abs(obj.x - x) + Math.abs(obj.y - y);
      if (dist <= radio) {
        const carta = Juego.mapa.obtenerCartaPorId(obj.cartaId);
        const color = carta ? Juego.config.COLORES_RAREZA[carta.rareza] : '#facc15';
        Juego.nucleo.activarRevelacionCartaSecreta(obj.cartaId, obj.x, obj.y, color);
      }
    }
  }

  function moverPersonaje(dx, dy) {
    if (Juego.estado.transicionEnCurso) return false;

    Juego.estado.direccion = { dx: dx, dy: dy };
    if (dx < 0) Juego.nucleo.ANIM.personaje.mirandoIzq = true;
    else if (dx > 0) Juego.nucleo.ANIM.personaje.mirandoIzq = false;

    const prevX = Juego.estado.jugador.x;
    const prevY = Juego.estado.jugador.y;
    const nx = prevX + dx;
    const ny = prevY + dy;
    const tileSize = Juego.config.TILE_SIZE;

    const muroSecreto = Juego.mapa.obtenerObjetoEnTile(nx, ny, 'muro_secreto');
    if (muroSecreto && !Juego.mapa.esSecretoDescubierto(muroSecreto.id)) {
      Juego.ui.mostrarMensajeNotificacion(
        'Muro sospechoso',
        'Notas una grieta sutil en la piedra. Pulsa E o Espacio para examinarla.'
      );
      return false;
    }

    const puerta = Juego.mapa.obtenerObjetoEnTile(nx, ny, 'puerta_condicional');
    if (puerta && !Juego.mapa.esAtajoDescubierto(puerta.id)) {
      if (Juego.mapa.cumpleCondicion(puerta.condicion)) {
        Juego.estado.atajosDescubiertos.push(puerta.id);
        Juego.nucleo.marcarMinimapaSucio();
        Juego.nucleo.activarAnimacionApertura(puerta.id, 'puerta', puerta.x, puerta.y);
        Juego.nucleo.lanzarDestello(puerta.x * tileSize + 8, puerta.y * tileSize + 8, '#facc15', 16);
        Juego.nucleo.lanzarChispas(puerta.x * tileSize + 8, puerta.y * tileSize + 8, '#facc15', 10);
        Juego.nucleo.sacudirMapa(1.5, 0.18);
        Juego.ui.mostrarMensajeNotificacion(
          'Puerta desbloqueada',
          'Has abierto: ' + puerta.nombre + '.'
        );
      } else {
        Juego.nucleo.lanzarChispas(puerta.x * tileSize + 8, puerta.y * tileSize + 8, '#f87171', 6);
        Juego.nucleo.sacudirMapa(1.2, 0.14);
        Juego.ui.mostrarMensajeNotificacion(
          puerta.nombre,
          puerta.condicion
            ? puerta.condicion.mensajeBloqueo
            : 'Esta puerta está cerrada.'
        );
        return false;
      }
    }

    if (!Juego.mapa.esTransitable(nx, ny)) {
      return false;
    }

    Juego.estado.jugador.x = nx;
    Juego.estado.jugador.y = ny;
    const mapaMov = Juego.mapa.obtenerMapaActual();
    if (mapaMov && Juego.datos && typeof Juego.datos.obtenerZonaDeTile === 'function') {
      const zId = Juego.datos.obtenerZonaDeTile(mapaMov, nx, ny);
      if (!Juego.estado.zonasMapaVisitadas) Juego.estado.zonasMapaVisitadas = {};
      if (!Array.isArray(Juego.estado.zonasMapaVisitadas[mapaMov.id])) {
        Juego.estado.zonasMapaVisitadas[mapaMov.id] = [];
      }
      if (zId && !Juego.estado.zonasMapaVisitadas[mapaMov.id].includes(zId)) {
        Juego.estado.zonasMapaVisitadas[mapaMov.id].push(zId);
      }
    }
    Juego.nucleo.iniciarPasoVisualPersonaje(prevX, prevY, dx);
    emitirPasosEnTile(nx, ny);
    Juego.nucleo.marcarMinimapaSucio();

    Juego.mapa.verificarZonaSecreta();
    Juego.mapa.verificarRecoleccionCarta();
    const cambioDeMapa = Juego.mapa.verificarConexionOAtajo();
    if (!cambioDeMapa) {
      Juego.mapa.verificarEncuentroJefe();
    }
    Juego.nucleo.guardarProgreso();
    Juego.ui.actualizarMapaUI();
    return true;
  }


  Object.assign(Juego.mapa, {
    obtenerAtributosItem: obtenerAtributosItem,
    obtenerCatalogoItems: obtenerCatalogoItems,
    actualizarCacheSpritesEquipo: actualizarCacheSpritesEquipo,
    obtenerDetalleItemVestuario: obtenerDetalleItemVestuario,
    obtenerEquipoActualDetalle: obtenerEquipoActualDetalle,
    calcularStatsTotalesPersonaje: calcularStatsTotalesPersonaje,
    obtenerResumenEquipoCombate: obtenerResumenEquipoCombate,
    obtenerItemPorId: obtenerItemPorId,
    obtenerItemsPorCategoria: obtenerItemsPorCategoria,
    estaItemDesbloqueado: estaItemDesbloqueado,
    desbloquearItem: desbloquearItem,
    equiparItem: equiparItem,
    obtenerProgresoCarta: obtenerProgresoCarta,
    obtenerCartaConNivel: obtenerCartaConNivel,
    obtenerNivelEscaladoJefe: obtenerNivelEscaladoJefe,
    otorgarCarta: otorgarCarta,
    emitirPasosEnTile: emitirPasosEnTile,
    revelarCartasSecretasCercanas: revelarCartasSecretasCercanas,
    moverPersonaje: moverPersonaje
  });
})();

// === GUARDADO, CARGA Y REINICIO EN LOCALSTORAGE ===
(function () {
  'use strict';
  const Juego = window.Juego;

  function guardarProgreso() {
    try {
      const datos = {
        mapaActual: Juego.estado.mapaActual,
        jugador: { x: Juego.estado.jugador.x, y: Juego.estado.jugador.y },
        zonasVisitadas: [...Juego.estado.zonasVisitadas],
        secretosDescubiertos: [...Juego.estado.secretosDescubiertos],
        atajosDescubiertos: [...Juego.estado.atajosDescubiertos],
        sitiosDescubiertos: [...Juego.estado.sitiosDescubiertos],
        puzzlesResueltos: [...Juego.estado.puzzlesResueltos],
        puzzlesProgreso: { ...Juego.estado.puzzlesProgreso },
        banderasNpc: { ...Juego.estado.banderasNpc },
        marcadoresMinimapa: [...Juego.estado.marcadoresMinimapa],
        diario: [...Juego.estado.diario],
        mejorasExploracion: [...Juego.estado.mejorasExploracion],
        atajosSitioDesbloqueados: [...Juego.estado.atajosSitioDesbloqueados],
        cartasObtenidas: [...Juego.estado.cartasObtenidas],
        progresoCartas: { ...Juego.estado.progresoCartas },
        progresoJefes: { ...Juego.estado.progresoJefes },
        victoriasJefesRegistradas: [...Juego.estado.victoriasJefesRegistradas],
        combateJefeActivo: Juego.estado.combateJefeActivo,
        mazo: [...Juego.estado.mazo],
        itemsDesbloqueados: [...Juego.estado.itemsDesbloqueados],
        equipo: { ...Juego.estado.equipo },
        bestiario: JSON.parse(JSON.stringify(Juego.estado.bestiario || {})),
        monedas: typeof Juego.estado.monedas === 'number' ? Juego.estado.monedas : 40,
        esencia: typeof Juego.estado.esencia === 'number' ? Juego.estado.esencia : 3,
        reliquiasPoseidas: [...(Juego.estado.reliquiasPoseidas || [])],
        reliquiasEquipadas: JSON.parse(JSON.stringify(Juego.estado.reliquiasEquipadas || {})),
        mejorasCartas: { ...(Juego.estado.mejorasCartas || {}) },
        mejorasPersonaje: [...(Juego.estado.mejorasPersonaje || [])],
        duplicados: { ...(Juego.estado.duplicados || {}) },
        ingresosRepeticiones: { ...(Juego.estado.ingresosRepeticiones || {}) },
        misionesCompletadas: [...(Juego.estado.misionesCompletadas || [])],
        atajosPagados: [...(Juego.estado.atajosPagados || [])],
        tesorosCobrados: [...(Juego.estado.tesorosCobrados || [])],
        reducirEfectos: Boolean(Juego.estado.reducirEfectos)
      };
      localStorage.setItem(Juego.config.STORAGE_KEY, JSON.stringify(datos));
    } catch (_err) {
      // Ignorar errores de almacenamiento (modo privado o cuota llena)
    }
  }

  function cargarProgreso() {
    Juego.estado.mapaActual = Juego.config.MAPA_INICIAL;
    Juego.mapa.cargarMapaActivo(Juego.estado.mapaActual);
    const mapaInicial = Juego.mapa.obtenerMapaActual();
    Juego.estado.jugador = {
      x: mapaInicial ? mapaInicial.spawns.inicio.x : Juego.config.POSICION_INICIAL.x,
      y: mapaInicial ? mapaInicial.spawns.inicio.y : Juego.config.POSICION_INICIAL.y
    };
    Juego.estado.direccion = { dx: 0, dy: 1 };
    Juego.estado.zonasVisitadas = [Juego.estado.mapaActual];
    Juego.estado.secretosDescubiertos = [];
    Juego.estado.atajosDescubiertos = [];
    Juego.estado.sitiosDescubiertos = [];
    Juego.estado.puzzlesResueltos = [];
    Juego.estado.puzzlesProgreso = {};
    Juego.estado.banderasNpc = {};
    Juego.estado.marcadoresMinimapa = [];
    Juego.estado.diario = [];
    Juego.estado.mejorasExploracion = [];
    Juego.estado.atajosSitioDesbloqueados = [];
    Juego.estado.transicionEnCurso = false;
    Juego.estado.cartasObtenidas = [];
    Juego.estado.progresoCartas = Juego.nucleo.obtenerProgresoCartasInicial();
    Juego.estado.progresoJefes = Juego.nucleo.obtenerProgresoJefesInicial();
    Juego.estado.victoriasJefesRegistradas = [];
    Juego.estado.combateJefeActivo = null;
    Juego.estado.mazo = [];
    Juego.estado.mostrandoArmadoMazo = false;
    Juego.estado.itemsDesbloqueados = Juego.nucleo.obtenerItemsDesbloqueadosIniciales();
    Juego.estado.equipo = Juego.nucleo.obtenerEquipoInicial();
    Juego.estado.itemVestuarioSeleccionado = Juego.estado.equipo[Juego.estado.categoriaVestuario] || 'default_cuerpo';
    const ecoDef = Juego.balance.ECONOMIA || {};
    Juego.estado.bestiario = {};
    Juego.estado.monedas = ecoDef.MONEDAS_INICIALES != null ? ecoDef.MONEDAS_INICIALES : 40;
    Juego.estado.esencia = ecoDef.ESENCIA_INICIAL != null ? ecoDef.ESENCIA_INICIAL : 3;
    Juego.estado.reliquiasPoseidas = [];
    Juego.estado.reliquiasEquipadas = {};
    Juego.estado.mejorasCartas = {};
    Juego.estado.mejorasPersonaje = [];
    Juego.estado.duplicados = {};
    Juego.estado.ingresosRepeticiones = {};
    Juego.estado.misionesCompletadas = [];
    Juego.estado.atajosPagados = [];
    Juego.estado.tesorosCobrados = [];

    try {
      const crudo = localStorage.getItem(Juego.config.STORAGE_KEY);
      if (!crudo) return;
      const datos = JSON.parse(crudo);
      if (!datos || typeof datos !== 'object') return;

      if (typeof datos.mapaActual === 'string' && Juego.mapa.obtenerMapaPorId(datos.mapaActual)) {
        Juego.estado.mapaActual = datos.mapaActual;
        Juego.mapa.cargarMapaActivo(Juego.estado.mapaActual);
      }

      const mapaCargado = Juego.mapa.obtenerMapaActual();
      Juego.estado.jugador = {
        x: mapaCargado ? mapaCargado.spawns.inicio.x : Juego.config.POSICION_INICIAL.x,
        y: mapaCargado ? mapaCargado.spawns.inicio.y : Juego.config.POSICION_INICIAL.y
      };

      if (Array.isArray(datos.zonasVisitadas)) {
        const zonasUnicas = new Set();
        for (const zId of datos.zonasVisitadas) {
          if (typeof zId === 'string' && Juego.mapa.obtenerMapaPorId(zId)) {
            zonasUnicas.add(zId);
          }
        }
        zonasUnicas.add(Juego.estado.mapaActual);
        Juego.estado.zonasVisitadas = Array.from(zonasUnicas);
      } else {
        Juego.estado.zonasVisitadas = [Juego.estado.mapaActual];
      }

      if (Array.isArray(datos.secretosDescubiertos)) {
        const secUnicos = new Set();
        for (const sId of datos.secretosDescubiertos) {
          if (typeof sId === 'string' && sId.length > 0) {
            secUnicos.add(sId);
          }
        }
        Juego.estado.secretosDescubiertos = Array.from(secUnicos);
      }

      if (Array.isArray(datos.atajosDescubiertos)) {
        const atjUnicos = new Set();
        for (const aId of datos.atajosDescubiertos) {
          if (typeof aId === 'string' && aId.length > 0) {
            atjUnicos.add(aId);
          }
        }
        Juego.estado.atajosDescubiertos = Array.from(atjUnicos);
      }

      if (Array.isArray(datos.sitiosDescubiertos)) {
        Juego.estado.sitiosDescubiertos = Array.from(
          new Set(datos.sitiosDescubiertos.filter((id) => typeof id === 'string' && id.length > 0))
        );
      }
      if (Array.isArray(datos.puzzlesResueltos)) {
        Juego.estado.puzzlesResueltos = Array.from(
          new Set(datos.puzzlesResueltos.filter((id) => typeof id === 'string' && id.length > 0))
        );
      }
      if (datos.puzzlesProgreso && typeof datos.puzzlesProgreso === 'object') {
        Juego.estado.puzzlesProgreso = { ...datos.puzzlesProgreso };
      }
      if (datos.banderasNpc && typeof datos.banderasNpc === 'object') {
        Juego.estado.banderasNpc = { ...datos.banderasNpc };
      }
      if (Array.isArray(datos.marcadoresMinimapa)) {
        Juego.estado.marcadoresMinimapa = datos.marcadoresMinimapa.filter(
          (m) => m && typeof m === 'object' && typeof m.mapa === 'string' && Number.isInteger(m.x) && Number.isInteger(m.y)
        );
      }
      if (Array.isArray(datos.diario)) {
        Juego.estado.diario = datos.diario.filter(
          (d) => d && typeof d === 'object' && typeof d.id === 'string'
        );
      }
      if (Array.isArray(datos.mejorasExploracion)) {
        Juego.estado.mejorasExploracion = Array.from(
          new Set(datos.mejorasExploracion.filter((id) => typeof id === 'string' && id.length > 0))
        );
      }
      if (Array.isArray(datos.atajosSitioDesbloqueados)) {
        Juego.estado.atajosSitioDesbloqueados = Array.from(
          new Set(datos.atajosSitioDesbloqueados.filter((id) => typeof id === 'string' && id.length > 0))
        );
      }

      if (
        datos.jugador &&
        Number.isInteger(datos.jugador.x) &&
        Number.isInteger(datos.jugador.y) &&
        Juego.mapa.esTransitable(datos.jugador.x, datos.jugador.y)
      ) {
        Juego.estado.jugador.x = datos.jugador.x;
        Juego.estado.jugador.y = datos.jugador.y;
      }

      if (Array.isArray(datos.cartasObtenidas)) {
        const unicas = new Set();
        for (const id of datos.cartasObtenidas) {
          if (typeof id === 'string' && Juego.mapa.obtenerCartaPorId(id) && !unicas.has(id)) {
            unicas.add(id);
          }
        }
        Juego.estado.cartasObtenidas = Array.from(unicas);
      }

      if (datos.progresoCartas && typeof datos.progresoCartas === 'object') {
        for (const cartaId of Juego.estado.cartasObtenidas) {
          const p = datos.progresoCartas[cartaId];
          if (p && typeof p === 'object') {
            const nivelValido = Number.isInteger(p.nivel)
              ? Math.max(1, Math.min(Juego.balance.NIVEL_MAX_CARTA, p.nivel))
              : 1;
            const xpValida = Number.isInteger(p.xp) ? Math.max(0, p.xp) : 0;
            Juego.estado.progresoCartas[cartaId] = { nivel: nivelValido, xp: xpValida };
          }
        }
      }
      for (const cartaId of Juego.estado.cartasObtenidas) {
        if (!Juego.estado.progresoCartas[cartaId]) {
          Juego.estado.progresoCartas[cartaId] = { nivel: 1, xp: 0 };
        }
      }

      if (datos.progresoJefes && typeof datos.progresoJefes === 'object') {
        for (const jefe of Juego.datos.JEFES) {
          const pj = datos.progresoJefes[jefe.id];
          if (pj && typeof pj === 'object') {
            const esc = Number.isInteger(pj.nivelEscalado)
              ? Math.max(0, Math.min(jefe.topeEscalado, pj.nivelEscalado))
              : jefe.nivelEscalado;
            Juego.estado.progresoJefes[jefe.id] = {
              nivelEscalado: esc,
              derrotado: Boolean(pj.derrotado)
            };
          }
        }
      }

      if (Array.isArray(datos.mazo)) {
        const mazoUnico = [];
        for (const id of datos.mazo) {
          if (
            typeof id === 'string' &&
            Juego.estado.cartasObtenidas.includes(id) &&
            !mazoUnico.includes(id) &&
            mazoUnico.length < Juego.config.DUELO_CONFIG.TAMANO_MAZO
          ) {
            mazoUnico.push(id);
          }
        }
        Juego.estado.mazo = mazoUnico;
      }

      const desbloqueados = new Set(Juego.nucleo.obtenerItemsDesbloqueadosIniciales());
      if (Array.isArray(datos.itemsDesbloqueados)) {
        for (const itemId of datos.itemsDesbloqueados) {
          if (typeof itemId === 'string' && Juego.mapa.obtenerItemPorId(itemId)) {
            desbloqueados.add(itemId);
          }
        }
      }
      for (const cartaId of Juego.estado.cartasObtenidas) {
        const carta = Juego.mapa.obtenerCartaPorId(cartaId);
        if (carta && carta.itemDesbloqueable && carta.itemDesbloqueable.id) {
          desbloqueados.add(carta.itemDesbloqueable.id);
        }
      }
      Juego.estado.itemsDesbloqueados = Array.from(desbloqueados);

      if (datos.equipo && typeof datos.equipo === 'object') {
        for (const categoria of Juego.config.CATEGORIAS_VESTUARIO) {
          const itemId = datos.equipo[categoria];
          const item = typeof itemId === 'string' ? Juego.mapa.obtenerItemPorId(itemId) : null;
          if (item && item.categoria === categoria && Juego.mapa.estaItemDesbloqueado(item.id)) {
            Juego.estado.equipo[categoria] = item.id;
          } else if (!Juego.estado.equipo[categoria]) {
            Juego.estado.equipo[categoria] = 'default_' + categoria;
          }
        }
      }
      Juego.estado.itemVestuarioSeleccionado =
        Juego.estado.equipo[Juego.estado.categoriaVestuario] || 'default_cuerpo';

      if (typeof datos.reducirEfectos === 'boolean') {
        Juego.estado.reducirEfectos = datos.reducirEfectos;
      }
      Juego.nucleo.aplicarModoReducirEfectos();
      Juego.mapa.actualizarCacheSpritesEquipo();

      if (Array.isArray(datos.victoriasJefesRegistradas)) {
        const victoriasUnicas = new Set();
        for (const cid of datos.victoriasJefesRegistradas) {
          if (typeof cid === 'string' && cid.length > 0) {
            victoriasUnicas.add(cid);
          }
        }
        Juego.estado.victoriasJefesRegistradas = Array.from(victoriasUnicas);
      }

      if (
        datos.combateJefeActivo &&
        typeof datos.combateJefeActivo === 'object' &&
        datos.combateJefeActivo.modo === 'jefe' &&
        datos.combateJefeActivo.activo === true &&
        !datos.combateJefeActivo.terminado &&
        typeof datos.combateJefeActivo.combateId === 'string' &&
        datos.combateJefeActivo.combateId.length > 0 &&
        !Juego.estado.victoriasJefesRegistradas.includes(datos.combateJefeActivo.combateId) &&
        datos.combateJefeActivo.jefe &&
        Juego.mapa.obtenerJefePorId(datos.combateJefeActivo.jefe.id)
      ) {
        Juego.estado.combateJefeActivo = datos.combateJefeActivo;
      }

      // Restaurar campos de Fases 1-4 conservando partidas previas sin estos campos
      if (datos.bestiario && typeof datos.bestiario === 'object') {
        for (const [jId, reg] of Object.entries(datos.bestiario)) {
          if (Juego.mapa.obtenerJefePorId(jId) && reg && typeof reg === 'object') {
            Juego.estado.bestiario[jId] = {
              derrotasSeguidas: Number.isInteger(reg.derrotasSeguidas) && reg.derrotasSeguidas >= 0 ? reg.derrotasSeguidas : 0,
              victorias: Number.isInteger(reg.victorias) && reg.victorias >= 0 ? reg.victorias : 0,
              rasgos: reg.rasgos && typeof reg.rasgos === 'object' ? { ...reg.rasgos } : {}
            };
          }
        }
      }
      if (typeof datos.monedas === 'number' && Number.isFinite(datos.monedas) && datos.monedas >= 0) {
        Juego.estado.monedas = Math.round(datos.monedas);
      }
      if (typeof datos.esencia === 'number' && Number.isFinite(datos.esencia) && datos.esencia >= 0) {
        Juego.estado.esencia = Math.round(datos.esencia);
      }
      const relValidas = new Set((Juego.datos.RELIQUIAS || []).map((r) => r.id));
      if (Array.isArray(datos.reliquiasPoseidas)) {
        Juego.estado.reliquiasPoseidas = Array.from(
          new Set(datos.reliquiasPoseidas.filter((id) => typeof id === 'string' && (relValidas.size === 0 || relValidas.has(id))))
        );
      }
      if (datos.reliquiasEquipadas && typeof datos.reliquiasEquipadas === 'object') {
        for (const [cId, rIds] of Object.entries(datos.reliquiasEquipadas)) {
          if (Juego.mapa.obtenerCartaPorId(cId) && Array.isArray(rIds)) {
            const filtradas = rIds.filter((rId) => Juego.estado.reliquiasPoseidas.includes(rId));
            if (filtradas.length > 0) Juego.estado.reliquiasEquipadas[cId] = filtradas;
          }
        }
      }
      if (datos.mejorasCartas && typeof datos.mejorasCartas === 'object') {
        for (const [cId, niv] of Object.entries(datos.mejorasCartas)) {
          if (Juego.mapa.obtenerCartaPorId(cId) && Number.isInteger(niv) && niv > 0) {
            Juego.estado.mejorasCartas[cId] = niv;
          }
        }
      }
      if (Array.isArray(datos.mejorasPersonaje)) {
        Juego.estado.mejorasPersonaje = Array.from(
          new Set(datos.mejorasPersonaje.filter((id) => typeof id === 'string' && Juego.datos.MEJORAS_PERSONAJE && Boolean(Juego.datos.MEJORAS_PERSONAJE[id])))
        );
      }
      if (datos.duplicados && typeof datos.duplicados === 'object') {
        for (const [cId, cant] of Object.entries(datos.duplicados)) {
          if (Juego.mapa.obtenerCartaPorId(cId) && Number.isInteger(cant) && cant > 0) {
            Juego.estado.duplicados[cId] = cant;
          }
        }
      }
      if (datos.ingresosRepeticiones && typeof datos.ingresosRepeticiones === 'object') {
        for (const [k, cnt] of Object.entries(datos.ingresosRepeticiones)) {
          if (typeof k === 'string' && Number.isInteger(cnt) && cnt > 0) {
            Juego.estado.ingresosRepeticiones[k] = cnt;
          }
        }
      }
      if (Array.isArray(datos.misionesCompletadas)) {
        Juego.estado.misionesCompletadas = Array.from(new Set(datos.misionesCompletadas.filter((id) => typeof id === 'string')));
      }
      if (Array.isArray(datos.atajosPagados)) {
        Juego.estado.atajosPagados = Array.from(new Set(datos.atajosPagados.filter((id) => typeof id === 'string')));
      }
      if (Array.isArray(datos.tesorosCobrados)) {
        Juego.estado.tesorosCobrados = Array.from(new Set(datos.tesorosCobrados.filter((id) => typeof id === 'string')));
      }
    } catch (_err) {
      // Si los datos guardados están corruptos, se conserva el estado inicial
    }
  }

  function reiniciarProgreso() {
    try {
      localStorage.removeItem(Juego.config.STORAGE_KEY);
    } catch (_err) {
      // Ignorar errores de almacenamiento
    }
    Juego.estado.mapaActual = Juego.config.MAPA_INICIAL;
    Juego.mapa.cargarMapaActivo(Juego.estado.mapaActual);
    const mapaIni = Juego.mapa.obtenerMapaActual();
    Juego.estado.jugador = {
      x: mapaIni ? mapaIni.spawns.inicio.x : Juego.config.POSICION_INICIAL.x,
      y: mapaIni ? mapaIni.spawns.inicio.y : Juego.config.POSICION_INICIAL.y
    };
    Juego.estado.direccion = { dx: 0, dy: 1 };
    Juego.estado.zonasVisitadas = [Juego.estado.mapaActual];
    Juego.estado.secretosDescubiertos = [];
    Juego.estado.atajosDescubiertos = [];
    Juego.estado.sitiosDescubiertos = [];
    Juego.estado.puzzlesResueltos = [];
    Juego.estado.puzzlesProgreso = {};
    Juego.estado.banderasNpc = {};
    Juego.estado.marcadoresMinimapa = [];
    Juego.estado.diario = [];
    Juego.estado.mejorasExploracion = [];
    Juego.estado.atajosSitioDesbloqueados = [];
    Juego.estado.transicionEnCurso = false;
    Juego.estado.cartasObtenidas = [];
    Juego.estado.progresoCartas = Juego.nucleo.obtenerProgresoCartasInicial();
    Juego.estado.progresoJefes = Juego.nucleo.obtenerProgresoJefesInicial();
    Juego.estado.victoriasJefesRegistradas = [];
    Juego.estado.combateJefeActivo = null;
    Juego.estado.mazo = [];
    Juego.estado.mostrandoArmadoMazo = false;
    Juego.estado.itemsDesbloqueados = Juego.nucleo.obtenerItemsDesbloqueadosIniciales();
    Juego.estado.equipo = Juego.nucleo.obtenerEquipoInicial();
    Juego.estado.itemVestuarioSeleccionado = Juego.estado.equipo[Juego.estado.categoriaVestuario] || 'default_cuerpo';
    const ecoDef = Juego.balance.ECONOMIA || {};
    Juego.estado.bestiario = {};
    Juego.estado.monedas = ecoDef.MONEDAS_INICIALES != null ? ecoDef.MONEDAS_INICIALES : 40;
    Juego.estado.esencia = ecoDef.ESENCIA_INICIAL != null ? ecoDef.ESENCIA_INICIAL : 3;
    Juego.estado.reliquiasPoseidas = [];
    Juego.estado.reliquiasEquipadas = {};
    Juego.estado.mejorasCartas = {};
    Juego.estado.mejorasPersonaje = [];
    Juego.estado.duplicados = {};
    Juego.estado.ingresosRepeticiones = {};
    Juego.estado.misionesCompletadas = [];
    Juego.estado.atajosPagados = [];
    Juego.estado.tesorosCobrados = [];
    Juego.estado.reducirEfectos =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    Juego.estado.contadorCartasMapaPrevio = { mapaId: null, obtenidas: -1 };
    Juego.nucleo.aplicarModoReducirEfectos();
    Juego.mapa.actualizarCacheSpritesEquipo();
    if (typeof Juego.nucleo.limpiarEfectosMapa === 'function') Juego.nucleo.limpiarEfectosMapa();
    if (typeof Juego.nucleo.marcarMinimapaSucio === 'function') Juego.nucleo.marcarMinimapaSucio();
    if (typeof Juego.nucleo.sincronizarPosicionVisualPersonaje === 'function') {
      Juego.nucleo.sincronizarPosicionVisualPersonaje(Juego.estado.jugador.x, Juego.estado.jugador.y);
    }
    Juego.duelo.cerrarDuelo();
    if (Juego.duelo && typeof Juego.duelo.cerrarPreCombateJefe === 'function') Juego.duelo.cerrarPreCombateJefe();
    if (Juego.ui && typeof Juego.ui.cerrarModalTienda === 'function') Juego.ui.cerrarModalTienda();
    Juego.ui.ocultarNotificacion();
    Juego.ui.actualizarInventarioUI();
    Juego.ui.actualizarVestuarioUI();
    Juego.ui.actualizarMapaUI();
    if (typeof Juego.ui.actualizarDiarioUI === 'function') Juego.ui.actualizarDiarioUI();
    if (typeof Juego.ui.actualizarReliquiasUI === 'function') Juego.ui.actualizarReliquiasUI();
    if (Juego.economia && typeof Juego.economia.actualizarBarraEconomiaUI === 'function') {
      Juego.economia.actualizarBarraEconomiaUI(false);
    }
    Juego.mapa.renderizar();
  }


  Object.assign(Juego.nucleo, {
    guardarProgreso: guardarProgreso,
    cargarProgreso: cargarProgreso,
    reiniciarProgreso: reiniciarProgreso
  });
})();

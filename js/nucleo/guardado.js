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
        semilla: Juego.estado.semilla || (Juego.semilla ? Juego.semilla.actual() : null),
        versionDatos:
          Juego.config.REPARTO && Juego.config.REPARTO.VERSION_DATOS != null
            ? Juego.config.REPARTO.VERSION_DATOS
            : 1,
        versionDatosReparto: Juego.estado.versionDatosReparto,
        reparto: Juego.estado.reparto || null,
        hallazgosRecogidos: [...(Juego.estado.hallazgosRecogidos || [])],
        zonasMapaVisitadas: JSON.parse(JSON.stringify(Juego.estado.zonasMapaVisitadas || {})),
        puzlesInstancias: JSON.parse(JSON.stringify(Juego.estado.puzlesInstancias || {})),
        puzlesNotas: { ...(Juego.estado.puzlesNotas || {}) },
        fragmentosPistasDescubiertos: [...(Juego.estado.fragmentosPistasDescubiertos || [])],
        mercaderesConocidos: [...(Juego.estado.mercaderesConocidos || [])],
        historialDialogos: [...(Juego.estado.historialDialogos || [])],
        pistasVistas: [...(Juego.estado.pistasVistas || [])],
        entradasDiarioUsadas: [...(Juego.estado.entradasDiarioUsadas || [])],
        novedadesSecciones: { ...(Juego.estado.novedadesSecciones || {}) },
        preferenciasUI: JSON.parse(JSON.stringify(Juego.estado.preferenciasUI || {})),
        personajeBaseId: Juego.estado.personajeBaseId,
        cuerpo: Juego.estado.cuerpo || 'generico',
        avisoElegirPersonajeMostrado: Boolean(Juego.estado.avisoElegirPersonajeMostrado),
        mapasReveladosCartografo: [...(Juego.estado.mapasReveladosCartografo || [])],
        versionDatosMundo: Juego.estado.versionDatosMundo || 2,
        mundoGenerado: Juego.estado.mundoGenerado ? { ...Juego.estado.mundoGenerado } : null,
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
    const versionActual =
      Juego.config.REPARTO && Juego.config.REPARTO.VERSION_DATOS != null
        ? Juego.config.REPARTO.VERSION_DATOS
        : 1;
    Juego.estado.semilla = null;
    Juego.estado.versionDatosReparto = versionActual;
    Juego.estado.reparto = null;
    Juego.estado.hallazgosRecogidos = [];
    Juego.estado.zonasMapaVisitadas = {};
    Juego.estado.puzlesInstancias = {};
    Juego.estado.puzlesNotas = {};
    Juego.estado.fragmentosPistasDescubiertos = [];
    Juego.estado.mercaderesConocidos = [];
    Juego.estado.historialDialogos = [];
    Juego.estado.pistasVistas = [];
    Juego.estado.entradasDiarioUsadas = [];
    Juego.estado.novedadesSecciones = {};
    Juego.estado.personajeBaseId = null;
    Juego.estado.cuerpo = 'generico';
    Juego.estado.avisoElegirPersonajeMostrado = false;
    Juego.estado.mapasReveladosCartografo = [];
    Juego.estado.esPartidaNuevaSinPersonaje = true;
    Juego.estado.versionDatosMundo =
      Juego.config.MUNDO && Juego.config.MUNDO.VERSION_DATOS != null
        ? Juego.config.MUNDO.VERSION_DATOS
        : 2;
    Juego.estado.avisoVersionSemilla = '';
    Juego.estado.mundoGenerado = null;
    Juego.estado.preferenciasUI = {
      mostrarMinimapa: null,
      tiempoAtenuacionBarraMs: 4500,
      ayudasDescartadas: [],
      noMostrarAyudas: false,
      diarioCompacto: true
    };

    let datos = null;
    try {
      const crudo = localStorage.getItem(Juego.config.STORAGE_KEY);
      if (crudo) {
        const parsed = JSON.parse(crudo);
        if (parsed && typeof parsed === 'object') datos = parsed;
      }
    } catch (_errParse) {
      datos = null;
    }

    const semillaUrl = Juego.semilla && typeof Juego.semilla.leerDesdeUrl === 'function'
      ? Juego.semilla.leerDesdeUrl()
      : '';

    const forzarNuevaPorUrl = Boolean(semillaUrl && (!datos || datos.semilla !== semillaUrl));

    if (datos && !forzarNuevaPorUrl) {
      try {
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
      if (Array.isArray(datos.hallazgosRecogidos)) {
        Juego.estado.hallazgosRecogidos = Array.from(new Set(datos.hallazgosRecogidos.filter((id) => typeof id === 'string')));
      }
      if (datos.zonasMapaVisitadas && typeof datos.zonasMapaVisitadas === 'object') {
        for (const [mId, listaZ] of Object.entries(datos.zonasMapaVisitadas)) {
          if (typeof mId === 'string' && Array.isArray(listaZ)) {
            Juego.estado.zonasMapaVisitadas[mId] = Array.from(new Set(listaZ.filter((z) => typeof z === 'string')));
          }
        }
      }
      if (typeof datos.semilla === 'string' && datos.semilla.trim()) {
        Juego.estado.semilla = datos.semilla.trim();
      }
      if (Number.isInteger(datos.versionDatosReparto)) {
        Juego.estado.versionDatosReparto = datos.versionDatosReparto;
      } else if (Number.isInteger(datos.versionDatos)) {
        Juego.estado.versionDatosReparto = datos.versionDatos;
      } else {
        Juego.estado.versionDatosReparto = 0;
      }
      if (datos.reparto && typeof datos.reparto === 'object' && Array.isArray(datos.reparto.asignacionesCartas)) {
        Juego.estado.reparto = datos.reparto;
      }
      if (datos.puzlesInstancias && typeof datos.puzlesInstancias === 'object') {
        Juego.estado.puzlesInstancias = JSON.parse(JSON.stringify(datos.puzlesInstancias));
      }
      if (datos.puzlesNotas && typeof datos.puzlesNotas === 'object') {
        for (const [sId, nota] of Object.entries(datos.puzlesNotas)) {
          if (typeof sId === 'string' && typeof nota === 'string') {
            Juego.estado.puzlesNotas[sId] = nota.slice(0, 600);
          }
        }
      }
      if (Array.isArray(datos.fragmentosPistasDescubiertos)) {
        Juego.estado.fragmentosPistasDescubiertos = Array.from(
          new Set(datos.fragmentosPistasDescubiertos.filter((id) => typeof id === 'string'))
        );
      }
      if (Array.isArray(datos.mercaderesConocidos)) {
        Juego.estado.mercaderesConocidos = Array.from(
          new Set(datos.mercaderesConocidos.filter((id) => typeof id === 'string'))
        );
      }
      if (Array.isArray(datos.historialDialogos)) {
        Juego.estado.historialDialogos = datos.historialDialogos.filter(
          (h) => h && typeof h === 'object' && typeof h.id === 'string'
        );
      }
      if (Array.isArray(datos.pistasVistas)) {
        Juego.estado.pistasVistas = Array.from(
          new Set(datos.pistasVistas.filter((id) => typeof id === 'string'))
        );
      }
      if (Array.isArray(datos.entradasDiarioUsadas)) {
        Juego.estado.entradasDiarioUsadas = Array.from(
          new Set(datos.entradasDiarioUsadas.filter((id) => typeof id === 'string'))
        );
      }
      if (datos.novedadesSecciones && typeof datos.novedadesSecciones === 'object') {
        Juego.estado.novedadesSecciones = { ...datos.novedadesSecciones };
      }
      if (datos.preferenciasUI && typeof datos.preferenciasUI === 'object') {
        Juego.estado.preferenciasUI = {
          ...Juego.estado.preferenciasUI,
          ...datos.preferenciasUI
        };
      }
      if (Object.prototype.hasOwnProperty.call(datos, 'personajeBaseId')) {
        if (typeof datos.personajeBaseId === 'string' && datos.personajeBaseId) {
          const pj =
            Juego.datos && typeof Juego.datos.obtenerPersonajeBasePorId === 'function'
              ? Juego.datos.obtenerPersonajeBasePorId(datos.personajeBaseId)
              : null;
          Juego.estado.personajeBaseId = pj ? pj.id : 'generico';
          Juego.estado.cuerpo =
            typeof datos.cuerpo === 'string' && datos.cuerpo
              ? datos.cuerpo
              : pj
                ? pj.cuerpo
                : 'generico';
          Juego.estado.esPartidaNuevaSinPersonaje = false;
        } else {
          // Nueva partida que aún no confirmó personaje
          Juego.estado.personajeBaseId = null;
          Juego.estado.cuerpo = 'generico';
          Juego.estado.esPartidaNuevaSinPersonaje = true;
        }
      } else {
        // Partida antigua sin personaje base: asigna genérico y ofrece aviso único
        Juego.estado.personajeBaseId = 'generico';
        Juego.estado.cuerpo = 'generico';
        Juego.estado.esPartidaNuevaSinPersonaje = false;
      }
      Juego.estado.avisoElegirPersonajeMostrado = Boolean(datos.avisoElegirPersonajeMostrado);
      if (Array.isArray(datos.mapasReveladosCartografo)) {
        Juego.estado.mapasReveladosCartografo = Array.from(
          new Set(datos.mapasReveladosCartografo.filter((id) => typeof id === 'string'))
        );
      }
      if (datos.mundoGenerado && typeof datos.mundoGenerado === 'object') {
        Juego.estado.mundoGenerado = { ...datos.mundoGenerado };
      }
      if (Number.isInteger(datos.versionDatosMundo)) {
        Juego.estado.versionDatosMundo = datos.versionDatosMundo;
      }
      } catch (_err) {
        // Si los datos guardados están corruptos, se conserva el estado inicial
      }
    }

    // Fase 1: Resolver semilla, compatibilidad con partidas antiguas ("mundo clásico") o mundo sembrado completo
    if (Juego.semilla && typeof Juego.semilla.establecer === 'function') {
      const semillaFinal = forzarNuevaPorUrl
        ? Juego.semilla.establecer(semillaUrl)
        : Juego.semilla.establecer(Juego.estado.semilla || semillaUrl || Juego.semilla.generarAleatoria());
      Juego.estado.semilla = semillaFinal;

      const tieneProgresoPrevio =
        Boolean(datos && !forzarNuevaPorUrl) &&
        (Juego.estado.cartasObtenidas.length > 0 ||
          Juego.estado.zonasVisitadas.length > 1 ||
          Juego.estado.puzzlesResueltos.length > 0 ||
          Boolean(datos && datos.semilla && !datos.mundoGenerado));

      const esMundoClasico =
        Boolean(datos && !forzarNuevaPorUrl) &&
        (Juego.estado.mundoGenerado
          ? Boolean(Juego.estado.mundoGenerado.esMundoClasico)
          : tieneProgresoPrevio);

      const repartoValidoGuardado =
        !forzarNuevaPorUrl &&
        Juego.estado.reparto &&
        Juego.estado.versionDatosReparto === versionActual;

      let debeGuardar = false;
      if (Juego.mundo && typeof Juego.mundo.generarYAplicarMundo === 'function') {
        if (repartoValidoGuardado) {
          // Aplicar topología/disposición sin regenerar reparto ya persistido
          Juego.mundo.generarYAplicarMundo(semillaFinal, {
            esMundoClasico: esMundoClasico,
            versionDatos: Juego.estado.versionDatosMundo,
            opcionesReparto: {
              cartasRecogidas: Juego.estado.cartasObtenidas,
              puzzlesResueltos: Juego.estado.puzzlesResueltos,
              secretosDescubiertos: Juego.estado.secretosDescubiertos,
              tesorosCobrados: Juego.estado.tesorosCobrados,
              hallazgosRecogidos: Juego.estado.hallazgosRecogidos,
              repartoPrevio: Juego.estado.reparto
            }
          });
          // Conservar el reparto guardado exacto si es válido
          Juego.mapa.aplicarRepartoAlMundo(Juego.estado.reparto);
        } else {
          Juego.mundo.generarYAplicarMundo(semillaFinal, {
            esMundoClasico: esMundoClasico,
            versionDatos: esMundoClasico ? 1 : Juego.estado.versionDatosMundo,
            opcionesReparto: {
              cartasRecogidas: Juego.estado.cartasObtenidas,
              puzzlesResueltos: Juego.estado.puzzlesResueltos,
              secretosDescubiertos: Juego.estado.secretosDescubiertos,
              tesorosCobrados: Juego.estado.tesorosCobrados,
              hallazgosRecogidos: Juego.estado.hallazgosRecogidos,
              repartoPrevio: datos && datos.reparto ? datos.reparto : null
            }
          });
          Juego.estado.versionDatosReparto = versionActual;
          debeGuardar = true;
        }
      } else {
        const habiaPuzlesGuardados = Object.keys(Juego.estado.puzlesInstancias || {}).length > 0;
        if (Juego.puzles && typeof Juego.puzles.prepararInstanciasMundo === 'function') {
          const generadosNuevos = Juego.puzles.prepararInstanciasMundo(semillaFinal);
          if (generadosNuevos > 0 && !habiaPuzlesGuardados) debeGuardar = true;
        }
        if (!repartoValidoGuardado && Juego.mapa && typeof Juego.mapa.generarReparto === 'function') {
          Juego.estado.reparto = Juego.mapa.generarReparto(semillaFinal, {
            cartasRecogidas: Juego.estado.cartasObtenidas,
            puzzlesResueltos: Juego.estado.puzzlesResueltos,
            secretosDescubiertos: Juego.estado.secretosDescubiertos,
            tesorosCobrados: Juego.estado.tesorosCobrados,
            hallazgosRecogidos: Juego.estado.hallazgosRecogidos,
            repartoPrevio: datos && datos.reparto ? datos.reparto : null
          });
          Juego.estado.versionDatosReparto = versionActual;
          if (Juego.mapa && typeof Juego.mapa.aplicarRepartoAlMundo === 'function') {
            Juego.mapa.aplicarRepartoAlMundo(Juego.estado.reparto);
          }
          debeGuardar = true;
        } else if (Juego.estado.reparto && Juego.mapa && typeof Juego.mapa.aplicarRepartoAlMundo === 'function') {
          Juego.mapa.aplicarRepartoAlMundo(Juego.estado.reparto);
        }
      }
      if (debeGuardar) {
        guardarProgreso();
      }
    }
  }

  function reiniciarProgreso(semillaOpcional) {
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
    Juego.estado.hallazgosRecogidos = [];
    Juego.estado.zonasMapaVisitadas = {};
    Juego.estado.puzlesInstancias = {};
    Juego.estado.puzlesNotas = {};
    Juego.estado.fragmentosPistasDescubiertos = [];
    Juego.estado.mercaderesConocidos = [];
    Juego.estado.historialDialogos = [];
    Juego.estado.pistasVistas = [];
    Juego.estado.entradasDiarioUsadas = [];
    Juego.estado.novedadesSecciones = {};
    Juego.estado.personajeBaseId = null;
    Juego.estado.cuerpo = 'generico';
    Juego.estado.avisoElegirPersonajeMostrado = false;
    Juego.estado.mapasReveladosCartografo = [];
    Juego.estado.esPartidaNuevaSinPersonaje = true;
    Juego.estado.versionDatosMundo =
      Juego.config.MUNDO && Juego.config.MUNDO.VERSION_DATOS != null
        ? Juego.config.MUNDO.VERSION_DATOS
        : 2;
    Juego.estado.avisoVersionSemilla = '';
    Juego.estado.mundoGenerado = null;
    Juego.estado.preferenciasUI = {
      mostrarMinimapa: null,
      tiempoAtenuacionBarraMs: 4500,
      ayudasDescartadas: [],
      noMostrarAyudas: false,
      diarioCompacto: true
    };
    Juego.estado.versionDatosReparto =
      Juego.config.REPARTO && Juego.config.REPARTO.VERSION_DATOS != null
        ? Juego.config.REPARTO.VERSION_DATOS
        : 1;
    if (Juego.semilla && typeof Juego.semilla.establecer === 'function') {
      const parsed =
        typeof Juego.semilla.parsearCodigo === 'function'
          ? Juego.semilla.parsearCodigo(semillaOpcional || '')
          : { semillaLimpia: semillaOpcional || '', otraVersion: false, aviso: '' };
      const nuevaSemilla = Juego.semilla.establecer(parsed.semillaLimpia || Juego.semilla.generarAleatoria());
      Juego.estado.semilla = nuevaSemilla;
      Juego.estado.avisoVersionSemilla = parsed.otraVersion ? parsed.aviso : '';
      if (Juego.mundo && typeof Juego.mundo.generarYAplicarMundo === 'function') {
        Juego.mundo.generarYAplicarMundo(nuevaSemilla, { esMundoClasico: false });
      } else {
        if (Juego.puzles && typeof Juego.puzles.prepararInstanciasMundo === 'function') {
          Juego.puzles.prepararInstanciasMundo(nuevaSemilla);
        }
        if (Juego.mapa && typeof Juego.mapa.generarReparto === 'function') {
          Juego.estado.reparto = Juego.mapa.generarReparto(nuevaSemilla, {
            cartasRecogidas: [],
            puzzlesResueltos: [],
            secretosDescubiertos: [],
            tesorosCobrados: []
          });
          if (typeof Juego.mapa.aplicarRepartoAlMundo === 'function') {
            Juego.mapa.aplicarRepartoAlMundo(Juego.estado.reparto);
          }
        }
      }
      guardarProgreso();
    }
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
    if (Juego.ui && typeof Juego.ui.abrirSeleccionPersonaje === 'function') {
      Juego.ui.abrirSeleccionPersonaje({ permitirCancelar: false });
    }
  }


  Object.assign(Juego.nucleo, {
    guardarProgreso: guardarProgreso,
    cargarProgreso: cargarProgreso,
    reiniciarProgreso: reiniciarProgreso
  });
})();

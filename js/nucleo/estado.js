// === ESTADO GLOBAL Y MAZO DEL JUGADOR ===
(function () {
  'use strict';
  const Juego = window.Juego;

  function obtenerEquipoInicial() {
    return {
      cuerpo: 'default_cuerpo',
      cabeza: 'default_cabeza',
      torso: 'default_torso',
      arma: 'default_arma',
      capa: 'default_capa',
      accesorio: 'default_accesorio'
    };
  }

  function obtenerItemsDesbloqueadosIniciales() {
    return Juego.datos.ITEMS_DEFAULT.map((item) => item.id);
  }

  function obtenerProgresoCartasInicial() {
    return {};
  }

  function obtenerProgresoJefesInicial() {
    const mapa = {};
    for (const jefe of Juego.datos.JEFES) {
      mapa[jefe.id] = {
        nivelEscalado: jefe.nivelEscalado,
        derrotado: false
      };
    }
    return mapa;
  }

  const ESTADO = {
    mapaActual: Juego.config.MAPA_INICIAL,
    jugador: {
      x: Juego.config.POSICION_INICIAL.x,
      y: Juego.config.POSICION_INICIAL.y
    },
    direccion: { dx: 0, dy: 1 },
    zonasVisitadas: [Juego.config.MAPA_INICIAL],
    secretosDescubiertos: [],
    atajosDescubiertos: [],
    sitiosDescubiertos: [],
    puzzlesResueltos: [],
    puzzlesProgreso: {},
    banderasNpc: {},
    marcadoresMinimapa: [],
    diario: [],
    mejorasExploracion: [],
    atajosSitioDesbloqueados: [],
    transicionEnCurso: false,
    cartasObtenidas: [],
    progresoCartas: obtenerProgresoCartasInicial(),
    progresoJefes: obtenerProgresoJefesInicial(),
    victoriasJefesRegistradas: [],
    combateJefeActivo: null,
    mazo: [],
    mostrandoArmadoMazo: false,
    itemsDesbloqueados: obtenerItemsDesbloqueadosIniciales(),
    equipo: obtenerEquipoInicial(),
    bestiario: {},
    monedas:
      Juego.balance.ECONOMIA && Juego.balance.ECONOMIA.MONEDAS_INICIALES != null
        ? Juego.balance.ECONOMIA.MONEDAS_INICIALES
        : 40,
    esencia:
      Juego.balance.ECONOMIA && Juego.balance.ECONOMIA.ESENCIA_INICIAL != null
        ? Juego.balance.ECONOMIA.ESENCIA_INICIAL
        : 3,
    reliquiasPoseidas: [],
    reliquiasEquipadas: {},
    mejorasCartas: {},
    mejorasPersonaje: [],
    duplicados: {},
    ingresosRepeticiones: {},
    misionesCompletadas: [],
    atajosPagados: [],
    tesorosCobrados: [],
    semilla: null,
    versionDatosReparto:
      Juego.config.REPARTO && Juego.config.REPARTO.VERSION_DATOS != null
        ? Juego.config.REPARTO.VERSION_DATOS
        : 1,
    reparto: null,
    hallazgosRecogidos: [],
    zonasMapaVisitadas: {},
    puzlesInstancias: {},
    puzlesNotas: {},
    fragmentosPistasDescubiertos: [],
    mercaderesConocidos: [],
    historialDialogos: [],
    pistasVistas: [],
    entradasDiarioUsadas: [],
    novedadesSecciones: {},
    preferenciasUI: {
      mostrarMinimapa: null,
      tiempoAtenuacionBarraMs: 4500,
      ayudasDescartadas: [],
      noMostrarAyudas: false,
      diarioCompacto: true
    },
    pestanaActiva: 'inventario',
    categoriaVestuario: 'cuerpo',
    itemVestuarioSeleccionado: 'default_cuerpo',
    personajeBaseId: null,
    cuerpo: 'generico',
    avisoElegirPersonajeMostrado: false,
    mapasReveladosCartografo: [],
    esPartidaNuevaSinPersonaje: true,
    versionDatosMundo: 2,
    avisoVersionSemilla: '',
    mundoGenerado: null,
    reducirEfectos:
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    contadorCartasMapaPrevio: { mapaId: null, obtenidas: -1 },
    timerNotificacion: null,
    timerBannerMapa: null,
    timerCartaRecogida: null,
    timerAvisoItem: null
  };

  function estaEfectosReducidos() {
    return Boolean(ESTADO.reducirEfectos);
  }

  function aplicarModoReducirEfectos() {
    const red = estaEfectosReducidos();
    if (typeof document !== 'undefined' && document.body) {
      document.body.classList.toggle('reducir-efectos', red);
    }
    if (typeof document !== 'undefined') {
      const texto = red ? 'Efectos: Reducidos' : 'Efectos: Activos';
      const btn = document.getElementById('btn-reducir-efectos');
      const btnDuelo = document.getElementById('btn-reducir-efectos-duelo');
      if (btn) btn.textContent = texto;
      if (btnDuelo) btnDuelo.textContent = texto;
    }
  }

  function alternarReducirEfectos() {
    ESTADO.reducirEfectos = !ESTADO.reducirEfectos;
    aplicarModoReducirEfectos();
    if (ESTADO.reducirEfectos) {
      if (typeof Juego.nucleo.limpiarEfectosMapa === 'function') Juego.nucleo.limpiarEfectosMapa();
      if (typeof Juego.duelo.limpiarEfectosDueloFX === 'function') Juego.duelo.limpiarEfectosDueloFX();
    }
    Juego.nucleo.guardarProgreso();
  }


  function agregarCartaAMazo(cartaId) {
    if (!ESTADO.cartasObtenidas.includes(cartaId)) return false;
    if (ESTADO.mazo.includes(cartaId)) return false;
    if (ESTADO.mazo.length >= Juego.config.DUELO_CONFIG.TAMANO_MAZO) return false;

    ESTADO.mazo.push(cartaId);
    Juego.nucleo.guardarProgreso();
    Juego.ui.actualizarInventarioUI();
    return true;
  }

  function quitarCartaDeMazo(cartaId) {
    const indice = ESTADO.mazo.indexOf(cartaId);
    if (indice === -1) return false;

    ESTADO.mazo.splice(indice, 1);
    Juego.nucleo.guardarProgreso();
    Juego.ui.actualizarInventarioUI();
    return true;
  }


  Juego.estado = ESTADO;

  Object.assign(Juego.nucleo, {
    obtenerEquipoInicial: obtenerEquipoInicial,
    obtenerItemsDesbloqueadosIniciales: obtenerItemsDesbloqueadosIniciales,
    obtenerProgresoCartasInicial: obtenerProgresoCartasInicial,
    obtenerProgresoJefesInicial: obtenerProgresoJefesInicial,
    estaEfectosReducidos: estaEfectosReducidos,
    aplicarModoReducirEfectos: aplicarModoReducirEfectos,
    alternarReducirEfectos: alternarReducirEfectos,
    agregarCartaAMazo: agregarCartaAMazo,
    quitarCartaDeMazo: quitarCartaDeMazo
  });
})();

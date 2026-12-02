// === CONFIGURACION Y BALANCE ===
// Inicializa el espacio de nombres global window.Juego, los numeros de balance y la configuracion base.
(function () {
  'use strict';

  const balance = {
    TAMANO_MAZO: 3,
    ENERGIA_INICIAL: 3,
    ENERGIA_MAX: 5,
    ENERGIA_POR_TURNO: 2,
    ENERGIA_RECARGA: 2,
    ENERGIA_JEFE_INICIAL: 5,
    ENERGIA_JEFE_MAX: 6,
    ENERGIA_JEFE_POR_TURNO: 3,

    MULTIPLICADOR_DANO_CON_ESCUDO: 0.2,
    MULTIPLICADOR_DANO_VULNERABLE: 1.0,
    TURNO_ATAQUE_ESPECIAL_CADA: 2,
    MULTIPLICADOR_ATAQUE_ESPECIAL: 1.4,

    TOPE_ESCALADO_JEFE: 5,

    NIVEL_MAX_CARTA: 10,
    XP_BASE_POR_NIVEL: 50,
    XP_VICTORIA_JEFE: 60,
    CRECIMIENTO_ATAQUE_POR_NIVEL: 0.15,
    CRECIMIENTO_DEFENSA_POR_NIVEL: 0.12,
    CRECIMIENTO_VIDA_POR_NIVEL: 0.18,
    CRECIMIENTO_HABILIDAD_POR_NIVEL: 0.15,

    // --- Fases 2 y 4: Rasgos elementales, escudos, derrota, reliquias y economia ---
    REDUCCION_POR_ESCUDO_ACTIVO: 0.28,
    TOPE_REDUCCION_ESCUDOS: 0.80,
    MULTIPLICADOR_VULNERABLE_SIN_ESCUDOS: 1.35,
    MULTIPLICADOR_AFINIDAD_RASGO: 1.30,
    MULTIPLICADOR_VENTAJA_DUELO_NORMAL: 1.15,
    ESCALADO_POR_RESISTENCIA_ESCUDO: 2,
    BONO_COUNTER_COMPLETO_XP: 30,
    BONO_COUNTER_COMPLETO_MONEDAS: 25,
    DERROTAS_PARA_REVELAR_ELEMENTO: 2,
    RELIQUIAS: {
      RANURAS_POR_RAREZA: { comun: 1, rara: 2, epica: 3 }
    },
    ECONOMIA: {
      MONEDAS_INICIALES: 40,
      ESENCIA_INICIAL: 3,
      COSTO_CONSEJO_NIVEL_3: 20,
      RENDIMIENTOS_DECRECIENTES: [1.0, 0.75, 0.5, 0.35],
      MONEDAS_DUELO_BASE: 18,
      ESENCIA_DUELO_BASE: 1,
      MONEDAS_JEFE_BASE: 55,
      ESENCIA_JEFE_BASE: 4,
      VENTA_DUPLICADO_POR_RAREZA: { comun: 12, rara: 25, epica: 50 },
      COSTO_MEJORA_CARTA_MONEDAS_BASE: 20,
      COSTO_MEJORA_CARTA_ESENCIA_BASE: 1,
      TOPE_MEJORA_POR_NIVEL: 1,
      COSTO_ATAJO_BASE: 35
    }
  };

  const config = {
    MAPA_COLS: 20,
    MAPA_FILAS: 15,
    TILE_SIZE: 16,
    ANCHO_LOGICO: 320,
    ALTO_LOGICO: 240,
    ESCALA_MAXIMA: 3,
    STORAGE_KEY: 'mitocartas_progreso_v1',
    MAPA_INICIAL: 'hub_encrucijada',
    POSICION_INICIAL: { x: 14, y: 10 },
    TILE_CHARS: {
      '.': 0,
      ',': 1,
      '~': 2,
      '#': 3
    },
    TILES: {
      SUELO: 0,
      PASTO: 1,
      AGUA: 2,
      MURO: 3
    },
    TILE_INFO: {
      0: { nombre: 'Suelo', color: '#c4a876', solido: false },
      1: { nombre: 'Pasto', color: '#4d8c4a', solido: false },
      2: { nombre: 'Agua', color: '#2b6cb0', solido: true },
      3: { nombre: 'Muro', color: '#4a5568', solido: true }
    },
    COLORES: {
      personaje: '#e53e3e',
      personajeBorde: '#ffffff',
      carta: '#ecc94b',
      cartaBorde: '#744210'
    },
    CATEGORIAS_VESTUARIO: ['cuerpo', 'cabeza', 'torso', 'arma', 'capa', 'accesorio'],
    ETIQUETAS_CATEGORIA: {
      cuerpo: 'Cuerpo',
      cabeza: 'Cabeza',
      torso: 'Torso',
      arma: 'Arma',
      capa: 'Capa',
      accesorio: 'Accesorio'
    },
    ORDEN_CAPAS: ['capa', 'cuerpo', 'torso', 'cabeza', 'accesorio', 'arma'],
    DUELO_CONFIG: {
      TAMANO_MAZO: balance.TAMANO_MAZO,
      ENERGIA_INICIAL: balance.ENERGIA_INICIAL,
      ENERGIA_MAX: balance.ENERGIA_MAX,
      ENERGIA_POR_TURNO: balance.ENERGIA_POR_TURNO,
      ENERGIA_RECARGA: balance.ENERGIA_RECARGA
    },
    COLORES_RAREZA: {
      comun: '#94a3b8',
      rara: '#3b82f6',
      epica: '#ecc94b'
    },
    // --- Configuracion de semilla y reparto disperso del mundo ---
    REPARTO: {
      VERSION_DATOS: 1,
      ESPACIADO_MIN_TILES: 3,
      MAX_CARTAS_POR_ZONA: 4,
      MAX_CARTAS_POR_SUBZONA: 2,
      MIN_ZONAS_CON_CARTAS_POR_MAPA: 3,
      PORCENTAJE_FORANEO: 0.15,
      MAX_FORANEAS_POR_MAPA: 2,
      ARRANQUE_SUAVE: {
        cartasEnHub: 2,
        cartasFacilesPrimerMapaCultura: 1
      },
      RADIO_DESTELLO_OCULTO: 3,
      RADIO_PISTA_CARTOGRAFO: 4,
      MAX_REINTENTOS: 50,
      MAX_TESOROS_POR_MAPA: 3,
      PROFUNDIDAD_POR_RAREZA: {
        comun: [1, 2],
        rara: [2, 3],
        epica: [2, 3]
      },
      PESOS_TIPO_POR_RAREZA: {
        comun: {
          a_la_vista: 42,
          excavacion: 18,
          oculto: 14,
          mirador: 10,
          cofre: 8,
          cueva_camara: 5,
          obsequio_npc: 3,
          viajero: 0,
          tras_puzzle: 0
        },
        rara: {
          oculto: 24,
          cueva_camara: 20,
          cofre: 18,
          tras_puzzle: 16,
          excavacion: 10,
          mirador: 6,
          obsequio_npc: 4,
          a_la_vista: 2,
          viajero: 0
        },
        epica: {
          cueva_camara: 26,
          oculto: 22,
          cofre: 20,
          mirador: 14,
          obsequio_npc: 10,
          excavacion: 6,
          tras_puzzle: 2,
          a_la_vista: 0,
          viajero: 0
        }
      }
    },
    // --- Configuracion de puzzles generativos, pistas y variedad ---
    PUZLES: {
      VERSION_DATOS: 1,
      COSTO_PISTA_NIVEL_3: 10,
      MAX_REPETICIONES_POR_MAPA: 2,
      NO_REPETIR_SEGUIDOS: true,
      TIEMPO_MAX_GENERACION_MS: 50,
      FRAGMENTOS_MIN: 2,
      FRAGMENTOS_MAX: 3
    },
    // --- Configuracion de pantalla completa, HUD, depuracion e informacion progresiva ---
    UI: {
      TECLA_DEBUG: 'F3',
      TECLA_MINIMAPA: 'm',
      TECLA_MENU: 'Escape',
      TIEMPO_ATENUACION_BARRA_MS: 4500,
      TIEMPO_ATENUACION_NOMBRE_MAPA_MS: 3200,
      MAX_LINEAS_DIALOGO: 3,
      MAX_NOTIFICACIONES_VISIBLES: 2,
      ANCHO_PANTALLA_PEQUENA: 760
    },
    // --- Configuracion de atmosfera dinamica (nubes y niebla pixel art) ---
    ATMOSFERA: {
      ACTIVA: true,
      VIENTO_DEFECTO: { x: 7, y: 2.5 },
      MAX_OPACIDAD_NIEBLA: 0.22,
      MAX_OPACIDAD_NUBES_ALTAS: 0.14
    },
    // --- Configuracion de topologia y disposicion interna sembrada (Prompt G) ---
    MUNDO: {
      VERSION_DATOS: 2,
      MAX_SALTOS_DESDE_CENTRO: 2,
      MAX_SALTOS_VECINO_OTRA_CULTURA: 2,
      MIN_DIVERSIDAD_PCT: {
        topologia: 85,
        disposicion: 80,
        cartas: 90,
        puzles: 85
      },
      TIEMPO_MAX_GENERACION_MS: 500,
      CASOS_LIMITE_SEMILLA: [
        '',
        '   ',
        '0',
        '-42',
        'abc',
        'ABC',
        '  con   espacios  ',
        '雪⚡🐉Ωñá',
        'x'.repeat(2500)
      ]
    },
    // --- Configuracion de personajes base y pasivas inmutables ---
    permitirCambiarPersonajeBase: false,
    PASIVAS: {
      RASTREADOR: {
        radioExtra: 2,
        topeRadioTotal: 6
      },
      ERUDITO: {
        nivelPrimerPaso: 2,
        topeNivelPrimerPaso: 2
      },
      MERCADER: {
        bonoMonedasPct: 12,
        topeBonoMonedasPct: 25,
        topeMultiplicadorMonedasGlobal: 1.45,
        descuentoPreciosPct: 10,
        topeDescuentoPreciosPct: 20
      },
      GUARDIAN: {
        efecto: 'escudo',
        valor: 2,
        duracion: 2,
        topeValor: 4,
        topeDuracion: 4
      },
      CURANDERO: {
        efecto: 'regeneracion',
        valor: 1,
        duracion: 99,
        topeValor: 3
      },
      CARTOGRAFO: {
        sitiosMarcadosAlEntrar: 1,
        topeSitiosMarcados: 2
      },
      AVENTURERO: {
        radioLuzExtra: 14,
        topeRadioLuzExtra: 24,
        factorDuracionPaso: 0.85,
        topeFactorDuracionPasoMin: 0.78
      },
      ESTRATEGIA: {
        bonoXpJefePct: 20,
        topeBonoXpTotalPct: 45
      }
    }
  };

  window.Juego = {
    balance: balance,
    config: config,
    datos: {},
    estado: null,
    nucleo: {},
    mapa: {},
    duelo: {},
    ui: {},
    semilla: {},
    puzles: {},
    pasivas: {}
  };
})();

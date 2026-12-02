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
    ui: {}
  };
})();

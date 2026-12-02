// === BANCO DE PUNTOS DE HALLAZGO: MEXICA ===
(function () {
  'use strict';
  const reg = window.Juego.datos.registrarHallazgosMapa;

  reg("mapa_mexica", [
    { id: "hall_mexica_01_puzzle", mapa: "mapa_mexica", posicion: { x: 22, y: 14 }, zona: "zm_lago", tipo: "tras_puzzle", profundidad: 3, requisitos: [], puzzleSlotId: "puzzle_mexica", sitioId: "sitio_mexica_monumento", cultura: "Mexica" },
    { id: "hall_mexica_02_npc", mapa: "mapa_mexica", posicion: { x: 5, y: 10 }, zona: "zm_tianquiz", tipo: "obsequio_npc", profundidad: 1, requisitos: [], npcId: "npc_mexica_guia", cultura: "Mexica" },
    { id: "hall_mexica_03_npc", mapa: "mapa_mexica", posicion: { x: 20, y: 13 }, zona: "zm_lago", tipo: "obsequio_npc", profundidad: 1, requisitos: [], npcId: "npc_mexica_erudito", cultura: "Mexica" },
    { id: "hall_mexica_04_viaj", mapa: "mapa_mexica", posicion: { x: 8, y: 13 }, zona: "zm_tianquiz", tipo: "viajero", profundidad: 2, requisitos: [], npcId: "npc_mexica_mercader", cultura: "Mexica" },
    { id: "hall_mexica_05_sit", mapa: "mapa_mexica", posicion: { x: 4, y: 4 }, zona: "zm_tianquiz", tipo: "a_la_vista", profundidad: 3, requisitos: [], sitioId: "sitio_mexica_vestigio_1", cultura: "Mexica" },
    { id: "hall_mexica_06_sit", mapa: "mapa_mexica", posicion: { x: 14, y: 13 }, zona: "zm_lago", tipo: "a_la_vista", profundidad: 2, requisitos: [], sitioId: "sitio_mexica_vestigio_2", cultura: "Mexica" },
    { id: "hall_mexica_07_sit", mapa: "mapa_mexica", posicion: { x: 17, y: 5 }, zona: "zm_lago", tipo: "cueva_camara", profundidad: 1, requisitos: [], sitioId: "sitio_mexica_cueva", cultura: "Mexica" },
    { id: "hall_mexica_08_sit", mapa: "mapa_mexica", posicion: { x: 31, y: 8 }, zona: "zm_recinto", tipo: "cueva_camara", profundidad: 1, requisitos: [], sitioId: "sitio_mexica_camara", cultura: "Mexica" },
    { id: "hall_mexica_09_sec", mapa: "mapa_mexica", posicion: { x: 29, y: 1 }, zona: "zm_recinto", tipo: "cofre", profundidad: 3, requisitos: [], cultura: "Mexica" },
    { id: "hall_mexica_10_a_l", mapa: "mapa_mexica", posicion: { x: 4, y: 13 }, zona: "zm_tianquiz", tipo: "a_la_vista", profundidad: 1, requisitos: [], cultura: "Mexica" },
    { id: "hall_mexica_11_ocu", mapa: "mapa_mexica", posicion: { x: 15, y: 22 }, zona: "zm_lago", tipo: "oculto", profundidad: 3, requisitos: [], cultura: "Mexica" },
    { id: "hall_mexica_12_exc", mapa: "mapa_mexica", posicion: { x: 34, y: 1 }, zona: "zm_recinto", tipo: "excavacion", profundidad: 3, requisitos: [], cultura: "Mexica" },
    { id: "hall_mexica_13_cof", mapa: "mapa_mexica", posicion: { x: 10, y: 2 }, zona: "zm_tianquiz", tipo: "cofre", profundidad: 2, requisitos: [], cultura: "Mexica" },
    { id: "hall_mexica_14_mir", mapa: "mapa_mexica", posicion: { x: 24, y: 1 }, zona: "zm_lago", tipo: "mirador", profundidad: 2, requisitos: [], cultura: "Mexica" },
    { id: "hall_mexica_15_a_l", mapa: "mapa_mexica", posicion: { x: 27, y: 9 }, zona: "zm_recinto", tipo: "a_la_vista", profundidad: 1, requisitos: [], cultura: "Mexica" },
    { id: "hall_mexica_16_ocu", mapa: "mapa_mexica", posicion: { x: 1, y: 1 }, zona: "zm_tianquiz", tipo: "oculto", profundidad: 3, requisitos: [], cultura: "Mexica" },
    { id: "hall_mexica_17_exc", mapa: "mapa_mexica", posicion: { x: 16, y: 1 }, zona: "zm_lago", tipo: "excavacion", profundidad: 1, requisitos: [], cultura: "Mexica" },
    { id: "hall_mexica_18_cof", mapa: "mapa_mexica", posicion: { x: 31, y: 3 }, zona: "zm_recinto", tipo: "cofre", profundidad: 3, requisitos: [], cultura: "Mexica" },
    { id: "hall_mexica_19_mir", mapa: "mapa_mexica", posicion: { x: 7, y: 1 }, zona: "zm_tianquiz", tipo: "mirador", profundidad: 2, requisitos: [], cultura: "Mexica" },
    { id: "hall_mexica_20_a_l", mapa: "mapa_mexica", posicion: { x: 19, y: 2 }, zona: "zm_lago", tipo: "a_la_vista", profundidad: 1, requisitos: [], cultura: "Mexica" },
    { id: "hall_mexica_21_ocu", mapa: "mapa_mexica", posicion: { x: 34, y: 5 }, zona: "zm_recinto", tipo: "oculto", profundidad: 3, requisitos: [], cultura: "Mexica" },
    { id: "hall_mexica_22_exc", mapa: "mapa_mexica", posicion: { x: 11, y: 5 }, zona: "zm_tianquiz", tipo: "excavacion", profundidad: 2, requisitos: [], cultura: "Mexica" },
    { id: "hall_mexica_23_cof", mapa: "mapa_mexica", posicion: { x: 13, y: 3 }, zona: "zm_lago", tipo: "cofre", profundidad: 2, requisitos: [], cultura: "Mexica" },
    { id: "hall_mexica_24_mir", mapa: "mapa_mexica", posicion: { x: 26, y: 3 }, zona: "zm_recinto", tipo: "mirador", profundidad: 2, requisitos: [], cultura: "Mexica" },
    { id: "hall_mexica_25_a_l", mapa: "mapa_mexica", posicion: { x: 2, y: 15 }, zona: "zm_tianquiz", tipo: "a_la_vista", profundidad: 1, requisitos: [], cultura: "Mexica" },
    { id: "hall_mexica_26_ocu", mapa: "mapa_mexica", posicion: { x: 19, y: 22 }, zona: "zm_lago", tipo: "oculto", profundidad: 3, requisitos: [], cultura: "Mexica" },
    { id: "hall_mexica_27_exc", mapa: "mapa_mexica", posicion: { x: 34, y: 10 }, zona: "zm_recinto", tipo: "excavacion", profundidad: 1, requisitos: [], cultura: "Mexica" },
    { id: "hall_mexica_28_cof", mapa: "mapa_mexica", posicion: { x: 7, y: 5 }, zona: "zm_tianquiz", tipo: "cofre", profundidad: 2, requisitos: [], cultura: "Mexica" },
    { id: "hall_mexica_29_mir", mapa: "mapa_mexica", posicion: { x: 22, y: 3 }, zona: "zm_lago", tipo: "mirador", profundidad: 1, requisitos: [], cultura: "Mexica" },
    { id: "hall_mexica_30_a_l", mapa: "mapa_mexica", posicion: { x: 25, y: 11 }, zona: "zm_recinto", tipo: "a_la_vista", profundidad: 1, requisitos: [], cultura: "Mexica" },
    { id: "hall_mexica_31_ocu", mapa: "mapa_mexica", posicion: { x: 1, y: 22 }, zona: "zm_tianquiz", tipo: "oculto", profundidad: 1, requisitos: [], cultura: "Mexica" },
    { id: "hall_mexica_32_exc", mapa: "mapa_mexica", posicion: { x: 14, y: 6 }, zona: "zm_lago", tipo: "excavacion", profundidad: 1, requisitos: [], cultura: "Mexica" },
    { id: "hall_mexica_33_cof", mapa: "mapa_mexica", posicion: { x: 31, y: 12 }, zona: "zm_recinto", tipo: "cofre", profundidad: 1, requisitos: [], cultura: "Mexica" },
    { id: "hall_mexica_34_mir", mapa: "mapa_mexica", posicion: { x: 1, y: 5 }, zona: "zm_tianquiz", tipo: "mirador", profundidad: 3, requisitos: [], cultura: "Mexica" },
    { id: "hall_mexica_35_a_l", mapa: "mapa_mexica", posicion: { x: 20, y: 6 }, zona: "zm_lago", tipo: "a_la_vista", profundidad: 1, requisitos: [], cultura: "Mexica" },
    { id: "hall_mexica_36_ocu", mapa: "mapa_mexica", posicion: { x: 28, y: 18 }, zona: "zm_recinto", tipo: "oculto", profundidad: 3, requisitos: [{"tipo":"puerta","id":"pta_mexica_jefe"}], cultura: "Mexica" },
    { id: "hall_mexica_37_exc", mapa: "mapa_mexica", posicion: { x: 8, y: 8 }, zona: "zm_tianquiz", tipo: "excavacion", profundidad: 2, requisitos: [], cultura: "Mexica" },
    { id: "hall_mexica_38_cof", mapa: "mapa_mexica", posicion: { x: 22, y: 8 }, zona: "zm_lago", tipo: "cofre", profundidad: 1, requisitos: [], cultura: "Mexica" },
    { id: "hall_mexica_39_mir", mapa: "mapa_mexica", posicion: { x: 29, y: 5 }, zona: "zm_recinto", tipo: "mirador", profundidad: 2, requisitos: [], cultura: "Mexica" }
  ]);

  reg("subzona_cueva_mexica", [
    { id: "hall_cueva_mexica_01_cue", mapa: "subzona_cueva_mexica", posicion: { x: 6, y: 1 }, zona: "cueva", tipo: "cueva_camara", profundidad: 3, requisitos: [], cultura: "Mexica" },
    { id: "hall_cueva_mexica_02_cof", mapa: "subzona_cueva_mexica", posicion: { x: 15, y: 2 }, zona: "cueva", tipo: "cofre", profundidad: 3, requisitos: [], cultura: "Mexica" },
    { id: "hall_cueva_mexica_03_ocu", mapa: "subzona_cueva_mexica", posicion: { x: 1, y: 1 }, zona: "cueva", tipo: "oculto", profundidad: 3, requisitos: [], cultura: "Mexica" },
    { id: "hall_cueva_mexica_04_exc", mapa: "subzona_cueva_mexica", posicion: { x: 10, y: 2 }, zona: "cueva", tipo: "excavacion", profundidad: 3, requisitos: [], cultura: "Mexica" },
    { id: "hall_cueva_mexica_05_a_l", mapa: "subzona_cueva_mexica", posicion: { x: 8, y: 4 }, zona: "cueva", tipo: "a_la_vista", profundidad: 2, requisitos: [], cultura: "Mexica" },
    { id: "hall_cueva_mexica_06_cue", mapa: "subzona_cueva_mexica", posicion: { x: 1, y: 5 }, zona: "cueva", tipo: "cueva_camara", profundidad: 3, requisitos: [], cultura: "Mexica" },
    { id: "hall_cueva_mexica_07_cof", mapa: "subzona_cueva_mexica", posicion: { x: 10, y: 6 }, zona: "cueva", tipo: "cofre", profundidad: 2, requisitos: [], cultura: "Mexica" },
    { id: "hall_cueva_mexica_08_ocu", mapa: "subzona_cueva_mexica", posicion: { x: 4, y: 3 }, zona: "cueva", tipo: "oculto", profundidad: 3, requisitos: [], cultura: "Mexica" },
    { id: "hall_cueva_mexica_09_exc", mapa: "subzona_cueva_mexica", posicion: { x: 5, y: 6 }, zona: "cueva", tipo: "excavacion", profundidad: 3, requisitos: [], cultura: "Mexica" }
  ]);

  reg("subzona_camara_mexica", [
    { id: "hall_camara_mexica_01_sit", mapa: "subzona_camara_mexica", posicion: { x: 8, y: 1 }, zona: "camara", tipo: "cueva_camara", profundidad: 3, requisitos: [], sitioId: "sitio_mexica_camara_altar", cultura: "Mexica" },
    { id: "hall_camara_mexica_02_cue", mapa: "subzona_camara_mexica", posicion: { x: 1, y: 2 }, zona: "camara", tipo: "cueva_camara", profundidad: 3, requisitos: [], cultura: "Mexica" },
    { id: "hall_camara_mexica_03_cof", mapa: "subzona_camara_mexica", posicion: { x: 15, y: 2 }, zona: "camara", tipo: "cofre", profundidad: 3, requisitos: [], cultura: "Mexica" },
    { id: "hall_camara_mexica_04_ocu", mapa: "subzona_camara_mexica", posicion: { x: 6, y: 3 }, zona: "camara", tipo: "oculto", profundidad: 3, requisitos: [], cultura: "Mexica" },
    { id: "hall_camara_mexica_05_exc", mapa: "subzona_camara_mexica", posicion: { x: 4, y: 1 }, zona: "camara", tipo: "excavacion", profundidad: 3, requisitos: [], cultura: "Mexica" },
    { id: "hall_camara_mexica_06_a_l", mapa: "subzona_camara_mexica", posicion: { x: 3, y: 4 }, zona: "camara", tipo: "a_la_vista", profundidad: 1, requisitos: [], cultura: "Mexica" },
    { id: "hall_camara_mexica_07_cue", mapa: "subzona_camara_mexica", posicion: { x: 11, y: 3 }, zona: "camara", tipo: "cueva_camara", profundidad: 3, requisitos: [], cultura: "Mexica" },
    { id: "hall_camara_mexica_08_cof", mapa: "subzona_camara_mexica", posicion: { x: 10, y: 6 }, zona: "camara", tipo: "cofre", profundidad: 3, requisitos: [], cultura: "Mexica" },
    { id: "hall_camara_mexica_09_ocu", mapa: "subzona_camara_mexica", posicion: { x: 3, y: 9 }, zona: "camara", tipo: "oculto", profundidad: 3, requisitos: [], cultura: "Mexica" }
  ]);

  reg("mapa_mexica_volcan", [
    { id: "hall_mexica_volcan_01_viaj", mapa: "mapa_mexica_volcan", posicion: { x: 8, y: 10 }, zona: "zmv_ladera", tipo: "viajero", profundidad: 2, requisitos: [], npcId: "npc_mexica_viajero", cultura: "Mexica" },
    { id: "hall_mexica_volcan_02_sec", mapa: "mapa_mexica_volcan", posicion: { x: 29, y: 1 }, zona: "zmv_cumbre", tipo: "cofre", profundidad: 3, requisitos: [], cultura: "Mexica" },
    { id: "hall_mexica_volcan_03_a_l", mapa: "mapa_mexica_volcan", posicion: { x: 2, y: 2 }, zona: "zmv_ladera", tipo: "a_la_vista", profundidad: 1, requisitos: [], cultura: "Mexica" },
    { id: "hall_mexica_volcan_04_ocu", mapa: "mapa_mexica_volcan", posicion: { x: 15, y: 1 }, zona: "zmv_bosque", tipo: "oculto", profundidad: 2, requisitos: [], cultura: "Mexica" },
    { id: "hall_mexica_volcan_05_exc", mapa: "mapa_mexica_volcan", posicion: { x: 34, y: 1 }, zona: "zmv_cumbre", tipo: "excavacion", profundidad: 3, requisitos: [], cultura: "Mexica" },
    { id: "hall_mexica_volcan_06_cof", mapa: "mapa_mexica_volcan", posicion: { x: 10, y: 2 }, zona: "zmv_ladera", tipo: "cofre", profundidad: 2, requisitos: [], cultura: "Mexica" },
    { id: "hall_mexica_volcan_07_mir", mapa: "mapa_mexica_volcan", posicion: { x: 24, y: 1 }, zona: "zmv_bosque", tipo: "mirador", profundidad: 3, requisitos: [], cultura: "Mexica" },
    { id: "hall_mexica_volcan_08_a_l", mapa: "mapa_mexica_volcan", posicion: { x: 27, y: 8 }, zona: "zmv_cumbre", tipo: "a_la_vista", profundidad: 2, requisitos: [], cultura: "Mexica" },
    { id: "hall_mexica_volcan_09_ocu", mapa: "mapa_mexica_volcan", posicion: { x: 1, y: 22 }, zona: "zmv_ladera", tipo: "oculto", profundidad: 1, requisitos: [], cultura: "Mexica" },
    { id: "hall_mexica_volcan_10_exc", mapa: "mapa_mexica_volcan", posicion: { x: 17, y: 3 }, zona: "zmv_bosque", tipo: "excavacion", profundidad: 2, requisitos: [], cultura: "Mexica" },
    { id: "hall_mexica_volcan_11_cof", mapa: "mapa_mexica_volcan", posicion: { x: 31, y: 3 }, zona: "zmv_cumbre", tipo: "cofre", profundidad: 3, requisitos: [], cultura: "Mexica" },
    { id: "hall_mexica_volcan_12_mir", mapa: "mapa_mexica_volcan", posicion: { x: 7, y: 1 }, zona: "zmv_ladera", tipo: "mirador", profundidad: 2, requisitos: [], cultura: "Mexica" },
    { id: "hall_mexica_volcan_13_a_l", mapa: "mapa_mexica_volcan", posicion: { x: 12, y: 7 }, zona: "zmv_bosque", tipo: "a_la_vista", profundidad: 1, requisitos: [], cultura: "Mexica" },
    { id: "hall_mexica_volcan_14_ocu", mapa: "mapa_mexica_volcan", posicion: { x: 26, y: 3 }, zona: "zmv_cumbre", tipo: "oculto", profundidad: 3, requisitos: [], cultura: "Mexica" },
    { id: "hall_mexica_volcan_15_exc", mapa: "mapa_mexica_volcan", posicion: { x: 5, y: 4 }, zona: "zmv_ladera", tipo: "excavacion", profundidad: 1, requisitos: [], cultura: "Mexica" },
    { id: "hall_mexica_volcan_16_cof", mapa: "mapa_mexica_volcan", posicion: { x: 13, y: 3 }, zona: "zmv_bosque", tipo: "cofre", profundidad: 2, requisitos: [], cultura: "Mexica" },
    { id: "hall_mexica_volcan_17_mir", mapa: "mapa_mexica_volcan", posicion: { x: 34, y: 5 }, zona: "zmv_cumbre", tipo: "mirador", profundidad: 3, requisitos: [], cultura: "Mexica" },
    { id: "hall_mexica_volcan_18_a_l", mapa: "mapa_mexica_volcan", posicion: { x: 8, y: 5 }, zona: "zmv_ladera", tipo: "a_la_vista", profundidad: 1, requisitos: [], cultura: "Mexica" },
    { id: "hall_mexica_volcan_19_ocu", mapa: "mapa_mexica_volcan", posicion: { x: 15, y: 22 }, zona: "zmv_bosque", tipo: "oculto", profundidad: 2, requisitos: [], cultura: "Mexica" },
    { id: "hall_mexica_volcan_20_exc", mapa: "mapa_mexica_volcan", posicion: { x: 33, y: 8 }, zona: "zmv_cumbre", tipo: "excavacion", profundidad: 3, requisitos: [], cultura: "Mexica" },
    { id: "hall_mexica_volcan_21_cof", mapa: "mapa_mexica_volcan", posicion: { x: 2, y: 6 }, zona: "zmv_ladera", tipo: "cofre", profundidad: 1, requisitos: [], cultura: "Mexica" },
    { id: "hall_mexica_volcan_22_mir", mapa: "mapa_mexica_volcan", posicion: { x: 20, y: 1 }, zona: "zmv_bosque", tipo: "mirador", profundidad: 2, requisitos: [], cultura: "Mexica" },
    { id: "hall_mexica_volcan_23_a_l", mapa: "mapa_mexica_volcan", posicion: { x: 29, y: 10 }, zona: "zmv_cumbre", tipo: "a_la_vista", profundidad: 2, requisitos: [], cultura: "Mexica" },
    { id: "hall_mexica_volcan_24_ocu", mapa: "mapa_mexica_volcan", posicion: { x: 11, y: 18 }, zona: "zmv_ladera", tipo: "oculto", profundidad: 2, requisitos: [], cultura: "Mexica" },
    { id: "hall_mexica_volcan_25_exc", mapa: "mapa_mexica_volcan", posicion: { x: 19, y: 5 }, zona: "zmv_bosque", tipo: "excavacion", profundidad: 2, requisitos: [], cultura: "Mexica" },
    { id: "hall_mexica_volcan_26_cof", mapa: "mapa_mexica_volcan", posicion: { x: 25, y: 11 }, zona: "zmv_cumbre", tipo: "cofre", profundidad: 2, requisitos: [], cultura: "Mexica" },
    { id: "hall_mexica_volcan_27_mir", mapa: "mapa_mexica_volcan", posicion: { x: 6, y: 7 }, zona: "zmv_ladera", tipo: "mirador", profundidad: 1, requisitos: [], cultura: "Mexica" },
    { id: "hall_mexica_volcan_28_a_l", mapa: "mapa_mexica_volcan", posicion: { x: 13, y: 10 }, zona: "zmv_bosque", tipo: "a_la_vista", profundidad: 1, requisitos: [], cultura: "Mexica" },
    { id: "hall_mexica_volcan_29_ocu", mapa: "mapa_mexica_volcan", posicion: { x: 34, y: 16 }, zona: "zmv_cumbre", tipo: "oculto", profundidad: 3, requisitos: [], cultura: "Mexica" },
    { id: "hall_mexica_volcan_30_exc", mapa: "mapa_mexica_volcan", posicion: { x: 3, y: 9 }, zona: "zmv_ladera", tipo: "excavacion", profundidad: 1, requisitos: [], cultura: "Mexica" }
  ]);
})();

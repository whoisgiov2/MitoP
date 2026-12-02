// === BANCO DE PUNTOS DE HALLAZGO: INCA ===
(function () {
  'use strict';
  const reg = window.Juego.datos.registrarHallazgosMapa;

  reg("mapa_inca", [
    { id: "hall_inca_01_puzzle", mapa: "mapa_inca", posicion: { x: 22, y: 14 }, zona: "zi_valle", tipo: "tras_puzzle", profundidad: 3, requisitos: [], puzzleSlotId: "puzzle_inca", sitioId: "sitio_inca_monumento", cultura: "Inca" },
    { id: "hall_inca_02_npc", mapa: "mapa_inca", posicion: { x: 6, y: 10 }, zona: "zi_andenes", tipo: "obsequio_npc", profundidad: 1, requisitos: [], npcId: "npc_inca_guia", cultura: "Inca" },
    { id: "hall_inca_03_npc", mapa: "mapa_inca", posicion: { x: 20, y: 10 }, zona: "zi_valle", tipo: "obsequio_npc", profundidad: 1, requisitos: [], npcId: "npc_inca_erudito", cultura: "Inca" },
    { id: "hall_inca_04_npc", mapa: "mapa_inca", posicion: { x: 29, y: 10 }, zona: "zi_inti", tipo: "obsequio_npc", profundidad: 1, requisitos: [], npcId: "npc_inca_guardian", cultura: "Inca" },
    { id: "hall_inca_05_viaj", mapa: "mapa_inca", posicion: { x: 9, y: 14 }, zona: "zi_andenes", tipo: "viajero", profundidad: 2, requisitos: [], npcId: "npc_inca_mercader", cultura: "Inca" },
    { id: "hall_inca_06_sit", mapa: "mapa_inca", posicion: { x: 4, y: 4 }, zona: "zi_andenes", tipo: "a_la_vista", profundidad: 1, requisitos: [], sitioId: "sitio_inca_vestigio_1", cultura: "Inca" },
    { id: "hall_inca_07_sit", mapa: "mapa_inca", posicion: { x: 14, y: 13 }, zona: "zi_valle", tipo: "a_la_vista", profundidad: 2, requisitos: [], sitioId: "sitio_inca_vestigio_2", cultura: "Inca" },
    { id: "hall_inca_08_sit", mapa: "mapa_inca", posicion: { x: 17, y: 5 }, zona: "zi_valle", tipo: "cueva_camara", profundidad: 1, requisitos: [], sitioId: "sitio_inca_cueva", cultura: "Inca" },
    { id: "hall_inca_09_sit", mapa: "mapa_inca", posicion: { x: 31, y: 8 }, zona: "zi_inti", tipo: "cueva_camara", profundidad: 1, requisitos: [], sitioId: "sitio_inca_camara", cultura: "Inca" },
    { id: "hall_inca_10_sec", mapa: "mapa_inca", posicion: { x: 29, y: 1 }, zona: "zi_inti", tipo: "cofre", profundidad: 3, requisitos: [], cultura: "Inca" },
    { id: "hall_inca_11_a_l", mapa: "mapa_inca", posicion: { x: 2, y: 6 }, zona: "zi_andenes", tipo: "a_la_vista", profundidad: 1, requisitos: [], cultura: "Inca" },
    { id: "hall_inca_12_ocu", mapa: "mapa_inca", posicion: { x: 16, y: 22 }, zona: "zi_valle", tipo: "oculto", profundidad: 3, requisitos: [], cultura: "Inca" },
    { id: "hall_inca_13_exc", mapa: "mapa_inca", posicion: { x: 34, y: 1 }, zona: "zi_inti", tipo: "excavacion", profundidad: 3, requisitos: [], cultura: "Inca" },
    { id: "hall_inca_14_cof", mapa: "mapa_inca", posicion: { x: 10, y: 2 }, zona: "zi_andenes", tipo: "cofre", profundidad: 2, requisitos: [], cultura: "Inca" },
    { id: "hall_inca_15_mir", mapa: "mapa_inca", posicion: { x: 24, y: 1 }, zona: "zi_valle", tipo: "mirador", profundidad: 2, requisitos: [], cultura: "Inca" },
    { id: "hall_inca_16_a_l", mapa: "mapa_inca", posicion: { x: 28, y: 7 }, zona: "zi_inti", tipo: "a_la_vista", profundidad: 1, requisitos: [], cultura: "Inca" },
    { id: "hall_inca_17_ocu", mapa: "mapa_inca", posicion: { x: 1, y: 1 }, zona: "zi_andenes", tipo: "oculto", profundidad: 2, requisitos: [], cultura: "Inca" },
    { id: "hall_inca_18_exc", mapa: "mapa_inca", posicion: { x: 16, y: 1 }, zona: "zi_valle", tipo: "excavacion", profundidad: 2, requisitos: [], cultura: "Inca" },
    { id: "hall_inca_19_cof", mapa: "mapa_inca", posicion: { x: 31, y: 3 }, zona: "zi_inti", tipo: "cofre", profundidad: 2, requisitos: [], cultura: "Inca" },
    { id: "hall_inca_20_mir", mapa: "mapa_inca", posicion: { x: 7, y: 1 }, zona: "zi_andenes", tipo: "mirador", profundidad: 2, requisitos: [], cultura: "Inca" },
    { id: "hall_inca_21_a_l", mapa: "mapa_inca", posicion: { x: 19, y: 3 }, zona: "zi_valle", tipo: "a_la_vista", profundidad: 1, requisitos: [], cultura: "Inca" },
    { id: "hall_inca_22_ocu", mapa: "mapa_inca", posicion: { x: 34, y: 5 }, zona: "zi_inti", tipo: "oculto", profundidad: 3, requisitos: [], cultura: "Inca" },
    { id: "hall_inca_23_exc", mapa: "mapa_inca", posicion: { x: 11, y: 5 }, zona: "zi_andenes", tipo: "excavacion", profundidad: 2, requisitos: [], cultura: "Inca" },
    { id: "hall_inca_24_cof", mapa: "mapa_inca", posicion: { x: 13, y: 3 }, zona: "zi_valle", tipo: "cofre", profundidad: 2, requisitos: [], cultura: "Inca" },
    { id: "hall_inca_25_mir", mapa: "mapa_inca", posicion: { x: 26, y: 3 }, zona: "zi_inti", tipo: "mirador", profundidad: 2, requisitos: [], cultura: "Inca" },
    { id: "hall_inca_26_a_l", mapa: "mapa_inca", posicion: { x: 6, y: 6 }, zona: "zi_andenes", tipo: "a_la_vista", profundidad: 1, requisitos: [], cultura: "Inca" },
    { id: "hall_inca_27_ocu", mapa: "mapa_inca", posicion: { x: 20, y: 22 }, zona: "zi_valle", tipo: "oculto", profundidad: 3, requisitos: [], cultura: "Inca" },
    { id: "hall_inca_28_exc", mapa: "mapa_inca", posicion: { x: 34, y: 10 }, zona: "zi_inti", tipo: "excavacion", profundidad: 1, requisitos: [], cultura: "Inca" },
    { id: "hall_inca_29_cof", mapa: "mapa_inca", posicion: { x: 9, y: 9 }, zona: "zi_andenes", tipo: "cofre", profundidad: 1, requisitos: [], cultura: "Inca" },
    { id: "hall_inca_30_mir", mapa: "mapa_inca", posicion: { x: 23, y: 4 }, zona: "zi_valle", tipo: "mirador", profundidad: 2, requisitos: [], cultura: "Inca" },
    { id: "hall_inca_31_a_l", mapa: "mapa_inca", posicion: { x: 26, y: 10 }, zona: "zi_inti", tipo: "a_la_vista", profundidad: 1, requisitos: [], cultura: "Inca" },
    { id: "hall_inca_32_ocu", mapa: "mapa_inca", posicion: { x: 1, y: 22 }, zona: "zi_andenes", tipo: "oculto", profundidad: 1, requisitos: [], cultura: "Inca" },
    { id: "hall_inca_33_exc", mapa: "mapa_inca", posicion: { x: 14, y: 6 }, zona: "zi_valle", tipo: "excavacion", profundidad: 1, requisitos: [], cultura: "Inca" },
    { id: "hall_inca_34_cof", mapa: "mapa_inca", posicion: { x: 31, y: 12 }, zona: "zi_inti", tipo: "cofre", profundidad: 1, requisitos: [], cultura: "Inca" },
    { id: "hall_inca_35_mir", mapa: "mapa_inca", posicion: { x: 8, y: 4 }, zona: "zi_andenes", tipo: "mirador", profundidad: 2, requisitos: [], cultura: "Inca" },
    { id: "hall_inca_36_a_l", mapa: "mapa_inca", posicion: { x: 20, y: 6 }, zona: "zi_valle", tipo: "a_la_vista", profundidad: 1, requisitos: [], cultura: "Inca" }
  ]);

  reg("subzona_cueva_inca", [
    { id: "hall_cueva_inca_01_cue", mapa: "subzona_cueva_inca", posicion: { x: 6, y: 1 }, zona: "cueva", tipo: "cueva_camara", profundidad: 3, requisitos: [], cultura: "Inca" },
    { id: "hall_cueva_inca_02_cof", mapa: "subzona_cueva_inca", posicion: { x: 15, y: 2 }, zona: "cueva", tipo: "cofre", profundidad: 3, requisitos: [], cultura: "Inca" },
    { id: "hall_cueva_inca_03_ocu", mapa: "subzona_cueva_inca", posicion: { x: 1, y: 1 }, zona: "cueva", tipo: "oculto", profundidad: 3, requisitos: [], cultura: "Inca" },
    { id: "hall_cueva_inca_04_exc", mapa: "subzona_cueva_inca", posicion: { x: 10, y: 2 }, zona: "cueva", tipo: "excavacion", profundidad: 3, requisitos: [], cultura: "Inca" },
    { id: "hall_cueva_inca_05_a_l", mapa: "subzona_cueva_inca", posicion: { x: 8, y: 4 }, zona: "cueva", tipo: "a_la_vista", profundidad: 2, requisitos: [], cultura: "Inca" },
    { id: "hall_cueva_inca_06_cue", mapa: "subzona_cueva_inca", posicion: { x: 1, y: 5 }, zona: "cueva", tipo: "cueva_camara", profundidad: 3, requisitos: [], cultura: "Inca" },
    { id: "hall_cueva_inca_07_cof", mapa: "subzona_cueva_inca", posicion: { x: 10, y: 6 }, zona: "cueva", tipo: "cofre", profundidad: 2, requisitos: [], cultura: "Inca" },
    { id: "hall_cueva_inca_08_ocu", mapa: "subzona_cueva_inca", posicion: { x: 4, y: 3 }, zona: "cueva", tipo: "oculto", profundidad: 3, requisitos: [], cultura: "Inca" },
    { id: "hall_cueva_inca_09_exc", mapa: "subzona_cueva_inca", posicion: { x: 5, y: 6 }, zona: "cueva", tipo: "excavacion", profundidad: 3, requisitos: [], cultura: "Inca" }
  ]);

  reg("subzona_camara_inca", [
    { id: "hall_camara_inca_01_sit", mapa: "subzona_camara_inca", posicion: { x: 8, y: 1 }, zona: "camara", tipo: "cueva_camara", profundidad: 3, requisitos: [], sitioId: "sitio_inca_camara_altar", cultura: "Inca" },
    { id: "hall_camara_inca_02_cue", mapa: "subzona_camara_inca", posicion: { x: 1, y: 2 }, zona: "camara", tipo: "cueva_camara", profundidad: 3, requisitos: [], cultura: "Inca" },
    { id: "hall_camara_inca_03_cof", mapa: "subzona_camara_inca", posicion: { x: 15, y: 2 }, zona: "camara", tipo: "cofre", profundidad: 3, requisitos: [], cultura: "Inca" },
    { id: "hall_camara_inca_04_ocu", mapa: "subzona_camara_inca", posicion: { x: 6, y: 3 }, zona: "camara", tipo: "oculto", profundidad: 3, requisitos: [], cultura: "Inca" },
    { id: "hall_camara_inca_05_exc", mapa: "subzona_camara_inca", posicion: { x: 4, y: 1 }, zona: "camara", tipo: "excavacion", profundidad: 3, requisitos: [], cultura: "Inca" },
    { id: "hall_camara_inca_06_a_l", mapa: "subzona_camara_inca", posicion: { x: 3, y: 4 }, zona: "camara", tipo: "a_la_vista", profundidad: 1, requisitos: [], cultura: "Inca" },
    { id: "hall_camara_inca_07_cue", mapa: "subzona_camara_inca", posicion: { x: 11, y: 3 }, zona: "camara", tipo: "cueva_camara", profundidad: 3, requisitos: [], cultura: "Inca" },
    { id: "hall_camara_inca_08_cof", mapa: "subzona_camara_inca", posicion: { x: 10, y: 6 }, zona: "camara", tipo: "cofre", profundidad: 3, requisitos: [], cultura: "Inca" },
    { id: "hall_camara_inca_09_ocu", mapa: "subzona_camara_inca", posicion: { x: 3, y: 9 }, zona: "camara", tipo: "oculto", profundidad: 3, requisitos: [], cultura: "Inca" }
  ]);
})();

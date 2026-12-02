// === BANCO DE PUNTOS DE HALLAZGO: CHINA ===
(function () {
  'use strict';
  const reg = window.Juego.datos.registrarHallazgosMapa;

  reg("mapa_china", [
    { id: "hall_china_01_puzzle", mapa: "mapa_china", posicion: { x: 17, y: 13 }, zona: "zch_kunlun", tipo: "tras_puzzle", profundidad: 3, requisitos: [], puzzleSlotId: "puzzle_kunlun_piedras", sitioId: "sitio_monumento_china", cultura: "China" },
    { id: "hall_china_02_npc", mapa: "mapa_china", posicion: { x: 6, y: 12 }, zona: "zch_calzada", tipo: "obsequio_npc", profundidad: 1, requisitos: [], npcId: "npc_china_guia", cultura: "China" },
    { id: "hall_china_03_npc", mapa: "mapa_china", posicion: { x: 14, y: 11 }, zona: "zch_kunlun", tipo: "obsequio_npc", profundidad: 1, requisitos: [], npcId: "npc_china_erudito", cultura: "China" },
    { id: "hall_china_04_npc", mapa: "mapa_china", posicion: { x: 24, y: 14 }, zona: "zch_kunlun", tipo: "obsequio_npc", profundidad: 1, requisitos: [], npcId: "npc_china_cartografo", cultura: "China" },
    { id: "hall_china_05_viaj", mapa: "mapa_china", posicion: { x: 18, y: 11 }, zona: "zch_kunlun", tipo: "viajero", profundidad: 2, requisitos: [], npcId: "npc_china_viajero", cultura: "China" },
    { id: "hall_china_06_sit", mapa: "mapa_china", posicion: { x: 11, y: 6 }, zona: "zch_calzada", tipo: "a_la_vista", profundidad: 1, requisitos: [], sitioId: "sitio_vestigio_china_1", cultura: "China" },
    { id: "hall_china_07_sit", mapa: "mapa_china", posicion: { x: 25, y: 10 }, zona: "zch_muelle", tipo: "a_la_vista", profundidad: 1, requisitos: [], sitioId: "sitio_vestigio_china_2", cultura: "China" },
    { id: "hall_china_08_mir", mapa: "mapa_china", posicion: { x: 17, y: 2 }, zona: "zch_kunlun", tipo: "mirador", profundidad: 2, requisitos: [], sitioId: "sitio_mirador_china", cultura: "China" },
    { id: "hall_china_09_sit", mapa: "mapa_china", posicion: { x: 12, y: 1 }, zona: "zch_kunlun", tipo: "cueva_camara", profundidad: 1, requisitos: [], sitioId: "sitio_cueva_china", cultura: "China" },
    { id: "hall_china_10_sit", mapa: "mapa_china", posicion: { x: 22, y: 5 }, zona: "zch_kunlun", tipo: "cueva_camara", profundidad: 1, requisitos: [], sitioId: "sitio_camara_china", cultura: "China" },
    { id: "hall_china_11_sec", mapa: "mapa_china", posicion: { x: 2, y: 1 }, zona: "zch_calzada", tipo: "cofre", profundidad: 3, requisitos: [{"tipo":"secreto","id":"sec_muro_china"}], cultura: "China" },
    { id: "hall_china_12_sec", mapa: "mapa_china", posicion: { x: 28, y: 18 }, zona: "zch_muelle", tipo: "cofre", profundidad: 3, requisitos: [{"tipo":"puerta","id":"pta_china_mar"}], cultura: "China" },
    { id: "hall_china_13_a_l", mapa: "mapa_china", posicion: { x: 9, y: 2 }, zona: "zch_calzada", tipo: "a_la_vista", profundidad: 1, requisitos: [], cultura: "China" },
    { id: "hall_china_14_ocu", mapa: "mapa_china", posicion: { x: 21, y: 18 }, zona: "zch_kunlun", tipo: "oculto", profundidad: 3, requisitos: [{"tipo":"puerta","id":"pta_china_este"}], cultura: "China" },
    { id: "hall_china_15_exc", mapa: "mapa_china", posicion: { x: 29, y: 2 }, zona: "zch_muelle", tipo: "excavacion", profundidad: 3, requisitos: [{"tipo":"puerta","id":"pta_china_kunlun"}], cultura: "China" },
    { id: "hall_china_16_cof", mapa: "mapa_china", posicion: { x: 5, y: 3 }, zona: "zch_calzada", tipo: "cofre", profundidad: 3, requisitos: [{"tipo":"secreto","id":"sec_muro_china"}], cultura: "China" },
    { id: "hall_china_17_mir", mapa: "mapa_china", posicion: { x: 23, y: 1 }, zona: "zch_kunlun", tipo: "mirador", profundidad: 1, requisitos: [], cultura: "China" },
    { id: "hall_china_18_a_l", mapa: "mapa_china", posicion: { x: 26, y: 7 }, zona: "zch_muelle", tipo: "a_la_vista", profundidad: 1, requisitos: [], cultura: "China" },
    { id: "hall_china_19_ocu", mapa: "mapa_china", posicion: { x: 1, y: 5 }, zona: "zch_calzada", tipo: "oculto", profundidad: 3, requisitos: [{"tipo":"secreto","id":"sec_muro_china"}], cultura: "China" },
    { id: "hall_china_20_exc", mapa: "mapa_china", posicion: { x: 18, y: 5 }, zona: "zch_kunlun", tipo: "excavacion", profundidad: 1, requisitos: [], cultura: "China" },
    { id: "hall_china_21_cof", mapa: "mapa_china", posicion: { x: 32, y: 5 }, zona: "zch_muelle", tipo: "cofre", profundidad: 3, requisitos: [{"tipo":"puerta","id":"pta_china_kunlun"}], cultura: "China" },
    { id: "hall_china_22_mir", mapa: "mapa_china", posicion: { x: 8, y: 5 }, zona: "zch_calzada", tipo: "mirador", profundidad: 1, requisitos: [], cultura: "China" },
    { id: "hall_china_23_a_l", mapa: "mapa_china", posicion: { x: 14, y: 3 }, zona: "zch_kunlun", tipo: "a_la_vista", profundidad: 1, requisitos: [], cultura: "China" },
    { id: "hall_china_24_ocu", mapa: "mapa_china", posicion: { x: 32, y: 1 }, zona: "zch_muelle", tipo: "oculto", profundidad: 3, requisitos: [{"tipo":"puerta","id":"pta_china_kunlun"}], cultura: "China" },
    { id: "hall_china_25_exc", mapa: "mapa_china", posicion: { x: 7, y: 8 }, zona: "zch_calzada", tipo: "excavacion", profundidad: 1, requisitos: [], cultura: "China" },
    { id: "hall_china_26_cof", mapa: "mapa_china", posicion: { x: 15, y: 7 }, zona: "zch_kunlun", tipo: "cofre", profundidad: 1, requisitos: [], cultura: "China" },
    { id: "hall_china_27_mir", mapa: "mapa_china", posicion: { x: 26, y: 3 }, zona: "zch_muelle", tipo: "mirador", profundidad: 3, requisitos: [{"tipo":"puerta","id":"pta_china_kunlun"}], cultura: "China" },
    { id: "hall_china_28_a_l", mapa: "mapa_china", posicion: { x: 2, y: 8 }, zona: "zch_calzada", tipo: "a_la_vista", profundidad: 1, requisitos: [], cultura: "China" },
    { id: "hall_china_29_ocu", mapa: "mapa_china", posicion: { x: 19, y: 22 }, zona: "zch_kunlun", tipo: "oculto", profundidad: 2, requisitos: [], cultura: "China" },
    { id: "hall_china_30_exc", mapa: "mapa_china", posicion: { x: 28, y: 9 }, zona: "zch_muelle", tipo: "excavacion", profundidad: 1, requisitos: [], cultura: "China" },
    { id: "hall_china_31_cof", mapa: "mapa_china", posicion: { x: 4, y: 10 }, zona: "zch_calzada", tipo: "cofre", profundidad: 1, requisitos: [], cultura: "China" },
    { id: "hall_china_32_mir", mapa: "mapa_china", posicion: { x: 20, y: 3 }, zona: "zch_kunlun", tipo: "mirador", profundidad: 1, requisitos: [], cultura: "China" },
    { id: "hall_china_33_a_l", mapa: "mapa_china", posicion: { x: 31, y: 8 }, zona: "zch_muelle", tipo: "a_la_vista", profundidad: 1, requisitos: [], cultura: "China" },
    { id: "hall_china_34_ocu", mapa: "mapa_china", posicion: { x: 1, y: 22 }, zona: "zch_calzada", tipo: "oculto", profundidad: 2, requisitos: [], cultura: "China" },
    { id: "hall_china_35_exc", mapa: "mapa_china", posicion: { x: 21, y: 9 }, zona: "zch_kunlun", tipo: "excavacion", profundidad: 1, requisitos: [], cultura: "China" },
    { id: "hall_china_36_cof", mapa: "mapa_china", posicion: { x: 31, y: 12 }, zona: "zch_muelle", tipo: "cofre", profundidad: 1, requisitos: [], cultura: "China" }
  ]);

  reg("subzona_cueva_kunlun", [
    { id: "hall_cueva_kunlun_01_sit", mapa: "subzona_cueva_kunlun", posicion: { x: 4, y: 6 }, zona: "cueva", tipo: "cueva_camara", profundidad: 3, requisitos: [], sitioId: "sitio_vestigio_kunlun_int", cultura: "China" },
    { id: "hall_cueva_kunlun_02_cue", mapa: "subzona_cueva_kunlun", posicion: { x: 6, y: 1 }, zona: "cueva", tipo: "cueva_camara", profundidad: 3, requisitos: [], cultura: "China" },
    { id: "hall_cueva_kunlun_03_cof", mapa: "subzona_cueva_kunlun", posicion: { x: 15, y: 2 }, zona: "cueva", tipo: "cofre", profundidad: 3, requisitos: [], cultura: "China" },
    { id: "hall_cueva_kunlun_04_ocu", mapa: "subzona_cueva_kunlun", posicion: { x: 1, y: 1 }, zona: "cueva", tipo: "oculto", profundidad: 3, requisitos: [], cultura: "China" },
    { id: "hall_cueva_kunlun_05_exc", mapa: "subzona_cueva_kunlun", posicion: { x: 10, y: 2 }, zona: "cueva", tipo: "excavacion", profundidad: 3, requisitos: [], cultura: "China" },
    { id: "hall_cueva_kunlun_06_a_l", mapa: "subzona_cueva_kunlun", posicion: { x: 8, y: 4 }, zona: "cueva", tipo: "a_la_vista", profundidad: 2, requisitos: [], cultura: "China" },
    { id: "hall_cueva_kunlun_07_cue", mapa: "subzona_cueva_kunlun", posicion: { x: 1, y: 5 }, zona: "cueva", tipo: "cueva_camara", profundidad: 3, requisitos: [], cultura: "China" },
    { id: "hall_cueva_kunlun_08_cof", mapa: "subzona_cueva_kunlun", posicion: { x: 3, y: 3 }, zona: "cueva", tipo: "cofre", profundidad: 3, requisitos: [], cultura: "China" },
    { id: "hall_cueva_kunlun_09_ocu", mapa: "subzona_cueva_kunlun", posicion: { x: 1, y: 11 }, zona: "cueva", tipo: "oculto", profundidad: 2, requisitos: [], cultura: "China" }
  ]);

  reg("subzona_camara_cristal", [
    { id: "hall_camara_cristal_01_puzzle", mapa: "subzona_camara_cristal", posicion: { x: 9, y: 4 }, zona: "camara", tipo: "tras_puzzle", profundidad: 3, requisitos: [], puzzleSlotId: "puzzle_camara_jade", sitioId: "sitio_altar_camara_china", cultura: "China" },
    { id: "hall_camara_cristal_02_sit", mapa: "subzona_camara_cristal", posicion: { x: 13, y: 3 }, zona: "camara", tipo: "cueva_camara", profundidad: 3, requisitos: [], sitioId: "sitio_china_tesoro_cristal", cultura: "China" },
    { id: "hall_camara_cristal_03_cue", mapa: "subzona_camara_cristal", posicion: { x: 6, y: 1 }, zona: "camara", tipo: "cueva_camara", profundidad: 3, requisitos: [], cultura: "China" },
    { id: "hall_camara_cristal_04_cof", mapa: "subzona_camara_cristal", posicion: { x: 5, y: 4 }, zona: "camara", tipo: "cofre", profundidad: 3, requisitos: [], cultura: "China" },
    { id: "hall_camara_cristal_05_ocu", mapa: "subzona_camara_cristal", posicion: { x: 1, y: 1 }, zona: "camara", tipo: "oculto", profundidad: 3, requisitos: [], cultura: "China" },
    { id: "hall_camara_cristal_06_exc", mapa: "subzona_camara_cristal", posicion: { x: 15, y: 1 }, zona: "camara", tipo: "excavacion", profundidad: 3, requisitos: [], cultura: "China" },
    { id: "hall_camara_cristal_07_a_l", mapa: "subzona_camara_cristal", posicion: { x: 9, y: 2 }, zona: "camara", tipo: "a_la_vista", profundidad: 1, requisitos: [], cultura: "China" },
    { id: "hall_camara_cristal_08_cue", mapa: "subzona_camara_cristal", posicion: { x: 1, y: 5 }, zona: "camara", tipo: "cueva_camara", profundidad: 3, requisitos: [], cultura: "China" },
    { id: "hall_camara_cristal_09_cof", mapa: "subzona_camara_cristal", posicion: { x: 15, y: 5 }, zona: "camara", tipo: "cofre", profundidad: 3, requisitos: [], cultura: "China" }
  ]);
})();

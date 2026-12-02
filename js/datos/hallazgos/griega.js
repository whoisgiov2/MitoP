// === BANCO DE PUNTOS DE HALLAZGO: GRIEGA ===
(function () {
  'use strict';
  const reg = window.Juego.datos.registrarHallazgosMapa;

  reg("mapa_griega", [
    { id: "hall_griega_01_puzzle", mapa: "mapa_griega", posicion: { x: 22, y: 14 }, zona: "zg_olivar", tipo: "tras_puzzle", profundidad: 3, requisitos: [], puzzleSlotId: "puzzle_griega", sitioId: "sitio_griega_monumento", cultura: "Griega" },
    { id: "hall_griega_02_npc", mapa: "mapa_griega", posicion: { x: 8, y: 10 }, zona: "zg_puerto", tipo: "obsequio_npc", profundidad: 1, requisitos: [], npcId: "npc_griega_guia", cultura: "Griega" },
    { id: "hall_griega_03_npc", mapa: "mapa_griega", posicion: { x: 20, y: 10 }, zona: "zg_olivar", tipo: "obsequio_npc", profundidad: 1, requisitos: [], npcId: "npc_griega_erudito", cultura: "Griega" },
    { id: "hall_griega_04_npc", mapa: "mapa_griega", posicion: { x: 4, y: 14 }, zona: "zg_puerto", tipo: "obsequio_npc", profundidad: 1, requisitos: [], npcId: "npc_griega_cartografo", cultura: "Griega" },
    { id: "hall_griega_05_sit", mapa: "mapa_griega", posicion: { x: 4, y: 4 }, zona: "zg_puerto", tipo: "a_la_vista", profundidad: 1, requisitos: [], sitioId: "sitio_griega_vestigio_1", cultura: "Griega" },
    { id: "hall_griega_06_sit", mapa: "mapa_griega", posicion: { x: 14, y: 13 }, zona: "zg_olivar", tipo: "a_la_vista", profundidad: 1, requisitos: [], sitioId: "sitio_griega_vestigio_2", cultura: "Griega" },
    { id: "hall_griega_07_sit", mapa: "mapa_griega", posicion: { x: 17, y: 5 }, zona: "zg_olivar", tipo: "cueva_camara", profundidad: 1, requisitos: [], sitioId: "sitio_griega_cueva", cultura: "Griega" },
    { id: "hall_griega_08_sit", mapa: "mapa_griega", posicion: { x: 31, y: 8 }, zona: "zg_acropolis", tipo: "cueva_camara", profundidad: 1, requisitos: [], sitioId: "sitio_griega_camara", cultura: "Griega" },
    { id: "hall_griega_09_sec", mapa: "mapa_griega", posicion: { x: 29, y: 1 }, zona: "zg_acropolis", tipo: "cofre", profundidad: 3, requisitos: [], cultura: "Griega" },
    { id: "hall_griega_10_a_l", mapa: "mapa_griega", posicion: { x: 2, y: 2 }, zona: "zg_puerto", tipo: "a_la_vista", profundidad: 1, requisitos: [], cultura: "Griega" },
    { id: "hall_griega_11_ocu", mapa: "mapa_griega", posicion: { x: 14, y: 1 }, zona: "zg_olivar", tipo: "oculto", profundidad: 2, requisitos: [], cultura: "Griega" },
    { id: "hall_griega_12_exc", mapa: "mapa_griega", posicion: { x: 34, y: 1 }, zona: "zg_acropolis", tipo: "excavacion", profundidad: 3, requisitos: [], cultura: "Griega" },
    { id: "hall_griega_13_cof", mapa: "mapa_griega", posicion: { x: 10, y: 2 }, zona: "zg_puerto", tipo: "cofre", profundidad: 2, requisitos: [], cultura: "Griega" },
    { id: "hall_griega_14_mir", mapa: "mapa_griega", posicion: { x: 24, y: 1 }, zona: "zg_olivar", tipo: "mirador", profundidad: 2, requisitos: [], cultura: "Griega" },
    { id: "hall_griega_15_a_l", mapa: "mapa_griega", posicion: { x: 28, y: 7 }, zona: "zg_acropolis", tipo: "a_la_vista", profundidad: 1, requisitos: [], cultura: "Griega" },
    { id: "hall_griega_16_ocu", mapa: "mapa_griega", posicion: { x: 1, y: 22 }, zona: "zg_puerto", tipo: "oculto", profundidad: 1, requisitos: [], cultura: "Griega" },
    { id: "hall_griega_17_exc", mapa: "mapa_griega", posicion: { x: 12, y: 4 }, zona: "zg_olivar", tipo: "excavacion", profundidad: 2, requisitos: [], cultura: "Griega" },
    { id: "hall_griega_18_cof", mapa: "mapa_griega", posicion: { x: 31, y: 3 }, zona: "zg_acropolis", tipo: "cofre", profundidad: 2, requisitos: [], cultura: "Griega" },
    { id: "hall_griega_19_mir", mapa: "mapa_griega", posicion: { x: 7, y: 1 }, zona: "zg_puerto", tipo: "mirador", profundidad: 1, requisitos: [], cultura: "Griega" },
    { id: "hall_griega_20_a_l", mapa: "mapa_griega", posicion: { x: 18, y: 2 }, zona: "zg_olivar", tipo: "a_la_vista", profundidad: 1, requisitos: [], cultura: "Griega" },
    { id: "hall_griega_21_ocu", mapa: "mapa_griega", posicion: { x: 28, y: 18 }, zona: "zg_acropolis", tipo: "oculto", profundidad: 3, requisitos: [{"tipo":"puerta","id":"pta_griega_egipto"}], cultura: "Griega" },
    { id: "hall_griega_22_exc", mapa: "mapa_griega", posicion: { x: 6, y: 6 }, zona: "zg_puerto", tipo: "excavacion", profundidad: 1, requisitos: [], cultura: "Griega" },
    { id: "hall_griega_23_cof", mapa: "mapa_griega", posicion: { x: 20, y: 6 }, zona: "zg_olivar", tipo: "cofre", profundidad: 1, requisitos: [], cultura: "Griega" },
    { id: "hall_griega_24_mir", mapa: "mapa_griega", posicion: { x: 26, y: 3 }, zona: "zg_acropolis", tipo: "mirador", profundidad: 2, requisitos: [], cultura: "Griega" },
    { id: "hall_griega_25_a_l", mapa: "mapa_griega", posicion: { x: 8, y: 4 }, zona: "zg_puerto", tipo: "a_la_vista", profundidad: 1, requisitos: [], cultura: "Griega" },
    { id: "hall_griega_26_ocu", mapa: "mapa_griega", posicion: { x: 14, y: 22 }, zona: "zg_olivar", tipo: "oculto", profundidad: 2, requisitos: [], cultura: "Griega" },
    { id: "hall_griega_27_exc", mapa: "mapa_griega", posicion: { x: 34, y: 10 }, zona: "zg_acropolis", tipo: "excavacion", profundidad: 1, requisitos: [], cultura: "Griega" },
    { id: "hall_griega_28_cof", mapa: "mapa_griega", posicion: { x: 2, y: 6 }, zona: "zg_puerto", tipo: "cofre", profundidad: 1, requisitos: [], cultura: "Griega" },
    { id: "hall_griega_29_mir", mapa: "mapa_griega", posicion: { x: 22, y: 3 }, zona: "zg_olivar", tipo: "mirador", profundidad: 2, requisitos: [], cultura: "Griega" },
    { id: "hall_griega_30_a_l", mapa: "mapa_griega", posicion: { x: 26, y: 10 }, zona: "zg_acropolis", tipo: "a_la_vista", profundidad: 1, requisitos: [], cultura: "Griega" },
    { id: "hall_griega_31_ocu", mapa: "mapa_griega", posicion: { x: 11, y: 18 }, zona: "zg_puerto", tipo: "oculto", profundidad: 2, requisitos: [], cultura: "Griega" },
    { id: "hall_griega_32_exc", mapa: "mapa_griega", posicion: { x: 14, y: 6 }, zona: "zg_olivar", tipo: "excavacion", profundidad: 1, requisitos: [], cultura: "Griega" },
    { id: "hall_griega_33_cof", mapa: "mapa_griega", posicion: { x: 33, y: 5 }, zona: "zg_acropolis", tipo: "cofre", profundidad: 2, requisitos: [], cultura: "Griega" },
    { id: "hall_griega_34_mir", mapa: "mapa_griega", posicion: { x: 10, y: 6 }, zona: "zg_puerto", tipo: "mirador", profundidad: 1, requisitos: [], cultura: "Griega" },
    { id: "hall_griega_35_a_l", mapa: "mapa_griega", posicion: { x: 23, y: 7 }, zona: "zg_olivar", tipo: "a_la_vista", profundidad: 1, requisitos: [], cultura: "Griega" },
    { id: "hall_griega_36_ocu", mapa: "mapa_griega", posicion: { x: 34, y: 18 }, zona: "zg_acropolis", tipo: "oculto", profundidad: 3, requisitos: [{"tipo":"puerta","id":"pta_griega_egipto"}], cultura: "Griega" },
    { id: "hall_griega_37_exc", mapa: "mapa_griega", posicion: { x: 8, y: 8 }, zona: "zg_puerto", tipo: "excavacion", profundidad: 1, requisitos: [], cultura: "Griega" },
    { id: "hall_griega_38_cof", mapa: "mapa_griega", posicion: { x: 17, y: 9 }, zona: "zg_olivar", tipo: "cofre", profundidad: 1, requisitos: [], cultura: "Griega" },
    { id: "hall_griega_39_mir", mapa: "mapa_griega", posicion: { x: 30, y: 11 }, zona: "zg_acropolis", tipo: "mirador", profundidad: 1, requisitos: [], cultura: "Griega" }
  ]);

  reg("subzona_cueva_griega", [
    { id: "hall_cueva_griega_01_cue", mapa: "subzona_cueva_griega", posicion: { x: 6, y: 1 }, zona: "cueva", tipo: "cueva_camara", profundidad: 3, requisitos: [], cultura: "Griega" },
    { id: "hall_cueva_griega_02_cof", mapa: "subzona_cueva_griega", posicion: { x: 15, y: 2 }, zona: "cueva", tipo: "cofre", profundidad: 3, requisitos: [], cultura: "Griega" },
    { id: "hall_cueva_griega_03_ocu", mapa: "subzona_cueva_griega", posicion: { x: 1, y: 1 }, zona: "cueva", tipo: "oculto", profundidad: 3, requisitos: [], cultura: "Griega" },
    { id: "hall_cueva_griega_04_exc", mapa: "subzona_cueva_griega", posicion: { x: 10, y: 2 }, zona: "cueva", tipo: "excavacion", profundidad: 3, requisitos: [], cultura: "Griega" },
    { id: "hall_cueva_griega_05_a_l", mapa: "subzona_cueva_griega", posicion: { x: 8, y: 4 }, zona: "cueva", tipo: "a_la_vista", profundidad: 2, requisitos: [], cultura: "Griega" },
    { id: "hall_cueva_griega_06_cue", mapa: "subzona_cueva_griega", posicion: { x: 1, y: 5 }, zona: "cueva", tipo: "cueva_camara", profundidad: 3, requisitos: [], cultura: "Griega" },
    { id: "hall_cueva_griega_07_cof", mapa: "subzona_cueva_griega", posicion: { x: 10, y: 6 }, zona: "cueva", tipo: "cofre", profundidad: 2, requisitos: [], cultura: "Griega" },
    { id: "hall_cueva_griega_08_ocu", mapa: "subzona_cueva_griega", posicion: { x: 4, y: 3 }, zona: "cueva", tipo: "oculto", profundidad: 3, requisitos: [], cultura: "Griega" },
    { id: "hall_cueva_griega_09_exc", mapa: "subzona_cueva_griega", posicion: { x: 5, y: 6 }, zona: "cueva", tipo: "excavacion", profundidad: 3, requisitos: [], cultura: "Griega" }
  ]);

  reg("subzona_camara_griega", [
    { id: "hall_camara_griega_01_sit", mapa: "subzona_camara_griega", posicion: { x: 8, y: 1 }, zona: "camara", tipo: "cueva_camara", profundidad: 3, requisitos: [], sitioId: "sitio_griega_camara_altar", cultura: "Griega" },
    { id: "hall_camara_griega_02_cue", mapa: "subzona_camara_griega", posicion: { x: 1, y: 2 }, zona: "camara", tipo: "cueva_camara", profundidad: 3, requisitos: [], cultura: "Griega" },
    { id: "hall_camara_griega_03_cof", mapa: "subzona_camara_griega", posicion: { x: 15, y: 2 }, zona: "camara", tipo: "cofre", profundidad: 3, requisitos: [], cultura: "Griega" },
    { id: "hall_camara_griega_04_ocu", mapa: "subzona_camara_griega", posicion: { x: 6, y: 3 }, zona: "camara", tipo: "oculto", profundidad: 3, requisitos: [], cultura: "Griega" },
    { id: "hall_camara_griega_05_exc", mapa: "subzona_camara_griega", posicion: { x: 4, y: 1 }, zona: "camara", tipo: "excavacion", profundidad: 3, requisitos: [], cultura: "Griega" },
    { id: "hall_camara_griega_06_a_l", mapa: "subzona_camara_griega", posicion: { x: 3, y: 4 }, zona: "camara", tipo: "a_la_vista", profundidad: 1, requisitos: [], cultura: "Griega" },
    { id: "hall_camara_griega_07_cue", mapa: "subzona_camara_griega", posicion: { x: 11, y: 3 }, zona: "camara", tipo: "cueva_camara", profundidad: 3, requisitos: [], cultura: "Griega" },
    { id: "hall_camara_griega_08_cof", mapa: "subzona_camara_griega", posicion: { x: 10, y: 6 }, zona: "camara", tipo: "cofre", profundidad: 3, requisitos: [], cultura: "Griega" },
    { id: "hall_camara_griega_09_ocu", mapa: "subzona_camara_griega", posicion: { x: 3, y: 9 }, zona: "camara", tipo: "oculto", profundidad: 3, requisitos: [], cultura: "Griega" }
  ]);
})();

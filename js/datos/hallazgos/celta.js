// === BANCO DE PUNTOS DE HALLAZGO: CELTA ===
(function () {
  'use strict';
  const reg = window.Juego.datos.registrarHallazgosMapa;

  reg("mapa_celta", [
    { id: "hall_celta_01_puzzle", mapa: "mapa_celta", posicion: { x: 22, y: 14 }, zona: "zc_robledal", tipo: "tras_puzzle", profundidad: 3, requisitos: [], puzzleSlotId: "puzzle_celta", sitioId: "sitio_celta_monumento", cultura: "Celta" },
    { id: "hall_celta_02_npc", mapa: "mapa_celta", posicion: { x: 6, y: 10 }, zona: "zc_aldea", tipo: "obsequio_npc", profundidad: 1, requisitos: [], npcId: "npc_celta_guia", cultura: "Celta" },
    { id: "hall_celta_03_npc", mapa: "mapa_celta", posicion: { x: 20, y: 10 }, zona: "zc_robledal", tipo: "obsequio_npc", profundidad: 1, requisitos: [], npcId: "npc_celta_erudito", cultura: "Celta" },
    { id: "hall_celta_04_viaj", mapa: "mapa_celta", posicion: { x: 28, y: 14 }, zona: "zc_dolmen", tipo: "viajero", profundidad: 2, requisitos: [], npcId: "npc_celta_viajero", cultura: "Celta" },
    { id: "hall_celta_05_sit", mapa: "mapa_celta", posicion: { x: 4, y: 4 }, zona: "zc_aldea", tipo: "a_la_vista", profundidad: 1, requisitos: [], sitioId: "sitio_celta_vestigio_1", cultura: "Celta" },
    { id: "hall_celta_06_sit", mapa: "mapa_celta", posicion: { x: 14, y: 13 }, zona: "zc_robledal", tipo: "a_la_vista", profundidad: 2, requisitos: [], sitioId: "sitio_celta_vestigio_2", cultura: "Celta" },
    { id: "hall_celta_07_sit", mapa: "mapa_celta", posicion: { x: 17, y: 5 }, zona: "zc_robledal", tipo: "cueva_camara", profundidad: 1, requisitos: [], sitioId: "sitio_celta_cueva", cultura: "Celta" },
    { id: "hall_celta_08_sit", mapa: "mapa_celta", posicion: { x: 31, y: 8 }, zona: "zc_dolmen", tipo: "cueva_camara", profundidad: 1, requisitos: [], sitioId: "sitio_celta_camara", cultura: "Celta" },
    { id: "hall_celta_09_sec", mapa: "mapa_celta", posicion: { x: 29, y: 1 }, zona: "zc_dolmen", tipo: "cofre", profundidad: 3, requisitos: [], cultura: "Celta" },
    { id: "hall_celta_10_a_l", mapa: "mapa_celta", posicion: { x: 2, y: 6 }, zona: "zc_aldea", tipo: "a_la_vista", profundidad: 1, requisitos: [], cultura: "Celta" },
    { id: "hall_celta_11_ocu", mapa: "mapa_celta", posicion: { x: 14, y: 1 }, zona: "zc_robledal", tipo: "oculto", profundidad: 2, requisitos: [], cultura: "Celta" },
    { id: "hall_celta_12_exc", mapa: "mapa_celta", posicion: { x: 34, y: 1 }, zona: "zc_dolmen", tipo: "excavacion", profundidad: 3, requisitos: [], cultura: "Celta" },
    { id: "hall_celta_13_cof", mapa: "mapa_celta", posicion: { x: 10, y: 2 }, zona: "zc_aldea", tipo: "cofre", profundidad: 2, requisitos: [], cultura: "Celta" },
    { id: "hall_celta_14_mir", mapa: "mapa_celta", posicion: { x: 24, y: 1 }, zona: "zc_robledal", tipo: "mirador", profundidad: 2, requisitos: [], cultura: "Celta" },
    { id: "hall_celta_15_a_l", mapa: "mapa_celta", posicion: { x: 28, y: 7 }, zona: "zc_dolmen", tipo: "a_la_vista", profundidad: 1, requisitos: [], cultura: "Celta" },
    { id: "hall_celta_16_ocu", mapa: "mapa_celta", posicion: { x: 1, y: 1 }, zona: "zc_aldea", tipo: "oculto", profundidad: 2, requisitos: [], cultura: "Celta" },
    { id: "hall_celta_17_exc", mapa: "mapa_celta", posicion: { x: 12, y: 4 }, zona: "zc_robledal", tipo: "excavacion", profundidad: 2, requisitos: [], cultura: "Celta" },
    { id: "hall_celta_18_cof", mapa: "mapa_celta", posicion: { x: 31, y: 3 }, zona: "zc_dolmen", tipo: "cofre", profundidad: 2, requisitos: [], cultura: "Celta" },
    { id: "hall_celta_19_mir", mapa: "mapa_celta", posicion: { x: 7, y: 1 }, zona: "zc_aldea", tipo: "mirador", profundidad: 2, requisitos: [], cultura: "Celta" },
    { id: "hall_celta_20_a_l", mapa: "mapa_celta", posicion: { x: 18, y: 2 }, zona: "zc_robledal", tipo: "a_la_vista", profundidad: 1, requisitos: [], cultura: "Celta" },
    { id: "hall_celta_21_ocu", mapa: "mapa_celta", posicion: { x: 34, y: 5 }, zona: "zc_dolmen", tipo: "oculto", profundidad: 3, requisitos: [], cultura: "Celta" },
    { id: "hall_celta_22_exc", mapa: "mapa_celta", posicion: { x: 6, y: 6 }, zona: "zc_aldea", tipo: "excavacion", profundidad: 1, requisitos: [], cultura: "Celta" },
    { id: "hall_celta_23_cof", mapa: "mapa_celta", posicion: { x: 20, y: 6 }, zona: "zc_robledal", tipo: "cofre", profundidad: 1, requisitos: [], cultura: "Celta" },
    { id: "hall_celta_24_mir", mapa: "mapa_celta", posicion: { x: 26, y: 3 }, zona: "zc_dolmen", tipo: "mirador", profundidad: 2, requisitos: [], cultura: "Celta" },
    { id: "hall_celta_25_a_l", mapa: "mapa_celta", posicion: { x: 4, y: 8 }, zona: "zc_aldea", tipo: "a_la_vista", profundidad: 1, requisitos: [], cultura: "Celta" },
    { id: "hall_celta_26_ocu", mapa: "mapa_celta", posicion: { x: 14, y: 22 }, zona: "zc_robledal", tipo: "oculto", profundidad: 2, requisitos: [], cultura: "Celta" },
    { id: "hall_celta_27_exc", mapa: "mapa_celta", posicion: { x: 34, y: 10 }, zona: "zc_dolmen", tipo: "excavacion", profundidad: 1, requisitos: [], cultura: "Celta" },
    { id: "hall_celta_28_cof", mapa: "mapa_celta", posicion: { x: 9, y: 9 }, zona: "zc_aldea", tipo: "cofre", profundidad: 1, requisitos: [], cultura: "Celta" },
    { id: "hall_celta_29_mir", mapa: "mapa_celta", posicion: { x: 22, y: 3 }, zona: "zc_robledal", tipo: "mirador", profundidad: 2, requisitos: [], cultura: "Celta" },
    { id: "hall_celta_30_a_l", mapa: "mapa_celta", posicion: { x: 26, y: 10 }, zona: "zc_dolmen", tipo: "a_la_vista", profundidad: 1, requisitos: [], cultura: "Celta" },
    { id: "hall_celta_31_ocu", mapa: "mapa_celta", posicion: { x: 1, y: 22 }, zona: "zc_aldea", tipo: "oculto", profundidad: 1, requisitos: [], cultura: "Celta" },
    { id: "hall_celta_32_exc", mapa: "mapa_celta", posicion: { x: 14, y: 6 }, zona: "zc_robledal", tipo: "excavacion", profundidad: 1, requisitos: [], cultura: "Celta" },
    { id: "hall_celta_33_cof", mapa: "mapa_celta", posicion: { x: 31, y: 12 }, zona: "zc_dolmen", tipo: "cofre", profundidad: 1, requisitos: [], cultura: "Celta" },
    { id: "hall_celta_34_mir", mapa: "mapa_celta", posicion: { x: 8, y: 4 }, zona: "zc_aldea", tipo: "mirador", profundidad: 2, requisitos: [], cultura: "Celta" },
    { id: "hall_celta_35_a_l", mapa: "mapa_celta", posicion: { x: 23, y: 7 }, zona: "zc_robledal", tipo: "a_la_vista", profundidad: 1, requisitos: [], cultura: "Celta" },
    { id: "hall_celta_36_ocu", mapa: "mapa_celta", posicion: { x: 34, y: 18 }, zona: "zc_dolmen", tipo: "oculto", profundidad: 3, requisitos: [], cultura: "Celta" }
  ]);

  reg("subzona_cueva_celta", [
    { id: "hall_cueva_celta_01_cue", mapa: "subzona_cueva_celta", posicion: { x: 6, y: 1 }, zona: "cueva", tipo: "cueva_camara", profundidad: 3, requisitos: [], cultura: "Celta" },
    { id: "hall_cueva_celta_02_cof", mapa: "subzona_cueva_celta", posicion: { x: 15, y: 2 }, zona: "cueva", tipo: "cofre", profundidad: 3, requisitos: [], cultura: "Celta" },
    { id: "hall_cueva_celta_03_ocu", mapa: "subzona_cueva_celta", posicion: { x: 1, y: 1 }, zona: "cueva", tipo: "oculto", profundidad: 3, requisitos: [], cultura: "Celta" },
    { id: "hall_cueva_celta_04_exc", mapa: "subzona_cueva_celta", posicion: { x: 10, y: 2 }, zona: "cueva", tipo: "excavacion", profundidad: 3, requisitos: [], cultura: "Celta" },
    { id: "hall_cueva_celta_05_a_l", mapa: "subzona_cueva_celta", posicion: { x: 8, y: 4 }, zona: "cueva", tipo: "a_la_vista", profundidad: 2, requisitos: [], cultura: "Celta" },
    { id: "hall_cueva_celta_06_cue", mapa: "subzona_cueva_celta", posicion: { x: 1, y: 5 }, zona: "cueva", tipo: "cueva_camara", profundidad: 3, requisitos: [], cultura: "Celta" },
    { id: "hall_cueva_celta_07_cof", mapa: "subzona_cueva_celta", posicion: { x: 10, y: 6 }, zona: "cueva", tipo: "cofre", profundidad: 2, requisitos: [], cultura: "Celta" },
    { id: "hall_cueva_celta_08_ocu", mapa: "subzona_cueva_celta", posicion: { x: 4, y: 3 }, zona: "cueva", tipo: "oculto", profundidad: 3, requisitos: [], cultura: "Celta" },
    { id: "hall_cueva_celta_09_exc", mapa: "subzona_cueva_celta", posicion: { x: 5, y: 6 }, zona: "cueva", tipo: "excavacion", profundidad: 3, requisitos: [], cultura: "Celta" }
  ]);

  reg("subzona_camara_celta", [
    { id: "hall_camara_celta_01_sit", mapa: "subzona_camara_celta", posicion: { x: 8, y: 1 }, zona: "camara", tipo: "cueva_camara", profundidad: 3, requisitos: [], sitioId: "sitio_celta_camara_altar", cultura: "Celta" },
    { id: "hall_camara_celta_02_cue", mapa: "subzona_camara_celta", posicion: { x: 1, y: 2 }, zona: "camara", tipo: "cueva_camara", profundidad: 3, requisitos: [], cultura: "Celta" },
    { id: "hall_camara_celta_03_cof", mapa: "subzona_camara_celta", posicion: { x: 15, y: 2 }, zona: "camara", tipo: "cofre", profundidad: 3, requisitos: [], cultura: "Celta" },
    { id: "hall_camara_celta_04_ocu", mapa: "subzona_camara_celta", posicion: { x: 6, y: 3 }, zona: "camara", tipo: "oculto", profundidad: 3, requisitos: [], cultura: "Celta" },
    { id: "hall_camara_celta_05_exc", mapa: "subzona_camara_celta", posicion: { x: 4, y: 1 }, zona: "camara", tipo: "excavacion", profundidad: 3, requisitos: [], cultura: "Celta" },
    { id: "hall_camara_celta_06_a_l", mapa: "subzona_camara_celta", posicion: { x: 3, y: 4 }, zona: "camara", tipo: "a_la_vista", profundidad: 1, requisitos: [], cultura: "Celta" },
    { id: "hall_camara_celta_07_cue", mapa: "subzona_camara_celta", posicion: { x: 11, y: 3 }, zona: "camara", tipo: "cueva_camara", profundidad: 3, requisitos: [], cultura: "Celta" },
    { id: "hall_camara_celta_08_cof", mapa: "subzona_camara_celta", posicion: { x: 10, y: 6 }, zona: "camara", tipo: "cofre", profundidad: 3, requisitos: [], cultura: "Celta" },
    { id: "hall_camara_celta_09_ocu", mapa: "subzona_camara_celta", posicion: { x: 3, y: 9 }, zona: "camara", tipo: "oculto", profundidad: 3, requisitos: [], cultura: "Celta" }
  ]);
})();

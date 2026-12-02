// === BANCO DE PUNTOS DE HALLAZGO: HINDÚ ===
(function () {
  'use strict';
  const reg = window.Juego.datos.registrarHallazgosMapa;

  reg("mapa_hindu", [
    { id: "hall_hindu_01_puzzle", mapa: "mapa_hindu", posicion: { x: 22, y: 14 }, zona: "zh_ghats", tipo: "tras_puzzle", profundidad: 3, requisitos: [], puzzleSlotId: "puzzle_hindu", sitioId: "sitio_hindu_monumento", cultura: "Hindú" },
    { id: "hall_hindu_02_npc", mapa: "mapa_hindu", posicion: { x: 6, y: 10 }, zona: "zh_bazar", tipo: "obsequio_npc", profundidad: 1, requisitos: [], npcId: "npc_hindu_guia", cultura: "Hindú" },
    { id: "hall_hindu_03_npc", mapa: "mapa_hindu", posicion: { x: 20, y: 10 }, zona: "zh_ghats", tipo: "obsequio_npc", profundidad: 1, requisitos: [], npcId: "npc_hindu_erudito", cultura: "Hindú" },
    { id: "hall_hindu_04_viaj", mapa: "mapa_hindu", posicion: { x: 29, y: 10 }, zona: "zh_santuario", tipo: "viajero", profundidad: 2, requisitos: [], npcId: "npc_hindu_viajero", cultura: "Hindú" },
    { id: "hall_hindu_05_viaj", mapa: "mapa_hindu", posicion: { x: 9, y: 14 }, zona: "zh_bazar", tipo: "viajero", profundidad: 2, requisitos: [], npcId: "npc_hindu_mercader", cultura: "Hindú" },
    { id: "hall_hindu_06_sit", mapa: "mapa_hindu", posicion: { x: 4, y: 4 }, zona: "zh_bazar", tipo: "a_la_vista", profundidad: 2, requisitos: [], sitioId: "sitio_hindu_vestigio_1", cultura: "Hindú" },
    { id: "hall_hindu_07_sit", mapa: "mapa_hindu", posicion: { x: 14, y: 13 }, zona: "zh_ghats", tipo: "a_la_vista", profundidad: 2, requisitos: [], sitioId: "sitio_hindu_vestigio_2", cultura: "Hindú" },
    { id: "hall_hindu_08_sit", mapa: "mapa_hindu", posicion: { x: 17, y: 5 }, zona: "zh_ghats", tipo: "cueva_camara", profundidad: 1, requisitos: [], sitioId: "sitio_hindu_cueva", cultura: "Hindú" },
    { id: "hall_hindu_09_sit", mapa: "mapa_hindu", posicion: { x: 31, y: 8 }, zona: "zh_santuario", tipo: "cueva_camara", profundidad: 1, requisitos: [], sitioId: "sitio_hindu_camara", cultura: "Hindú" },
    { id: "hall_hindu_10_sec", mapa: "mapa_hindu", posicion: { x: 29, y: 1 }, zona: "zh_santuario", tipo: "cofre", profundidad: 3, requisitos: [], cultura: "Hindú" },
    { id: "hall_hindu_11_a_l", mapa: "mapa_hindu", posicion: { x: 2, y: 7 }, zona: "zh_bazar", tipo: "a_la_vista", profundidad: 1, requisitos: [], cultura: "Hindú" },
    { id: "hall_hindu_12_ocu", mapa: "mapa_hindu", posicion: { x: 15, y: 22 }, zona: "zh_ghats", tipo: "oculto", profundidad: 3, requisitos: [], cultura: "Hindú" },
    { id: "hall_hindu_13_exc", mapa: "mapa_hindu", posicion: { x: 34, y: 1 }, zona: "zh_santuario", tipo: "excavacion", profundidad: 3, requisitos: [], cultura: "Hindú" },
    { id: "hall_hindu_14_cof", mapa: "mapa_hindu", posicion: { x: 10, y: 2 }, zona: "zh_bazar", tipo: "cofre", profundidad: 3, requisitos: [], cultura: "Hindú" },
    { id: "hall_hindu_15_mir", mapa: "mapa_hindu", posicion: { x: 24, y: 1 }, zona: "zh_ghats", tipo: "mirador", profundidad: 3, requisitos: [], cultura: "Hindú" },
    { id: "hall_hindu_16_a_l", mapa: "mapa_hindu", posicion: { x: 27, y: 9 }, zona: "zh_santuario", tipo: "a_la_vista", profundidad: 1, requisitos: [], cultura: "Hindú" },
    { id: "hall_hindu_17_ocu", mapa: "mapa_hindu", posicion: { x: 1, y: 1 }, zona: "zh_bazar", tipo: "oculto", profundidad: 3, requisitos: [], cultura: "Hindú" },
    { id: "hall_hindu_18_exc", mapa: "mapa_hindu", posicion: { x: 16, y: 1 }, zona: "zh_ghats", tipo: "excavacion", profundidad: 2, requisitos: [], cultura: "Hindú" },
    { id: "hall_hindu_19_cof", mapa: "mapa_hindu", posicion: { x: 31, y: 3 }, zona: "zh_santuario", tipo: "cofre", profundidad: 3, requisitos: [], cultura: "Hindú" },
    { id: "hall_hindu_20_mir", mapa: "mapa_hindu", posicion: { x: 7, y: 1 }, zona: "zh_bazar", tipo: "mirador", profundidad: 3, requisitos: [], cultura: "Hindú" },
    { id: "hall_hindu_21_a_l", mapa: "mapa_hindu", posicion: { x: 13, y: 6 }, zona: "zh_ghats", tipo: "a_la_vista", profundidad: 1, requisitos: [], cultura: "Hindú" },
    { id: "hall_hindu_22_ocu", mapa: "mapa_hindu", posicion: { x: 26, y: 3 }, zona: "zh_santuario", tipo: "oculto", profundidad: 3, requisitos: [], cultura: "Hindú" },
    { id: "hall_hindu_23_exc", mapa: "mapa_hindu", posicion: { x: 6, y: 6 }, zona: "zh_bazar", tipo: "excavacion", profundidad: 2, requisitos: [], cultura: "Hindú" },
    { id: "hall_hindu_24_cof", mapa: "mapa_hindu", posicion: { x: 20, y: 6 }, zona: "zh_ghats", tipo: "cofre", profundidad: 1, requisitos: [], cultura: "Hindú" },
    { id: "hall_hindu_25_mir", mapa: "mapa_hindu", posicion: { x: 34, y: 5 }, zona: "zh_santuario", tipo: "mirador", profundidad: 3, requisitos: [], cultura: "Hindú" },
    { id: "hall_hindu_26_a_l", mapa: "mapa_hindu", posicion: { x: 4, y: 9 }, zona: "zh_bazar", tipo: "a_la_vista", profundidad: 1, requisitos: [], cultura: "Hindú" },
    { id: "hall_hindu_27_ocu", mapa: "mapa_hindu", posicion: { x: 19, y: 22 }, zona: "zh_ghats", tipo: "oculto", profundidad: 3, requisitos: [], cultura: "Hindú" },
    { id: "hall_hindu_28_exc", mapa: "mapa_hindu", posicion: { x: 34, y: 10 }, zona: "zh_santuario", tipo: "excavacion", profundidad: 1, requisitos: [], cultura: "Hindú" },
    { id: "hall_hindu_29_cof", mapa: "mapa_hindu", posicion: { x: 9, y: 9 }, zona: "zh_bazar", tipo: "cofre", profundidad: 2, requisitos: [], cultura: "Hindú" },
    { id: "hall_hindu_30_mir", mapa: "mapa_hindu", posicion: { x: 20, y: 1 }, zona: "zh_ghats", tipo: "mirador", profundidad: 2, requisitos: [], cultura: "Hindú" },
    { id: "hall_hindu_31_a_l", mapa: "mapa_hindu", posicion: { x: 25, y: 11 }, zona: "zh_santuario", tipo: "a_la_vista", profundidad: 1, requisitos: [], cultura: "Hindú" },
    { id: "hall_hindu_32_ocu", mapa: "mapa_hindu", posicion: { x: 1, y: 22 }, zona: "zh_bazar", tipo: "oculto", profundidad: 1, requisitos: [], cultura: "Hindú" },
    { id: "hall_hindu_33_exc", mapa: "mapa_hindu", posicion: { x: 21, y: 9 }, zona: "zh_ghats", tipo: "excavacion", profundidad: 1, requisitos: [], cultura: "Hindú" },
    { id: "hall_hindu_34_cof", mapa: "mapa_hindu", posicion: { x: 31, y: 12 }, zona: "zh_santuario", tipo: "cofre", profundidad: 1, requisitos: [], cultura: "Hindú" },
    { id: "hall_hindu_35_mir", mapa: "mapa_hindu", posicion: { x: 8, y: 4 }, zona: "zh_bazar", tipo: "mirador", profundidad: 2, requisitos: [], cultura: "Hindú" },
    { id: "hall_hindu_36_a_l", mapa: "mapa_hindu", posicion: { x: 18, y: 8 }, zona: "zh_ghats", tipo: "a_la_vista", profundidad: 1, requisitos: [], cultura: "Hindú" }
  ]);

  reg("subzona_cueva_hindu", [
    { id: "hall_cueva_hindu_01_cue", mapa: "subzona_cueva_hindu", posicion: { x: 6, y: 1 }, zona: "cueva", tipo: "cueva_camara", profundidad: 3, requisitos: [], cultura: "Hindú" },
    { id: "hall_cueva_hindu_02_cof", mapa: "subzona_cueva_hindu", posicion: { x: 15, y: 2 }, zona: "cueva", tipo: "cofre", profundidad: 3, requisitos: [], cultura: "Hindú" },
    { id: "hall_cueva_hindu_03_ocu", mapa: "subzona_cueva_hindu", posicion: { x: 1, y: 1 }, zona: "cueva", tipo: "oculto", profundidad: 3, requisitos: [], cultura: "Hindú" },
    { id: "hall_cueva_hindu_04_exc", mapa: "subzona_cueva_hindu", posicion: { x: 10, y: 2 }, zona: "cueva", tipo: "excavacion", profundidad: 3, requisitos: [], cultura: "Hindú" },
    { id: "hall_cueva_hindu_05_a_l", mapa: "subzona_cueva_hindu", posicion: { x: 8, y: 4 }, zona: "cueva", tipo: "a_la_vista", profundidad: 2, requisitos: [], cultura: "Hindú" },
    { id: "hall_cueva_hindu_06_cue", mapa: "subzona_cueva_hindu", posicion: { x: 1, y: 5 }, zona: "cueva", tipo: "cueva_camara", profundidad: 3, requisitos: [], cultura: "Hindú" },
    { id: "hall_cueva_hindu_07_cof", mapa: "subzona_cueva_hindu", posicion: { x: 10, y: 6 }, zona: "cueva", tipo: "cofre", profundidad: 2, requisitos: [], cultura: "Hindú" },
    { id: "hall_cueva_hindu_08_ocu", mapa: "subzona_cueva_hindu", posicion: { x: 4, y: 3 }, zona: "cueva", tipo: "oculto", profundidad: 3, requisitos: [], cultura: "Hindú" },
    { id: "hall_cueva_hindu_09_exc", mapa: "subzona_cueva_hindu", posicion: { x: 5, y: 6 }, zona: "cueva", tipo: "excavacion", profundidad: 3, requisitos: [], cultura: "Hindú" }
  ]);

  reg("subzona_camara_hindu", [
    { id: "hall_camara_hindu_01_sit", mapa: "subzona_camara_hindu", posicion: { x: 8, y: 1 }, zona: "camara", tipo: "cueva_camara", profundidad: 3, requisitos: [], sitioId: "sitio_hindu_camara_altar", cultura: "Hindú" },
    { id: "hall_camara_hindu_02_cue", mapa: "subzona_camara_hindu", posicion: { x: 1, y: 2 }, zona: "camara", tipo: "cueva_camara", profundidad: 3, requisitos: [], cultura: "Hindú" },
    { id: "hall_camara_hindu_03_cof", mapa: "subzona_camara_hindu", posicion: { x: 15, y: 2 }, zona: "camara", tipo: "cofre", profundidad: 3, requisitos: [], cultura: "Hindú" },
    { id: "hall_camara_hindu_04_ocu", mapa: "subzona_camara_hindu", posicion: { x: 6, y: 3 }, zona: "camara", tipo: "oculto", profundidad: 3, requisitos: [], cultura: "Hindú" },
    { id: "hall_camara_hindu_05_exc", mapa: "subzona_camara_hindu", posicion: { x: 4, y: 1 }, zona: "camara", tipo: "excavacion", profundidad: 3, requisitos: [], cultura: "Hindú" },
    { id: "hall_camara_hindu_06_a_l", mapa: "subzona_camara_hindu", posicion: { x: 3, y: 4 }, zona: "camara", tipo: "a_la_vista", profundidad: 1, requisitos: [], cultura: "Hindú" },
    { id: "hall_camara_hindu_07_cue", mapa: "subzona_camara_hindu", posicion: { x: 11, y: 3 }, zona: "camara", tipo: "cueva_camara", profundidad: 3, requisitos: [], cultura: "Hindú" },
    { id: "hall_camara_hindu_08_cof", mapa: "subzona_camara_hindu", posicion: { x: 10, y: 6 }, zona: "camara", tipo: "cofre", profundidad: 3, requisitos: [], cultura: "Hindú" },
    { id: "hall_camara_hindu_09_ocu", mapa: "subzona_camara_hindu", posicion: { x: 3, y: 9 }, zona: "camara", tipo: "oculto", profundidad: 3, requisitos: [], cultura: "Hindú" }
  ]);
})();

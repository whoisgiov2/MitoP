// === BANCO DE PUNTOS DE HALLAZGO: JAPONESA ===
(function () {
  'use strict';
  const reg = window.Juego.datos.registrarHallazgosMapa;

  reg("mapa_japonesa", [
    { id: "hall_japonesa_01_puzzle", mapa: "mapa_japonesa", posicion: { x: 22, y: 14 }, zona: "zj_bambu", tipo: "tras_puzzle", profundidad: 3, requisitos: [], puzzleSlotId: "puzzle_japonesa", sitioId: "sitio_japonesa_monumento", cultura: "Japonesa" },
    { id: "hall_japonesa_02_npc", mapa: "mapa_japonesa", posicion: { x: 5, y: 10 }, zona: "zj_aldea", tipo: "obsequio_npc", profundidad: 1, requisitos: [], npcId: "npc_japonesa_guia", cultura: "Japonesa" },
    { id: "hall_japonesa_03_npc", mapa: "mapa_japonesa", posicion: { x: 20, y: 10 }, zona: "zj_bambu", tipo: "obsequio_npc", profundidad: 1, requisitos: [], npcId: "npc_japonesa_erudito", cultura: "Japonesa" },
    { id: "hall_japonesa_04_viaj", mapa: "mapa_japonesa", posicion: { x: 27, y: 14 }, zona: "zj_santuario", tipo: "viajero", profundidad: 2, requisitos: [], npcId: "npc_japonesa_viajero", cultura: "Japonesa" },
    { id: "hall_japonesa_05_sit", mapa: "mapa_japonesa", posicion: { x: 4, y: 4 }, zona: "zj_aldea", tipo: "a_la_vista", profundidad: 2, requisitos: [], sitioId: "sitio_japonesa_vestigio_1", cultura: "Japonesa" },
    { id: "hall_japonesa_06_sit", mapa: "mapa_japonesa", posicion: { x: 14, y: 13 }, zona: "zj_bambu", tipo: "a_la_vista", profundidad: 2, requisitos: [], sitioId: "sitio_japonesa_vestigio_2", cultura: "Japonesa" },
    { id: "hall_japonesa_07_sit", mapa: "mapa_japonesa", posicion: { x: 17, y: 5 }, zona: "zj_bambu", tipo: "cueva_camara", profundidad: 1, requisitos: [], sitioId: "sitio_japonesa_cueva", cultura: "Japonesa" },
    { id: "hall_japonesa_08_sit", mapa: "mapa_japonesa", posicion: { x: 31, y: 8 }, zona: "zj_santuario", tipo: "cueva_camara", profundidad: 1, requisitos: [], sitioId: "sitio_japonesa_camara", cultura: "Japonesa" },
    { id: "hall_japonesa_09_sec", mapa: "mapa_japonesa", posicion: { x: 29, y: 1 }, zona: "zj_santuario", tipo: "cofre", profundidad: 3, requisitos: [], cultura: "Japonesa" },
    { id: "hall_japonesa_10_a_l", mapa: "mapa_japonesa", posicion: { x: 2, y: 6 }, zona: "zj_aldea", tipo: "a_la_vista", profundidad: 1, requisitos: [], cultura: "Japonesa" },
    { id: "hall_japonesa_11_ocu", mapa: "mapa_japonesa", posicion: { x: 15, y: 22 }, zona: "zj_bambu", tipo: "oculto", profundidad: 3, requisitos: [], cultura: "Japonesa" },
    { id: "hall_japonesa_12_exc", mapa: "mapa_japonesa", posicion: { x: 34, y: 1 }, zona: "zj_santuario", tipo: "excavacion", profundidad: 3, requisitos: [], cultura: "Japonesa" },
    { id: "hall_japonesa_13_cof", mapa: "mapa_japonesa", posicion: { x: 10, y: 2 }, zona: "zj_aldea", tipo: "cofre", profundidad: 3, requisitos: [], cultura: "Japonesa" },
    { id: "hall_japonesa_14_mir", mapa: "mapa_japonesa", posicion: { x: 24, y: 1 }, zona: "zj_bambu", tipo: "mirador", profundidad: 3, requisitos: [], cultura: "Japonesa" },
    { id: "hall_japonesa_15_a_l", mapa: "mapa_japonesa", posicion: { x: 27, y: 9 }, zona: "zj_santuario", tipo: "a_la_vista", profundidad: 1, requisitos: [], cultura: "Japonesa" },
    { id: "hall_japonesa_16_ocu", mapa: "mapa_japonesa", posicion: { x: 1, y: 1 }, zona: "zj_aldea", tipo: "oculto", profundidad: 2, requisitos: [], cultura: "Japonesa" },
    { id: "hall_japonesa_17_exc", mapa: "mapa_japonesa", posicion: { x: 16, y: 1 }, zona: "zj_bambu", tipo: "excavacion", profundidad: 2, requisitos: [], cultura: "Japonesa" },
    { id: "hall_japonesa_18_cof", mapa: "mapa_japonesa", posicion: { x: 31, y: 3 }, zona: "zj_santuario", tipo: "cofre", profundidad: 3, requisitos: [], cultura: "Japonesa" },
    { id: "hall_japonesa_19_mir", mapa: "mapa_japonesa", posicion: { x: 7, y: 1 }, zona: "zj_aldea", tipo: "mirador", profundidad: 3, requisitos: [], cultura: "Japonesa" },
    { id: "hall_japonesa_20_a_l", mapa: "mapa_japonesa", posicion: { x: 13, y: 6 }, zona: "zj_bambu", tipo: "a_la_vista", profundidad: 1, requisitos: [], cultura: "Japonesa" },
    { id: "hall_japonesa_21_ocu", mapa: "mapa_japonesa", posicion: { x: 26, y: 3 }, zona: "zj_santuario", tipo: "oculto", profundidad: 3, requisitos: [], cultura: "Japonesa" },
    { id: "hall_japonesa_22_exc", mapa: "mapa_japonesa", posicion: { x: 6, y: 6 }, zona: "zj_aldea", tipo: "excavacion", profundidad: 2, requisitos: [], cultura: "Japonesa" },
    { id: "hall_japonesa_23_cof", mapa: "mapa_japonesa", posicion: { x: 20, y: 6 }, zona: "zj_bambu", tipo: "cofre", profundidad: 1, requisitos: [], cultura: "Japonesa" },
    { id: "hall_japonesa_24_mir", mapa: "mapa_japonesa", posicion: { x: 34, y: 5 }, zona: "zj_santuario", tipo: "mirador", profundidad: 3, requisitos: [], cultura: "Japonesa" },
    { id: "hall_japonesa_25_a_l", mapa: "mapa_japonesa", posicion: { x: 4, y: 8 }, zona: "zj_aldea", tipo: "a_la_vista", profundidad: 1, requisitos: [], cultura: "Japonesa" },
    { id: "hall_japonesa_26_ocu", mapa: "mapa_japonesa", posicion: { x: 19, y: 22 }, zona: "zj_bambu", tipo: "oculto", profundidad: 3, requisitos: [], cultura: "Japonesa" },
    { id: "hall_japonesa_27_exc", mapa: "mapa_japonesa", posicion: { x: 34, y: 10 }, zona: "zj_santuario", tipo: "excavacion", profundidad: 1, requisitos: [], cultura: "Japonesa" },
    { id: "hall_japonesa_28_cof", mapa: "mapa_japonesa", posicion: { x: 9, y: 9 }, zona: "zj_aldea", tipo: "cofre", profundidad: 2, requisitos: [], cultura: "Japonesa" },
    { id: "hall_japonesa_29_mir", mapa: "mapa_japonesa", posicion: { x: 20, y: 1 }, zona: "zj_bambu", tipo: "mirador", profundidad: 2, requisitos: [], cultura: "Japonesa" },
    { id: "hall_japonesa_30_a_l", mapa: "mapa_japonesa", posicion: { x: 25, y: 11 }, zona: "zj_santuario", tipo: "a_la_vista", profundidad: 1, requisitos: [], cultura: "Japonesa" },
    { id: "hall_japonesa_31_ocu", mapa: "mapa_japonesa", posicion: { x: 1, y: 22 }, zona: "zj_aldea", tipo: "oculto", profundidad: 1, requisitos: [], cultura: "Japonesa" },
    { id: "hall_japonesa_32_exc", mapa: "mapa_japonesa", posicion: { x: 21, y: 9 }, zona: "zj_bambu", tipo: "excavacion", profundidad: 1, requisitos: [], cultura: "Japonesa" },
    { id: "hall_japonesa_33_cof", mapa: "mapa_japonesa", posicion: { x: 31, y: 12 }, zona: "zj_santuario", tipo: "cofre", profundidad: 1, requisitos: [], cultura: "Japonesa" },
    { id: "hall_japonesa_34_mir", mapa: "mapa_japonesa", posicion: { x: 8, y: 4 }, zona: "zj_aldea", tipo: "mirador", profundidad: 2, requisitos: [], cultura: "Japonesa" },
    { id: "hall_japonesa_35_a_l", mapa: "mapa_japonesa", posicion: { x: 18, y: 8 }, zona: "zj_bambu", tipo: "a_la_vista", profundidad: 1, requisitos: [], cultura: "Japonesa" },
    { id: "hall_japonesa_36_ocu", mapa: "mapa_japonesa", posicion: { x: 34, y: 18 }, zona: "zj_santuario", tipo: "oculto", profundidad: 2, requisitos: [], cultura: "Japonesa" },
    { id: "hall_japonesa_37_exc", mapa: "mapa_japonesa", posicion: { x: 10, y: 12 }, zona: "zj_aldea", tipo: "excavacion", profundidad: 2, requisitos: [], cultura: "Japonesa" },
    { id: "hall_japonesa_38_cof", mapa: "mapa_japonesa", posicion: { x: 14, y: 3 }, zona: "zj_bambu", tipo: "cofre", profundidad: 2, requisitos: [], cultura: "Japonesa" },
    { id: "hall_japonesa_39_mir", mapa: "mapa_japonesa", posicion: { x: 29, y: 5 }, zona: "zj_santuario", tipo: "mirador", profundidad: 2, requisitos: [], cultura: "Japonesa" }
  ]);

  reg("subzona_cueva_japonesa", [
    { id: "hall_cueva_japonesa_01_cue", mapa: "subzona_cueva_japonesa", posicion: { x: 6, y: 1 }, zona: "cueva", tipo: "cueva_camara", profundidad: 3, requisitos: [], cultura: "Japonesa" },
    { id: "hall_cueva_japonesa_02_cof", mapa: "subzona_cueva_japonesa", posicion: { x: 15, y: 2 }, zona: "cueva", tipo: "cofre", profundidad: 3, requisitos: [], cultura: "Japonesa" },
    { id: "hall_cueva_japonesa_03_ocu", mapa: "subzona_cueva_japonesa", posicion: { x: 1, y: 1 }, zona: "cueva", tipo: "oculto", profundidad: 3, requisitos: [], cultura: "Japonesa" },
    { id: "hall_cueva_japonesa_04_exc", mapa: "subzona_cueva_japonesa", posicion: { x: 10, y: 2 }, zona: "cueva", tipo: "excavacion", profundidad: 3, requisitos: [], cultura: "Japonesa" },
    { id: "hall_cueva_japonesa_05_a_l", mapa: "subzona_cueva_japonesa", posicion: { x: 8, y: 4 }, zona: "cueva", tipo: "a_la_vista", profundidad: 2, requisitos: [], cultura: "Japonesa" },
    { id: "hall_cueva_japonesa_06_cue", mapa: "subzona_cueva_japonesa", posicion: { x: 1, y: 5 }, zona: "cueva", tipo: "cueva_camara", profundidad: 3, requisitos: [], cultura: "Japonesa" },
    { id: "hall_cueva_japonesa_07_cof", mapa: "subzona_cueva_japonesa", posicion: { x: 10, y: 6 }, zona: "cueva", tipo: "cofre", profundidad: 2, requisitos: [], cultura: "Japonesa" },
    { id: "hall_cueva_japonesa_08_ocu", mapa: "subzona_cueva_japonesa", posicion: { x: 4, y: 3 }, zona: "cueva", tipo: "oculto", profundidad: 3, requisitos: [], cultura: "Japonesa" },
    { id: "hall_cueva_japonesa_09_exc", mapa: "subzona_cueva_japonesa", posicion: { x: 5, y: 6 }, zona: "cueva", tipo: "excavacion", profundidad: 3, requisitos: [], cultura: "Japonesa" }
  ]);

  reg("subzona_camara_japonesa", [
    { id: "hall_camara_japonesa_01_sit", mapa: "subzona_camara_japonesa", posicion: { x: 8, y: 1 }, zona: "camara", tipo: "cueva_camara", profundidad: 3, requisitos: [], sitioId: "sitio_japonesa_camara_altar", cultura: "Japonesa" },
    { id: "hall_camara_japonesa_02_cue", mapa: "subzona_camara_japonesa", posicion: { x: 1, y: 2 }, zona: "camara", tipo: "cueva_camara", profundidad: 3, requisitos: [], cultura: "Japonesa" },
    { id: "hall_camara_japonesa_03_cof", mapa: "subzona_camara_japonesa", posicion: { x: 15, y: 2 }, zona: "camara", tipo: "cofre", profundidad: 3, requisitos: [], cultura: "Japonesa" },
    { id: "hall_camara_japonesa_04_ocu", mapa: "subzona_camara_japonesa", posicion: { x: 6, y: 3 }, zona: "camara", tipo: "oculto", profundidad: 3, requisitos: [], cultura: "Japonesa" },
    { id: "hall_camara_japonesa_05_exc", mapa: "subzona_camara_japonesa", posicion: { x: 4, y: 1 }, zona: "camara", tipo: "excavacion", profundidad: 3, requisitos: [], cultura: "Japonesa" },
    { id: "hall_camara_japonesa_06_a_l", mapa: "subzona_camara_japonesa", posicion: { x: 3, y: 4 }, zona: "camara", tipo: "a_la_vista", profundidad: 1, requisitos: [], cultura: "Japonesa" },
    { id: "hall_camara_japonesa_07_cue", mapa: "subzona_camara_japonesa", posicion: { x: 11, y: 3 }, zona: "camara", tipo: "cueva_camara", profundidad: 3, requisitos: [], cultura: "Japonesa" },
    { id: "hall_camara_japonesa_08_cof", mapa: "subzona_camara_japonesa", posicion: { x: 10, y: 6 }, zona: "camara", tipo: "cofre", profundidad: 3, requisitos: [], cultura: "Japonesa" },
    { id: "hall_camara_japonesa_09_ocu", mapa: "subzona_camara_japonesa", posicion: { x: 3, y: 9 }, zona: "camara", tipo: "oculto", profundidad: 3, requisitos: [], cultura: "Japonesa" }
  ]);
})();

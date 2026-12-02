// === BANCO DE PUNTOS DE HALLAZGO: EGIPCIA ===
(function () {
  'use strict';
  const reg = window.Juego.datos.registrarHallazgosMapa;

  reg("mapa_egipcia", [
    { id: "hall_egipcia_01_puzzle", mapa: "mapa_egipcia", posicion: { x: 22, y: 14 }, zona: "ze_dunas", tipo: "tras_puzzle", profundidad: 3, requisitos: [], puzzleSlotId: "puzzle_egipcia", sitioId: "sitio_egipcia_monumento", cultura: "Egipcia" },
    { id: "hall_egipcia_02_npc", mapa: "mapa_egipcia", posicion: { x: 6, y: 10 }, zona: "ze_ribera", tipo: "obsequio_npc", profundidad: 1, requisitos: [], npcId: "npc_egipcia_guia", cultura: "Egipcia" },
    { id: "hall_egipcia_03_npc", mapa: "mapa_egipcia", posicion: { x: 20, y: 10 }, zona: "ze_dunas", tipo: "obsequio_npc", profundidad: 1, requisitos: [], npcId: "npc_egipcia_erudito", cultura: "Egipcia" },
    { id: "hall_egipcia_04_npc", mapa: "mapa_egipcia", posicion: { x: 27, y: 14 }, zona: "ze_necropoli", tipo: "obsequio_npc", profundidad: 1, requisitos: [], npcId: "npc_egipcia_guardian", cultura: "Egipcia" },
    { id: "hall_egipcia_05_sit", mapa: "mapa_egipcia", posicion: { x: 4, y: 4 }, zona: "ze_ribera", tipo: "a_la_vista", profundidad: 2, requisitos: [], sitioId: "sitio_egipcia_vestigio_1", cultura: "Egipcia" },
    { id: "hall_egipcia_06_sit", mapa: "mapa_egipcia", posicion: { x: 14, y: 13 }, zona: "ze_dunas", tipo: "a_la_vista", profundidad: 2, requisitos: [], sitioId: "sitio_egipcia_vestigio_2", cultura: "Egipcia" },
    { id: "hall_egipcia_07_sit", mapa: "mapa_egipcia", posicion: { x: 17, y: 5 }, zona: "ze_dunas", tipo: "cueva_camara", profundidad: 1, requisitos: [], sitioId: "sitio_egipcia_cueva", cultura: "Egipcia" },
    { id: "hall_egipcia_08_sit", mapa: "mapa_egipcia", posicion: { x: 31, y: 8 }, zona: "ze_necropoli", tipo: "cueva_camara", profundidad: 1, requisitos: [], sitioId: "sitio_egipcia_camara", cultura: "Egipcia" },
    { id: "hall_egipcia_09_sec", mapa: "mapa_egipcia", posicion: { x: 29, y: 1 }, zona: "ze_necropoli", tipo: "cofre", profundidad: 3, requisitos: [], cultura: "Egipcia" },
    { id: "hall_egipcia_10_a_l", mapa: "mapa_egipcia", posicion: { x: 2, y: 7 }, zona: "ze_ribera", tipo: "a_la_vista", profundidad: 1, requisitos: [], cultura: "Egipcia" },
    { id: "hall_egipcia_11_ocu", mapa: "mapa_egipcia", posicion: { x: 15, y: 22 }, zona: "ze_dunas", tipo: "oculto", profundidad: 3, requisitos: [], cultura: "Egipcia" },
    { id: "hall_egipcia_12_exc", mapa: "mapa_egipcia", posicion: { x: 34, y: 1 }, zona: "ze_necropoli", tipo: "excavacion", profundidad: 3, requisitos: [], cultura: "Egipcia" },
    { id: "hall_egipcia_13_cof", mapa: "mapa_egipcia", posicion: { x: 10, y: 2 }, zona: "ze_ribera", tipo: "cofre", profundidad: 3, requisitos: [], cultura: "Egipcia" },
    { id: "hall_egipcia_14_mir", mapa: "mapa_egipcia", posicion: { x: 24, y: 1 }, zona: "ze_dunas", tipo: "mirador", profundidad: 3, requisitos: [], cultura: "Egipcia" },
    { id: "hall_egipcia_15_a_l", mapa: "mapa_egipcia", posicion: { x: 27, y: 9 }, zona: "ze_necropoli", tipo: "a_la_vista", profundidad: 1, requisitos: [], cultura: "Egipcia" },
    { id: "hall_egipcia_16_ocu", mapa: "mapa_egipcia", posicion: { x: 1, y: 1 }, zona: "ze_ribera", tipo: "oculto", profundidad: 3, requisitos: [], cultura: "Egipcia" },
    { id: "hall_egipcia_17_exc", mapa: "mapa_egipcia", posicion: { x: 16, y: 1 }, zona: "ze_dunas", tipo: "excavacion", profundidad: 2, requisitos: [], cultura: "Egipcia" },
    { id: "hall_egipcia_18_cof", mapa: "mapa_egipcia", posicion: { x: 31, y: 3 }, zona: "ze_necropoli", tipo: "cofre", profundidad: 3, requisitos: [], cultura: "Egipcia" },
    { id: "hall_egipcia_19_mir", mapa: "mapa_egipcia", posicion: { x: 7, y: 1 }, zona: "ze_ribera", tipo: "mirador", profundidad: 3, requisitos: [], cultura: "Egipcia" },
    { id: "hall_egipcia_20_a_l", mapa: "mapa_egipcia", posicion: { x: 13, y: 6 }, zona: "ze_dunas", tipo: "a_la_vista", profundidad: 1, requisitos: [], cultura: "Egipcia" },
    { id: "hall_egipcia_21_ocu", mapa: "mapa_egipcia", posicion: { x: 26, y: 3 }, zona: "ze_necropoli", tipo: "oculto", profundidad: 3, requisitos: [], cultura: "Egipcia" },
    { id: "hall_egipcia_22_exc", mapa: "mapa_egipcia", posicion: { x: 6, y: 6 }, zona: "ze_ribera", tipo: "excavacion", profundidad: 2, requisitos: [], cultura: "Egipcia" },
    { id: "hall_egipcia_23_cof", mapa: "mapa_egipcia", posicion: { x: 20, y: 6 }, zona: "ze_dunas", tipo: "cofre", profundidad: 1, requisitos: [], cultura: "Egipcia" },
    { id: "hall_egipcia_24_mir", mapa: "mapa_egipcia", posicion: { x: 34, y: 5 }, zona: "ze_necropoli", tipo: "mirador", profundidad: 3, requisitos: [], cultura: "Egipcia" },
    { id: "hall_egipcia_25_a_l", mapa: "mapa_egipcia", posicion: { x: 4, y: 9 }, zona: "ze_ribera", tipo: "a_la_vista", profundidad: 1, requisitos: [], cultura: "Egipcia" },
    { id: "hall_egipcia_26_ocu", mapa: "mapa_egipcia", posicion: { x: 19, y: 22 }, zona: "ze_dunas", tipo: "oculto", profundidad: 3, requisitos: [], cultura: "Egipcia" },
    { id: "hall_egipcia_27_exc", mapa: "mapa_egipcia", posicion: { x: 34, y: 10 }, zona: "ze_necropoli", tipo: "excavacion", profundidad: 1, requisitos: [], cultura: "Egipcia" },
    { id: "hall_egipcia_28_cof", mapa: "mapa_egipcia", posicion: { x: 9, y: 9 }, zona: "ze_ribera", tipo: "cofre", profundidad: 2, requisitos: [], cultura: "Egipcia" },
    { id: "hall_egipcia_29_mir", mapa: "mapa_egipcia", posicion: { x: 20, y: 1 }, zona: "ze_dunas", tipo: "mirador", profundidad: 2, requisitos: [], cultura: "Egipcia" },
    { id: "hall_egipcia_30_a_l", mapa: "mapa_egipcia", posicion: { x: 25, y: 11 }, zona: "ze_necropoli", tipo: "a_la_vista", profundidad: 1, requisitos: [], cultura: "Egipcia" },
    { id: "hall_egipcia_31_ocu", mapa: "mapa_egipcia", posicion: { x: 1, y: 22 }, zona: "ze_ribera", tipo: "oculto", profundidad: 1, requisitos: [], cultura: "Egipcia" },
    { id: "hall_egipcia_32_exc", mapa: "mapa_egipcia", posicion: { x: 21, y: 9 }, zona: "ze_dunas", tipo: "excavacion", profundidad: 1, requisitos: [], cultura: "Egipcia" },
    { id: "hall_egipcia_33_cof", mapa: "mapa_egipcia", posicion: { x: 31, y: 12 }, zona: "ze_necropoli", tipo: "cofre", profundidad: 1, requisitos: [], cultura: "Egipcia" },
    { id: "hall_egipcia_34_mir", mapa: "mapa_egipcia", posicion: { x: 8, y: 4 }, zona: "ze_ribera", tipo: "mirador", profundidad: 2, requisitos: [], cultura: "Egipcia" },
    { id: "hall_egipcia_35_a_l", mapa: "mapa_egipcia", posicion: { x: 18, y: 8 }, zona: "ze_dunas", tipo: "a_la_vista", profundidad: 1, requisitos: [], cultura: "Egipcia" },
    { id: "hall_egipcia_36_ocu", mapa: "mapa_egipcia", posicion: { x: 26, y: 17 }, zona: "ze_necropoli", tipo: "oculto", profundidad: 2, requisitos: [], cultura: "Egipcia" },
    { id: "hall_egipcia_37_exc", mapa: "mapa_egipcia", posicion: { x: 10, y: 12 }, zona: "ze_ribera", tipo: "excavacion", profundidad: 2, requisitos: [], cultura: "Egipcia" },
    { id: "hall_egipcia_38_cof", mapa: "mapa_egipcia", posicion: { x: 14, y: 3 }, zona: "ze_dunas", tipo: "cofre", profundidad: 2, requisitos: [], cultura: "Egipcia" },
    { id: "hall_egipcia_39_mir", mapa: "mapa_egipcia", posicion: { x: 29, y: 5 }, zona: "ze_necropoli", tipo: "mirador", profundidad: 2, requisitos: [], cultura: "Egipcia" }
  ]);

  reg("subzona_cueva_egipcia", [
    { id: "hall_cueva_egipcia_01_cue", mapa: "subzona_cueva_egipcia", posicion: { x: 6, y: 1 }, zona: "cueva", tipo: "cueva_camara", profundidad: 3, requisitos: [], cultura: "Egipcia" },
    { id: "hall_cueva_egipcia_02_cof", mapa: "subzona_cueva_egipcia", posicion: { x: 15, y: 2 }, zona: "cueva", tipo: "cofre", profundidad: 3, requisitos: [], cultura: "Egipcia" },
    { id: "hall_cueva_egipcia_03_ocu", mapa: "subzona_cueva_egipcia", posicion: { x: 1, y: 1 }, zona: "cueva", tipo: "oculto", profundidad: 3, requisitos: [], cultura: "Egipcia" },
    { id: "hall_cueva_egipcia_04_exc", mapa: "subzona_cueva_egipcia", posicion: { x: 10, y: 2 }, zona: "cueva", tipo: "excavacion", profundidad: 3, requisitos: [], cultura: "Egipcia" },
    { id: "hall_cueva_egipcia_05_a_l", mapa: "subzona_cueva_egipcia", posicion: { x: 8, y: 4 }, zona: "cueva", tipo: "a_la_vista", profundidad: 2, requisitos: [], cultura: "Egipcia" },
    { id: "hall_cueva_egipcia_06_cue", mapa: "subzona_cueva_egipcia", posicion: { x: 1, y: 5 }, zona: "cueva", tipo: "cueva_camara", profundidad: 3, requisitos: [], cultura: "Egipcia" },
    { id: "hall_cueva_egipcia_07_cof", mapa: "subzona_cueva_egipcia", posicion: { x: 10, y: 6 }, zona: "cueva", tipo: "cofre", profundidad: 2, requisitos: [], cultura: "Egipcia" },
    { id: "hall_cueva_egipcia_08_ocu", mapa: "subzona_cueva_egipcia", posicion: { x: 4, y: 3 }, zona: "cueva", tipo: "oculto", profundidad: 3, requisitos: [], cultura: "Egipcia" },
    { id: "hall_cueva_egipcia_09_exc", mapa: "subzona_cueva_egipcia", posicion: { x: 5, y: 6 }, zona: "cueva", tipo: "excavacion", profundidad: 3, requisitos: [], cultura: "Egipcia" }
  ]);

  reg("subzona_camara_egipcia", [
    { id: "hall_camara_egipcia_01_sit", mapa: "subzona_camara_egipcia", posicion: { x: 8, y: 1 }, zona: "camara", tipo: "cueva_camara", profundidad: 3, requisitos: [], sitioId: "sitio_egipcia_camara_altar", cultura: "Egipcia" },
    { id: "hall_camara_egipcia_02_cue", mapa: "subzona_camara_egipcia", posicion: { x: 1, y: 2 }, zona: "camara", tipo: "cueva_camara", profundidad: 3, requisitos: [], cultura: "Egipcia" },
    { id: "hall_camara_egipcia_03_cof", mapa: "subzona_camara_egipcia", posicion: { x: 15, y: 2 }, zona: "camara", tipo: "cofre", profundidad: 3, requisitos: [], cultura: "Egipcia" },
    { id: "hall_camara_egipcia_04_ocu", mapa: "subzona_camara_egipcia", posicion: { x: 6, y: 3 }, zona: "camara", tipo: "oculto", profundidad: 3, requisitos: [], cultura: "Egipcia" },
    { id: "hall_camara_egipcia_05_exc", mapa: "subzona_camara_egipcia", posicion: { x: 4, y: 1 }, zona: "camara", tipo: "excavacion", profundidad: 3, requisitos: [], cultura: "Egipcia" },
    { id: "hall_camara_egipcia_06_a_l", mapa: "subzona_camara_egipcia", posicion: { x: 3, y: 4 }, zona: "camara", tipo: "a_la_vista", profundidad: 1, requisitos: [], cultura: "Egipcia" },
    { id: "hall_camara_egipcia_07_cue", mapa: "subzona_camara_egipcia", posicion: { x: 11, y: 3 }, zona: "camara", tipo: "cueva_camara", profundidad: 3, requisitos: [], cultura: "Egipcia" },
    { id: "hall_camara_egipcia_08_cof", mapa: "subzona_camara_egipcia", posicion: { x: 10, y: 6 }, zona: "camara", tipo: "cofre", profundidad: 3, requisitos: [], cultura: "Egipcia" },
    { id: "hall_camara_egipcia_09_ocu", mapa: "subzona_camara_egipcia", posicion: { x: 3, y: 9 }, zona: "camara", tipo: "oculto", profundidad: 3, requisitos: [], cultura: "Egipcia" }
  ]);
})();

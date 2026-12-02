// === BANCO DE PUNTOS DE HALLAZGO: NÓRDICA ===
(function () {
  'use strict';
  const reg = window.Juego.datos.registrarHallazgosMapa;

  reg("mapa_nordica", [
    { id: "hall_nordica_01_puzzle", mapa: "mapa_nordica", posicion: { x: 22, y: 14 }, zona: "zn_bosque", tipo: "tras_puzzle", profundidad: 3, requisitos: [], puzzleSlotId: "puzzle_nordica", sitioId: "sitio_nordica_monumento", cultura: "Nórdica" },
    { id: "hall_nordica_02_npc", mapa: "mapa_nordica", posicion: { x: 5, y: 10 }, zona: "zn_aldea", tipo: "obsequio_npc", profundidad: 1, requisitos: [], npcId: "npc_nordica_guia", cultura: "Nórdica" },
    { id: "hall_nordica_03_npc", mapa: "mapa_nordica", posicion: { x: 20, y: 13 }, zona: "zn_bosque", tipo: "obsequio_npc", profundidad: 1, requisitos: [], npcId: "npc_nordica_erudito", cultura: "Nórdica" },
    { id: "hall_nordica_04_npc", mapa: "mapa_nordica", posicion: { x: 9, y: 14 }, zona: "zn_aldea", tipo: "obsequio_npc", profundidad: 1, requisitos: [], npcId: "npc_nordica_cartografo", cultura: "Nórdica" },
    { id: "hall_nordica_05_sit", mapa: "mapa_nordica", posicion: { x: 4, y: 4 }, zona: "zn_aldea", tipo: "a_la_vista", profundidad: 3, requisitos: [], sitioId: "sitio_nordica_vestigio_1", cultura: "Nórdica" },
    { id: "hall_nordica_06_sit", mapa: "mapa_nordica", posicion: { x: 14, y: 13 }, zona: "zn_bosque", tipo: "a_la_vista", profundidad: 2, requisitos: [], sitioId: "sitio_nordica_vestigio_2", cultura: "Nórdica" },
    { id: "hall_nordica_07_sit", mapa: "mapa_nordica", posicion: { x: 17, y: 5 }, zona: "zn_bosque", tipo: "cueva_camara", profundidad: 1, requisitos: [], sitioId: "sitio_nordica_cueva", cultura: "Nórdica" },
    { id: "hall_nordica_08_sit", mapa: "mapa_nordica", posicion: { x: 31, y: 8 }, zona: "zn_santuario", tipo: "cueva_camara", profundidad: 1, requisitos: [], sitioId: "sitio_nordica_camara", cultura: "Nórdica" },
    { id: "hall_nordica_09_sec", mapa: "mapa_nordica", posicion: { x: 29, y: 1 }, zona: "zn_santuario", tipo: "cofre", profundidad: 3, requisitos: [], cultura: "Nórdica" },
    { id: "hall_nordica_10_a_l", mapa: "mapa_nordica", posicion: { x: 4, y: 12 }, zona: "zn_aldea", tipo: "a_la_vista", profundidad: 1, requisitos: [], cultura: "Nórdica" },
    { id: "hall_nordica_11_ocu", mapa: "mapa_nordica", posicion: { x: 15, y: 1 }, zona: "zn_bosque", tipo: "oculto", profundidad: 2, requisitos: [], cultura: "Nórdica" },
    { id: "hall_nordica_12_exc", mapa: "mapa_nordica", posicion: { x: 34, y: 1 }, zona: "zn_santuario", tipo: "excavacion", profundidad: 3, requisitos: [], cultura: "Nórdica" },
    { id: "hall_nordica_13_cof", mapa: "mapa_nordica", posicion: { x: 10, y: 2 }, zona: "zn_aldea", tipo: "cofre", profundidad: 2, requisitos: [], cultura: "Nórdica" },
    { id: "hall_nordica_14_mir", mapa: "mapa_nordica", posicion: { x: 24, y: 1 }, zona: "zn_bosque", tipo: "mirador", profundidad: 2, requisitos: [], cultura: "Nórdica" },
    { id: "hall_nordica_15_a_l", mapa: "mapa_nordica", posicion: { x: 28, y: 7 }, zona: "zn_santuario", tipo: "a_la_vista", profundidad: 1, requisitos: [], cultura: "Nórdica" },
    { id: "hall_nordica_16_ocu", mapa: "mapa_nordica", posicion: { x: 1, y: 1 }, zona: "zn_aldea", tipo: "oculto", profundidad: 3, requisitos: [], cultura: "Nórdica" },
    { id: "hall_nordica_17_exc", mapa: "mapa_nordica", posicion: { x: 12, y: 4 }, zona: "zn_bosque", tipo: "excavacion", profundidad: 2, requisitos: [], cultura: "Nórdica" },
    { id: "hall_nordica_18_cof", mapa: "mapa_nordica", posicion: { x: 31, y: 3 }, zona: "zn_santuario", tipo: "cofre", profundidad: 2, requisitos: [], cultura: "Nórdica" },
    { id: "hall_nordica_19_mir", mapa: "mapa_nordica", posicion: { x: 7, y: 1 }, zona: "zn_aldea", tipo: "mirador", profundidad: 3, requisitos: [], cultura: "Nórdica" },
    { id: "hall_nordica_20_a_l", mapa: "mapa_nordica", posicion: { x: 18, y: 2 }, zona: "zn_bosque", tipo: "a_la_vista", profundidad: 1, requisitos: [], cultura: "Nórdica" },
    { id: "hall_nordica_21_ocu", mapa: "mapa_nordica", posicion: { x: 34, y: 5 }, zona: "zn_santuario", tipo: "oculto", profundidad: 3, requisitos: [], cultura: "Nórdica" },
    { id: "hall_nordica_22_exc", mapa: "mapa_nordica", posicion: { x: 6, y: 6 }, zona: "zn_aldea", tipo: "excavacion", profundidad: 2, requisitos: [], cultura: "Nórdica" },
    { id: "hall_nordica_23_cof", mapa: "mapa_nordica", posicion: { x: 20, y: 6 }, zona: "zn_bosque", tipo: "cofre", profundidad: 1, requisitos: [], cultura: "Nórdica" },
    { id: "hall_nordica_24_mir", mapa: "mapa_nordica", posicion: { x: 26, y: 3 }, zona: "zn_santuario", tipo: "mirador", profundidad: 2, requisitos: [], cultura: "Nórdica" },
    { id: "hall_nordica_25_a_l", mapa: "mapa_nordica", posicion: { x: 2, y: 14 }, zona: "zn_aldea", tipo: "a_la_vista", profundidad: 1, requisitos: [], cultura: "Nórdica" },
    { id: "hall_nordica_26_ocu", mapa: "mapa_nordica", posicion: { x: 15, y: 22 }, zona: "zn_bosque", tipo: "oculto", profundidad: 1, requisitos: [], cultura: "Nórdica" },
    { id: "hall_nordica_27_exc", mapa: "mapa_nordica", posicion: { x: 34, y: 10 }, zona: "zn_santuario", tipo: "excavacion", profundidad: 1, requisitos: [], cultura: "Nórdica" },
    { id: "hall_nordica_28_cof", mapa: "mapa_nordica", posicion: { x: 2, y: 6 }, zona: "zn_aldea", tipo: "cofre", profundidad: 3, requisitos: [], cultura: "Nórdica" },
    { id: "hall_nordica_29_mir", mapa: "mapa_nordica", posicion: { x: 22, y: 3 }, zona: "zn_bosque", tipo: "mirador", profundidad: 2, requisitos: [], cultura: "Nórdica" },
    { id: "hall_nordica_30_a_l", mapa: "mapa_nordica", posicion: { x: 27, y: 10 }, zona: "zn_santuario", tipo: "a_la_vista", profundidad: 1, requisitos: [], cultura: "Nórdica" },
    { id: "hall_nordica_31_ocu", mapa: "mapa_nordica", posicion: { x: 1, y: 22 }, zona: "zn_aldea", tipo: "oculto", profundidad: 1, requisitos: [], cultura: "Nórdica" },
    { id: "hall_nordica_32_exc", mapa: "mapa_nordica", posicion: { x: 14, y: 6 }, zona: "zn_bosque", tipo: "excavacion", profundidad: 1, requisitos: [], cultura: "Nórdica" },
    { id: "hall_nordica_33_cof", mapa: "mapa_nordica", posicion: { x: 31, y: 12 }, zona: "zn_santuario", tipo: "cofre", profundidad: 1, requisitos: [], cultura: "Nórdica" },
    { id: "hall_nordica_34_mir", mapa: "mapa_nordica", posicion: { x: 8, y: 4 }, zona: "zn_aldea", tipo: "mirador", profundidad: 2, requisitos: [], cultura: "Nórdica" },
    { id: "hall_nordica_35_a_l", mapa: "mapa_nordica", posicion: { x: 23, y: 7 }, zona: "zn_bosque", tipo: "a_la_vista", profundidad: 1, requisitos: [], cultura: "Nórdica" },
    { id: "hall_nordica_36_ocu", mapa: "mapa_nordica", posicion: { x: 28, y: 18 }, zona: "zn_santuario", tipo: "oculto", profundidad: 3, requisitos: [{"tipo":"puerta","id":"pta_nordica_jefe"}], cultura: "Nórdica" },
    { id: "hall_nordica_37_exc", mapa: "mapa_nordica", posicion: { x: 8, y: 8 }, zona: "zn_aldea", tipo: "excavacion", profundidad: 2, requisitos: [], cultura: "Nórdica" },
    { id: "hall_nordica_38_cof", mapa: "mapa_nordica", posicion: { x: 17, y: 9 }, zona: "zn_bosque", tipo: "cofre", profundidad: 1, requisitos: [], cultura: "Nórdica" },
    { id: "hall_nordica_39_mir", mapa: "mapa_nordica", posicion: { x: 25, y: 12 }, zona: "zn_santuario", tipo: "mirador", profundidad: 1, requisitos: [], cultura: "Nórdica" }
  ]);

  reg("subzona_cueva_nordica", [
    { id: "hall_cueva_nordica_01_cue", mapa: "subzona_cueva_nordica", posicion: { x: 6, y: 1 }, zona: "cueva", tipo: "cueva_camara", profundidad: 3, requisitos: [], cultura: "Nórdica" },
    { id: "hall_cueva_nordica_02_cof", mapa: "subzona_cueva_nordica", posicion: { x: 15, y: 2 }, zona: "cueva", tipo: "cofre", profundidad: 3, requisitos: [], cultura: "Nórdica" },
    { id: "hall_cueva_nordica_03_ocu", mapa: "subzona_cueva_nordica", posicion: { x: 1, y: 1 }, zona: "cueva", tipo: "oculto", profundidad: 3, requisitos: [], cultura: "Nórdica" },
    { id: "hall_cueva_nordica_04_exc", mapa: "subzona_cueva_nordica", posicion: { x: 10, y: 2 }, zona: "cueva", tipo: "excavacion", profundidad: 3, requisitos: [], cultura: "Nórdica" },
    { id: "hall_cueva_nordica_05_a_l", mapa: "subzona_cueva_nordica", posicion: { x: 8, y: 4 }, zona: "cueva", tipo: "a_la_vista", profundidad: 2, requisitos: [], cultura: "Nórdica" },
    { id: "hall_cueva_nordica_06_cue", mapa: "subzona_cueva_nordica", posicion: { x: 1, y: 5 }, zona: "cueva", tipo: "cueva_camara", profundidad: 3, requisitos: [], cultura: "Nórdica" },
    { id: "hall_cueva_nordica_07_cof", mapa: "subzona_cueva_nordica", posicion: { x: 10, y: 6 }, zona: "cueva", tipo: "cofre", profundidad: 2, requisitos: [], cultura: "Nórdica" },
    { id: "hall_cueva_nordica_08_ocu", mapa: "subzona_cueva_nordica", posicion: { x: 4, y: 3 }, zona: "cueva", tipo: "oculto", profundidad: 3, requisitos: [], cultura: "Nórdica" },
    { id: "hall_cueva_nordica_09_exc", mapa: "subzona_cueva_nordica", posicion: { x: 5, y: 6 }, zona: "cueva", tipo: "excavacion", profundidad: 3, requisitos: [], cultura: "Nórdica" }
  ]);

  reg("subzona_camara_nordica", [
    { id: "hall_camara_nordica_01_sit", mapa: "subzona_camara_nordica", posicion: { x: 8, y: 1 }, zona: "camara", tipo: "cueva_camara", profundidad: 3, requisitos: [], sitioId: "sitio_nordica_camara_altar", cultura: "Nórdica" },
    { id: "hall_camara_nordica_02_cue", mapa: "subzona_camara_nordica", posicion: { x: 1, y: 2 }, zona: "camara", tipo: "cueva_camara", profundidad: 3, requisitos: [], cultura: "Nórdica" },
    { id: "hall_camara_nordica_03_cof", mapa: "subzona_camara_nordica", posicion: { x: 15, y: 2 }, zona: "camara", tipo: "cofre", profundidad: 3, requisitos: [], cultura: "Nórdica" },
    { id: "hall_camara_nordica_04_ocu", mapa: "subzona_camara_nordica", posicion: { x: 6, y: 3 }, zona: "camara", tipo: "oculto", profundidad: 3, requisitos: [], cultura: "Nórdica" },
    { id: "hall_camara_nordica_05_exc", mapa: "subzona_camara_nordica", posicion: { x: 4, y: 1 }, zona: "camara", tipo: "excavacion", profundidad: 3, requisitos: [], cultura: "Nórdica" },
    { id: "hall_camara_nordica_06_a_l", mapa: "subzona_camara_nordica", posicion: { x: 3, y: 4 }, zona: "camara", tipo: "a_la_vista", profundidad: 1, requisitos: [], cultura: "Nórdica" },
    { id: "hall_camara_nordica_07_cue", mapa: "subzona_camara_nordica", posicion: { x: 11, y: 3 }, zona: "camara", tipo: "cueva_camara", profundidad: 3, requisitos: [], cultura: "Nórdica" },
    { id: "hall_camara_nordica_08_cof", mapa: "subzona_camara_nordica", posicion: { x: 10, y: 6 }, zona: "camara", tipo: "cofre", profundidad: 3, requisitos: [], cultura: "Nórdica" },
    { id: "hall_camara_nordica_09_ocu", mapa: "subzona_camara_nordica", posicion: { x: 3, y: 9 }, zona: "camara", tipo: "oculto", profundidad: 3, requisitos: [], cultura: "Nórdica" }
  ]);

  reg("mapa_nordica_fiordo", [
    { id: "hall_nordica_fiordo_01_npc", mapa: "mapa_nordica_fiordo", posicion: { x: 8, y: 10 }, zona: "znf_costa", tipo: "obsequio_npc", profundidad: 1, requisitos: [], npcId: "npc_nordica_guardian", cultura: "Nórdica" },
    { id: "hall_nordica_fiordo_02_sec", mapa: "mapa_nordica_fiordo", posicion: { x: 29, y: 1 }, zona: "znf_ruinas", tipo: "cofre", profundidad: 3, requisitos: [], cultura: "Nórdica" },
    { id: "hall_nordica_fiordo_03_a_l", mapa: "mapa_nordica_fiordo", posicion: { x: 2, y: 3 }, zona: "znf_costa", tipo: "a_la_vista", profundidad: 1, requisitos: [], cultura: "Nórdica" },
    { id: "hall_nordica_fiordo_04_ocu", mapa: "mapa_nordica_fiordo", posicion: { x: 14, y: 1 }, zona: "znf_bosque", tipo: "oculto", profundidad: 3, requisitos: [], cultura: "Nórdica" },
    { id: "hall_nordica_fiordo_05_exc", mapa: "mapa_nordica_fiordo", posicion: { x: 34, y: 1 }, zona: "znf_ruinas", tipo: "excavacion", profundidad: 3, requisitos: [], cultura: "Nórdica" },
    { id: "hall_nordica_fiordo_06_cof", mapa: "mapa_nordica_fiordo", posicion: { x: 4, y: 1 }, zona: "znf_costa", tipo: "cofre", profundidad: 2, requisitos: [], cultura: "Nórdica" },
    { id: "hall_nordica_fiordo_07_mir", mapa: "mapa_nordica_fiordo", posicion: { x: 24, y: 1 }, zona: "znf_bosque", tipo: "mirador", profundidad: 3, requisitos: [], cultura: "Nórdica" },
    { id: "hall_nordica_fiordo_08_a_l", mapa: "mapa_nordica_fiordo", posicion: { x: 30, y: 8 }, zona: "znf_ruinas", tipo: "a_la_vista", profundidad: 1, requisitos: [], cultura: "Nórdica" },
    { id: "hall_nordica_fiordo_09_ocu", mapa: "mapa_nordica_fiordo", posicion: { x: 1, y: 22 }, zona: "znf_costa", tipo: "oculto", profundidad: 2, requisitos: [], cultura: "Nórdica" },
    { id: "hall_nordica_fiordo_10_exc", mapa: "mapa_nordica_fiordo", posicion: { x: 17, y: 3 }, zona: "znf_bosque", tipo: "excavacion", profundidad: 3, requisitos: [], cultura: "Nórdica" },
    { id: "hall_nordica_fiordo_11_cof", mapa: "mapa_nordica_fiordo", posicion: { x: 31, y: 3 }, zona: "znf_ruinas", tipo: "cofre", profundidad: 3, requisitos: [], cultura: "Nórdica" },
    { id: "hall_nordica_fiordo_12_mir", mapa: "mapa_nordica_fiordo", posicion: { x: 10, y: 1 }, zona: "znf_costa", tipo: "mirador", profundidad: 3, requisitos: [], cultura: "Nórdica" },
    { id: "hall_nordica_fiordo_13_a_l", mapa: "mapa_nordica_fiordo", posicion: { x: 12, y: 4 }, zona: "znf_bosque", tipo: "a_la_vista", profundidad: 2, requisitos: [], cultura: "Nórdica" },
    { id: "hall_nordica_fiordo_14_ocu", mapa: "mapa_nordica_fiordo", posicion: { x: 34, y: 5 }, zona: "znf_ruinas", tipo: "oculto", profundidad: 3, requisitos: [], cultura: "Nórdica" },
    { id: "hall_nordica_fiordo_15_exc", mapa: "mapa_nordica_fiordo", posicion: { x: 5, y: 4 }, zona: "znf_costa", tipo: "excavacion", profundidad: 2, requisitos: [], cultura: "Nórdica" },
    { id: "hall_nordica_fiordo_16_cof", mapa: "mapa_nordica_fiordo", posicion: { x: 20, y: 6 }, zona: "znf_bosque", tipo: "cofre", profundidad: 3, requisitos: [], cultura: "Nórdica" },
    { id: "hall_nordica_fiordo_17_mir", mapa: "mapa_nordica_fiordo", posicion: { x: 26, y: 3 }, zona: "znf_ruinas", tipo: "mirador", profundidad: 2, requisitos: [], cultura: "Nórdica" },
    { id: "hall_nordica_fiordo_18_a_l", mapa: "mapa_nordica_fiordo", posicion: { x: 3, y: 6 }, zona: "znf_costa", tipo: "a_la_vista", profundidad: 1, requisitos: [], cultura: "Nórdica" },
    { id: "hall_nordica_fiordo_19_ocu", mapa: "mapa_nordica_fiordo", posicion: { x: 14, y: 22 }, zona: "znf_bosque", tipo: "oculto", profundidad: 3, requisitos: [], cultura: "Nórdica" },
    { id: "hall_nordica_fiordo_20_exc", mapa: "mapa_nordica_fiordo", posicion: { x: 27, y: 7 }, zona: "znf_ruinas", tipo: "excavacion", profundidad: 2, requisitos: [], cultura: "Nórdica" },
    { id: "hall_nordica_fiordo_21_cof", mapa: "mapa_nordica_fiordo", posicion: { x: 8, y: 7 }, zona: "znf_costa", tipo: "cofre", profundidad: 2, requisitos: [], cultura: "Nórdica" },
    { id: "hall_nordica_fiordo_22_mir", mapa: "mapa_nordica_fiordo", posicion: { x: 20, y: 1 }, zona: "znf_bosque", tipo: "mirador", profundidad: 3, requisitos: [], cultura: "Nórdica" },
    { id: "hall_nordica_fiordo_23_a_l", mapa: "mapa_nordica_fiordo", posicion: { x: 33, y: 9 }, zona: "znf_ruinas", tipo: "a_la_vista", profundidad: 1, requisitos: [], cultura: "Nórdica" },
    { id: "hall_nordica_fiordo_24_ocu", mapa: "mapa_nordica_fiordo", posicion: { x: 9, y: 22 }, zona: "znf_costa", tipo: "oculto", profundidad: 3, requisitos: [], cultura: "Nórdica" },
    { id: "hall_nordica_fiordo_25_exc", mapa: "mapa_nordica_fiordo", posicion: { x: 14, y: 6 }, zona: "znf_bosque", tipo: "excavacion", profundidad: 2, requisitos: [], cultura: "Nórdica" },
    { id: "hall_nordica_fiordo_26_cof", mapa: "mapa_nordica_fiordo", posicion: { x: 25, y: 11 }, zona: "znf_ruinas", tipo: "cofre", profundidad: 2, requisitos: [], cultura: "Nórdica" },
    { id: "hall_nordica_fiordo_27_mir", mapa: "mapa_nordica_fiordo", posicion: { x: 7, y: 2 }, zona: "znf_costa", tipo: "mirador", profundidad: 2, requisitos: [], cultura: "Nórdica" },
    { id: "hall_nordica_fiordo_28_a_l", mapa: "mapa_nordica_fiordo", posicion: { x: 23, y: 7 }, zona: "znf_bosque", tipo: "a_la_vista", profundidad: 2, requisitos: [], cultura: "Nórdica" },
    { id: "hall_nordica_fiordo_29_ocu", mapa: "mapa_nordica_fiordo", posicion: { x: 34, y: 18 }, zona: "znf_ruinas", tipo: "oculto", profundidad: 3, requisitos: [], cultura: "Nórdica" },
    { id: "hall_nordica_fiordo_30_exc", mapa: "mapa_nordica_fiordo", posicion: { x: 9, y: 10 }, zona: "znf_costa", tipo: "excavacion", profundidad: 1, requisitos: [], cultura: "Nórdica" }
  ]);
})();

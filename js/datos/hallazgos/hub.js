// === BANCO DE PUNTOS DE HALLAZGO: ENCRUCIJADA CENTRAL ===
(function () {
  'use strict';
  const reg = window.Juego.datos.registrarHallazgosMapa;

  reg("hub_encrucijada", [
    { id: "hall_hub_encrucijada_01_npc", mapa: "hub_encrucijada", posicion: { x: 12, y: 9 }, zona: "plaza_central", tipo: "obsequio_npc", profundidad: 1, requisitos: [], npcId: "npc_guia_encrucijada" },
    { id: "hall_hub_encrucijada_02_viaj", mapa: "hub_encrucijada", posicion: { x: 18, y: 9 }, zona: "plaza_central", tipo: "viajero", profundidad: 2, requisitos: [], npcId: "npc_mercader_ejemplo" },
    { id: "hall_hub_encrucijada_03_mir", mapa: "hub_encrucijada", posicion: { x: 10, y: 3 }, zona: "plaza_central", tipo: "mirador", profundidad: 2, requisitos: [], sitioId: "sitio_mirador_encrucijada" },
    { id: "hall_hub_encrucijada_04_sit", mapa: "hub_encrucijada", posicion: { x: 18, y: 3 }, zona: "plaza_central", tipo: "cueva_camara", profundidad: 1, requisitos: [], sitioId: "sitio_cueva_encrucijada" },
    { id: "hall_hub_encrucijada_05_sec", mapa: "hub_encrucijada", posicion: { x: 2, y: 14 }, zona: "ala_oeste", tipo: "cofre", profundidad: 3, requisitos: [] },
    { id: "hall_hub_encrucijada_06_a_l", mapa: "hub_encrucijada", posicion: { x: 2, y: 4 }, zona: "ala_oeste", tipo: "a_la_vista", profundidad: 1, requisitos: [] },
    { id: "hall_hub_encrucijada_07_ocu", mapa: "hub_encrucijada", posicion: { x: 9, y: 18 }, zona: "plaza_central", tipo: "oculto", profundidad: 2, requisitos: [] },
    { id: "hall_hub_encrucijada_08_exc", mapa: "hub_encrucijada", posicion: { x: 23, y: 1 }, zona: "ala_este", tipo: "excavacion", profundidad: 3, requisitos: [] },
    { id: "hall_hub_encrucijada_09_cof", mapa: "hub_encrucijada", posicion: { x: 4, y: 1 }, zona: "ala_oeste", tipo: "cofre", profundidad: 2, requisitos: [] },
    { id: "hall_hub_encrucijada_10_mir", mapa: "hub_encrucijada", posicion: { x: 16, y: 1 }, zona: "plaza_central", tipo: "mirador", profundidad: 1, requisitos: [] },
    { id: "hall_hub_encrucijada_11_a_l", mapa: "hub_encrucijada", posicion: { x: 25, y: 4 }, zona: "ala_este", tipo: "a_la_vista", profundidad: 1, requisitos: [] },
    { id: "hall_hub_encrucijada_12_ocu", mapa: "hub_encrucijada", posicion: { x: 1, y: 17 }, zona: "ala_oeste", tipo: "oculto", profundidad: 3, requisitos: [{"tipo":"secreto","id":"sec_muro_hub"}] },
    { id: "hall_hub_encrucijada_13_exc", mapa: "hub_encrucijada", posicion: { x: 13, y: 6 }, zona: "plaza_central", tipo: "excavacion", profundidad: 2, requisitos: [] },
    { id: "hall_hub_encrucijada_14_cof", mapa: "hub_encrucijada", posicion: { x: 22, y: 7 }, zona: "ala_este", tipo: "cofre", profundidad: 1, requisitos: [] },
    { id: "hall_hub_encrucijada_15_mir", mapa: "hub_encrucijada", posicion: { x: 8, y: 1 }, zona: "ala_oeste", tipo: "mirador", profundidad: 2, requisitos: [] },
    { id: "hall_hub_encrucijada_16_a_l", mapa: "hub_encrucijada", posicion: { x: 13, y: 2 }, zona: "plaza_central", tipo: "a_la_vista", profundidad: 1, requisitos: [] }
  ]);

  reg("subzona_cueva_encrucijada", [
    { id: "hall_cueva_encrucijada_01_puzzle", mapa: "subzona_cueva_encrucijada", posicion: { x: 9, y: 4 }, zona: "cueva", tipo: "tras_puzzle", profundidad: 3, requisitos: [], puzzleSlotId: "puzzle_gruta_ecos", sitioId: "sitio_puzzle_gruta" },
    { id: "hall_cueva_encrucijada_02_sit", mapa: "subzona_cueva_encrucijada", posicion: { x: 4, y: 6 }, zona: "cueva", tipo: "cueva_camara", profundidad: 3, requisitos: [], sitioId: "sitio_vestigio_gruta" },
    { id: "hall_cueva_encrucijada_03_cue", mapa: "subzona_cueva_encrucijada", posicion: { x: 6, y: 1 }, zona: "cueva", tipo: "cueva_camara", profundidad: 3, requisitos: [] },
    { id: "hall_cueva_encrucijada_04_cof", mapa: "subzona_cueva_encrucijada", posicion: { x: 15, y: 2 }, zona: "cueva", tipo: "cofre", profundidad: 3, requisitos: [] },
    { id: "hall_cueva_encrucijada_05_ocu", mapa: "subzona_cueva_encrucijada", posicion: { x: 1, y: 1 }, zona: "cueva", tipo: "oculto", profundidad: 3, requisitos: [] },
    { id: "hall_cueva_encrucijada_06_exc", mapa: "subzona_cueva_encrucijada", posicion: { x: 10, y: 2 }, zona: "cueva", tipo: "excavacion", profundidad: 3, requisitos: [] },
    { id: "hall_cueva_encrucijada_07_a_l", mapa: "subzona_cueva_encrucijada", posicion: { x: 8, y: 4 }, zona: "cueva", tipo: "a_la_vista", profundidad: 2, requisitos: [] },
    { id: "hall_cueva_encrucijada_08_cue", mapa: "subzona_cueva_encrucijada", posicion: { x: 1, y: 5 }, zona: "cueva", tipo: "cueva_camara", profundidad: 3, requisitos: [] },
    { id: "hall_cueva_encrucijada_09_cof", mapa: "subzona_cueva_encrucijada", posicion: { x: 10, y: 6 }, zona: "cueva", tipo: "cofre", profundidad: 2, requisitos: [] }
  ]);
})();

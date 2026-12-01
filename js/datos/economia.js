// === DATOS DE ECONOMIA, TIENDAS, BOTINES Y MEJORAS PERMANENTES (FASE 4) ===
(function () {
  'use strict';
  const datos = window.Juego.datos;

  // Mejoras permanentes de combate (separadas de Vestuario/cosméticos)
  datos.MEJORAS_PERSONAJE = {
    mej_entrenamiento_i: {
      id: 'mej_entrenamiento_i',
      nombre: 'Disciplina Marcial I',
      categoria: 'personaje',
      costoMonedas: 45,
      costoEsencia: 1,
      minJefes: 0,
      bonos: { ataqueCarta: 1, defensaCarta: 0, vidaCarta: 0 },
      descripcion: 'Aumenta +1 el Ataque de todas tus cartas en combate.'
    },
    mej_temple_i: {
      id: 'mej_temple_i',
      nombre: 'Temple de Guardián I',
      categoria: 'personaje',
      costoMonedas: 48,
      costoEsencia: 1,
      minJefes: 0,
      bonos: { ataqueCarta: 0, defensaCarta: 1, vidaCarta: 0 },
      descripcion: 'Aumenta +1 la Defensa de todas tus cartas en combate.'
    },
    mej_vitalidad_i: {
      id: 'mej_vitalidad_i',
      nombre: 'Vigor del Viajero I',
      categoria: 'personaje',
      costoMonedas: 50,
      costoEsencia: 1,
      minJefes: 0,
      bonos: { ataqueCarta: 0, defensaCarta: 0, vidaCarta: 3 },
      descripcion: 'Otorga +3 de Vida máxima a todas tus cartas.'
    },
    mej_maestria_estelar: {
      id: 'mej_maestria_estelar',
      nombre: 'Maestría Elemental',
      categoria: 'personaje',
      costoMonedas: 95,
      costoEsencia: 4,
      minJefes: 1,
      bonos: { ataqueCarta: 2, defensaCarta: 1, vidaCarta: 4 },
      descripcion: 'Tras vencer 1 jefe: +2 ATQ, +1 DEF y +4 VIDA a todas tus cartas.'
    }
  };

  // Mejoras permanentes de exploración (economía/tasación/cartografía)
  datos.MEJORAS_EXPLORACION_ECONOMIA = {
    exp_ojo_tasador: {
      id: 'exp_ojo_tasador',
      nombre: 'Ojo de Tasador',
      categoria: 'exploracion',
      costoMonedas: 40,
      costoEsencia: 1,
      minCartas: 4,
      descripcion: 'Aumenta +25% las monedas obtenidas en duelos, tesoros y venta de duplicados.'
    },
    exp_bolsa_alquimica: {
      id: 'exp_bolsa_alquimica',
      nombre: 'Alambique Portátil',
      categoria: 'exploracion',
      costoMonedas: 55,
      costoEsencia: 0,
      minCartas: 6,
      descripcion: 'Otorga +1 de Esencia adicional en cada victoria contra jefe o tesoro mayor.'
    }
  };

  // Atajos o pasajes rápidos desbloqueables con monedas (viaje rápido desde el menú/tienda a zonas exploradas)
  datos.ATAJOS_PAGABLES = [
    {
      id: 'atajo_norte_nordica',
      nombre: 'Salvoconducto del Norte',
      mapaDestino: 'mapa_nordica',
      posicionDestino: { x: 9, y: 12 },
      costoMonedas: 35,
      descripcion: 'Desbloquea traslado directo pagado hacia Tierras Nórdicas desde la Encrucijada.'
    },
    {
      id: 'atajo_sur_mexica',
      nombre: 'Salvoconducto del Sur',
      mapaDestino: 'mapa_mexica',
      posicionDestino: { x: 9, y: 2 },
      costoMonedas: 35,
      descripcion: 'Desbloquea traslado directo pagado hacia el Valle Mexica desde la Encrucijada.'
    },
    {
      id: 'atajo_este_china',
      nombre: 'Salvoconducto del Este',
      mapaDestino: 'mapa_china',
      posicionDestino: { x: 2, y: 7 },
      costoMonedas: 40,
      descripcion: 'Desbloquea traslado directo pagado hacia la Costa Celestial China.'
    }
  ];

  // Tablas de botín
  datos.BOTIN_DUELO = {
    porRareza: {
      comun: { monedas: 16, esencia: 1, probReliquia: 0.10, poolReliquias: ['rel_piedra_afilada', 'rel_broquel_hierro', 'rel_raiz_vital'] },
      rara: { monedas: 24, esencia: 2, probReliquia: 0.18, poolReliquias: ['rel_pergamino_aprendiz', 'rel_esquirla_escarcha', 'rel_ascua_perpetua'] },
      epica: { monedas: 36, esencia: 3, probReliquia: 0.28, poolReliquias: ['rel_lente_rompeescudos', 'rel_foco_arcano', 'rel_talisman_tormenta'] }
    }
  };

  datos.BOTIN_JEFE = {
    jefe_surtr: {
      monedas: 60,
      esencia: 4,
      reliquiasPrimeraVictoria: ['rel_corazon_glaciar'],
      poolReliquiasRepetido: ['rel_lente_rompeescudos', 'rel_estandarte_nordico']
    },
    jefe_tezcatlipoca: {
      monedas: 65,
      esencia: 4,
      reliquiasPrimeraVictoria: ['rel_obsidiana_mexica'],
      poolReliquiasRepetido: ['rel_reloj_arena', 'rel_corona_solar']
    },
    jefe_ao_guang: {
      monedas: 75,
      esencia: 5,
      reliquiasPrimeraVictoria: ['rel_sello_celestial_chino'],
      poolReliquiasRepetido: ['rel_filo_cataclismo', 'rel_diadema_maestro']
    }
  };

  // Inventario progresivo de mercaderes por etapa (minCartas / minJefes)
  datos.TIENDAS = {
    tienda_encrucijada: {
      id: 'tienda_encrucijada',
      nombre: 'Bazar Errante de Naira',
      descripcion: 'Reliquias, esencia, pasajes y mejoras permanentes que crecen con tu progreso.',
      articulos: [
        // Etapa inicial (0+ cartas / 0 jefes)
        { id: 'art_rel_piedra', tipo: 'reliquia', reliquiaId: 'rel_piedra_afilada', minCartas: 0, minJefes: 0 },
        { id: 'art_rel_broquel', tipo: 'reliquia', reliquiaId: 'rel_broquel_hierro', minCartas: 0, minJefes: 0 },
        { id: 'art_rel_raiz', tipo: 'reliquia', reliquiaId: 'rel_raiz_vital', minCartas: 0, minJefes: 0 },
        { id: 'art_rel_pergamino', tipo: 'reliquia', reliquiaId: 'rel_pergamino_aprendiz', minCartas: 0, minJefes: 0 },
        { id: 'art_paquete_esencia', tipo: 'esencia', nombre: 'Frasco de Esencia Astral (x3)', cantidad: 3, precioMonedas: 36, precioEsencia: 0, minCartas: 0, minJefes: 0, repetible: true },
        // Etapa intermedia (5+ cartas)
        { id: 'art_rel_escarcha', tipo: 'reliquia', reliquiaId: 'rel_esquirla_escarcha', minCartas: 5, minJefes: 0 },
        { id: 'art_rel_ascua', tipo: 'reliquia', reliquiaId: 'rel_ascua_perpetua', minCartas: 5, minJefes: 0 },
        { id: 'art_rel_tormenta', tipo: 'reliquia', reliquiaId: 'rel_talisman_tormenta', minCartas: 5, minJefes: 0 },
        { id: 'art_rel_lente', tipo: 'reliquia', reliquiaId: 'rel_lente_rompeescudos', minCartas: 6, minJefes: 0 },
        { id: 'art_rel_foco', tipo: 'reliquia', reliquiaId: 'rel_foco_arcano', minCartas: 6, minJefes: 0 },
        { id: 'art_rel_reloj', tipo: 'reliquia', reliquiaId: 'rel_reloj_arena', minCartas: 8, minJefes: 0 },
        // Etapa veterana (1+ jefe o 12+ cartas)
        { id: 'art_rel_corona', tipo: 'reliquia', reliquiaId: 'rel_corona_solar', minCartas: 10, minJefes: 0 },
        { id: 'art_rel_egida', tipo: 'reliquia', reliquiaId: 'rel_egida_olimpica', minCartas: 12, minJefes: 1 },
        { id: 'art_rel_cetro', tipo: 'reliquia', reliquiaId: 'rel_cetro_astral', minCartas: 12, minJefes: 1 },
        { id: 'art_rel_filo', tipo: 'reliquia', reliquiaId: 'rel_filo_cataclismo', minCartas: 15, minJefes: 1 },
        { id: 'art_rel_diadema', tipo: 'reliquia', reliquiaId: 'rel_diadema_maestro', minCartas: 15, minJefes: 1 },
        { id: 'art_rel_codice', tipo: 'reliquia', reliquiaId: 'rel_codice_eterno', minCartas: 18, minJefes: 2 }
      ]
    }
  };
})();

// === CATALOGO DE RELIQUIAS (FASE 4) ===
// Tipos de efecto: ataque, defensa, vida, dano_rasgo, menos_enfriamiento, potencia_habilidad, bono_xp, afinidad_elemental
// Compatibilidad: { tipo: 'universal' } | { tipo: 'elemento', elemento } | { tipo: 'cultura', cultura }
(function () {
  'use strict';
  const datos = window.Juego.datos;

  datos.RELIQUIAS = [
    // --- COMUNES (7) ---
    {
      id: 'rel_piedra_afilada',
      nombre: 'Piedra Afilada del Alba',
      rareza: 'comun',
      compatibilidad: { tipo: 'universal' },
      efecto: { tipo: 'ataque', valor: 2 },
      precioMonedas: 30,
      precioEsencia: 0,
      descripcion: 'Aumenta +2 el Ataque de la carta equipada.'
    },
    {
      id: 'rel_broquel_hierro',
      nombre: 'Broquel de Bronce Antiguo',
      rareza: 'comun',
      compatibilidad: { tipo: 'universal' },
      efecto: { tipo: 'defensa', valor: 2 },
      precioMonedas: 30,
      precioEsencia: 0,
      descripcion: 'Aumenta +2 la Defensa de la carta equipada.'
    },
    {
      id: 'rel_raiz_vital',
      nombre: 'Raíz de Vitalidad',
      rareza: 'comun',
      compatibilidad: { tipo: 'universal' },
      efecto: { tipo: 'vida', valor: 5 },
      precioMonedas: 32,
      precioEsencia: 0,
      descripcion: 'Otorga +5 de Vida máxima a la carta equipada.'
    },
    {
      id: 'rel_pergamino_aprendiz',
      nombre: 'Pergamino del Aprendiz',
      rareza: 'comun',
      compatibilidad: { tipo: 'universal' },
      efecto: { tipo: 'bono_xp', valor: 25 },
      precioMonedas: 35,
      precioEsencia: 1,
      descripcion: 'Otorga +25% XP al ganar combates contra jefes.'
    },
    {
      id: 'rel_esquirla_escarcha',
      nombre: 'Esquirla de Escarcha',
      rareza: 'comun',
      compatibilidad: { tipo: 'universal' },
      efecto: { tipo: 'afinidad_elemental', elemento: 'hielo' },
      precioMonedas: 40,
      precioEsencia: 2,
      descripcion: 'Añade afinidad de Hielo como 2.º elemento si la carta solo tiene uno.'
    },
    {
      id: 'rel_ascua_perpetua',
      nombre: 'Ascua Perpetua',
      rareza: 'comun',
      compatibilidad: { tipo: 'universal' },
      efecto: { tipo: 'afinidad_elemental', elemento: 'fuego' },
      precioMonedas: 40,
      precioEsencia: 2,
      descripcion: 'Añade afinidad de Fuego como 2.º elemento si la carta solo tiene uno.'
    },
    {
      id: 'rel_talisman_tormenta',
      nombre: 'Talismán de Tormenta',
      rareza: 'comun',
      compatibilidad: { tipo: 'universal' },
      efecto: { tipo: 'afinidad_elemental', elemento: 'rayo' },
      precioMonedas: 40,
      precioEsencia: 2,
      descripcion: 'Añade afinidad de Rayo como 2.º elemento si la carta solo tiene uno.'
    },

    // --- RARAS (7) ---
    {
      id: 'rel_lente_rompeescudos',
      nombre: 'Lente Rompeescudos',
      rareza: 'rara',
      compatibilidad: { tipo: 'universal' },
      efecto: { tipo: 'dano_rasgo', valor: 4 },
      precioMonedas: 55,
      precioEsencia: 3,
      descripcion: 'Inflige +4 de daño adicional al golpear un rasgo de jefe.'
    },
    {
      id: 'rel_reloj_arena',
      nombre: 'Reloj de Arena Celestial',
      rareza: 'rara',
      compatibilidad: { tipo: 'universal' },
      efecto: { tipo: 'menos_enfriamiento', valor: 1 },
      precioMonedas: 60,
      precioEsencia: 3,
      descripcion: 'Reduce en 1 turno el enfriamiento de habilidades activas (mínimo 1).'
    },
    {
      id: 'rel_foco_arcano',
      nombre: 'Foco de Resonancia',
      rareza: 'rara',
      compatibilidad: { tipo: 'universal' },
      efecto: { tipo: 'potencia_habilidad', valor: 3 },
      precioMonedas: 55,
      precioEsencia: 2,
      descripcion: 'Potencia en +3 la habilidad propia de la carta equipada.'
    },
    {
      id: 'rel_corona_solar',
      nombre: 'Emblema Solar Radiante',
      rareza: 'rara',
      compatibilidad: { tipo: 'elemento', elemento: 'luz' },
      efecto: { tipo: 'ataque', valor: 4 },
      precioMonedas: 50,
      precioEsencia: 2,
      descripcion: 'Solo cartas de Luz: +4 de Ataque.'
    },
    {
      id: 'rel_corazon_glaciar',
      nombre: 'Corazón del Glaciar',
      rareza: 'rara',
      compatibilidad: { tipo: 'elemento', elemento: 'hielo' },
      efecto: { tipo: 'dano_rasgo', valor: 5 },
      precioMonedas: 58,
      precioEsencia: 3,
      descripcion: 'Solo cartas de Hielo: +5 de daño contra rasgos de jefe.'
    },
    {
      id: 'rel_estandarte_nordico',
      nombre: 'Estandarte del Norte',
      rareza: 'rara',
      compatibilidad: { tipo: 'cultura', cultura: 'nordica' },
      efecto: { tipo: 'vida', valor: 9 },
      precioMonedas: 52,
      precioEsencia: 2,
      descripcion: 'Solo deidades Nórdicas: +9 de Vida máxima.'
    },
    {
      id: 'rel_sello_celestial_chino',
      nombre: 'Sello de Jade Imperial',
      rareza: 'rara',
      compatibilidad: { tipo: 'cultura', cultura: 'china' },
      efecto: { tipo: 'defensa', valor: 4 },
      precioMonedas: 52,
      precioEsencia: 2,
      descripcion: 'Solo deidades Chinas: +4 de Defensa.'
    },

    // --- EPICAS (6) ---
    {
      id: 'rel_cetro_astral',
      nombre: 'Cetro del Firmamento',
      rareza: 'epica',
      compatibilidad: { tipo: 'universal' },
      efecto: { tipo: 'afinidad_elemental', elemento: 'cosmos' },
      precioMonedas: 85,
      precioEsencia: 5,
      descripcion: 'Añade afinidad de Cosmos como 2.º elemento si la carta solo tiene uno.'
    },
    {
      id: 'rel_filo_cataclismo',
      nombre: 'Filo Ruptura-Escudos',
      rareza: 'epica',
      compatibilidad: { tipo: 'universal' },
      efecto: { tipo: 'dano_rasgo', valor: 7 },
      precioMonedas: 95,
      precioEsencia: 6,
      descripcion: 'Inflige +7 de daño adicional al impactar rasgos de jefe.'
    },
    {
      id: 'rel_diadema_maestro',
      nombre: 'Diadema del Sabio Supremo',
      rareza: 'epica',
      compatibilidad: { tipo: 'universal' },
      efecto: { tipo: 'potencia_habilidad', valor: 5 },
      precioMonedas: 90,
      precioEsencia: 5,
      descripcion: 'Incrementa en +5 el poder de la habilidad de la carta.'
    },
    {
      id: 'rel_codice_eterno',
      nombre: 'Códice de los Inmortales',
      rareza: 'epica',
      compatibilidad: { tipo: 'universal' },
      efecto: { tipo: 'bono_xp', valor: 50 },
      precioMonedas: 80,
      precioEsencia: 5,
      descripcion: 'Otorga +50% XP adicional al vencer a un jefe.'
    },
    {
      id: 'rel_obsidiana_mexica',
      nombre: 'Espejo de Obsidiana Real',
      rareza: 'epica',
      compatibilidad: { tipo: 'cultura', cultura: 'mexica' },
      efecto: { tipo: 'ataque', valor: 5 },
      precioMonedas: 82,
      precioEsencia: 4,
      descripcion: 'Solo deidades Mexicas: +5 de Ataque.'
    },
    {
      id: 'rel_egida_olimpica',
      nombre: 'Égida del Olimpo',
      rareza: 'epica',
      compatibilidad: { tipo: 'cultura', cultura: 'griega' },
      efecto: { tipo: 'defensa', valor: 5 },
      precioMonedas: 82,
      precioEsencia: 4,
      descripcion: 'Solo deidades Griegas: +5 de Defensa.'
    }
  ];
})();

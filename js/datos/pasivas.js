// === CATALOGO DE HABILIDADES PASIVAS DE PERSONAJES BASE (FASE 2) ===
(function () {
  'use strict';
  const Juego = window.Juego;
  const datos = Juego.datos;

  const PASIVAS_LISTA = [
    {
      id: 'pasiva_rastreador',
      oficio: 'rastreador',
      nombre: 'Instinto de Rastro',
      icono: '🔎',
      ambito: 'exploracion',
      resumenCorto: 'Amplía el radio del destello de hallazgos ocultos (+2 casillas, tope 6).',
      descripcion:
        'Aumenta el alcance visual del destello que delata hallazgos y pasadizos ocultos cercanos. No revela secretos sin examinarlos ni omite requisitos.',
      efectoDeclarativo: {
        tipo: 'radio_destello_oculto',
        operacion: 'sumar',
        claveConfig: 'RASTREADOR'
      },
      configClave: 'RASTREADOR',
      tope: 'Tope máximo: radio total de 6 casillas.'
    },
    {
      id: 'pasiva_erudito',
      oficio: 'erudito',
      nombre: 'Lectura Metódica',
      icono: '📜',
      ambito: 'puzles',
      resumenCorto: 'Al pedir ayuda en un puzle, desbloquea de una vez la pista inicial y la 2.ª.',
      descripcion:
        'Al solicitar la primera pista gratuita de un mecanismo, deduce también el segundo nivel de pista sin costo adicional. El nivel 3 concreto conserva sus reglas y nunca resuelve el puzle automáticamente.',
      efectoDeclarativo: {
        tipo: 'pista_doble_inicial',
        operacion: 'minimo_nivel',
        claveConfig: 'ERUDITO'
      },
      configClave: 'ERUDITO',
      tope: 'Tope: máximo hasta el nivel 2 de pista (nunca desbloquea gratis el nivel 3).'
    },
    {
      id: 'pasiva_mercader',
      oficio: 'mercader',
      nombre: 'Trato Afinado',
      icono: '🪙',
      ambito: 'economia',
      resumenCorto: '+12% monedas al ganar botines/tesoros y -10% en precios de tienda (con tope).',
      descripcion:
        'Mejora moderadamente las ganancias en monedas y reduce el precio en monedas de las tiendas. Respeta los rendimientos decrecientes y el tope global para evitar ingresos infinitos.',
      efectoDeclarativo: {
        tipo: 'ajuste_comercio',
        operacion: 'porcentaje_acotado',
        claveConfig: 'MERCADER'
      },
      configClave: 'MERCADER',
      tope: 'Topes: máx. +25% monedas (+45% global con tasador) y máx. -20% en precios (mín. 1).'
    },
    {
      id: 'pasiva_guardian',
      oficio: 'guardian',
      nombre: 'Postura Firme',
      icono: '🛡',
      ambito: 'duelo',
      resumenCorto: 'Comienza cada duelo con Escudo +2 durante 2 turnos (tope +4).',
      descripcion:
        'Aplica el efecto de estado Escudo al iniciar duelos estándar y contra jefes, sumándose de forma acotada con las pasivas de vestuario.',
      efectoDeclarativo: {
        tipo: 'estado_inicio_duelo',
        efecto: 'escudo',
        claveConfig: 'GUARDIAN'
      },
      configClave: 'GUARDIAN',
      tope: 'Tope al inicio del duelo: valor máx. +4 de Escudo.'
    },
    {
      id: 'pasiva_curandero',
      oficio: 'curandero',
      nombre: 'Pulso Sereno',
      icono: '🌿',
      ambito: 'duelo',
      resumenCorto: 'Regeneración leve (+1 vida por turno) al comenzar cada duelo (tope +3).',
      descripcion:
        'Otorga el efecto Regeneración durante el combate para recuperar salud gradualmente cada turno, respetando el tope global de regeneración pasiva.',
      efectoDeclarativo: {
        tipo: 'estado_inicio_duelo',
        efecto: 'regeneracion',
        claveConfig: 'CURANDERO'
      },
      configClave: 'CURANDERO',
      tope: 'Tope combinado: máx. +3 de Regeneración pasiva.'
    },
    {
      id: 'pasiva_cartografo',
      oficio: 'cartografo',
      nombre: 'Ojo Cartográfico',
      icono: '🧭',
      ambito: 'exploracion',
      resumenCorto: 'Al entrar a un mapa nuevo registra la zona de llegada y señala 1 sitio en el minimapa.',
      descripcion:
        'Al pisar un mapa por primera vez traza un apunte orientativo en el minimapa hacia 1 sitio por descubrir y anota la región de acceso, sin desbloquear puertas ni secretos.',
      efectoDeclarativo: {
        tipo: 'revelar_entrada_mapa',
        operacion: 'marcar_sitio',
        claveConfig: 'CARTOGRAFO'
      },
      configClave: 'CARTOGRAFO',
      tope: 'Tope: máximo 1 sitio marcado por mapa nuevo (2 con mejoras globales).'
    },
    {
      id: 'pasiva_aventurero',
      oficio: 'aventurero',
      nombre: 'Paso Ligero',
      icono: '🔦',
      ambito: 'exploracion',
      resumenCorto: 'Mayor visión en cuevas (+14 px) y paso 15% más ágil al caminar.',
      descripcion:
        'Amplía el halo de luz en subzonas oscuras y acorta ligeramente la duración de la zancada al explorar, sin atravesar obstáculos ni superar el tope de movilidad.',
      efectoDeclarativo: {
        tipo: 'luz_y_agilidad',
        operacion: 'sumar_y_escalar',
        claveConfig: 'AVENTURERO'
      },
      configClave: 'AVENTURERO',
      tope: 'Topes: máx. +24 px de luz pasiva y zancada mínima 0.78x.'
    },
    {
      id: 'pasiva_estratega',
      oficio: 'estratega',
      nombre: 'Lectura Táctica',
      icono: '🎯',
      ambito: 'progresion',
      resumenCorto: '+20% XP para tus cartas al derrotar a un jefe (tope global +45%).',
      descripcion:
        'Aprovecha las victorias frente a jefes para otorgar experiencia adicional a las cartas que combatieron. Nunca otorga XP al perder.',
      efectoDeclarativo: {
        tipo: 'bono_xp_jefe',
        operacion: 'porcentaje_acotado',
        claveConfig: 'ESTRATEGIA'
      },
      configClave: 'ESTRATEGIA',
      tope: 'Tope combinado con reliquias: máx. +45% de XP extra en victoria.'
    }
  ];

  const PASIVAS = {};
  for (const p of PASIVAS_LISTA) {
    PASIVAS[p.id] = p;
  }

  datos.PASIVAS_LISTA = PASIVAS_LISTA;
  datos.PASIVAS = PASIVAS;
})();

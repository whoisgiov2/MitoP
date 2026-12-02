// === JEFES Y ENEMIGO DE PRACTICA ===
(function () {
  'use strict';
  window.Juego.datos.JEFES = [
      {
        id: 'jefe_surtr',
        nombre: 'Surtr',
        cultura: 'Nórdica',
        posicion: { x: 9, y: 1 },
        color: '#f97316',
        colorBorde: '#7c2d12',
        statsBase: { vida: 82, ataque: 10, defensa: 5 },
        statsPorEscalado: { vida: 16, ataque: 2, defensa: 1 },
        nivelEscalado: 0,
        topeEscalado: window.Juego.balance.TOPE_ESCALADO_JEFE,
        rasgos: [
          {
            id: 'rasgo_surtr_muspell',
            nombre: 'Coraza de Muspelheim',
            pista: 'Las brasas primordiales de Surtr ceden ante el frío glacial de los picos o el embate del agua marina.',
            elementosCounter: ['hielo', 'agua'],
            resistenciaBase: 1
          },
          {
            id: 'rasgo_surtr_espada',
            nombre: 'Filo del Crepúsculo',
            pista: 'Su espada llameante pierde ritmo cuando se enfrenta a ráfagas de aire cortante o descargas eléctricas.',
            elementosCounter: ['aire', 'rayo'],
            resistenciaBase: 1
          },
          {
            id: 'rasgo_surtr_ceniza',
            nombre: 'Manto de Ceniza',
            pista: 'El humo oscuro del sur se disipa bajo el resplandor de la luz o el brote vivo de la naturaleza.',
            elementosCounter: ['luz', 'naturaleza'],
            resistenciaBase: 1
          }
        ],
        recompensa: 'odin',
        cartaJefeId: 'surtr',
        efectoEspecial: {
          tipo: 'quemadura',
          nombre: 'Llama de Muspelheim',
          valor: 3,
          duracion: 2
        },
        efectoPropioEspecial: {
          tipo: 'berserk',
          nombre: 'Furia Ígnea',
          valor: 2,
          duracion: 2
        },
        temaVisual: {
          fondo: '#1a0c0a',
          suelo: '#3a1a12',
          aura: '#f97316',
          auraSec: '#facc15',
          estilo: 'muspelheim'
        },
        sprite: window.Juego.datos.sprites['jefe_surtr'],
        fuente: 'Edda poética (Völuspá, Vafþrúðnismál); Edda prosaica (Gylfaginning)'
      },
      {
        id: 'jefe_tezcatlipoca',
        nombre: 'Tezcatlipoca',
        cultura: 'Mexica',
        posicion: { x: 14, y: 12 },
        color: '#f43f5e',
        colorBorde: '#881337',
        statsBase: { vida: 84, ataque: 10, defensa: 4 },
        statsPorEscalado: { vida: 16, ataque: 2, defensa: 1 },
        nivelEscalado: 0,
        topeEscalado: window.Juego.balance.TOPE_ESCALADO_JEFE,
        rasgos: [
          {
            id: 'rasgo_tezca_espejo',
            nombre: 'Espejo de Obsidiana',
            pista: 'El reflejo oscuro de Tezcatlipoca se quiebra cuando lo hiere la luz del alba o el fuego nuevo.',
            elementosCounter: ['luz', 'fuego'],
            resistenciaBase: 1
          },
          {
            id: 'rasgo_tezca_bruma',
            nombre: 'Bruma Nocturna',
            pista: 'Su velo de sombras se dispersa ante los vientos celestes y la corriente purificadora del agua.',
            elementosCounter: ['aire', 'agua'],
            resistenciaBase: 1
          },
          {
            id: 'rasgo_tezca_destino',
            nombre: 'Trama del Destino',
            pista: 'El devenir cambiante solo halla contrapeso en el orden del cosmos o en la firmeza de la tierra.',
            elementosCounter: ['cosmos', 'tierra'],
            resistenciaBase: 1
          }
        ],
        recompensa: 'huitzilopochtli',
        cartaJefeId: 'tezcatlipoca',
        efectoEspecial: {
          tipo: 'veneno',
          nombre: 'Humo de Obsidiana',
          valor: 3,
          duracion: 2
        },
        efectoPropioEspecial: {
          tipo: 'escudo',
          nombre: 'Velo Humeante',
          valor: 2,
          duracion: 2
        },
        temaVisual: {
          fondo: '#110d1b',
          suelo: '#2a1d36',
          aura: '#14b8a6',
          auraSec: '#f43f5e',
          estilo: 'espejo_humo'
        },
        sprite: window.Juego.datos.sprites['jefe_tezcatlipoca'],
        fuente: 'Códice Florentino (Libros I y III); Historia de los mexicanos por sus pinturas; Leyenda de los Soles'
      }
  ];

  window.Juego.datos.ENEMIGO_PRUEBA = {
      id: 'guardian_prueba',
      nombre: 'Guardián de Práctica',
      mazoIds: ['kitsune', 'anubis', 'odiseo'],
      sprite: window.Juego.datos.sprites['guardian_prueba']
  };
})();

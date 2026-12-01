// === DEFINICION DE NPCS Y DIALOGOS PROGRESIVOS ===
(function () {
  'use strict';
  window.Juego.datos.NPCS = [
    {
      id: 'npc_guia_encrucijada',
      nombre: 'Aldo, Cronista del Umbral',
      rol: 'guia_local',
      mapa: 'hub_encrucijada',
      posicion: { x: 12, y: 9 },
      sprite: {
        paleta: {
          o: '#111827',
          h: '#6b4226',
          p: '#eab676',
          t: '#0f766e',
          c: '#38bdf8',
          g: '#eab308',
          z: '#334155'
        },
        matriz: [
          '................',
          '.....oooooo.....',
          '....ohhhhhho....',
          '...ohpppppppo...',
          '...opoppppopo...',
          '....oppppppo....',
          '...oooottttooo..',
          '..ottccccccctto.',
          '..optcccgccctpo.',
          '...ootttttttoo..',
          '....otttttto....',
          '....otz..zto....',
          '....ozz..zzo....',
          '................',
          '................',
          '................'
        ]
      },
      dialogos: [
        {
          id: 'dlg_aldo_resuelto',
          condicion: { tipo: 'puzzle', id: 'puzzle_gruta_ecos' },
          lineas: [
            '¡Has despertado el Altar de los Tres Ecos y recuperado la Antorcha de Obsidiana!',
            'Con su llama ampliada y el Manto del Cronista podrás orientarte con mayor claridad en cada territorio.'
          ],
          opciones: [
            {
              texto: '¿Qué me aconsejas explorar ahora?',
              respuesta: [
                'Los seis caminos y portales de la Encrucijada conducen a cada cultura. Revisa tu Diario para ver los secretos pendientes.'
              ],
              registraDiario: {
                id: 'pista_aldo_caminos',
                tipo: 'pista',
                titulo: 'Consejo de Aldo sobre los territorios',
                texto: 'Cada territorio conectado al norte, sur, este, oeste y por los portales guarda cartas y secretos propios.'
              }
            }
          ]
        },
        {
          id: 'dlg_aldo_tras_runa',
          condicion: { tipo: 'sitio', id: 'sitio_runa_encrucijada' },
          lineas: [
            'Veo que ya descifraste la Runa del Umbral: Alba, Sombra y Río.',
            'La Gruta del Umbral se abre al noreste, entre los árboles. Lleva esa clave contigo al altar.'
          ],
          opciones: [
            {
              texto: 'Señalar la gruta en el minimapa',
              respuesta: [
                'He marcado la entrada de la Gruta del Umbral en tu minimapa. Ten cuidado con la penumbra interior.'
              ],
              marcarMinimapa: {
                id: 'mk_cueva_hub',
                mapa: 'hub_encrucijada',
                x: 18,
                y: 5,
                etiqueta: 'Gruta del Umbral',
                color: '#facc15'
              },
              establecerBandera: 'cueva_marcada'
            },
            {
              texto: '¿Cómo funciona el altar subterráneo?',
              respuesta: [
                'Activa los tres pilares exactamente en el orden de la runa: Alba (Este), Sombra (Norte) y Río (Oeste).'
              ],
              registraDiario: {
                id: 'pista_aldo_altar',
                tipo: 'pista',
                titulo: 'Pista de Aldo: Orden del altar',
                texto: 'Aldo confirma que la Runa del Umbral dicta la secuencia exacta del Altar de los Tres Ecos.'
              }
            }
          ]
        },
        {
          id: 'dlg_aldo_repetido',
          condicion: { tipo: 'conversacionesMin', cantidad: 2 },
          lineas: [
            '¿Sigues investigando la Encrucijada? Justo al este del sendero central verás una piedra rúnica azulada.',
            'Léela primero y anota sus palabras en tu Diario antes de descender a la gruta del noreste.'
          ],
          opciones: [
            {
              texto: 'Marcar la runa y la gruta en mi minimapa',
              respuesta: [
                'Listo. Tienes ambos puntos anotados en el minimapa para no perderte.'
              ],
              marcarMinimapa: [
                { id: 'mk_runa_hub', mapa: 'hub_encrucijada', x: 16, y: 9, etiqueta: 'Runa del Umbral', color: '#38bdf8' },
                { id: 'mk_cueva_hub', mapa: 'hub_encrucijada', x: 18, y: 5, etiqueta: 'Gruta del Umbral', color: '#facc15' }
              ],
              establecerBandera: 'cueva_marcada'
            }
          ]
        },
        {
          id: 'dlg_aldo_inicial',
          condicion: null,
          lineas: [
            'Bienvenido a la Encrucijada de los Mitos, viajero. Soy Aldo, cronista de este cruce de caminos.',
            'Además de los portales culturales, aquí quedan vestigios antiguos: busca la runa cercana antes de adentrarte en la gruta del noreste.'
          ],
          opciones: [
            {
              texto: '¿Dónde está la piedra rúnica?',
              respuesta: [
                'Camina unos pasos hacia el este del centro, cerca de las antorchas. Vuelve a hablar conmigo cuando quieras más referencias.'
              ],
              registraDiario: {
                id: 'pista_aldo_inicial',
                tipo: 'pista',
                titulo: 'Primer apunte de Aldo',
                texto: 'Aldo mencionó una piedra rúnica al este de la plaza central y una gruta antigua al noreste.'
              }
            },
            {
              texto: '¿Qué es el Diario del explorador?',
              respuesta: [
                'Es la pestaña nueva de tu panel lateral: allí quedan guardadas todas las inscripciones, pistas y sitios que descubras.'
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'npc_estratega_ejemplo',
      nombre: 'Brando, Estratega del Cruce',
      tipo: 'estratega',
      rol: 'estratega',
      ejemplo: true,
      cultura: 'universal',
      mapa: 'hub_encrucijada',
      posicion: { x: 10, y: 9 },
      jefesQueAconseja: ['jefe_surtr', 'jefe_tezcatlipoca', 'jefe_ao_guang'],
      sprite: {
        paleta: {
          o: '#0f172a',
          h: '#475569',
          p: '#eab676',
          t: '#1d4ed8',
          c: '#93c5fd',
          g: '#facc15',
          z: '#1e293b'
        },
        matriz: [
          '................',
          '.....oooooo.....',
          '....ohhhhhho....',
          '...ohpppppppo...',
          '...opoppppopo...',
          '....oppppppo....',
          '...oooottttooo..',
          '..ottccccccctto.',
          '..optccggccctpo.',
          '...ootttttttoo..',
          '....otttttto....',
          '....otz..zto....',
          '....ozz..zzo....',
          '................',
          '................',
          '................'
        ]
      },
      dialogos: [
        {
          id: 'dlg_estratega_base',
          lineas: [
            'Observo los patrones elementales de los jefes que custodian los reinos. Pregunta por cualquiera de ellos para preparar tu trío.'
          ]
        }
      ]
    },
    {
      id: 'npc_mercader_ejemplo',
      nombre: 'Naira, Mercader Errante',
      tipo: 'mercader',
      rol: 'mercader',
      ejemplo: true,
      cultura: 'universal',
      mapa: 'hub_encrucijada',
      posicion: { x: 18, y: 9 },
      inventarioId: 'tienda_encrucijada',
      sprite: {
        paleta: {
          o: '#0f172a',
          h: '#7c2d12',
          p: '#f1c27d',
          t: '#9333ea',
          c: '#e9d5ff',
          g: '#fbbf24',
          z: '#3b0764'
        },
        matriz: [
          '................',
          '.....oooooo.....',
          '....ohhhhhho....',
          '...ohpppppppo...',
          '...opoppppopo...',
          '....oppppppo....',
          '...oooottttooo..',
          '..ottgggggggtto.',
          '..optccccccctpo.',
          '...ootttttttoo..',
          '....otttttto....',
          '....otz..zto....',
          '....ozz..zzo....',
          '................',
          '................',
          '................'
        ]
      },
      dialogos: [
        {
          id: 'dlg_mercader_base',
          lineas: [
            'Traigo reliquias antiguas, pases de atajos y compro tus cartas duplicadas por esencia astral y monedas.'
          ]
        }
      ]
    }
  ];
})();

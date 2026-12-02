// === EFECTOS DE ESTADO Y HABILIDADES/STATS DE ITEMS ===
(function () {
  'use strict';
  window.Juego.datos.EFECTOS_ESTADO = {
      regeneracion: {
        id: 'regeneracion',
        nombre: 'Regeneración',
        sigla: 'REGEN',
        color: '#68d391',
        descripcion: 'Recupera vida al final de cada turno.',
        visual: {
          modo: 'ascendente',
          color: '#68d391',
          colorSec: '#bbf7d0',
          forma: 'cruz',
          cadencia: 0.22
        }
      },
      berserk: {
        id: 'berserk',
        nombre: 'Berserk',
        sigla: 'BERSERK',
        color: '#fb923c',
        descripcion: 'Aumenta el ataque durante su duración.',
        visual: {
          modo: 'aura',
          color: '#ef4444',
          colorSec: '#fb923c',
          forma: 'llama',
          cadencia: 0.16
        }
      },
      veneno: {
        id: 'veneno',
        nombre: 'Veneno',
        sigla: 'VENENO',
        color: '#c084fc',
        descripcion: 'Inflige daño por turno.',
        visual: {
          modo: 'burbujas',
          color: '#c084fc',
          colorSec: '#e9d5ff',
          forma: 'burbuja',
          cadencia: 0.22
        }
      },
      escudo: {
        id: 'escudo',
        nombre: 'Escudo',
        sigla: 'ESCUDO',
        color: '#63b3ed',
        descripcion: 'Aumenta la defensa durante su duración.',
        visual: {
          modo: 'cupula',
          color: '#63b3ed',
          colorSec: '#bfdbfe',
          forma: 'arco',
          cadencia: 0.32
        }
      },
      quemadura: {
        id: 'quemadura',
        nombre: 'Quemadura',
        sigla: 'QUEM',
        color: '#fdba74',
        descripcion: 'Inflige daño por fuego cada turno.',
        visual: {
          modo: 'llamas',
          color: '#f97316',
          colorSec: '#fef08a',
          forma: 'chispa',
          cadencia: 0.18
        }
      },
      debilitar: {
        id: 'debilitar',
        nombre: 'Debilitar',
        sigla: 'DEBIL',
        color: '#f6e05e',
        descripcion: 'Reduce el ataque del objetivo.',
        visual: {
          modo: 'descendente',
          color: '#facc15',
          colorSec: '#a16207',
          forma: 'flecha',
          cadencia: 0.24
        }
      },
      robo_vida: {
        id: 'robo_vida',
        nombre: 'Robo de vida',
        sigla: 'ROBO',
        color: '#f43f5e',
        descripcion: 'Drena vitalidad del rival hacia el Viajero.',
        visual: {
          modo: 'viaje_a_jugador',
          color: '#f43f5e',
          colorSec: '#fda4af',
          forma: 'orbe',
          cadencia: 0.16
        }
      },
      reflejo: {
        id: 'reflejo',
        nombre: 'Reflejo',
        sigla: 'REFLEJO',
        color: '#38bdf8',
        descripcion: 'Devuelve un destello de impacto al atacante.',
        visual: {
          modo: 'destello_atacante',
          color: '#38bdf8',
          colorSec: '#ffffff',
          forma: 'anillo',
          cadencia: 0.2
        }
      }
  };

  window.Juego.datos.ATRIBUTOS_ITEMS = {
      default_cuerpo: {
        stats: { ataque: 0, defensa: 1, vida: 4 },
        habilidad: {
          id: 'hab_default_cuerpo',
          nombre: 'Templanza del Viajero',
          tipo: 'pasiva',
          efecto: 'escudo',
          objetivo: 'jugador',
          valor: 1,
          duracion: 2,
          enfriamiento: 0,
          costoEnergia: 0,
          descripcion: 'Otorga Escudo +1 durante 2 turnos al iniciar el duelo.'
        }
      },
      default_cabeza: {
        stats: { ataque: 0, defensa: 1, vida: 2 },
        habilidad: {
          id: 'hab_default_cabeza',
          nombre: 'Calma Inicial',
          tipo: 'pasiva',
          efecto: 'regeneracion',
          objetivo: 'jugador',
          valor: 1,
          duracion: 2,
          enfriamiento: 0,
          costoEnergia: 0,
          descripcion: 'Otorga Regeneración +1 durante 2 turnos al iniciar el duelo.'
        }
      },
      default_torso: {
        stats: { ataque: 0, defensa: 2, vida: 4 },
        habilidad: {
          id: 'hab_default_torso',
          nombre: 'Guardia Firme',
          tipo: 'activa',
          efecto: 'escudo',
          objetivo: 'jugador',
          valor: 2,
          duracion: 2,
          enfriamiento: 3,
          costoEnergia: 1,
          descripcion: 'Aplica Escudo +2 al Viajero durante 2 turnos.'
        }
      },
      default_arma: {
        stats: { ataque: 2, defensa: 0, vida: 0 },
        habilidad: {
          id: 'hab_default_arma',
          nombre: 'Ímpetu Cortante',
          tipo: 'activa',
          efecto: 'berserk',
          objetivo: 'jugador',
          valor: 2,
          duracion: 2,
          enfriamiento: 3,
          costoEnergia: 1,
          descripcion: 'Aplica Berserk +2 al Viajero durante 2 turnos.'
        }
      },
      default_capa: {
        stats: { ataque: 0, defensa: 1, vida: 2 },
        habilidad: {
          id: 'hab_default_capa',
          nombre: 'Aliento de Ruta',
          tipo: 'activa',
          efecto: 'regeneracion',
          objetivo: 'jugador',
          valor: 2,
          duracion: 2,
          enfriamiento: 3,
          costoEnergia: 1,
          descripcion: 'Otorga Regeneración +2 durante 2 turnos.'
        }
      },
      item_thor: {
        stats: { ataque: 3, defensa: 2, vida: 6 },
        habilidad: {
          id: 'hab_item_thor',
          nombre: 'Furia del Trueno',
          tipo: 'activa',
          efecto: 'berserk',
          objetivo: 'jugador',
          valor: 4,
          duracion: 2,
          enfriamiento: 3,
          costoEnergia: 2,
          descripcion: 'Aplica Berserk +4 al Viajero durante 2 turnos.'
        }
      },
      item_quetzalcoatl: {
        stats: { ataque: 2, defensa: 2, vida: 8 },
        habilidad: {
          id: 'hab_item_quetzalcoatl',
          nombre: 'Aliento del Alba',
          tipo: 'activa',
          efecto: 'regeneracion',
          objetivo: 'jugador',
          valor: 4,
          duracion: 3,
          enfriamiento: 3,
          costoEnergia: 2,
          descripcion: 'Otorga Regeneración +4 durante 3 turnos.'
        }
      },
      item_odiseo: {
        stats: { ataque: 4, defensa: 1, vida: 2 },
        habilidad: {
          id: 'hab_item_odiseo',
          nombre: 'Flecha Táctica',
          tipo: 'activa',
          efecto: 'debilitar',
          objetivo: 'rival',
          valor: 3,
          duracion: 2,
          enfriamiento: 3,
          costoEnergia: 1,
          descripcion: 'Aplica Debilitar -3 al rival durante 2 turnos.'
        }
      },
      item_kitsune: {
        stats: { ataque: 2, defensa: 1, vida: 3 },
        habilidad: {
          id: 'hab_item_kitsune',
          nombre: 'Ilusión del Zorro',
          tipo: 'activa',
          efecto: 'debilitar',
          objetivo: 'rival',
          valor: 2,
          duracion: 2,
          enfriamiento: 3,
          costoEnergia: 1,
          descripcion: 'Aplica Debilitar -2 al rival durante 2 turnos.'
        }
      },
      item_oshun: {
        stats: { ataque: 1, defensa: 3, vida: 7 },
        habilidad: {
          id: 'hab_item_oshun',
          nombre: 'Corriente Sanadora',
          tipo: 'activa',
          efecto: 'regeneracion',
          objetivo: 'jugador',
          valor: 3,
          duracion: 3,
          enfriamiento: 3,
          costoEnergia: 1,
          descripcion: 'Otorga Regeneración +3 durante 3 turnos.'
        }
      },
      item_anubis: {
        stats: { ataque: 1, defensa: 2, vida: 6 },
        habilidad: {
          id: 'hab_item_anubis',
          nombre: 'Velo de la Duat',
          tipo: 'pasiva',
          efecto: 'escudo',
          objetivo: 'jugador',
          valor: 2,
          duracion: 2,
          enfriamiento: 0,
          costoEnergia: 0,
          descripcion: 'Otorga Escudo +2 durante 2 turnos al iniciar el duelo.'
        }
      },
      item_odin: {
        stats: { ataque: 5, defensa: 2, vida: 5 },
        habilidad: {
          id: 'hab_item_odin',
          nombre: 'Juramento de Gungnir',
          tipo: 'activa',
          efecto: 'berserk',
          objetivo: 'jugador',
          valor: 5,
          duracion: 2,
          enfriamiento: 3,
          costoEnergia: 2,
          descripcion: 'Aplica Berserk +5 al Viajero durante 2 turnos.'
        }
      },
      item_huitzilopochtli: {
        stats: { ataque: 4, defensa: 2, vida: 7 },
        habilidad: {
          id: 'hab_item_huitzilopochtli',
          nombre: 'Fuego de Xiuhcóatl',
          tipo: 'activa',
          efecto: 'quemadura',
          objetivo: 'rival',
          valor: 4,
          duracion: 3,
          enfriamiento: 3,
          costoEnergia: 2,
          descripcion: 'Aplica Quemadura (4 de daño) al rival durante 3 turnos.'
        }
      },
      item_idunn: {
        stats: { ataque: 0, defensa: 2, vida: 7 },
        habilidad: {
          id: 'hab_item_idunn',
          nombre: 'Fruto de Juventud',
          tipo: 'activa',
          efecto: 'regeneracion',
          objetivo: 'jugador',
          valor: 3,
          duracion: 2,
          enfriamiento: 3,
          costoEnergia: 1,
          descripcion: 'Otorga Regeneración +3 durante 2 turnos.'
        }
      },
      item_bragi: {
        stats: { ataque: 3, defensa: 1, vida: 2 },
        habilidad: {
          id: 'hab_item_bragi',
          nombre: 'Canto Escáldico',
          tipo: 'pasiva',
          efecto: 'berserk',
          objetivo: 'jugador',
          valor: 2,
          duracion: 2,
          enfriamiento: 0,
          costoEnergia: 0,
          descripcion: 'Otorga Berserk +2 durante 2 turnos al iniciar el duelo.'
        }
      },
      item_skadi: {
        stats: { ataque: 2, defensa: 2, vida: 3 },
        habilidad: {
          id: 'hab_item_skadi',
          nombre: 'Viento de Invierno',
          tipo: 'activa',
          efecto: 'debilitar',
          objetivo: 'rival',
          valor: 2,
          duracion: 2,
          enfriamiento: 3,
          costoEnergia: 1,
          descripcion: 'Aplica Debilitar -2 al rival durante 2 turnos.'
        }
      },
      item_njordr: {
        stats: { ataque: 1, defensa: 2, vida: 4 },
        habilidad: {
          id: 'hab_item_njordr',
          nombre: 'Brisa de Nóatún',
          tipo: 'activa',
          efecto: 'escudo',
          objetivo: 'jugador',
          valor: 3,
          duracion: 2,
          enfriamiento: 3,
          costoEnergia: 1,
          descripcion: 'Aplica Escudo +3 al Viajero durante 2 turnos.'
        }
      },
      item_heimdall: {
        stats: { ataque: 1, defensa: 4, vida: 5 },
        habilidad: {
          id: 'hab_item_heimdall',
          nombre: 'Vigilia de Bifröst',
          tipo: 'activa',
          efecto: 'escudo',
          objetivo: 'jugador',
          valor: 4,
          duracion: 2,
          enfriamiento: 3,
          costoEnergia: 1,
          descripcion: 'Aplica Escudo +4 al Viajero durante 2 turnos.'
        }
      },
      item_freyr: {
        stats: { ataque: 2, defensa: 3, vida: 7 },
        habilidad: {
          id: 'hab_item_freyr',
          nombre: 'Bendición de Álfheimr',
          tipo: 'pasiva',
          efecto: 'regeneracion',
          objetivo: 'jugador',
          valor: 3,
          duracion: 3,
          enfriamiento: 0,
          costoEnergia: 0,
          descripcion: 'Otorga Regeneración +3 durante 3 turnos al iniciar el duelo.'
        }
      },
      item_surtr: {
        stats: { ataque: 4, defensa: 2, vida: 8 },
        habilidad: {
          id: 'hab_item_surtr',
          nombre: 'Ceniza de Muspelheim',
          tipo: 'activa',
          efecto: 'quemadura',
          objetivo: 'rival',
          valor: 4,
          duracion: 2,
          enfriamiento: 3,
          costoEnergia: 2,
          descripcion: 'Aplica Quemadura (4 de daño) al rival durante 2 turnos.'
        }
      },
      item_paynal: {
        stats: { ataque: 2, defensa: 1, vida: 3 },
        habilidad: {
          id: 'hab_item_paynal',
          nombre: 'Paso del Colibrí',
          tipo: 'pasiva',
          efecto: 'berserk',
          objetivo: 'jugador',
          valor: 2,
          duracion: 2,
          enfriamiento: 0,
          costoEnergia: 0,
          descripcion: 'Otorga Berserk +2 durante 2 turnos al iniciar el duelo.'
        }
      },
      item_huehuecoyotl: {
        stats: { ataque: 2, defensa: 1, vida: 4 },
        habilidad: {
          id: 'hab_item_huehuecoyotl',
          nombre: 'Treta del Coyote',
          tipo: 'activa',
          efecto: 'veneno',
          objetivo: 'rival',
          valor: 2,
          duracion: 3,
          enfriamiento: 3,
          costoEnergia: 1,
          descripcion: 'Aplica Veneno (2 de daño) al rival durante 3 turnos.'
        }
      },
      item_itztlacoliuhqui: {
        stats: { ataque: 3, defensa: 1, vida: 2 },
        habilidad: {
          id: 'hab_item_itztlacoliuhqui',
          nombre: 'Corte de Obsidiana',
          tipo: 'activa',
          efecto: 'veneno',
          objetivo: 'rival',
          valor: 3,
          duracion: 2,
          enfriamiento: 3,
          costoEnergia: 1,
          descripcion: 'Aplica Veneno (3 de daño) al rival durante 2 turnos.'
        }
      },
      item_coyolxauhqui: {
        stats: { ataque: 1, defensa: 3, vida: 5 },
        habilidad: {
          id: 'hab_item_coyolxauhqui',
          nombre: 'Eco de Cascabeles',
          tipo: 'pasiva',
          efecto: 'escudo',
          objetivo: 'jugador',
          valor: 2,
          duracion: 3,
          enfriamiento: 0,
          costoEnergia: 0,
          descripcion: 'Otorga Escudo +2 durante 3 turnos al iniciar el duelo.'
        }
      },
      item_xiuhtecuhtli: {
        stats: { ataque: 2, defensa: 4, vida: 6 },
        habilidad: {
          id: 'hab_item_xiuhtecuhtli',
          nombre: 'Fuego Nuevo',
          tipo: 'activa',
          efecto: 'quemadura',
          objetivo: 'rival',
          valor: 3,
          duracion: 3,
          enfriamiento: 3,
          costoEnergia: 1,
          descripcion: 'Aplica Quemadura (3 de daño) al rival durante 3 turnos.'
        }
      },
      item_mixcoatl: {
        stats: { ataque: 4, defensa: 1, vida: 4 },
        habilidad: {
          id: 'hab_item_mixcoatl',
          nombre: 'Caza Estelar',
          tipo: 'activa',
          efecto: 'berserk',
          objetivo: 'jugador',
          valor: 3,
          duracion: 2,
          enfriamiento: 3,
          costoEnergia: 1,
          descripcion: 'Aplica Berserk +3 al Viajero durante 2 turnos.'
        }
      },
      item_tezcatlipoca: {
        stats: { ataque: 3, defensa: 3, vida: 8 },
        habilidad: {
          id: 'hab_item_tezcatlipoca',
          nombre: 'Bruma del Espejo',
          tipo: 'activa',
          efecto: 'veneno',
          objetivo: 'rival',
          valor: 4,
          duracion: 3,
          enfriamiento: 3,
          costoEnergia: 2,
          descripcion: 'Aplica Veneno (4 de daño) al rival durante 3 turnos.'
        }
      }
  };
})();

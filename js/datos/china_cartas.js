// === CARTAS, ATRIBUTOS DE ITEMS Y JEFE DE LA CULTURA CHINA ===
(function () {
  'use strict';
  const datos = window.Juego.datos;
  const sprites = datos.sprites;

  datos.CARTAS.push(
    {
      id: 'pangu',
      nombre: 'Pangu',
      cultura: 'China',
      origen: 'mito',
      rareza: 'comun',
      nivel: 1,
      ataque: 6,
      defensa: 5,
      vida: 12,
      habilidad: { tipo: 'escudo', valor: 2 },
      costo: 2,
      descripcion: 'Figura primordial que separó el cielo y la tierra tras emerger del huevo cósmico.',
      fuente: 'Sanwu Liji (Xu Zheng); Shuyiji',
      nota: 'Sus relatos cosmogónicos consolidaron su forma extendida entre los siglos III y VI.',
      itemDesbloqueable: {
        id: 'item_pangu',
        categoria: 'arma',
        nombre: 'Hacha de Separación',
        color: '#94a3b8',
        sprite: sprites['item_pangu']
      }
    },
    {
      id: 'hou_yi',
      nombre: 'Hou Yi',
      cultura: 'China',
      origen: 'mito',
      rareza: 'comun',
      nivel: 1,
      ataque: 6,
      defensa: 3,
      vida: 10,
      habilidad: { tipo: 'dano_extra', valor: 2 },
      costo: 1,
      descripcion: 'Arquero mítico que derribó nueve de los diez soles para salvar a la tierra de la sequía.',
      fuente: 'Huainanzi; Shanhaijing; Chu Ci (Tianwen)',
      nota: 'Algunas fuentes distinguen al arquero mítico del gobernante histórico Yi de Youqiong; aquí se usa el mito clásico de los diez soles.',
      itemDesbloqueable: {
        id: 'item_hou_yi',
        categoria: 'arma',
        nombre: 'Arco de los Soles',
        color: '#dc2626',
        sprite: sprites['item_hou_yi']
      }
    },
    {
      id: 'change',
      nombre: "Chang'e",
      cultura: 'China',
      origen: 'mito',
      rareza: 'comun',
      nivel: 1,
      ataque: 4,
      defensa: 4,
      vida: 11,
      habilidad: { tipo: 'curar', valor: 3 },
      costo: 1,
      descripcion: 'Figura asociada a la Luna tras beber el elixir de la inmortalidad confiado a Hou Yi.',
      fuente: 'Huainanzi (Lanming Xun); Lingxian (Zhang Heng)',
      nota: 'Existen variantes en las que asciende para resguardar el elixir ante el robo de Feng Meng o por anhelo propio; predomina la versión del Huainanzi y relatos posteriores.',
      itemDesbloqueable: {
        id: 'item_change',
        categoria: 'capa',
        nombre: 'Manto Lunar de Guanghan',
        color: '#bae6fd',
        sprite: sprites['item_change']
      }
    },
    {
      id: 'nezha',
      nombre: 'Nezha',
      cultura: 'China',
      origen: 'leyenda',
      rareza: 'comun',
      nivel: 1,
      ataque: 6,
      defensa: 4,
      vida: 10,
      habilidad: { tipo: 'dano_extra', valor: 2 },
      costo: 2,
      descripcion: 'Joven guerrero armado con lanza de punta de fuego y ruedas de viento y fuego.',
      fuente: 'Fengshen Yanyi (Investidura de los Dioses); Viaje al Oeste (Xiyouji)',
      nota: 'Combina raíces budistas tempranas y su desarrollo literario Ming en Fengshen Yanyi.',
      itemDesbloqueable: {
        id: 'item_nezha',
        categoria: 'torso',
        nombre: 'Seda de Viento y Fuego',
        color: '#f97316',
        sprite: sprites['item_nezha']
      }
    },
    {
      id: 'nuwa',
      nombre: 'Nüwa',
      cultura: 'China',
      origen: 'mito',
      rareza: 'rara',
      nivel: 1,
      ataque: 6,
      defensa: 6,
      vida: 13,
      habilidad: { tipo: 'curar', valor: 3 },
      costo: 2,
      descripcion: 'Creadora primordial que modeló la humanidad en arcilla y reparó la bóveda celeste con piedras de cinco colores.',
      fuente: 'Huainanzi (Lanming Xun); Shanhaijing; Fengsu Tongyi',
      itemDesbloqueable: {
        id: 'item_nuwa',
        categoria: 'torso',
        nombre: 'Túnica de Cinco Colores',
        color: '#14b8a6',
        sprite: sprites['item_nuwa']
      }
    },
    {
      id: 'erlang_shen',
      nombre: 'Erlang Shen',
      cultura: 'China',
      origen: 'leyenda',
      rareza: 'rara',
      nivel: 1,
      ataque: 7,
      defensa: 5,
      vida: 13,
      habilidad: { tipo: 'escudo', valor: 3 },
      costo: 2,
      descripcion: 'General célebre por su tercer ojo que discierne ilusiones y su lanza de tres puntas.',
      fuente: 'Viaje al Oeste (Xiyouji, cap. 6); Fengshen Yanyi',
      nota: 'Su nombre histórico y vínculo con obras hidráulicas en Sichuan presenta variantes entre Li Bing, Zhao Yu y Yang Jian.',
      itemDesbloqueable: {
        id: 'item_erlang_shen',
        categoria: 'cabeza',
        nombre: 'Diadema del Ojo Claro',
        color: '#38bdf8',
        sprite: sprites['item_erlang_shen']
      }
    },
    {
      id: 'sun_wukong',
      nombre: 'Sun Wukong',
      cultura: 'China',
      origen: 'leyenda',
      rareza: 'epica',
      nivel: 1,
      ataque: 9,
      defensa: 5,
      vida: 15,
      habilidad: { tipo: 'dano_extra', valor: 4 },
      costo: 3,
      descripcion: 'El Rey Mono de la Montaña de las Flores y Frutas, célebre por sus 72 transformaciones y el báculo Ruyi Jingu Bang.',
      fuente: 'Viaje al Oeste (Xiyouji, Wu Cheng’en, siglo XVI)',
      itemDesbloqueable: {
        id: 'item_sun_wukong',
        categoria: 'arma',
        nombre: 'Bastón Ruyi Jingu Bang',
        color: '#eab308',
        sprite: sprites['item_sun_wukong']
      }
    },
    {
      id: 'ao_guang',
      nombre: 'Ao Guang',
      cultura: 'China',
      origen: 'mito',
      rareza: 'epica',
      nivel: 1,
      ataque: 9,
      defensa: 6,
      vida: 16,
      habilidad: { tipo: 'escudo', valor: 4 },
      costo: 3,
      descripcion: 'Rey Dragón del Mar del Este, soberano de las mareas orientales y custodio de tesoros submarinos.',
      fuente: 'Viaje al Oeste (Xiyouji, cap. 3); Fengshen Yanyi',
      itemDesbloqueable: {
        id: 'item_ao_guang',
        categoria: 'cuerpo',
        nombre: 'Aspecto del Mar del Este',
        color: '#2dd4bf',
        sprite: sprites['item_ao_guang']
      }
    }
  );

  Object.assign(datos.ATRIBUTOS_ITEMS, {
    item_pangu: {
      stats: { ataque: 2, defensa: 2, vida: 3 },
      habilidad: {
        id: 'hab_item_pangu',
        nombre: 'Firmeza del Hacha',
        tipo: 'activa',
        efecto: 'escudo',
        objetivo: 'jugador',
        valor: 3,
        duracion: 2,
        enfriamiento: 3,
        costoEnergia: 1,
        descripcion: 'Interpretación de la separación de cielo y tierra: otorga Escudo +3 por 2 turnos.'
      }
    },
    item_hou_yi: {
      stats: { ataque: 3, defensa: 0, vida: 2 },
      habilidad: {
        id: 'hab_item_hou_yi',
        nombre: 'Flecha Precisa',
        tipo: 'activa',
        efecto: 'berserk',
        objetivo: 'jugador',
        valor: 3,
        duracion: 2,
        enfriamiento: 3,
        costoEnergia: 1,
        descripcion: 'Inspirada en el tiro certero de Hou Yi: aplica Berserk +3 por 2 turnos.'
      }
    },
    item_change: {
      stats: { ataque: 0, defensa: 2, vida: 5 },
      habilidad: {
        id: 'hab_item_change',
        nombre: 'Claridad de Guanghan',
        tipo: 'pasiva',
        efecto: 'regeneracion',
        objetivo: 'jugador',
        valor: 2,
        duracion: 3,
        enfriamiento: 0,
        costoEnergia: 0,
        descripcion: 'Reflejo sereno del palacio lunar: Regeneración +2 durante 3 turnos al iniciar.'
      }
    },
    item_nezha: {
      stats: { ataque: 3, defensa: 1, vida: 2 },
      habilidad: {
        id: 'hab_item_nezha',
        nombre: 'Ruedas Ígneas',
        tipo: 'activa',
        efecto: 'quemadura',
        objetivo: 'rival',
        valor: 3,
        duracion: 2,
        enfriamiento: 3,
        costoEnergia: 1,
        descripcion: 'Refleja la lanza y ruedas de fuego de Nezha: aplica Quemadura 3 por 2 turnos.'
      }
    },
    item_nuwa: {
      stats: { ataque: 1, defensa: 3, vida: 6 },
      habilidad: {
        id: 'hab_item_nuwa',
        nombre: 'Cinco Colores',
        tipo: 'activa',
        efecto: 'regeneracion',
        objetivo: 'jugador',
        valor: 3,
        duracion: 3,
        enfriamiento: 3,
        costoEnergia: 2,
        descripcion: 'Inspirada en la reparación celeste de Nüwa: otorga Regeneración +3 por 3 turnos.'
      }
    },
    item_erlang_shen: {
      stats: { ataque: 2, defensa: 3, vida: 4 },
      habilidad: {
        id: 'hab_item_erlang_shen',
        nombre: 'Mirada Clara',
        tipo: 'activa',
        efecto: 'debilitar',
        objetivo: 'rival',
        valor: 3,
        duracion: 2,
        enfriamiento: 3,
        costoEnergia: 1,
        descripcion: 'Inspirada en el discernimiento de Erlang Shen: aplica Debilitar -3 al rival.'
      }
    },
    item_sun_wukong: {
      stats: { ataque: 4, defensa: 2, vida: 5 },
      habilidad: {
        id: 'hab_item_sun_wukong',
        nombre: 'Ímpetu de Jingu Bang',
        tipo: 'activa',
        efecto: 'berserk',
        objetivo: 'jugador',
        valor: 4,
        duracion: 2,
        enfriamiento: 3,
        costoEnergia: 2,
        descripcion: 'Inspirada en el báculo cambiante de Sun Wukong: Berserk +4 por 2 turnos.'
      }
    },
    item_ao_guang: {
      stats: { ataque: 3, defensa: 3, vida: 8 },
      habilidad: {
        id: 'hab_item_ao_guang',
        nombre: 'Marea del Este',
        tipo: 'activa',
        efecto: 'escudo',
        objetivo: 'jugador',
        valor: 4,
        duracion: 2,
        enfriamiento: 3,
        costoEnergia: 2,
        descripcion: 'Inspirada en el dominio marino de Ao Guang: otorga Escudo +4 por 2 turnos.'
      }
    },
    item_sello_kunlun: {
      stats: { ataque: 1, defensa: 2, vida: 5 },
      habilidad: {
        id: 'hab_item_sello_kunlun',
        nombre: 'Resguardo de Kunlun',
        tipo: 'pasiva',
        efecto: 'escudo',
        objetivo: 'jugador',
        valor: 2,
        duracion: 2,
        enfriamiento: 0,
        costoEnergia: 0,
        descripcion: 'Emblema antiguo de las terrazas de jade: Escudo +2 durante 2 turnos al iniciar.'
      }
    }
  });

  datos.JEFES.push({
    id: 'jefe_ao_guang',
    nombre: 'Ao Guang',
    cultura: 'China',
    posicion: { x: 29, y: 12 },
    color: '#2dd4bf',
    colorBorde: '#0f766e',
    statsBase: { vida: 84, ataque: 10, defensa: 5 },
    statsPorEscalado: { vida: 16, ataque: 2, defensa: 1 },
    nivelEscalado: 0,
    topeEscalado: window.Juego.balance.TOPE_ESCALADO_JEFE,
    rasgos: [
      {
        id: 'rasgo_aoguang_marea',
        nombre: 'Oleaje del Mar del Este',
        pista: 'Las mareas orientales de Ao Guang se estremecen con el rayo celeste o se congelan bajo el hielo.',
        elementosCounter: ['rayo', 'hielo'],
        resistenciaBase: 1
      },
      {
        id: 'rasgo_aoguang_palacio',
        nombre: 'Escama del Palacio Submarino',
        pista: 'La coraza cristalina del Rey Dragón cede ante la presión de la tierra o las raíces vivas de la naturaleza.',
        elementosCounter: ['tierra', 'naturaleza'],
        resistenciaBase: 1
      },
      {
        id: 'rasgo_aoguang_tormenta',
        nombre: 'Vórtice Primordial',
        pista: 'Su dominio abisal retrocede ante el fuego ardiente de las fraguas o el equilibrio del cosmos.',
        elementosCounter: ['fuego', 'cosmos'],
        resistenciaBase: 1
      }
    ],
    recompensa: 'sun_wukong',
    cartaJefeId: 'ao_guang',
    efectoEspecial: {
      tipo: 'debilitar',
      nombre: 'Presión de las Mareas',
      valor: 2,
      duracion: 2
    },
    efectoPropioEspecial: {
      tipo: 'escudo',
      nombre: 'Escama de Jade',
      valor: 3,
      duracion: 2
    },
    temaVisual: {
      fondo: '#07171f',
      suelo: '#12333e',
      aura: '#2dd4bf',
      auraSec: '#facc15',
      estilo: 'palacio_marino'
    },
    sprite: sprites['jefe_ao_guang'],
    fuente: 'Viaje al Oeste (Xiyouji, cap. 3); Fengshen Yanyi'
  });
})();

// === ASIGNACION ELEMENTAL DE TODAS LAS CARTAS BASADA EN SU FUENTE ===
(function () {
  'use strict';
  const datos = window.Juego.datos;

  // Mapa id -> [elementoPrincipal, elementoSecundario|null, justificacionBasadaEnFuente, dudosa?]
  const ASIGNACIONES = {
    // --- NORDICA (19) ---
    thor: ['rayo', null, 'Dios del trueno y las tormentas que blande Mjölnir (Edda poética y prosaica).', false],
    odin: ['cosmos', 'sombra', 'Ligado a la sabiduría rúnica y el destino cósmico (Hávamál, Völuspá).', false],
    idunn: ['naturaleza', null, 'Guardiana de las manzanas doradas de juventud (Gylfaginning, Skáldskaparmál).', false],
    bragi: ['aire', null, 'Divinidad de la poesía cantada y la elocuencia oral (Lokasenna, Skáldskaparmál).', true],
    skadi: ['hielo', 'naturaleza', 'Jötunn de montañas nevadas y caza con arco (Grímnismál, Skáldskaparmál).', false],
    njordr: ['agua', 'aire', 'Deidad vanir que calma el mar costero y los vientos (Grímnismál, Gylfaginning).', false],
    heimdall: ['luz', 'cosmos', 'Vigilante del puente arcoíris Bifröst con sentidos agudos (Völuspá, Rígsþula).', false],
    freyr: ['naturaleza', 'luz', 'Señor de Álfheimr ligado a la fertilidad y buen clima (Skírnismál, Gylfaginning).', false],
    surtr: ['fuego', null, 'Jötunn primordial de Muspelheim con espada llameante (Völuspá, Vafþrúðnismál).', false],
    loki: ['sombra', 'fuego', 'Ilusionista cambiante asociado al engaño y veneno (HTML: Metamorfosis).', true],
    freyja: ['luz', 'aire', 'Valquiria con magia seiðr y capacidad de vuelo (HTML: Brísingamen).', false],
    tyr: ['tierra', null, 'Guerrero de firmeza inquebrantable y juramento (HTML: Juramento Inquebrantable).', true],
    baldr: ['luz', null, 'Paladín de aura luminosa invulnerable salvo al muérdago (HTML: Aura de Luz).', false],
    frigg: ['cosmos', null, 'Oráculo que teje y predice el destino (HTML: Tejido del Destino).', false],
    ullr: ['hielo', null, 'Tirador ligado al desplazamiento sobre nieve y esquíes (HTML: Paso de Esquí).', false],
    vidarr: ['tierra', null, 'Ejecutor firme de la Bota Primordial contra bestias (HTML: Bota Primordial).', true],
    hel: ['inframundo', 'hielo', 'Reina de Helheim que drena vida y alza caídos (HTML: Reina de Helheim).', false],
    forseti: ['luz', null, 'Juez neutralizador de Glitnir (HTML: Veredicto de Glitnir).', true],
    fenrir: ['sombra', 'inframundo', 'Bestia feroz del Ragnarök que rompe ataduras (HTML: Fauces del Ragnarök).', false],

    // --- MEXICA (23) ---
    quetzalcoatl: ['aire', 'luz', 'Deidad mesoamericana del viento (Ehécatl) y el alba (Leyenda de los Soles, Códice Florentino).', false],
    huitzilopochtli: ['fuego', 'luz', 'Deidad solar y guerrera con serpiente de fuego Xiuhcóatl (Códice Florentino, Boturini).', false],
    paynal: ['aire', null, 'Lugarteniente veloz en procesiones rituales (Códice Florentino, Libros I y II).', true],
    huehuecoyotl: ['naturaleza', 'sombra', 'Deidad coyote de la música, danza y astucia ambivalente (Códice Borbónico).', false],
    itztlacoliuhqui: ['hielo', 'sombra', 'Numen de la obsidiana curva y el frío nocturno (Códice Borbónico, Borgia).', false],
    coyolxauhqui: ['sombra', null, 'Figura de Coatepec asociada iconográficamente a la Luna nocturna (Códice Florentino, Templo Mayor).', false],
    xiuhtecuhtli: ['fuego', null, 'Señor de la turquesa y el fuego del hogar en el Fuego Nuevo (Códice Florentino).', false],
    mixcoatl: ['cosmos', 'aire', 'Serpiente de Nube vinculada al cielo nocturno y la caza (Leyenda de los Soles).', false],
    tezcatlipoca: ['sombra', 'inframundo', 'Espejo Humeante, deidad nocturna y de obsidiana (Códice Florentino, Leyenda de los Soles).', false],
    ometeotl: ['cosmos', 'luz', 'Entidad primordial de la dualidad cósmica (HTML: Dualidad Cósmica).', false],
    tlaloc: ['agua', 'rayo', 'Invocador de tormentas eléctricas, granizo y lluvias del Tlalocan (HTML: Furia del Tlalocan).', false],
    xipe_totec: ['naturaleza', null, 'Guerrero regenerador ligado a la renovación vegetal y muda de piel (HTML: Muda de Piel).', false],
    coatlicue: ['tierra', null, 'Coloso de la tierra y serpientes que petrifica cercanos (HTML: Falda de Serpientes).', false],
    mictlantecuhtli: ['inframundo', 'sombra', 'Señor del Mictlán que invoca espectros (HTML: Señor del Mictlán).', false],
    tonatiuh: ['fuego', 'luz', 'Artillero del Quinto Sol que irradia calor abrasador (HTML: Quinto Sol).', false],
    chalchiuhtlicue: ['agua', null, 'Sanadora de corrientes de agua y purificación (HTML: Enagua de Jade).', false],
    tepeyollotl: ['tierra', null, 'Corazón de la Montaña que provoca terremotos (HTML: Corazón de la Montaña).', false],
    xochiquetzal: ['naturaleza', null, 'Deidad floral vinculada al encanto y las flores (HTML: Encanto Floral).', false],
    xochipilli: ['naturaleza', 'luz', 'Príncipe de las Flores y el canto festivo (HTML: Príncipe de las Flores).', false],
    tlazolteotl: ['sombra', 'tierra', 'Purificadora de inmundicias y maldiciones (HTML: Devoradora de Inmundicia).', true],
    centeotl: ['naturaleza', 'tierra', 'Deidad del maíz y la espiga sagrada (HTML: Espiga Sagrada).', false],
    mayahuel: ['naturaleza', null, 'Deidad del maguey y su savia protectora (HTML: Esencia de Maguey).', false],
    cihuacoatl: ['tierra', 'inframundo', 'Mujer Serpiente que invoca espíritus guerreros (HTML: Mujer Serpiente).', false],

    // --- CHINA (12) ---
    pangu: ['tierra', 'cosmos', 'Separó cielo y tierra tras emerger del huevo cósmico (Sanwu Liji, Shuyiji).', false],
    hou_yi: ['fuego', 'luz', 'Arquero que derribó nueve de los diez soles (Huainanzi, Shanhaijing).', false],
    change: ['cosmos', 'hielo', 'Asociada al palacio lunar frío y la inmortalidad (Huainanzi, Lingxian).', false],
    nezha: ['fuego', 'aire', 'Armado con lanza de fuego y ruedas de viento y fuego (Fengshen Yanyi, Xiyouji).', false],
    nuwa: ['tierra', 'naturaleza', 'Modeló la humanidad en arcilla y reparó el cielo (Huainanzi, Shanhaijing).', false],
    erlang_shen: ['luz', 'rayo', 'Tercer ojo que discierne ilusiones y obras hidráulicas (Xiyouji, Fengshen Yanyi).', true],
    sun_wukong: ['aire', 'tierra', 'Nacido de piedra en la Montaña de las Flores y Frutas, viajero veloz (Xiyouji).', false],
    ao_guang: ['agua', 'rayo', 'Rey Dragón del Mar del Este, señor de mareas y tormentas (Xiyouji, Fengshen Yanyi).', false],
    emperador_de_jade: ['luz', 'cosmos', 'Soberano de la Corte Celestial (HTML: Decreto Celestial).', false],
    guan_yu: ['tierra', 'aire', 'Vanguardia marcial de lealtad inquebrantable (HTML: Guandao Dragón Verde).', true],
    guanyin: ['agua', 'luz', 'Loto de la Compasión y curación pacificadora (HTML: Loto de la Compasión).', false],
    yanluo_wang: ['inframundo', 'sombra', 'Juez del inframundo con el Libro de la Vida y la Muerte (HTML: Inframundo).', false],

    // --- JAPONESA (13) ---
    kitsune: ['sombra', 'fuego', 'Zorro del folclore ligado a ilusiones, metamorfosis y fuego fatuo (Nihon Ryōiki, Konjaku).', false],
    izanagi: ['luz', 'agua', 'Creador con la lanza celestial Ame-no-Nuhoko que agita las aguas primordiales (HTML).', false],
    izanami: ['inframundo', 'sombra', 'Reina del Yomi que invoca muertos y corrupción (HTML: Reina del Yomi).', false],
    amaterasu: ['luz', 'fuego', 'Maga solar portadora del espejo Yata no Kagami (HTML: Maga Solar / Yata no Kagami).', false],
    susanoo: ['rayo', 'agua', 'Espadachín de tormenta con Kusanagi-no-Tsurugi (HTML: cortes de tormenta).', false],
    tsukuyomi: ['sombra', 'cosmos', 'Asesino lunar con Manto Nocturno (HTML: Control Lunar).', false],
    raijin: ['rayo', null, 'Artillero eléctrico con Tambores del Trueno (HTML: Daño Eléctrico).', false],
    fujin: ['aire', null, 'Explorador veloz con el Saco de los Vientos (HTML: Control Viento).', false],
    hachiman: ['tierra', 'luz', 'Guerrero estratega del Arco Divino (HTML: Arco Divino).', true],
    inari_okami: ['naturaleza', 'sombra', 'Asociado a cosechas, zorros espectrales y recursos (HTML: Espíritus Kitsune).', false],
    bishamonten: ['luz', 'tierra', 'Guardián de la Pagoda del Norte con luz sagrada (HTML: Pagoda del Norte).', false],
    benzaiten: ['agua', 'aire', 'Barda ligada al agua corriente y melodía del biwa (HTML: Melodía del Biwa).', false],
    kagutsuchi: ['fuego', null, 'Destructor ígneo de la Llama Primordial (HTML: Llama Primordial).', false],

    // --- HINDU (12) ---
    brahma: ['cosmos', 'luz', 'Creador primordial de los Cuatro Rostros del Conocimiento (HTML).', false],
    vishnu: ['cosmos', 'agua', 'Preservador con el disco cósmico Sudarshana Chakra (HTML).', false],
    shiva: ['fuego', 'cosmos', 'Destructor cósmico de la danza Tandava y Tercer Ojo (HTML).', false],
    kali: ['inframundo', 'sombra', 'Asesina de furia desatada y Danza de Sangre (HTML).', false],
    durga: ['luz', 'tierra', 'Guerrera antidemonios de Diez Brazos Divinos (HTML).', false],
    indra: ['rayo', 'aire', 'Señor del Cielo que blande el rayo Vajra (HTML: Vajra).', false],
    ganesha: ['tierra', null, 'Removedor de Obstáculos y barreras (HTML: Removedor de Obstáculos).', false],
    hanuman: ['aire', 'tierra', 'Portador de la montaña Dronagiri con salto aéreo (HTML: Salto Cósmico y Montaña).', false],
    saraswati: ['agua', 'luz', 'Maga de la sabiduría cuyo nombre alude al río sagrado (HTML: Flujo de la Sabiduría).', false],
    lakshmi: ['naturaleza', 'luz', 'Soporte de abundancia, loto y prosperidad (HTML: Lluvia de Prosperidad).', false],
    agni: ['fuego', null, 'Mago ígneo de la Llama Sacrificial (HTML: Llama Sacrificial).', false],
    yama: ['inframundo', null, 'Ejecutor védico del Lazo de la Muerte (HTML: Védico / Inframundo).', false],

    // --- COREANA (6) ---
    hwanin: ['luz', 'cosmos', 'Soberano celestial del Mandato del Cielo (HTML: Mandato del Cielo).', false],
    hwanung: ['aire', 'agua', 'Señor del Viento, Lluvia y Nubes (HTML: Señores del Viento, Lluvia y Nubes).', false],
    dangun: ['tierra', 'naturaleza', 'Rey fundador de Gojoseon ligado a la montaña y el territorio (HTML).', true],
    haemosu: ['fuego', 'luz', 'Guerrero solar del Carro de Cinco Dragones (HTML: Mitología Solar).', false],
    mago: ['tierra', null, 'Gigante primordial que modifica el relieve con roca (HTML: Fortaleza de la Tierra).', false],
    sansin: ['naturaleza', 'sombra', 'Espíritu de la Montaña y Tigre del bosque (HTML: Espíritu de la Montaña y Tigre).', false],

    // --- YORUBA (12) ---
    oshun: ['agua', 'naturaleza', 'Orisha de los ríos de agua dulce, fertilidad y abundancia (Itan de Ifá).', false],
    olodumare: ['cosmos', 'luz', 'Creador supremo y entidad cósmica (HTML: Cosmogonía Yoruba).', false],
    obatala: ['luz', 'aire', 'Pacificador del Manto de Pureza y escudos de luz (HTML).', false],
    shango: ['rayo', 'fuego', 'Vanguardia eléctrica con hacha doble Oshé y relámpago (HTML).', false],
    oggun: ['tierra', 'fuego', 'Orisha del hierro, la guerra y la forja indestructible (HTML).', false],
    yemaya: ['agua', null, 'Orisha de los océanos y la Marea Maternal (HTML: Océanos).', false],
    oya: ['aire', 'rayo', 'Asesina de los vientos con Tornado de Nueve Colores (HTML).', false],
    elegua: ['sombra', 'cosmos', 'Trickster guardián de las encrucijadas y el destino (HTML).', false],
    orunmila: ['cosmos', 'luz', 'Oráculo de la sabiduría e Ifá (HTML: Tablero de Ifá).', false],
    oshosi: ['naturaleza', 'aire', 'Cazador de la Flecha Infalible en los bosques (HTML: Caza y Justicia).', false],
    babalu_aye: ['inframundo', 'naturaleza', 'Orisha ligado a la tierra, las dolencias y su sanación (HTML).', false],
    agayu_sola: ['fuego', 'tierra', 'Tanque colosal de volcanes y desierto (HTML: Volcanes y Desierto).', false],

    // --- GRIEGA (15) ---
    odiseo: ['agua', 'aire', 'Travesía marítima por el Egeo e ingenio táctico (Ilíada; Odisea).', false],
    zeus: ['rayo', 'aire', 'Olímpico del cielo que lanza el Rayo Maestro (HTML: Olímpico / Cielo).', false],
    poseidon: ['agua', 'tierra', 'Olímpico de mares y terremotos con tridente (HTML: Tridente y Maremoto).', false],
    hades: ['inframundo', 'sombra', 'Soberano ctonio con el Yelmo de la Oscuridad y sombras del Tártaro (HTML).', false],
    atenea: ['luz', 'tierra', 'Estratega olímpica de la Égida que petrifica rivales (HTML).', false],
    ares: ['fuego', null, 'Vanguardia bélica del frenesí de combate (HTML: Frenesí Bélico).', true],
    apolo: ['luz', 'fuego', 'Artillero solar de lira y flechas de luz (HTML: Sol y Artes).', false],
    artemisa: ['naturaleza', 'sombra', 'Cazadora lunar de emboscadas nocturnas (HTML: Caza y Luna).', false],
    hermes: ['aire', null, 'Mensajero veloz de sandalias aladas (HTML: Sandalias Aladas).', false],
    hefesto: ['fuego', 'tierra', 'Olímpico de la fragua y autómatas metálicos (HTML: Autómatas y Fragua).', false],
    hera: ['luz', 'aire', 'Soberana olímpica del cielo y el trono (HTML: Soberanía Olímpica).', true],
    demeter: ['naturaleza', 'hielo', 'Deidad de la cosecha y ciclo de primavera e invierno (HTML: Ciclo de las Estaciones).', false],
    dioniso: ['naturaleza', 'sombra', 'Deidad del éxtasis, vid y locura ritual (HTML: Éxtasis y Locura).', true],
    cronos: ['cosmos', 'hielo', 'Titán del tiempo que ralentiza y distorsiona la temporalidad (HTML).', false],
    hecate: ['sombra', 'inframundo', 'Hechicera ctonia de la Triple Luna y encrucijadas (HTML).', false],

    // --- EGIPCIA (13) ---
    anubis: ['inframundo', 'sombra', 'Guardián de las necrópolis y guía de almas en el pesaje del corazón (Libro de los Muertos).', false],
    ra: ['luz', 'fuego', 'Sol supremo que surca el cielo en la Barca Solar del Mediodía (HTML).', false],
    osiris: ['inframundo', 'naturaleza', 'Señor del Duat vinculado al renacimiento y fertilidad (HTML).', false],
    isis: ['luz', 'aire', 'Maga suprema con alas protectoras y magia sanadora (HTML: Alas de la Magia).', false],
    horus: ['aire', 'luz', 'Vanguardia aérea del cielo y el Ojo de Horus (HTML: Panteón Real / Cielo).', false],
    set: ['aire', 'sombra', 'Señor de tormentas del desierto y caos (HTML: Tormenta del Desierto).', false],
    thoth: ['cosmos', 'luz', 'Estratega de la sabiduría lunar y el tiempo en el Grimorio de Thoth (HTML).', false],
    sekhmet: ['fuego', null, 'Guerrera de la furia solar abrasadora (HTML: Sed de Sangre Solar).', false],
    bastet: ['sombra', 'luz', 'Protectora ágil del sigilo felino y purificación (HTML: Sigilo Felino).', true],
    sobek: ['agua', 'tierra', 'Depredador colosal del Nilo (HTML: Panteón del Nilo / Agua).', false],
    ptah: ['tierra', null, 'Arquitecto creador que erige obeliscos pétreos (HTML: Palabra Creadora).', false],
    nephthys: ['sombra', 'inframundo', 'Soporte del crepúsculo en el panteón funerario (HTML: Velo del Crepúsculo).', false],
    ammit: ['inframundo', 'tierra', 'Bestia primordial del Duat devoradora de corazones (HTML: Duat).', false],

    // --- CELTA (10) ---
    the_dagda: ['tierra', 'naturaleza', 'Tanque con la clava y el Caldero de la Abundancia (HTML).', false],
    morrigan: ['sombra', 'inframundo', 'Presagio bélico en forma de cuervo (HTML: Vuelo del Cuervo).', false],
    lugh: ['luz', 'rayo', 'Guerrero de luz portador de la Lanza de Assal (HTML: Artillero Luz).', false],
    cernunnos: ['naturaleza', null, 'Señor de las Bestias y bosques que enraíza enemigos (HTML).', false],
    brigid: ['fuego', 'luz', 'Sanadora de la Triple Llama de Kildare (HTML: Llama Sagrada).', false],
    nuada: ['luz', 'aire', 'Duelista de la Espada de Luz Claíomh Solais (HTML).', false],
    aengus: ['aire', null, 'Soporte acompañado por las Aves del Amor (HTML: Aves del Amor).', true],
    manannan_mac_lir: ['agua', 'hielo', 'Mago marino que invoca niebla fría de Tir na nÓg (HTML: Mar).', false],
    scathach: ['sombra', 'inframundo', 'Maestra guerrera de la lanza letal Gáe Bulg (HTML).', true],
    balor: ['fuego', 'sombra', 'Coloso fomoriano del Ojo Maléfico destructivo (HTML).', false],

    // --- INCA (10) ---
    viracocha: ['cosmos', 'rayo', 'Creador andino con báculos que invocan rayos cósmicos (HTML).', false],
    inti: ['luz', 'fuego', 'Deidad solar del Disco Solar Dorado (HTML: Tawantinsuyu / Sol).', false],
    mama_quilla: ['hielo', 'sombra', 'Maga lunar del Manto Plateado nocturno (HTML: Tawantinsuyu / Luna).', false],
    illapa: ['rayo', 'hielo', 'Artillero del trueno, lluvia y granizo con Honda Celestial (HTML).', false],
    pachamama: ['tierra', 'naturaleza', 'Deidad andina de la Tierra y los Andes (HTML: Tierra).', false],
    supay: ['inframundo', 'sombra', 'Señor de la legión del Uku Pacha subterráneo (HTML: Uku Pacha / Inframundo).', false],
    mama_cocha: ['agua', null, 'Maga de los océanos y la Corriente Abisal (HTML: Océanos).', false],
    chaska: ['cosmos', 'luz', 'Exploradora estelar del Destello del Crepúsculo (HTML: Astros).', false],
    kon: ['aire', 'tierra', 'Velocista costero del viento y las ráfagas de arena (HTML: Viento).', false],
    urcuchillay: ['cosmos', 'naturaleza', 'Constelación protectora guardiana de los rebaños andinos (HTML: Constelación).', false]
  };

  function obtenerElementosCarta(carta) {
    if (!carta) return [];
    const base = [];
    if (carta.elemento) base.push(carta.elemento);
    if (carta.elementoSecundario && !base.includes(carta.elementoSecundario)) {
      base.push(carta.elementoSecundario);
    }

    // Reliquia equipada de afinidad elemental puede aportar un elemento secundario si no tiene 2
    if (
      base.length < 2 &&
      window.Juego.estado &&
      window.Juego.estado.reliquiasEquipadas &&
      Array.isArray(window.Juego.estado.reliquiasEquipadas[carta.id]) &&
      Array.isArray(datos.RELIQUIAS)
    ) {
      for (const relId of window.Juego.estado.reliquiasEquipadas[carta.id]) {
        const rel = datos.RELIQUIAS.find((r) => r.id === relId);
        if (rel && rel.efecto && rel.efecto.tipo === 'afinidad_elemental' && rel.efecto.elemento) {
          if (!base.includes(rel.efecto.elemento)) {
            base.push(rel.efecto.elemento);
            if (base.length >= 2) break;
          }
        }
      }
    }
    return base.slice(0, 2);
  }

  for (const carta of datos.CARTAS || []) {
    const entry = ASIGNACIONES[carta.id];
    if (!entry) continue;
    carta.elemento = entry[0];
    carta.elementoSecundario = entry[1] || null;
    carta.elementos = entry[1] ? [entry[0], entry[1]] : [entry[0]];
    carta.justificacionElemento = entry[2];
    carta.elementoDudoso = Boolean(entry[3]);
  }

  datos.ASIGNACIONES_ELEMENTOS = ASIGNACIONES;
  datos.obtenerElementosCarta = obtenerElementosCarta;
})();

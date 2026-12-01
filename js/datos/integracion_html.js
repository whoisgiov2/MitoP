// === INTEGRACION COMPLETA DE CARTAS, ITEMS Y UBICACIONES DESDE ARCHIVOS HTML ===
(function () {
  'use strict';
  const datos = window.Juego.datos;
  const sprites = datos.sprites || {};

  datos.CARTAS.push(
    {
        "id": "izanagi",
        "nombre": "Izanagi",
        "cultura": "Japonesa",
        "origen": "mito",
        "rareza": "epica",
        "nivel": 1,
        "ataque": 9,
        "defensa": 5,
        "vida": 15,
        "habilidad": {
            "tipo": "curar",
            "valor": 4
        },
        "costo": 3,
        "descripcion": "Ame-no-Nuhoko (Lanza Celestial): Crea terreno aliado que regenera vida y purifica maldiciones.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Asiaticos_1_a_10.htm · Sintoísmo / Kami)",
        "nota": "Tradición / Origen: Sintoísmo / Kami · Clase / Rol: Creador / Soporte Supremo · HTML (1-10): FUE 8.2, MAG 9.6, DEF 8.5, VEL 8.0, AST 9.2 · Total 43.5/50 · Promedio 8.7",
        "itemDesbloqueable": {
            "id": "item_izanagi",
            "categoria": "arma",
            "nombre": "Ame-no-Nuhoko (Lanza Celestial)",
            "color": "#fbbf24",
            "sprite": sprites['item_izanagi']
        }
    },
    {
        "id": "izanami",
        "nombre": "Izanami",
        "cultura": "Japonesa",
        "origen": "mito",
        "rareza": "rara",
        "nivel": 1,
        "ataque": 9,
        "defensa": 5,
        "vida": 14,
        "habilidad": {
            "tipo": "curar",
            "valor": 3
        },
        "costo": 2,
        "descripcion": "Reina del Yomi: Invoca hordas de muertos y aplica corrupción que reduce la curación rival.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Asiaticos_1_a_10.htm · Sintoísmo / Yomi)",
        "nota": "Tradición / Origen: Sintoísmo / Yomi · Clase / Rol: Nigromante / Control · HTML (1-10): FUE 7.5, MAG 9.7, DEF 8.4, VEL 7.6, AST 9.0 · Total 42.2/50 · Promedio 8.4",
        "itemDesbloqueable": {
            "id": "item_izanami",
            "categoria": "capa",
            "nombre": "Reina del Yomi",
            "color": "#ef4444",
            "sprite": sprites['item_izanami']
        }
    },
    {
        "id": "amaterasu",
        "nombre": "Amaterasu",
        "cultura": "Japonesa",
        "origen": "mito",
        "rareza": "epica",
        "nivel": 1,
        "ataque": 9,
        "defensa": 5,
        "vida": 15,
        "habilidad": {
            "tipo": "curar",
            "valor": 4
        },
        "costo": 3,
        "descripcion": "Yata no Kagami: Disipa ilusiones, ciega enemigos y restaura salud a todo el equipo.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Asiaticos_1_a_10.htm · Sintoísmo / Kami)",
        "nota": "Tradición / Origen: Sintoísmo / Kami · Clase / Rol: Maga Solar / Sanadora · HTML (1-10): FUE 7.8, MAG 9.9, DEF 8.6, VEL 8.8, AST 9.4 · Total 44.5/50 · Promedio 8.9",
        "itemDesbloqueable": {
            "id": "item_amaterasu",
            "categoria": "cabeza",
            "nombre": "Yata no Kagami",
            "color": "#fbbf24",
            "sprite": sprites['item_amaterasu']
        }
    },
    {
        "id": "susanoo",
        "nombre": "Susanoo",
        "cultura": "Japonesa",
        "origen": "mito",
        "rareza": "epica",
        "nivel": 1,
        "ataque": 10,
        "defensa": 6,
        "vida": 15,
        "habilidad": {
            "tipo": "escudo",
            "valor": 4
        },
        "costo": 3,
        "descripcion": "Kusanagi-no-Tsurugi: Desata cortes de tormenta en área con daño crítico devastador.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Asiaticos_1_a_10.htm · Sintoísmo / Kami)",
        "nota": "Tradición / Origen: Sintoísmo / Kami · Clase / Rol: Vanguardia / Espadachín · HTML (1-10): FUE 9.7, MAG 8.8, DEF 8.9, VEL 9.1, AST 7.2 · Total 43.7/50 · Promedio 8.7",
        "itemDesbloqueable": {
            "id": "item_susanoo",
            "categoria": "arma",
            "nombre": "Kusanagi-no-Tsurugi",
            "color": "#fbbf24",
            "sprite": sprites['item_susanoo']
        }
    },
    {
        "id": "tsukuyomi",
        "nombre": "Tsukuyomi",
        "cultura": "Japonesa",
        "origen": "mito",
        "rareza": "rara",
        "nivel": 1,
        "ataque": 9,
        "defensa": 5,
        "vida": 14,
        "habilidad": {
            "tipo": "dano_extra",
            "valor": 3
        },
        "costo": 2,
        "descripcion": "Manto Nocturno: Ralentiza el tiempo de reacción enemigo y potencia ataques sigilosos.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Asiaticos_1_a_10.htm · Sintoísmo / Kami)",
        "nota": "Tradición / Origen: Sintoísmo / Kami · Clase / Rol: Asesino / Control Lunar · HTML (1-10): FUE 7.4, MAG 9.3, DEF 7.6, VEL 9.5, AST 9.2 · Total 43.0/50 · Promedio 8.6",
        "itemDesbloqueable": {
            "id": "item_tsukuyomi",
            "categoria": "capa",
            "nombre": "Manto Nocturno",
            "color": "#ef4444",
            "sprite": sprites['item_tsukuyomi']
        }
    },
    {
        "id": "raijin",
        "nombre": "Raijin",
        "cultura": "Japonesa",
        "origen": "mito",
        "rareza": "rara",
        "nivel": 1,
        "ataque": 9,
        "defensa": 5,
        "vida": 15,
        "habilidad": {
            "tipo": "dano_extra",
            "valor": 3
        },
        "costo": 2,
        "descripcion": "Tambores del Trueno: Descargas eléctricas en cadena que aturden a múltiples objetivos.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Asiaticos_1_a_10.htm · Sintoísmo / Kami)",
        "nota": "Tradición / Origen: Sintoísmo / Kami · Clase / Rol: Artillero / Daño Eléctrico · HTML (1-10): FUE 8.8, MAG 9.4, DEF 8.0, VEL 9.2, AST 7.0 · Total 42.4/50 · Promedio 8.5",
        "itemDesbloqueable": {
            "id": "item_raijin",
            "categoria": "arma",
            "nombre": "Tambores del Trueno",
            "color": "#ef4444",
            "sprite": sprites['item_raijin']
        }
    },
    {
        "id": "fujin",
        "nombre": "Fūjin",
        "cultura": "Japonesa",
        "origen": "mito",
        "rareza": "rara",
        "nivel": 1,
        "ataque": 8,
        "defensa": 5,
        "vida": 13,
        "habilidad": {
            "tipo": "escudo",
            "valor": 3
        },
        "costo": 2,
        "descripcion": "Saco de los Vientos: Empuja enemigos, desvía proyectiles y otorga velocidad máxima al equipo.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Asiaticos_1_a_10.htm · Sintoísmo / Kami)",
        "nota": "Tradición / Origen: Sintoísmo / Kami · Clase / Rol: Explorador / Control Viento · HTML (1-10): FUE 7.6, MAG 9.1, DEF 7.5, VEL 9.8, AST 8.4 · Total 42.4/50 · Promedio 8.5",
        "itemDesbloqueable": {
            "id": "item_fujin",
            "categoria": "capa",
            "nombre": "Saco de los Vientos",
            "color": "#ef4444",
            "sprite": sprites['item_fujin']
        }
    },
    {
        "id": "hachiman",
        "nombre": "Hachiman",
        "cultura": "Japonesa",
        "origen": "mito",
        "rareza": "epica",
        "nivel": 1,
        "ataque": 9,
        "defensa": 6,
        "vida": 15,
        "habilidad": {
            "tipo": "escudo",
            "valor": 4
        },
        "costo": 3,
        "descripcion": "Arco Divino: Aumenta el ataque y la precisión de todos los aliados cercanos en combate.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Asiaticos_1_a_10.htm · Sintoísmo / Kami)",
        "nota": "Tradición / Origen: Sintoísmo / Kami · Clase / Rol: Guerrero / Estratega · HTML (1-10): FUE 9.4, MAG 7.8, DEF 9.2, VEL 8.5, AST 9.1 · Total 44.0/50 · Promedio 8.8",
        "itemDesbloqueable": {
            "id": "item_hachiman",
            "categoria": "arma",
            "nombre": "Arco Divino",
            "color": "#fbbf24",
            "sprite": sprites['item_hachiman']
        }
    },
    {
        "id": "inari_okami",
        "nombre": "Inari Ōkami",
        "cultura": "Japonesa",
        "origen": "mito",
        "rareza": "rara",
        "nivel": 1,
        "ataque": 8,
        "defensa": 5,
        "vida": 13,
        "habilidad": {
            "tipo": "curar",
            "valor": 3
        },
        "costo": 2,
        "descripcion": "Espíritus Kitsune: Invoca zorros espectrales que confunden rivales y generan recursos extra.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Asiaticos_1_a_10.htm · Sintoísmo / Kami)",
        "nota": "Tradición / Origen: Sintoísmo / Kami · Clase / Rol: Soporte / Ilusionista · HTML (1-10): FUE 6.2, MAG 9.0, DEF 7.4, VEL 9.0, AST 9.6 · Total 41.2/50 · Promedio 8.2",
        "itemDesbloqueable": {
            "id": "item_inari_okami",
            "categoria": "cabeza",
            "nombre": "Espíritus Kitsune",
            "color": "#ef4444",
            "sprite": sprites['item_inari_okami']
        }
    },
    {
        "id": "bishamonten",
        "nombre": "Bishamonten",
        "cultura": "Japonesa",
        "origen": "mito",
        "rareza": "rara",
        "nivel": 1,
        "ataque": 9,
        "defensa": 6,
        "vida": 16,
        "habilidad": {
            "tipo": "escudo",
            "valor": 3
        },
        "costo": 2,
        "descripcion": "Pagoda del Norte: Absorbe daño dirigido a aliados y castiga a los atacantes con luz sagrada.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Asiaticos_1_a_10.htm · Sintoísmo / Budismo JP)",
        "nota": "Tradición / Origen: Sintoísmo / Budismo JP · Clase / Rol: Tanque / Guardián · HTML (1-10): FUE 9.2, MAG 8.2, DEF 9.6, VEL 7.4, AST 8.5 · Total 42.9/50 · Promedio 8.6",
        "itemDesbloqueable": {
            "id": "item_bishamonten",
            "categoria": "torso",
            "nombre": "Pagoda del Norte",
            "color": "#ef4444",
            "sprite": sprites['item_bishamonten']
        }
    },
    {
        "id": "benzaiten",
        "nombre": "Benzaiten",
        "cultura": "Japonesa",
        "origen": "mito",
        "rareza": "comun",
        "nivel": 1,
        "ataque": 8,
        "defensa": 4,
        "vida": 12,
        "habilidad": {
            "tipo": "escudo",
            "valor": 2
        },
        "costo": 1,
        "descripcion": "Melodía del Biwa: Encanta enemigos reduciendo su defensa y acelera habilidades aliadas.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Asiaticos_1_a_10.htm · Sintoísmo / Budismo JP)",
        "nota": "Tradición / Origen: Sintoísmo / Budismo JP · Clase / Rol: Barda / Control · HTML (1-10): FUE 5.5, MAG 8.9, DEF 6.8, VEL 8.4, AST 9.3 · Total 38.9/50 · Promedio 7.8",
        "itemDesbloqueable": {
            "id": "item_benzaiten",
            "categoria": "arma",
            "nombre": "Melodía del Biwa",
            "color": "#f87171",
            "sprite": sprites['item_benzaiten']
        }
    },
    {
        "id": "kagutsuchi",
        "nombre": "Kagutsuchi",
        "cultura": "Japonesa",
        "origen": "mito",
        "rareza": "rara",
        "nivel": 1,
        "ataque": 9,
        "defensa": 5,
        "vida": 14,
        "habilidad": {
            "tipo": "dano_extra",
            "valor": 3
        },
        "costo": 2,
        "descripcion": "Llama Primordial: Incinera armaduras enemigas con daño de fuego continuo e imparable.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Asiaticos_1_a_10.htm · Sintoísmo / Kami)",
        "nota": "Tradición / Origen: Sintoísmo / Kami · Clase / Rol: Destructor Ígneo / DPS · HTML (1-10): FUE 9.0, MAG 9.5, DEF 7.8, VEL 8.2, AST 6.5 · Total 41.0/50 · Promedio 8.2",
        "itemDesbloqueable": {
            "id": "item_kagutsuchi",
            "categoria": "cuerpo",
            "nombre": "Llama Primordial",
            "color": "#ef4444",
            "sprite": sprites['item_kagutsuchi']
        }
    },
    {
        "id": "emperador_de_jade",
        "nombre": "Emperador de Jade",
        "cultura": "China",
        "origen": "mito",
        "rareza": "epica",
        "nivel": 1,
        "ataque": 9,
        "defensa": 6,
        "vida": 15,
        "habilidad": {
            "tipo": "escudo",
            "valor": 4
        },
        "costo": 3,
        "descripcion": "Decreto Celestial: Silencia habilidades definitivas rivales y otorga inmunidad temporal a aliados.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Asiaticos_1_a_10.htm · Taoísmo / Corte Celestial)",
        "nota": "Tradición / Origen: Taoísmo / Corte Celestial · Clase / Rol: Soberano / Control Supremo · HTML (1-10): FUE 8.0, MAG 9.8, DEF 9.0, VEL 8.2, AST 9.9 · Total 44.9/50 · Promedio 9.0",
        "itemDesbloqueable": {
            "id": "item_emperador_de_jade",
            "categoria": "cabeza",
            "nombre": "Decreto Celestial",
            "color": "#facc15",
            "sprite": sprites['item_emperador_de_jade']
        }
    },
    {
        "id": "guan_yu",
        "nombre": "Guan Yu",
        "cultura": "China",
        "origen": "mito",
        "rareza": "rara",
        "nivel": 1,
        "ataque": 10,
        "defensa": 6,
        "vida": 15,
        "habilidad": {
            "tipo": "dano_extra",
            "valor": 3
        },
        "costo": 2,
        "descripcion": "Guandao Dragón Verde: Ejecuta enemigos con poca salud e inspira lealtad (aumenta defensa aliada).",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Asiaticos_1_a_10.htm · Tradición Marcial)",
        "nota": "Tradición / Origen: Tradición Marcial · Clase / Rol: Vanguardia / Ejecutor · HTML (1-10): FUE 9.6, MAG 7.4, DEF 9.3, VEL 8.0, AST 8.8 · Total 43.1/50 · Promedio 8.6",
        "itemDesbloqueable": {
            "id": "item_guan_yu",
            "categoria": "arma",
            "nombre": "Guandao Dragón Verde",
            "color": "#0d9488",
            "sprite": sprites['item_guan_yu']
        }
    },
    {
        "id": "guanyin",
        "nombre": "Guanyin",
        "cultura": "China",
        "origen": "mito",
        "rareza": "rara",
        "nivel": 1,
        "ataque": 9,
        "defensa": 5,
        "vida": 13,
        "habilidad": {
            "tipo": "curar",
            "valor": 3
        },
        "costo": 2,
        "descripcion": "Loto de la Compasión: Curación masiva en área y refleja el daño recibido hacia el atacante.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Asiaticos_1_a_10.htm · Budismo CN / Taoísmo)",
        "nota": "Tradición / Origen: Budismo CN / Taoísmo · Clase / Rol: Sanadora / Pacificadora · HTML (1-10): FUE 5.0, MAG 9.6, DEF 8.5, VEL 8.2, AST 9.7 · Total 41.0/50 · Promedio 8.2",
        "itemDesbloqueable": {
            "id": "item_guanyin",
            "categoria": "torso",
            "nombre": "Loto de la Compasión",
            "color": "#0d9488",
            "sprite": sprites['item_guanyin']
        }
    },
    {
        "id": "yanluo_wang",
        "nombre": "Yanluo Wang",
        "cultura": "China",
        "origen": "mito",
        "rareza": "rara",
        "nivel": 1,
        "ataque": 9,
        "defensa": 5,
        "vida": 15,
        "habilidad": {
            "tipo": "escudo",
            "valor": 3
        },
        "costo": 2,
        "descripcion": "Libro de la Vida y la Muerte: Marca un objetivo para recibir daño amplificado y sella su resurrección.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Asiaticos_1_a_10.htm · Taoísmo / Inframundo)",
        "nota": "Tradición / Origen: Taoísmo / Inframundo · Clase / Rol: Juez / Debuffer · HTML (1-10): FUE 8.2, MAG 9.3, DEF 8.6, VEL 7.0, AST 9.5 · Total 42.6/50 · Promedio 8.5",
        "itemDesbloqueable": {
            "id": "item_yanluo_wang",
            "categoria": "torso",
            "nombre": "Libro de la Vida y la Muerte",
            "color": "#0d9488",
            "sprite": sprites['item_yanluo_wang']
        }
    },
    {
        "id": "brahma",
        "nombre": "Brahma",
        "cultura": "Hindú",
        "origen": "mito",
        "rareza": "epica",
        "nivel": 1,
        "ataque": 9,
        "defensa": 5,
        "vida": 14,
        "habilidad": {
            "tipo": "escudo",
            "valor": 4
        },
        "costo": 3,
        "descripcion": "Cuatro Rostros del Conocimiento: Invoca entidades guardianas y duplica el efecto de hechizos aliados.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Asiaticos_1_a_10.htm · Trimurti / Hinduismo)",
        "nota": "Tradición / Origen: Trimurti / Hinduismo · Clase / Rol: Creador / Invocador · HTML (1-10): FUE 7.2, MAG 9.9, DEF 8.4, VEL 7.8, AST 10.0 · Total 43.3/50 · Promedio 8.7",
        "itemDesbloqueable": {
            "id": "item_brahma",
            "categoria": "cabeza",
            "nombre": "Cuatro Rostros del Conocimiento",
            "color": "#fcd34d",
            "sprite": sprites['item_brahma']
        }
    },
    {
        "id": "vishnu",
        "nombre": "Vishnú",
        "cultura": "Hindú",
        "origen": "mito",
        "rareza": "epica",
        "nivel": 1,
        "ataque": 9,
        "defensa": 6,
        "vida": 16,
        "habilidad": {
            "tipo": "escudo",
            "valor": 4
        },
        "costo": 3,
        "descripcion": "Sudarshana Chakra: Disco cósmico teledirigido; equilibra la salud del equipo y neutraliza amenazas.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Asiaticos_1_a_10.htm · Trimurti / Hinduismo)",
        "nota": "Tradición / Origen: Trimurti / Hinduismo · Clase / Rol: Preservador / Equilibrio · HTML (1-10): FUE 9.0, MAG 9.9, DEF 9.5, VEL 9.2, AST 9.8 · Total 47.4/50 · Promedio 9.5",
        "itemDesbloqueable": {
            "id": "item_vishnu",
            "categoria": "arma",
            "nombre": "Sudarshana Chakra",
            "color": "#fcd34d",
            "sprite": sprites['item_vishnu']
        }
    },
    {
        "id": "shiva",
        "nombre": "Shiva",
        "cultura": "Hindú",
        "origen": "mito",
        "rareza": "epica",
        "nivel": 1,
        "ataque": 10,
        "defensa": 6,
        "vida": 16,
        "habilidad": {
            "tipo": "dano_extra",
            "valor": 4
        },
        "costo": 3,
        "descripcion": "Tandava y Tercer Ojo: Danza cósmica que desintegra defensas y causa daño masivo en área.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Asiaticos_1_a_10.htm · Trimurti / Hinduismo)",
        "nota": "Tradición / Origen: Trimurti / Hinduismo · Clase / Rol: Destructor / Berserker Cósmico · HTML (1-10): FUE 9.9, MAG 10.0, DEF 9.2, VEL 9.5, AST 9.3 · Total 47.9/50 · Promedio 9.6",
        "itemDesbloqueable": {
            "id": "item_shiva",
            "categoria": "cuerpo",
            "nombre": "Tandava y Tercer Ojo",
            "color": "#fcd34d",
            "sprite": sprites['item_shiva']
        }
    },
    {
        "id": "kali",
        "nombre": "Kali",
        "cultura": "Hindú",
        "origen": "mito",
        "rareza": "epica",
        "nivel": 1,
        "ataque": 10,
        "defensa": 5,
        "vida": 15,
        "habilidad": {
            "tipo": "dano_extra",
            "valor": 4
        },
        "costo": 3,
        "descripcion": "Danza de Sangre: Aumenta exponencialmente su velocidad y daño con cada enemigo derrotado.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Asiaticos_1_a_10.htm · Shaktismo / Hinduismo)",
        "nota": "Tradición / Origen: Shaktismo / Hinduismo · Clase / Rol: Asesina / Furia Desatada · HTML (1-10): FUE 9.8, MAG 9.4, DEF 8.0, VEL 9.9, AST 8.2 · Total 45.3/50 · Promedio 9.1",
        "itemDesbloqueable": {
            "id": "item_kali",
            "categoria": "arma",
            "nombre": "Danza de Sangre",
            "color": "#fcd34d",
            "sprite": sprites['item_kali']
        }
    },
    {
        "id": "durga",
        "nombre": "Durga",
        "cultura": "Hindú",
        "origen": "mito",
        "rareza": "epica",
        "nivel": 1,
        "ataque": 10,
        "defensa": 6,
        "vida": 16,
        "habilidad": {
            "tipo": "escudo",
            "valor": 4
        },
        "costo": 3,
        "descripcion": "Diez Brazos Divinos: Empuña múltiples armas míticas simultáneamente, bloqueando y contraatacando.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Asiaticos_1_a_10.htm · Shaktismo / Hinduismo)",
        "nota": "Tradición / Origen: Shaktismo / Hinduismo · Clase / Rol: Vanguardia / Antidemonios · HTML (1-10): FUE 9.5, MAG 9.2, DEF 9.6, VEL 9.0, AST 9.0 · Total 46.3/50 · Promedio 9.3",
        "itemDesbloqueable": {
            "id": "item_durga",
            "categoria": "torso",
            "nombre": "Diez Brazos Divinos",
            "color": "#fcd34d",
            "sprite": sprites['item_durga']
        }
    },
    {
        "id": "indra",
        "nombre": "Indra",
        "cultura": "Hindú",
        "origen": "mito",
        "rareza": "epica",
        "nivel": 1,
        "ataque": 9,
        "defensa": 5,
        "vida": 15,
        "habilidad": {
            "tipo": "dano_extra",
            "valor": 4
        },
        "costo": 3,
        "descripcion": "Vajra (Rayo Indestructible): Lanza rayos perforantes que ignoran resistencias mágicas.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Asiaticos_1_a_10.htm · Védico / Devas)",
        "nota": "Tradición / Origen: Védico / Devas · Clase / Rol: Artillero / Señor del Cielo · HTML (1-10): FUE 9.1, MAG 9.3, DEF 8.6, VEL 8.9, AST 8.4 · Total 44.3/50 · Promedio 8.9",
        "itemDesbloqueable": {
            "id": "item_indra",
            "categoria": "arma",
            "nombre": "Vajra (Rayo Indestructible)",
            "color": "#fcd34d",
            "sprite": sprites['item_indra']
        }
    },
    {
        "id": "ganesha",
        "nombre": "Ganesha",
        "cultura": "Hindú",
        "origen": "mito",
        "rareza": "epica",
        "nivel": 1,
        "ataque": 8,
        "defensa": 6,
        "vida": 15,
        "habilidad": {
            "tipo": "escudo",
            "valor": 4
        },
        "costo": 3,
        "descripcion": "Removedor de Obstáculos: Elimina trampas, barreras y estados negativos del equipo aliado.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Asiaticos_1_a_10.htm · Hinduismo)",
        "nota": "Tradición / Origen: Hinduismo · Clase / Rol: Soporte / Estratega · HTML (1-10): FUE 8.4, MAG 9.0, DEF 9.1, VEL 7.4, AST 9.9 · Total 43.8/50 · Promedio 8.8",
        "itemDesbloqueable": {
            "id": "item_ganesha",
            "categoria": "cabeza",
            "nombre": "Removedor de Obstáculos",
            "color": "#fcd34d",
            "sprite": sprites['item_ganesha']
        }
    },
    {
        "id": "hanuman",
        "nombre": "Hanuman",
        "cultura": "Hindú",
        "origen": "mito",
        "rareza": "epica",
        "nivel": 1,
        "ataque": 10,
        "defensa": 6,
        "vida": 16,
        "habilidad": {
            "tipo": "dano_extra",
            "valor": 4
        },
        "costo": 3,
        "descripcion": "Salto Cósmico y Montaña Dronagiri: Gran salto de impacto en área y aumento masivo de fuerza física.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Asiaticos_1_a_10.htm · Ramayana / Hinduismo)",
        "nota": "Tradición / Origen: Ramayana / Hinduismo · Clase / Rol: Luchador / Movilidad · HTML (1-10): FUE 9.9, MAG 8.6, DEF 9.4, VEL 9.8, AST 8.8 · Total 46.5/50 · Promedio 9.3",
        "itemDesbloqueable": {
            "id": "item_hanuman",
            "categoria": "cuerpo",
            "nombre": "Salto Cósmico y Montaña Dronagiri",
            "color": "#fcd34d",
            "sprite": sprites['item_hanuman']
        }
    },
    {
        "id": "saraswati",
        "nombre": "Saraswati",
        "cultura": "Hindú",
        "origen": "mito",
        "rareza": "comun",
        "nivel": 1,
        "ataque": 9,
        "defensa": 4,
        "vida": 12,
        "habilidad": {
            "tipo": "curar",
            "valor": 3
        },
        "costo": 2,
        "descripcion": "Flujo de la Sabiduría: Reduce costos de energía y otorga inmunidad al control mental.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Asiaticos_1_a_10.htm · Tridevi / Hinduismo)",
        "nota": "Tradición / Origen: Tridevi / Hinduismo · Clase / Rol: Maga / Sabiduría · HTML (1-10): FUE 5.2, MAG 9.5, DEF 7.0, VEL 8.2, AST 9.8 · Total 39.7/50 · Promedio 7.9",
        "itemDesbloqueable": {
            "id": "item_saraswati",
            "categoria": "arma",
            "nombre": "Flujo de la Sabiduría",
            "color": "#fb923c",
            "sprite": sprites['item_saraswati']
        }
    },
    {
        "id": "lakshmi",
        "nombre": "Lakshmi",
        "cultura": "Hindú",
        "origen": "mito",
        "rareza": "comun",
        "nivel": 1,
        "ataque": 8,
        "defensa": 5,
        "vida": 13,
        "habilidad": {
            "tipo": "curar",
            "valor": 3
        },
        "costo": 2,
        "descripcion": "Lluvia de Prosperidad: Multiplica la generación de recursos y cura progresivamente al grupo.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Asiaticos_1_a_10.htm · Tridevi / Hinduismo)",
        "nota": "Tradición / Origen: Tridevi / Hinduismo · Clase / Rol: Soporte / Recursos · HTML (1-10): FUE 5.6, MAG 9.1, DEF 7.6, VEL 8.4, AST 9.2 · Total 39.9/50 · Promedio 8.0",
        "itemDesbloqueable": {
            "id": "item_lakshmi",
            "categoria": "torso",
            "nombre": "Lluvia de Prosperidad",
            "color": "#fb923c",
            "sprite": sprites['item_lakshmi']
        }
    },
    {
        "id": "agni",
        "nombre": "Agni",
        "cultura": "Hindú",
        "origen": "mito",
        "rareza": "rara",
        "nivel": 1,
        "ataque": 9,
        "defensa": 5,
        "vida": 15,
        "habilidad": {
            "tipo": "curar",
            "valor": 3
        },
        "costo": 2,
        "descripcion": "Llama Sacrificial: Quema enemigos y transforma el daño ígneo recibido en curación propia.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Asiaticos_1_a_10.htm · Védico / Devas)",
        "nota": "Tradición / Origen: Védico / Devas · Clase / Rol: Mago Ígneo / Purificador · HTML (1-10): FUE 8.3, MAG 9.6, DEF 8.2, VEL 8.6, AST 8.5 · Total 43.2/50 · Promedio 8.6",
        "itemDesbloqueable": {
            "id": "item_agni",
            "categoria": "capa",
            "nombre": "Llama Sacrificial",
            "color": "#f59e0b",
            "sprite": sprites['item_agni']
        }
    },
    {
        "id": "yama",
        "nombre": "Yama",
        "cultura": "Hindú",
        "origen": "mito",
        "rareza": "epica",
        "nivel": 1,
        "ataque": 9,
        "defensa": 6,
        "vida": 15,
        "habilidad": {
            "tipo": "dano_extra",
            "valor": 4
        },
        "costo": 3,
        "descripcion": "Lazo de la Muerte: Inmoviliza al objetivo más peligroso e impide que escape o se cure.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Asiaticos_1_a_10.htm · Védico / Inframundo)",
        "nota": "Tradición / Origen: Védico / Inframundo · Clase / Rol: Ejecutor / Control · HTML (1-10): FUE 8.9, MAG 9.2, DEF 9.0, VEL 7.6, AST 9.1 · Total 43.8/50 · Promedio 8.8",
        "itemDesbloqueable": {
            "id": "item_yama",
            "categoria": "arma",
            "nombre": "Lazo de la Muerte",
            "color": "#fcd34d",
            "sprite": sprites['item_yama']
        }
    },
    {
        "id": "hwanin",
        "nombre": "Hwanin",
        "cultura": "Coreana",
        "origen": "mito",
        "rareza": "epica",
        "nivel": 1,
        "ataque": 9,
        "defensa": 5,
        "vida": 15,
        "habilidad": {
            "tipo": "escudo",
            "valor": 4
        },
        "costo": 3,
        "descripcion": "Mandato del Cielo: Otorga bendiciones de luz que incrementan todos los atributos base del equipo.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Asiaticos_1_a_10.htm · Mito de Dangun)",
        "nota": "Tradición / Origen: Mito de Dangun · Clase / Rol: Soberano Celestial / Soporte · HTML (1-10): FUE 7.8, MAG 9.6, DEF 8.6, VEL 8.2, AST 9.7 · Total 43.9/50 · Promedio 8.8",
        "itemDesbloqueable": {
            "id": "item_hwanin",
            "categoria": "cabeza",
            "nombre": "Mandato del Cielo",
            "color": "#fbbf24",
            "sprite": sprites['item_hwanin']
        }
    },
    {
        "id": "hwanung",
        "nombre": "Hwanung",
        "cultura": "Coreana",
        "origen": "mito",
        "rareza": "epica",
        "nivel": 1,
        "ataque": 8,
        "defensa": 5,
        "vida": 15,
        "habilidad": {
            "tipo": "curar",
            "valor": 4
        },
        "costo": 3,
        "descripcion": "Señores del Viento, Lluvia y Nubes: Alterna efectos climáticos (velocidad, curación o ceguera).",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Asiaticos_1_a_10.htm · Mito de Dangun)",
        "nota": "Tradición / Origen: Mito de Dangun · Clase / Rol: Civilizador / Control Elemental · HTML (1-10): FUE 8.4, MAG 9.2, DEF 8.5, VEL 8.6, AST 9.3 · Total 44.0/50 · Promedio 8.8",
        "itemDesbloqueable": {
            "id": "item_hwanung",
            "categoria": "capa",
            "nombre": "Señores del Viento, Lluvia y Nubes",
            "color": "#fbbf24",
            "sprite": sprites['item_hwanung']
        }
    },
    {
        "id": "dangun",
        "nombre": "Dangun",
        "cultura": "Coreana",
        "origen": "mito",
        "rareza": "epica",
        "nivel": 1,
        "ataque": 9,
        "defensa": 6,
        "vida": 15,
        "habilidad": {
            "tipo": "dano_extra",
            "valor": 4
        },
        "costo": 3,
        "descripcion": "Legado de Gojoseon: Aura de liderazgo que aumenta la resistencia y cohesión de los aliados cercanos.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Asiaticos_1_a_10.htm · Fundacional / Gojoseon)",
        "nota": "Tradición / Origen: Fundacional / Gojoseon · Clase / Rol: Rey Guerrero / Líder · HTML (1-10): FUE 9.1, MAG 8.4, DEF 9.0, VEL 8.4, AST 9.2 · Total 44.1/50 · Promedio 8.8",
        "itemDesbloqueable": {
            "id": "item_dangun",
            "categoria": "torso",
            "nombre": "Legado de Gojoseon",
            "color": "#fbbf24",
            "sprite": sprites['item_dangun']
        }
    },
    {
        "id": "haemosu",
        "nombre": "Haemosu",
        "cultura": "Coreana",
        "origen": "mito",
        "rareza": "epica",
        "nivel": 1,
        "ataque": 9,
        "defensa": 5,
        "vida": 15,
        "habilidad": {
            "tipo": "dano_extra",
            "valor": 4
        },
        "costo": 3,
        "descripcion": "Carro de Cinco Dragones: Embiste en línea recta dejando un rastro solar que quema enemigos.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Asiaticos_1_a_10.htm · Mitología Solar / Buyeo)",
        "nota": "Tradición / Origen: Mitología Solar / Buyeo · Clase / Rol: Guerrero Solar / DPS · HTML (1-10): FUE 9.2, MAG 9.0, DEF 8.4, VEL 9.1, AST 8.0 · Total 43.7/50 · Promedio 8.7",
        "itemDesbloqueable": {
            "id": "item_haemosu",
            "categoria": "capa",
            "nombre": "Carro de Cinco Dragones",
            "color": "#fbbf24",
            "sprite": sprites['item_haemosu']
        }
    },
    {
        "id": "mago",
        "nombre": "Mago (Diosa Primordial)",
        "cultura": "Coreana",
        "origen": "mito",
        "rareza": "rara",
        "nivel": 1,
        "ataque": 10,
        "defensa": 6,
        "vida": 16,
        "habilidad": {
            "tipo": "escudo",
            "valor": 3
        },
        "costo": 2,
        "descripcion": "Fortaleza de la Tierra: Modifica el relieve del mapa, ralentiza enemigos y otorga escudos de roca.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Asiaticos_1_a_10.htm · Cosmogonía Coreana)",
        "nota": "Tradición / Origen: Cosmogonía Coreana · Clase / Rol: Gigante / Control Tierra · HTML (1-10): FUE 9.6, MAG 9.3, DEF 9.5, VEL 6.2, AST 8.6 · Total 43.2/50 · Promedio 8.6",
        "itemDesbloqueable": {
            "id": "item_mago",
            "categoria": "torso",
            "nombre": "Fortaleza de la Tierra",
            "color": "#14b8a6",
            "sprite": sprites['item_mago']
        }
    },
    {
        "id": "sansin",
        "nombre": "Sansin",
        "cultura": "Coreana",
        "origen": "mito",
        "rareza": "epica",
        "nivel": 1,
        "ataque": 9,
        "defensa": 6,
        "vida": 15,
        "habilidad": {
            "tipo": "escudo",
            "valor": 4
        },
        "costo": 3,
        "descripcion": "Espíritu de la Montaña y Tigre: Invoca un tigre sagrado que rastrea y embosca objetivos aislados.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Asiaticos_1_a_10.htm · Chamanismo Coreano)",
        "nota": "Tradición / Origen: Chamanismo Coreano · Clase / Rol: Guardián / Invocador · HTML (1-10): FUE 8.6, MAG 8.8, DEF 8.9, VEL 8.5, AST 8.7 · Total 43.5/50 · Promedio 8.7",
        "itemDesbloqueable": {
            "id": "item_sansin",
            "categoria": "cuerpo",
            "nombre": "Espíritu de la Montaña y Tigre",
            "color": "#fbbf24",
            "sprite": sprites['item_sansin']
        }
    },
    {
        "id": "loki",
        "nombre": "Loki",
        "cultura": "Nórdica",
        "origen": "mito",
        "rareza": "comun",
        "nivel": 1,
        "ataque": 8,
        "defensa": 4,
        "vida": 11,
        "habilidad": {
            "tipo": "dano_extra",
            "valor": 2
        },
        "costo": 2,
        "descripcion": "Metamorfosis: Copia habilidades enemigas, genera clones e inflige veneno.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Nordicos_Mexicanos_1_a_10.htm · Jötunn / Æsir)",
        "nota": "Tradición / Origen: Jötunn / Æsir · Clase / Rol: Asesino / Ilusionista · HTML (1-10): FUE 6.0, MAG 8.8, DEF 5.8, VEL 9.4, AST 9.9 · Total 39.9/50 · Promedio 8.0",
        "itemDesbloqueable": {
            "id": "item_loki",
            "categoria": "cabeza",
            "nombre": "Metamorfosis",
            "color": "#60a5fa",
            "sprite": sprites['item_loki']
        }
    },
    {
        "id": "freyja",
        "nombre": "Freyja",
        "cultura": "Nórdica",
        "origen": "mito",
        "rareza": "rara",
        "nivel": 1,
        "ataque": 9,
        "defensa": 5,
        "vida": 14,
        "habilidad": {
            "tipo": "escudo",
            "valor": 3
        },
        "costo": 2,
        "descripcion": "Brísingamen: Control mental, invocación de guerreros caídos y vuelo.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Nordicos_Mexicanos_1_a_10.htm · Vanir / Nórdico)",
        "nota": "Tradición / Origen: Vanir / Nórdico · Clase / Rol: Valquiria / Magia Seiðr · HTML (1-10): FUE 7.8, MAG 9.4, DEF 7.5, VEL 8.8, AST 8.6 · Total 42.1/50 · Promedio 8.4",
        "itemDesbloqueable": {
            "id": "item_freyja",
            "categoria": "torso",
            "nombre": "Brísingamen",
            "color": "#3b82f6",
            "sprite": sprites['item_freyja']
        }
    },
    {
        "id": "tyr",
        "nombre": "Tyr",
        "cultura": "Nórdica",
        "origen": "mito",
        "rareza": "rara",
        "nivel": 1,
        "ataque": 9,
        "defensa": 6,
        "vida": 15,
        "habilidad": {
            "tipo": "escudo",
            "valor": 3
        },
        "costo": 2,
        "descripcion": "Juramento Inquebrantable: Inmune al miedo; aumenta su defensa al proteger aliados.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Nordicos_Mexicanos_1_a_10.htm · Æsir / Nórdico)",
        "nota": "Tradición / Origen: Æsir / Nórdico · Clase / Rol: Tanque / Duelista · HTML (1-10): FUE 9.2, MAG 6.0, DEF 9.6, VEL 7.6, AST 8.2 · Total 40.6/50 · Promedio 8.1",
        "itemDesbloqueable": {
            "id": "item_tyr",
            "categoria": "arma",
            "nombre": "Juramento Inquebrantable",
            "color": "#3b82f6",
            "sprite": sprites['item_tyr']
        }
    },
    {
        "id": "baldr",
        "nombre": "Baldr",
        "cultura": "Nórdica",
        "origen": "mito",
        "rareza": "rara",
        "nivel": 1,
        "ataque": 8,
        "defensa": 6,
        "vida": 15,
        "habilidad": {
            "tipo": "escudo",
            "valor": 3
        },
        "costo": 2,
        "descripcion": "Bendición de Frigg: Inmunidad casi total al daño físico (vulnerable solo a magia natural/muérdago).",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Nordicos_Mexicanos_1_a_10.htm · Æsir / Nórdico)",
        "nota": "Tradición / Origen: Æsir / Nórdico · Clase / Rol: Paladín / Aura de Luz · HTML (1-10): FUE 8.0, MAG 8.6, DEF 9.9, VEL 8.0, AST 7.5 · Total 42.0/50 · Promedio 8.4",
        "itemDesbloqueable": {
            "id": "item_baldr",
            "categoria": "torso",
            "nombre": "Bendición de Frigg",
            "color": "#3b82f6",
            "sprite": sprites['item_baldr']
        }
    },
    {
        "id": "frigg",
        "nombre": "Frigg",
        "cultura": "Nórdica",
        "origen": "mito",
        "rareza": "comun",
        "nivel": 1,
        "ataque": 8,
        "defensa": 4,
        "vida": 12,
        "habilidad": {
            "tipo": "escudo",
            "valor": 2
        },
        "costo": 1,
        "descripcion": "Tejido del Destino: Predice y anula el próximo ataque enemigo.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Nordicos_Mexicanos_1_a_10.htm · Æsir / Nórdico)",
        "nota": "Tradición / Origen: Æsir / Nórdico · Clase / Rol: Oráculo / Control · HTML (1-10): FUE 5.0, MAG 9.2, DEF 7.0, VEL 6.8, AST 9.6 · Total 37.6/50 · Promedio 7.5",
        "itemDesbloqueable": {
            "id": "item_frigg",
            "categoria": "capa",
            "nombre": "Tejido del Destino",
            "color": "#60a5fa",
            "sprite": sprites['item_frigg']
        }
    },
    {
        "id": "ullr",
        "nombre": "Ullr",
        "cultura": "Nórdica",
        "origen": "mito",
        "rareza": "comun",
        "nivel": 1,
        "ataque": 8,
        "defensa": 5,
        "vida": 13,
        "habilidad": {
            "tipo": "dano_extra",
            "valor": 2
        },
        "costo": 2,
        "descripcion": "Paso de Esquí: Máxima movilidad en terrenos difíciles y puntería perfecta.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Nordicos_Mexicanos_1_a_10.htm · Æsir / Nórdico)",
        "nota": "Tradición / Origen: Æsir / Nórdico · Clase / Rol: Tirador / Escaramuzador · HTML (1-10): FUE 8.0, MAG 7.0, DEF 7.5, VEL 9.6, AST 8.0 · Total 40.1/50 · Promedio 8.0",
        "itemDesbloqueable": {
            "id": "item_ullr",
            "categoria": "arma",
            "nombre": "Paso de Esquí",
            "color": "#60a5fa",
            "sprite": sprites['item_ullr']
        }
    },
    {
        "id": "vidarr",
        "nombre": "Víðarr",
        "cultura": "Nórdica",
        "origen": "mito",
        "rareza": "comun",
        "nivel": 1,
        "ataque": 10,
        "defensa": 6,
        "vida": 15,
        "habilidad": {
            "tipo": "dano_extra",
            "valor": 2
        },
        "costo": 2,
        "descripcion": "Bota Primordial: Daño crítico letal contra enemigos gigantes o monstruos.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Nordicos_Mexicanos_1_a_10.htm · Æsir / Nórdico)",
        "nota": "Tradición / Origen: Æsir / Nórdico · Clase / Rol: Ejecutor / Anti-Bestias · HTML (1-10): FUE 9.8, MAG 6.5, DEF 9.2, VEL 7.4, AST 7.0 · Total 39.9/50 · Promedio 8.0",
        "itemDesbloqueable": {
            "id": "item_vidarr",
            "categoria": "cuerpo",
            "nombre": "Bota Primordial",
            "color": "#60a5fa",
            "sprite": sprites['item_vidarr']
        }
    },
    {
        "id": "hel",
        "nombre": "Hel",
        "cultura": "Nórdica",
        "origen": "mito",
        "rareza": "comun",
        "nivel": 1,
        "ataque": 9,
        "defensa": 5,
        "vida": 14,
        "habilidad": {
            "tipo": "dano_extra",
            "valor": 2
        },
        "costo": 2,
        "descripcion": "Reina de Helheim: Drena vida continuamente y revive enemigos caídos como aliados.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Nordicos_Mexicanos_1_a_10.htm · Jötunn / Helheim)",
        "nota": "Tradición / Origen: Jötunn / Helheim · Clase / Rol: Nigromante / Debuffer · HTML (1-10): FUE 6.5, MAG 9.5, DEF 8.2, VEL 6.5, AST 8.8 · Total 39.5/50 · Promedio 7.9",
        "itemDesbloqueable": {
            "id": "item_hel",
            "categoria": "capa",
            "nombre": "Reina de Helheim",
            "color": "#60a5fa",
            "sprite": sprites['item_hel']
        }
    },
    {
        "id": "forseti",
        "nombre": "Forseti",
        "cultura": "Nórdica",
        "origen": "mito",
        "rareza": "comun",
        "nivel": 1,
        "ataque": 8,
        "defensa": 5,
        "vida": 14,
        "habilidad": {
            "tipo": "escudo",
            "valor": 2
        },
        "costo": 2,
        "descripcion": "Veredicto de Glitnir: Silencia habilidades enemigas y cancela mejoras rival.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Nordicos_Mexicanos_1_a_10.htm · Æsir / Nórdico)",
        "nota": "Tradición / Origen: Æsir / Nórdico · Clase / Rol: Juez / Neutralizador · HTML (1-10): FUE 7.0, MAG 8.4, DEF 8.5, VEL 7.0, AST 9.2 · Total 40.1/50 · Promedio 8.0",
        "itemDesbloqueable": {
            "id": "item_forseti",
            "categoria": "cabeza",
            "nombre": "Veredicto de Glitnir",
            "color": "#60a5fa",
            "sprite": sprites['item_forseti']
        }
    },
    {
        "id": "fenrir",
        "nombre": "Fenrir",
        "cultura": "Nórdica",
        "origen": "mito",
        "rareza": "rara",
        "nivel": 1,
        "ataque": 10,
        "defensa": 5,
        "vida": 15,
        "habilidad": {
            "tipo": "dano_extra",
            "valor": 3
        },
        "costo": 2,
        "descripcion": "Fauces del Ragnarök: Rompe cualquier atadura/aturdimiento y devora escudos.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Nordicos_Mexicanos_1_a_10.htm · Jötunn / Bestia)",
        "nota": "Tradición / Origen: Jötunn / Bestia · Clase / Rol: Bestia / Berserker · HTML (1-10): FUE 9.9, MAG 7.0, DEF 8.8, VEL 9.7, AST 6.5 · Total 41.9/50 · Promedio 8.4",
        "itemDesbloqueable": {
            "id": "item_fenrir",
            "categoria": "cuerpo",
            "nombre": "Fauces del Ragnarök",
            "color": "#3b82f6",
            "sprite": sprites['item_fenrir']
        }
    },
    {
        "id": "ometeotl",
        "nombre": "Ometéotl",
        "cultura": "Mexica",
        "origen": "mito",
        "rareza": "epica",
        "nivel": 1,
        "ataque": 10,
        "defensa": 6,
        "vida": 16,
        "habilidad": {
            "tipo": "escudo",
            "valor": 4
        },
        "costo": 3,
        "descripcion": "Dualidad Cósmica: Alterna entre estado ofensivo (Ometecuhtli) y defensivo/curativo (Omecíhuatl).",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Nordicos_Mexicanos_1_a_10.htm · Mexica / Nahua)",
        "nota": "Tradición / Origen: Mexica / Nahua · Clase / Rol: Entidad Primordial · HTML (1-10): FUE 9.5, MAG 10.0, DEF 9.5, VEL 9.0, AST 10.0 · Total 48.0/50 · Promedio 9.6",
        "itemDesbloqueable": {
            "id": "item_ometeotl",
            "categoria": "cuerpo",
            "nombre": "Dualidad Cósmica",
            "color": "#f59e0b",
            "sprite": sprites['item_ometeotl']
        }
    },
    {
        "id": "tlaloc",
        "nombre": "Tláloc",
        "cultura": "Mexica",
        "origen": "mito",
        "rareza": "rara",
        "nivel": 1,
        "ataque": 9,
        "defensa": 6,
        "vida": 15,
        "habilidad": {
            "tipo": "dano_extra",
            "valor": 3
        },
        "costo": 2,
        "descripcion": "Furia del Tlalocan: Invoca tormentas eléctricas, granizo y terremotos que paralizan enemigos.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Nordicos_Mexicanos_1_a_10.htm · Tolteca / Mexica)",
        "nota": "Tradición / Origen: Tolteca / Mexica · Clase / Rol: Mago Elemental / Área · HTML (1-10): FUE 8.5, MAG 9.6, DEF 9.0, VEL 7.2, AST 8.2 · Total 42.5/50 · Promedio 8.5",
        "itemDesbloqueable": {
            "id": "item_tlaloc",
            "categoria": "cabeza",
            "nombre": "Furia del Tlalocan",
            "color": "#10b981",
            "sprite": sprites['item_tlaloc']
        }
    },
    {
        "id": "xipe_totec",
        "nombre": "Xipe Tótec",
        "cultura": "Mexica",
        "origen": "mito",
        "rareza": "rara",
        "nivel": 1,
        "ataque": 9,
        "defensa": 5,
        "vida": 15,
        "habilidad": {
            "tipo": "curar",
            "valor": 3
        },
        "costo": 2,
        "descripcion": "Muda de Piel: Al recibir daño mortal, muda su piel recuperando salud y ganando velocidad.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Nordicos_Mexicanos_1_a_10.htm · Tolteca / Mexica)",
        "nota": "Tradición / Origen: Tolteca / Mexica · Clase / Rol: Guerrero / Regenerador · HTML (1-10): FUE 9.0, MAG 8.6, DEF 8.5, VEL 8.0, AST 7.8 · Total 41.9/50 · Promedio 8.4",
        "itemDesbloqueable": {
            "id": "item_xipe_totec",
            "categoria": "torso",
            "nombre": "Muda de Piel",
            "color": "#10b981",
            "sprite": sprites['item_xipe_totec']
        }
    },
    {
        "id": "coatlicue",
        "nombre": "Coatlicue",
        "cultura": "Mexica",
        "origen": "mito",
        "rareza": "rara",
        "nivel": 1,
        "ataque": 10,
        "defensa": 6,
        "vida": 17,
        "habilidad": {
            "tipo": "escudo",
            "valor": 3
        },
        "costo": 2,
        "descripcion": "Falda de Serpientes: Absorbe daño físico y petrifica enemigos cercanos con su presencia.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Nordicos_Mexicanos_1_a_10.htm · Mexica)",
        "nota": "Tradición / Origen: Mexica · Clase / Rol: Tanque Colosal / Tierra · HTML (1-10): FUE 9.9, MAG 9.2, DEF 10.0, VEL 4.5, AST 8.0 · Total 41.6/50 · Promedio 8.3",
        "itemDesbloqueable": {
            "id": "item_coatlicue",
            "categoria": "torso",
            "nombre": "Falda de Serpientes",
            "color": "#10b981",
            "sprite": sprites['item_coatlicue']
        }
    },
    {
        "id": "mictlantecuhtli",
        "nombre": "Mictlantecuhtli",
        "cultura": "Mexica",
        "origen": "mito",
        "rareza": "rara",
        "nivel": 1,
        "ataque": 9,
        "defensa": 5,
        "vida": 15,
        "habilidad": {
            "tipo": "dano_extra",
            "valor": 3
        },
        "costo": 2,
        "descripcion": "Señor del Mictlán: Inflige daño directo al alma ignorando armadura; invoca espectros.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Nordicos_Mexicanos_1_a_10.htm · Mexica)",
        "nota": "Tradición / Origen: Mexica · Clase / Rol: Nigromante / Ejecutor · HTML (1-10): FUE 8.4, MAG 9.6, DEF 8.8, VEL 7.0, AST 9.2 · Total 43.0/50 · Promedio 8.6",
        "itemDesbloqueable": {
            "id": "item_mictlantecuhtli",
            "categoria": "cabeza",
            "nombre": "Señor del Mictlán",
            "color": "#10b981",
            "sprite": sprites['item_mictlantecuhtli']
        }
    },
    {
        "id": "tonatiuh",
        "nombre": "Tonatiuh",
        "cultura": "Mexica",
        "origen": "mito",
        "rareza": "rara",
        "nivel": 1,
        "ataque": 9,
        "defensa": 5,
        "vida": 15,
        "habilidad": {
            "tipo": "dano_extra",
            "valor": 3
        },
        "costo": 2,
        "descripcion": "Quinto Sol: Quema pasivamente a los enemigos cercanos y requiere energía (sacrificio) para su ataque definitivo.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Nordicos_Mexicanos_1_a_10.htm · Mexica)",
        "nota": "Tradición / Origen: Mexica · Clase / Rol: Artillero / Daño Solar · HTML (1-10): FUE 9.2, MAG 9.5, DEF 8.4, VEL 8.5, AST 7.6 · Total 43.2/50 · Promedio 8.6",
        "itemDesbloqueable": {
            "id": "item_tonatiuh",
            "categoria": "arma",
            "nombre": "Quinto Sol",
            "color": "#10b981",
            "sprite": sprites['item_tonatiuh']
        }
    },
    {
        "id": "chalchiuhtlicue",
        "nombre": "Chalchiuhtlicue",
        "cultura": "Mexica",
        "origen": "mito",
        "rareza": "rara",
        "nivel": 1,
        "ataque": 8,
        "defensa": 5,
        "vida": 14,
        "habilidad": {
            "tipo": "curar",
            "valor": 3
        },
        "costo": 2,
        "descripcion": "Enagua de Jade: Purifica venenos/maldiciones y arrastra enemigos con corrientes de agua.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Nordicos_Mexicanos_1_a_10.htm · Mexica)",
        "nota": "Tradición / Origen: Mexica · Clase / Rol: Sanadora / Control Agua · HTML (1-10): FUE 7.0, MAG 9.2, DEF 8.2, VEL 8.0, AST 8.4 · Total 40.8/50 · Promedio 8.2",
        "itemDesbloqueable": {
            "id": "item_chalchiuhtlicue",
            "categoria": "capa",
            "nombre": "Enagua de Jade",
            "color": "#10b981",
            "sprite": sprites['item_chalchiuhtlicue']
        }
    },
    {
        "id": "tepeyollotl",
        "nombre": "Tepeyóllotl",
        "cultura": "Mexica",
        "origen": "mito",
        "rareza": "rara",
        "nivel": 1,
        "ataque": 10,
        "defensa": 6,
        "vida": 15,
        "habilidad": {
            "tipo": "escudo",
            "valor": 3
        },
        "costo": 2,
        "descripcion": "Corazón de la Montaña: Provoca terremotos con sus rugidos y aturde en área cercana.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Nordicos_Mexicanos_1_a_10.htm · Mexica)",
        "nota": "Tradición / Origen: Mexica · Clase / Rol: Tanque / Luchador Jaguar · HTML (1-10): FUE 9.6, MAG 8.0, DEF 9.2, VEL 8.2, AST 7.8 · Total 42.8/50 · Promedio 8.6",
        "itemDesbloqueable": {
            "id": "item_tepeyollotl",
            "categoria": "cuerpo",
            "nombre": "Corazón de la Montaña",
            "color": "#10b981",
            "sprite": sprites['item_tepeyollotl']
        }
    },
    {
        "id": "xochiquetzal",
        "nombre": "Xochiquétzal",
        "cultura": "Mexica",
        "origen": "mito",
        "rareza": "comun",
        "nivel": 1,
        "ataque": 8,
        "defensa": 4,
        "vida": 11,
        "habilidad": {
            "tipo": "escudo",
            "valor": 2
        },
        "costo": 1,
        "descripcion": "Encanto Floral: Encanta enemigos haciéndolos atacar a sus propios aliados y aumenta la moral.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Nordicos_Mexicanos_1_a_10.htm · Tolteca / Mexica)",
        "nota": "Tradición / Origen: Tolteca / Mexica · Clase / Rol: Soporte / Ilusión · HTML (1-10): FUE 5.0, MAG 8.8, DEF 6.5, VEL 8.6, AST 9.0 · Total 37.9/50 · Promedio 7.6",
        "itemDesbloqueable": {
            "id": "item_xochiquetzal",
            "categoria": "cabeza",
            "nombre": "Encanto Floral",
            "color": "#34d399",
            "sprite": sprites['item_xochiquetzal']
        }
    },
    {
        "id": "xochipilli",
        "nombre": "Xochipilli",
        "cultura": "Mexica",
        "origen": "mito",
        "rareza": "comun",
        "nivel": 1,
        "ataque": 8,
        "defensa": 4,
        "vida": 12,
        "habilidad": {
            "tipo": "dano_extra",
            "valor": 2
        },
        "costo": 1,
        "descripcion": "Príncipe de las Flores: Aumenta drásticamente la velocidad de ataque y probabilidad crítica del equipo.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Nordicos_Mexicanos_1_a_10.htm · Mexica)",
        "nota": "Tradición / Origen: Mexica · Clase / Rol: Bardo / Potenciador · HTML (1-10): FUE 5.8, MAG 8.6, DEF 6.4, VEL 8.8, AST 8.5 · Total 38.1/50 · Promedio 7.6",
        "itemDesbloqueable": {
            "id": "item_xochipilli",
            "categoria": "arma",
            "nombre": "Príncipe de las Flores",
            "color": "#34d399",
            "sprite": sprites['item_xochipilli']
        }
    },
    {
        "id": "tlazolteotl",
        "nombre": "Tlazolteotl",
        "cultura": "Mexica",
        "origen": "mito",
        "rareza": "comun",
        "nivel": 1,
        "ataque": 8,
        "defensa": 5,
        "vida": 13,
        "habilidad": {
            "tipo": "curar",
            "valor": 3
        },
        "costo": 1,
        "descripcion": "Devoradora de Inmundicia: Absorbe todos los estados negativos de los aliados y los convierte en daño venenoso.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Nordicos_Mexicanos_1_a_10.htm · Mexica)",
        "nota": "Tradición / Origen: Mexica · Clase / Rol: Purificadora / Maldiciones · HTML (1-10): FUE 6.2, MAG 9.1, DEF 7.4, VEL 7.6, AST 8.9 · Total 39.2/50 · Promedio 7.8",
        "itemDesbloqueable": {
            "id": "item_tlazolteotl",
            "categoria": "capa",
            "nombre": "Devoradora de Inmundicia",
            "color": "#34d399",
            "sprite": sprites['item_tlazolteotl']
        }
    },
    {
        "id": "centeotl",
        "nombre": "Centéotl",
        "cultura": "Mexica",
        "origen": "mito",
        "rareza": "comun",
        "nivel": 1,
        "ataque": 8,
        "defensa": 5,
        "vida": 13,
        "habilidad": {
            "tipo": "curar",
            "valor": 3
        },
        "costo": 1,
        "descripcion": "Espiga Sagrada: Regenera energía/maná constante y aumenta la generación de recursos en partida.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Nordicos_Mexicanos_1_a_10.htm · Tolteca / Mexica)",
        "nota": "Tradición / Origen: Tolteca / Mexica · Clase / Rol: Soporte / Recursos · HTML (1-10): FUE 6.5, MAG 8.2, DEF 7.8, VEL 7.0, AST 8.0 · Total 37.5/50 · Promedio 7.5",
        "itemDesbloqueable": {
            "id": "item_centeotl",
            "categoria": "torso",
            "nombre": "Espiga Sagrada",
            "color": "#34d399",
            "sprite": sprites['item_centeotl']
        }
    },
    {
        "id": "mayahuel",
        "nombre": "Mayahuel",
        "cultura": "Mexica",
        "origen": "mito",
        "rareza": "comun",
        "nivel": 1,
        "ataque": 8,
        "defensa": 5,
        "vida": 13,
        "habilidad": {
            "tipo": "curar",
            "valor": 3
        },
        "costo": 1,
        "descripcion": "Esencia de Maguey: Otorga resistencia al dolor (reducción de daño recibido) y regeneración de vitalidad.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Nordicos_Mexicanos_1_a_10.htm · Mexica)",
        "nota": "Tradición / Origen: Mexica · Clase / Rol: Soporte / Escudo · HTML (1-10): FUE 6.0, MAG 8.4, DEF 8.0, VEL 7.2, AST 7.8 · Total 37.4/50 · Promedio 7.5",
        "itemDesbloqueable": {
            "id": "item_mayahuel",
            "categoria": "torso",
            "nombre": "Esencia de Maguey",
            "color": "#34d399",
            "sprite": sprites['item_mayahuel']
        }
    },
    {
        "id": "cihuacoatl",
        "nombre": "Cihuacóatl",
        "cultura": "Mexica",
        "origen": "mito",
        "rareza": "rara",
        "nivel": 1,
        "ataque": 9,
        "defensa": 5,
        "vida": 14,
        "habilidad": {
            "tipo": "dano_extra",
            "valor": 3
        },
        "costo": 2,
        "descripcion": "Mujer Serpiente: Invoca espíritus de guerreros y aumenta el ataque de las unidades cuerpo a cuerpo.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Nordicos_Mexicanos_1_a_10.htm · Mexica)",
        "nota": "Tradición / Origen: Mexica · Clase / Rol: Invocadora / Guerrera · HTML (1-10): FUE 8.5, MAG 8.8, DEF 8.2, VEL 7.8, AST 8.6 · Total 41.9/50 · Promedio 8.4",
        "itemDesbloqueable": {
            "id": "item_cihuacoatl",
            "categoria": "arma",
            "nombre": "Mujer Serpiente",
            "color": "#10b981",
            "sprite": sprites['item_cihuacoatl']
        }
    },
    {
        "id": "olodumare",
        "nombre": "Olodumare",
        "cultura": "Yoruba",
        "origen": "mito",
        "rareza": "epica",
        "nivel": 1,
        "ataque": 9,
        "defensa": 6,
        "vida": 16,
        "habilidad": {
            "tipo": "dano_extra",
            "valor": 4
        },
        "costo": 3,
        "descripcion": "Aliento de Asé: Potencia las habilidades de todos los aliados y altera las reglas del campo.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Mundiales_1_a_10.htm · Orisha / Cosmogonía Yoruba)",
        "nota": "Tradición / Origen: Orisha / Cosmogonía Yoruba · Clase / Rol: Creador / Entidad Cósmica · HTML (1-10): FUE 8.5, MAG 10.0, DEF 9.5, VEL 8.5, AST 10.0 · Total 46.5/50 · Promedio 9.3",
        "itemDesbloqueable": {
            "id": "item_olodumare",
            "categoria": "cuerpo",
            "nombre": "Aliento de Asé",
            "color": "#f59e0b",
            "sprite": sprites['item_olodumare']
        }
    },
    {
        "id": "obatala",
        "nombre": "Obatalá",
        "cultura": "Yoruba",
        "origen": "mito",
        "rareza": "epica",
        "nivel": 1,
        "ataque": 9,
        "defensa": 6,
        "vida": 15,
        "habilidad": {
            "tipo": "curar",
            "valor": 4
        },
        "costo": 3,
        "descripcion": "Manto de Pureza: Purifica estados alterados, silencia la furia rival y otorga escudos de luz.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Mundiales_1_a_10.htm · Orisha / Creación)",
        "nota": "Tradición / Origen: Orisha / Creación · Clase / Rol: Pacificador / Soporte Supremo · HTML (1-10): FUE 7.4, MAG 9.6, DEF 9.2, VEL 7.5, AST 9.8 · Total 43.5/50 · Promedio 8.7",
        "itemDesbloqueable": {
            "id": "item_obatala",
            "categoria": "capa",
            "nombre": "Manto de Pureza",
            "color": "#f59e0b",
            "sprite": sprites['item_obatala']
        }
    },
    {
        "id": "shango",
        "nombre": "Shangó",
        "cultura": "Yoruba",
        "origen": "mito",
        "rareza": "epica",
        "nivel": 1,
        "ataque": 10,
        "defensa": 5,
        "vida": 16,
        "habilidad": {
            "tipo": "escudo",
            "valor": 4
        },
        "costo": 3,
        "descripcion": "Oshé (Hacha Doble) y Rayo: Invoca relámpagos en área y aumenta su daño al encadenar ataques.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Mundiales_1_a_10.htm · Orisha / Imperio Oyó)",
        "nota": "Tradición / Origen: Orisha / Imperio Oyó · Clase / Rol: Vanguardia / Daño Eléctrico · HTML (1-10): FUE 9.8, MAG 9.4, DEF 8.8, VEL 9.0, AST 7.8 · Total 44.8/50 · Promedio 9.0",
        "itemDesbloqueable": {
            "id": "item_shango",
            "categoria": "arma",
            "nombre": "Oshé (Hacha Doble) y Rayo",
            "color": "#f59e0b",
            "sprite": sprites['item_shango']
        }
    },
    {
        "id": "oggun",
        "nombre": "Oggún",
        "cultura": "Yoruba",
        "origen": "mito",
        "rareza": "epica",
        "nivel": 1,
        "ataque": 10,
        "defensa": 6,
        "vida": 16,
        "habilidad": {
            "tipo": "escudo",
            "valor": 4
        },
        "costo": 3,
        "descripcion": "Forja Indestructible: Ignora armadura física, rompe escudos enemigos y mejora las armas aliadas.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Mundiales_1_a_10.htm · Orisha / Guerra y Forja)",
        "nota": "Tradición / Origen: Orisha / Guerra y Forja · Clase / Rol: Guerrero / Rompearmaduras · HTML (1-10): FUE 9.9, MAG 7.6, DEF 9.5, VEL 8.6, AST 8.2 · Total 43.8/50 · Promedio 8.8",
        "itemDesbloqueable": {
            "id": "item_oggun",
            "categoria": "arma",
            "nombre": "Forja Indestructible",
            "color": "#f59e0b",
            "sprite": sprites['item_oggun']
        }
    },
    {
        "id": "yemaya",
        "nombre": "Yemayá",
        "cultura": "Yoruba",
        "origen": "mito",
        "rareza": "epica",
        "nivel": 1,
        "ataque": 9,
        "defensa": 6,
        "vida": 15,
        "habilidad": {
            "tipo": "curar",
            "valor": 4
        },
        "costo": 3,
        "descripcion": "Marea Maternal: Invoca olas protectoras que curan en área y empujan a atacantes cercanos.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Mundiales_1_a_10.htm · Orisha / Océanos)",
        "nota": "Tradición / Origen: Orisha / Océanos · Clase / Rol: Maga Elemental / Sanadora · HTML (1-10): FUE 8.2, MAG 9.5, DEF 9.1, VEL 8.0, AST 9.0 · Total 43.8/50 · Promedio 8.8",
        "itemDesbloqueable": {
            "id": "item_yemaya",
            "categoria": "capa",
            "nombre": "Marea Maternal",
            "color": "#f59e0b",
            "sprite": sprites['item_yemaya']
        }
    },
    {
        "id": "oya",
        "nombre": "Oyá",
        "cultura": "Yoruba",
        "origen": "mito",
        "rareza": "epica",
        "nivel": 1,
        "ataque": 9,
        "defensa": 5,
        "vida": 14,
        "habilidad": {
            "tipo": "dano_extra",
            "valor": 4
        },
        "costo": 3,
        "descripcion": "Tornado de Nueve Colores: Movilidad extrema, desvía proyectiles y desata ráfagas cortantes.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Mundiales_1_a_10.htm · Orisha / Vientos y Espíritus)",
        "nota": "Tradición / Origen: Orisha / Vientos y Espíritus · Clase / Rol: Asesina / Control Viento · HTML (1-10): FUE 8.6, MAG 9.2, DEF 7.8, VEL 9.8, AST 8.7 · Total 44.1/50 · Promedio 8.8",
        "itemDesbloqueable": {
            "id": "item_oya",
            "categoria": "arma",
            "nombre": "Tornado de Nueve Colores",
            "color": "#f59e0b",
            "sprite": sprites['item_oya']
        }
    },
    {
        "id": "elegua",
        "nombre": "Eleguá",
        "cultura": "Yoruba",
        "origen": "mito",
        "rareza": "rara",
        "nivel": 1,
        "ataque": 8,
        "defensa": 4,
        "vida": 13,
        "habilidad": {
            "tipo": "escudo",
            "valor": 3
        },
        "costo": 2,
        "descripcion": "Encrucijada del Destino: Abre portales de teletransporte, bloquea rutas y altera críticos.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Mundiales_1_a_10.htm · Orisha / Encrucijadas)",
        "nota": "Tradición / Origen: Orisha / Encrucijadas · Clase / Rol: Trickster / Control Destino · HTML (1-10): FUE 6.8, MAG 8.8, DEF 7.2, VEL 9.7, AST 10.0 · Total 42.5/50 · Promedio 8.5",
        "itemDesbloqueable": {
            "id": "item_elegua",
            "categoria": "cabeza",
            "nombre": "Encrucijada del Destino",
            "color": "#eab308",
            "sprite": sprites['item_elegua']
        }
    },
    {
        "id": "orunmila",
        "nombre": "Orunmila",
        "cultura": "Yoruba",
        "origen": "mito",
        "rareza": "comun",
        "nivel": 1,
        "ataque": 9,
        "defensa": 5,
        "vida": 13,
        "habilidad": {
            "tipo": "escudo",
            "valor": 2
        },
        "costo": 2,
        "descripcion": "Tablero de Ifá: Revela posiciones ocultas, predice el próximo ataque y reduce enfriamientos.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Mundiales_1_a_10.htm · Orisha / Sabiduría e Ifá)",
        "nota": "Tradición / Origen: Orisha / Sabiduría e Ifá · Clase / Rol: Oráculo / Estratega · HTML (1-10): FUE 5.4, MAG 9.5, DEF 7.6, VEL 7.4, AST 10.0 · Total 39.9/50 · Promedio 8.0",
        "itemDesbloqueable": {
            "id": "item_orunmila",
            "categoria": "cabeza",
            "nombre": "Tablero de Ifá",
            "color": "#2dd4bf",
            "sprite": sprites['item_orunmila']
        }
    },
    {
        "id": "oshosi",
        "nombre": "Oshosi",
        "cultura": "Yoruba",
        "origen": "mito",
        "rareza": "rara",
        "nivel": 1,
        "ataque": 8,
        "defensa": 5,
        "vida": 13,
        "habilidad": {
            "tipo": "dano_extra",
            "valor": 3
        },
        "costo": 2,
        "descripcion": "Flecha Infalible: Disparo de largo alcance que atraviesa obstáculos e impacta al objetivo marcado.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Mundiales_1_a_10.htm · Orisha / Caza y Justicia)",
        "nota": "Tradición / Origen: Orisha / Caza y Justicia · Clase / Rol: Tirador / Francotirador · HTML (1-10): FUE 8.4, MAG 7.8, DEF 7.5, VEL 9.5, AST 9.2 · Total 42.4/50 · Promedio 8.5",
        "itemDesbloqueable": {
            "id": "item_oshosi",
            "categoria": "arma",
            "nombre": "Flecha Infalible",
            "color": "#eab308",
            "sprite": sprites['item_oshosi']
        }
    },
    {
        "id": "babalu_aye",
        "nombre": "Babalú Ayé",
        "cultura": "Yoruba",
        "origen": "mito",
        "rareza": "rara",
        "nivel": 1,
        "ataque": 9,
        "defensa": 6,
        "vida": 15,
        "habilidad": {
            "tipo": "curar",
            "valor": 3
        },
        "costo": 2,
        "descripcion": "Aura de Aflicción y Cura: Inflige plaga continua a enemigos o absorbe dolencias de aliados.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Mundiales_1_a_10.htm · Orisha / Tierra y Sanación)",
        "nota": "Tradición / Origen: Orisha / Tierra y Sanación · Clase / Rol: Debuffer / Purificador · HTML (1-10): FUE 7.6, MAG 9.4, DEF 8.9, VEL 6.8, AST 8.8 · Total 41.5/50 · Promedio 8.3",
        "itemDesbloqueable": {
            "id": "item_babalu_aye",
            "categoria": "capa",
            "nombre": "Aura de Aflicción y Cura",
            "color": "#eab308",
            "sprite": sprites['item_babalu_aye']
        }
    },
    {
        "id": "agayu_sola",
        "nombre": "Agayú Solá",
        "cultura": "Yoruba",
        "origen": "mito",
        "rareza": "rara",
        "nivel": 1,
        "ataque": 10,
        "defensa": 6,
        "vida": 16,
        "habilidad": {
            "tipo": "escudo",
            "valor": 3
        },
        "costo": 2,
        "descripcion": "Furia Volcánica: Provoca erupciones de lava que inmovilizan y queman el terreno enemigo.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Mundiales_1_a_10.htm · Orisha / Volcanes y Desierto)",
        "nota": "Tradición / Origen: Orisha / Volcanes y Desierto · Clase / Rol: Tanque Colosal / Daño Ígneo · HTML (1-10): FUE 10.0, MAG 9.0, DEF 9.7, VEL 6.0, AST 7.2 · Total 41.9/50 · Promedio 8.4",
        "itemDesbloqueable": {
            "id": "item_agayu_sola",
            "categoria": "torso",
            "nombre": "Furia Volcánica",
            "color": "#eab308",
            "sprite": sprites['item_agayu_sola']
        }
    },
    {
        "id": "zeus",
        "nombre": "Zeus",
        "cultura": "Griega",
        "origen": "mito",
        "rareza": "epica",
        "nivel": 1,
        "ataque": 9,
        "defensa": 5,
        "vida": 16,
        "habilidad": {
            "tipo": "dano_extra",
            "valor": 4
        },
        "costo": 3,
        "descripcion": "Rayo Maestro: Descarga celestial de daño masivo en área que paraliza y derriba objetivos.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Mundiales_1_a_10.htm · Olímpico / Cielo)",
        "nota": "Tradición / Origen: Olímpico / Cielo · Clase / Rol: Artillero / Daño Eléctrico · HTML (1-10): FUE 9.2, MAG 9.9, DEF 8.8, VEL 9.0, AST 8.6 · Total 45.5/50 · Promedio 9.1",
        "itemDesbloqueable": {
            "id": "item_zeus",
            "categoria": "arma",
            "nombre": "Rayo Maestro",
            "color": "#facc15",
            "sprite": sprites['item_zeus']
        }
    },
    {
        "id": "poseidon",
        "nombre": "Poseidón",
        "cultura": "Griega",
        "origen": "mito",
        "rareza": "epica",
        "nivel": 1,
        "ataque": 9,
        "defensa": 6,
        "vida": 16,
        "habilidad": {
            "tipo": "escudo",
            "valor": 4
        },
        "costo": 3,
        "descripcion": "Tridente y Maremoto: Invoca tsunamis y terremotos que desorganizan la formación enemiga.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Mundiales_1_a_10.htm · Olímpico / Mares)",
        "nota": "Tradición / Origen: Olímpico / Mares · Clase / Rol: Mago Elemental / Control · HTML (1-10): FUE 9.4, MAG 9.6, DEF 9.0, VEL 8.4, AST 8.0 · Total 44.4/50 · Promedio 8.9",
        "itemDesbloqueable": {
            "id": "item_poseidon",
            "categoria": "arma",
            "nombre": "Tridente y Maremoto",
            "color": "#facc15",
            "sprite": sprites['item_poseidon']
        }
    },
    {
        "id": "hades",
        "nombre": "Hades",
        "cultura": "Griega",
        "origen": "mito",
        "rareza": "epica",
        "nivel": 1,
        "ataque": 9,
        "defensa": 6,
        "vida": 16,
        "habilidad": {
            "tipo": "escudo",
            "valor": 4
        },
        "costo": 3,
        "descripcion": "Yelmo de la Oscuridad: Se vuelve indetectable, drena energía vital e invoca sombras del Tártaro.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Mundiales_1_a_10.htm · Ctonio / Inframundo)",
        "nota": "Tradición / Origen: Ctonio / Inframundo · Clase / Rol: Nigromante / Control · HTML (1-10): FUE 8.6, MAG 9.7, DEF 9.1, VEL 7.6, AST 9.4 · Total 44.4/50 · Promedio 8.9",
        "itemDesbloqueable": {
            "id": "item_hades",
            "categoria": "cabeza",
            "nombre": "Yelmo de la Oscuridad",
            "color": "#facc15",
            "sprite": sprites['item_hades']
        }
    },
    {
        "id": "atenea",
        "nombre": "Atenea",
        "cultura": "Griega",
        "origen": "mito",
        "rareza": "epica",
        "nivel": 1,
        "ataque": 9,
        "defensa": 6,
        "vida": 15,
        "habilidad": {
            "tipo": "curar",
            "valor": 4
        },
        "costo": 3,
        "descripcion": "Égida y Sabiduría Táctica: Bloquea ataques frontales, petrifica rivales y sube defensa grupal.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Mundiales_1_a_10.htm · Olímpica / Estrategia)",
        "nota": "Tradición / Origen: Olímpica / Estrategia · Clase / Rol: Estratega / Duelista y Soporte · HTML (1-10): FUE 8.5, MAG 8.8, DEF 9.4, VEL 8.8, AST 10.0 · Total 45.5/50 · Promedio 9.1",
        "itemDesbloqueable": {
            "id": "item_atenea",
            "categoria": "torso",
            "nombre": "Égida y Sabiduría Táctica",
            "color": "#facc15",
            "sprite": sprites['item_atenea']
        }
    },
    {
        "id": "ares",
        "nombre": "Ares",
        "cultura": "Griega",
        "origen": "mito",
        "rareza": "rara",
        "nivel": 1,
        "ataque": 10,
        "defensa": 6,
        "vida": 15,
        "habilidad": {
            "tipo": "dano_extra",
            "valor": 3
        },
        "costo": 2,
        "descripcion": "Frenesí Bélico: Aumenta su velocidad y daño físico cuanto más prolongado es el combate.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Mundiales_1_a_10.htm · Olímpico / Guerra)",
        "nota": "Tradición / Origen: Olímpico / Guerra · Clase / Rol: Vanguardia / Berserker · HTML (1-10): FUE 9.9, MAG 7.2, DEF 9.2, VEL 8.9, AST 6.8 · Total 42.0/50 · Promedio 8.4",
        "itemDesbloqueable": {
            "id": "item_ares",
            "categoria": "cabeza",
            "nombre": "Frenesí Bélico",
            "color": "#3b82f6",
            "sprite": sprites['item_ares']
        }
    },
    {
        "id": "apolo",
        "nombre": "Apolo",
        "cultura": "Griega",
        "origen": "mito",
        "rareza": "rara",
        "nivel": 1,
        "ataque": 9,
        "defensa": 5,
        "vida": 14,
        "habilidad": {
            "tipo": "dano_extra",
            "valor": 3
        },
        "costo": 2,
        "descripcion": "Lira y Flechas Solares: Alterna disparos de luz perforantes con melodías que curan aliados.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Mundiales_1_a_10.htm · Olímpico / Sol y Artes)",
        "nota": "Tradición / Origen: Olímpico / Sol y Artes · Clase / Rol: Artillero Solar / Bardo · HTML (1-10): FUE 7.8, MAG 9.3, DEF 7.6, VEL 9.1, AST 9.0 · Total 42.8/50 · Promedio 8.6",
        "itemDesbloqueable": {
            "id": "item_apolo",
            "categoria": "arma",
            "nombre": "Lira y Flechas Solares",
            "color": "#3b82f6",
            "sprite": sprites['item_apolo']
        }
    },
    {
        "id": "artemisa",
        "nombre": "Artemisa",
        "cultura": "Griega",
        "origen": "mito",
        "rareza": "rara",
        "nivel": 1,
        "ataque": 8,
        "defensa": 5,
        "vida": 13,
        "habilidad": {
            "tipo": "dano_extra",
            "valor": 3
        },
        "costo": 2,
        "descripcion": "Cacería Lunar: Daño crítico en emboscadas y rastreo permanente de enemigos heridos.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Mundiales_1_a_10.htm · Olímpica / Caza y Luna)",
        "nota": "Tradición / Origen: Olímpica / Caza y Luna · Clase / Rol: Cazadora / Tiradora Lunar · HTML (1-10): FUE 8.2, MAG 8.4, DEF 7.4, VEL 9.7, AST 9.1 · Total 42.8/50 · Promedio 8.6",
        "itemDesbloqueable": {
            "id": "item_artemisa",
            "categoria": "arma",
            "nombre": "Cacería Lunar",
            "color": "#3b82f6",
            "sprite": sprites['item_artemisa']
        }
    },
    {
        "id": "hermes",
        "nombre": "Hermes",
        "cultura": "Griega",
        "origen": "mito",
        "rareza": "rara",
        "nivel": 1,
        "ataque": 8,
        "defensa": 4,
        "vida": 12,
        "habilidad": {
            "tipo": "dano_extra",
            "valor": 3
        },
        "costo": 2,
        "descripcion": "Sandalias Aladas y Caduceo: Velocidad máxima, robo de mejoras y teletransporte corto.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Mundiales_1_a_10.htm · Olímpico / Mensajero)",
        "nota": "Tradición / Origen: Olímpico / Mensajero · Clase / Rol: Explorador / Velocista · HTML (1-10): FUE 6.8, MAG 8.2, DEF 6.8, VEL 10.0, AST 9.6 · Total 41.4/50 · Promedio 8.3",
        "itemDesbloqueable": {
            "id": "item_hermes",
            "categoria": "capa",
            "nombre": "Sandalias Aladas y Caduceo",
            "color": "#3b82f6",
            "sprite": sprites['item_hermes']
        }
    },
    {
        "id": "hefesto",
        "nombre": "Hefesto",
        "cultura": "Griega",
        "origen": "mito",
        "rareza": "rara",
        "nivel": 1,
        "ataque": 9,
        "defensa": 6,
        "vida": 16,
        "habilidad": {
            "tipo": "escudo",
            "valor": 3
        },
        "costo": 2,
        "descripcion": "Autómatas y Fragua: Despliega torretas mecánicas y refuerza la armadura de los aliados.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Mundiales_1_a_10.htm · Olímpico / Forja)",
        "nota": "Tradición / Origen: Olímpico / Forja · Clase / Rol: Tanque / Ingeniero · HTML (1-10): FUE 9.3, MAG 8.5, DEF 9.6, VEL 5.8, AST 9.2 · Total 42.4/50 · Promedio 8.5",
        "itemDesbloqueable": {
            "id": "item_hefesto",
            "categoria": "torso",
            "nombre": "Autómatas y Fragua",
            "color": "#3b82f6",
            "sprite": sprites['item_hefesto']
        }
    },
    {
        "id": "hera",
        "nombre": "Hera",
        "cultura": "Griega",
        "origen": "mito",
        "rareza": "rara",
        "nivel": 1,
        "ataque": 9,
        "defensa": 5,
        "vida": 14,
        "habilidad": {
            "tipo": "escudo",
            "valor": 3
        },
        "costo": 2,
        "descripcion": "Soberanía Olímpica: Maldice a los enemigos más fuertes reduciendo su ataque y potenciando aliados.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Mundiales_1_a_10.htm · Olímpica / Soberanía)",
        "nota": "Tradición / Origen: Olímpica / Soberanía · Clase / Rol: Control / Debuffer Real · HTML (1-10): FUE 7.0, MAG 9.4, DEF 8.4, VEL 7.8, AST 9.5 · Total 42.1/50 · Promedio 8.4",
        "itemDesbloqueable": {
            "id": "item_hera",
            "categoria": "cabeza",
            "nombre": "Soberanía Olímpica",
            "color": "#3b82f6",
            "sprite": sprites['item_hera']
        }
    },
    {
        "id": "demeter",
        "nombre": "Deméter",
        "cultura": "Griega",
        "origen": "mito",
        "rareza": "rara",
        "nivel": 1,
        "ataque": 8,
        "defensa": 5,
        "vida": 14,
        "habilidad": {
            "tipo": "curar",
            "valor": 3
        },
        "costo": 2,
        "descripcion": "Ciclo de las Estaciones: Regenera salud en primavera o congela y debilita en invierno.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Mundiales_1_a_10.htm · Olímpica / Cosecha)",
        "nota": "Tradición / Origen: Olímpica / Cosecha · Clase / Rol: Soporte / Control Elemental · HTML (1-10): FUE 7.2, MAG 9.2, DEF 8.2, VEL 7.4, AST 8.7 · Total 40.7/50 · Promedio 8.1",
        "itemDesbloqueable": {
            "id": "item_demeter",
            "categoria": "capa",
            "nombre": "Ciclo de las Estaciones",
            "color": "#3b82f6",
            "sprite": sprites['item_demeter']
        }
    },
    {
        "id": "dioniso",
        "nombre": "Dioniso",
        "cultura": "Griega",
        "origen": "mito",
        "rareza": "rara",
        "nivel": 1,
        "ataque": 8,
        "defensa": 4,
        "vida": 13,
        "habilidad": {
            "tipo": "dano_extra",
            "valor": 3
        },
        "costo": 2,
        "descripcion": "Éxtasis y Locura: Induce confusión masiva haciendo que los enemigos se ataquen entre sí.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Mundiales_1_a_10.htm · Olímpico / Éxtasis)",
        "nota": "Tradición / Origen: Olímpico / Éxtasis · Clase / Rol: Debuffer / Caos · HTML (1-10): FUE 7.4, MAG 9.0, DEF 7.2, VEL 8.4, AST 9.3 · Total 41.3/50 · Promedio 8.3",
        "itemDesbloqueable": {
            "id": "item_dioniso",
            "categoria": "cuerpo",
            "nombre": "Éxtasis y Locura",
            "color": "#3b82f6",
            "sprite": sprites['item_dioniso']
        }
    },
    {
        "id": "cronos",
        "nombre": "Cronos",
        "cultura": "Griega",
        "origen": "mito",
        "rareza": "epica",
        "nivel": 1,
        "ataque": 10,
        "defensa": 6,
        "vida": 16,
        "habilidad": {
            "tipo": "escudo",
            "valor": 4
        },
        "costo": 3,
        "descripcion": "Distorsión Temporal: Ralentiza a todos los enemigos y reinicia sus propios enfriamientos.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Mundiales_1_a_10.htm · Titán / Tiempo)",
        "nota": "Tradición / Origen: Titán / Tiempo · Clase / Rol: Jefe / Control Temporal · HTML (1-10): FUE 9.6, MAG 9.8, DEF 9.5, VEL 7.2, AST 9.4 · Total 45.5/50 · Promedio 9.1",
        "itemDesbloqueable": {
            "id": "item_cronos",
            "categoria": "arma",
            "nombre": "Distorsión Temporal",
            "color": "#facc15",
            "sprite": sprites['item_cronos']
        }
    },
    {
        "id": "hecate",
        "nombre": "Hécate",
        "cultura": "Griega",
        "origen": "mito",
        "rareza": "rara",
        "nivel": 1,
        "ataque": 9,
        "defensa": 5,
        "vida": 13,
        "habilidad": {
            "tipo": "dano_extra",
            "valor": 3
        },
        "costo": 2,
        "descripcion": "Triple Luna: Lanza tres hechizos elementales simultáneos y anula protecciones mágicas.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Mundiales_1_a_10.htm · Ctonia / Hechicería)",
        "nota": "Tradición / Origen: Ctonia / Hechicería · Clase / Rol: Maga Suprema / Encrucijada · HTML (1-10): FUE 6.2, MAG 9.9, DEF 7.6, VEL 8.2, AST 9.7 · Total 41.6/50 · Promedio 8.3",
        "itemDesbloqueable": {
            "id": "item_hecate",
            "categoria": "capa",
            "nombre": "Triple Luna",
            "color": "#3b82f6",
            "sprite": sprites['item_hecate']
        }
    },
    {
        "id": "ra",
        "nombre": "Ra",
        "cultura": "Egipcia",
        "origen": "mito",
        "rareza": "epica",
        "nivel": 1,
        "ataque": 9,
        "defensa": 6,
        "vida": 16,
        "habilidad": {
            "tipo": "dano_extra",
            "valor": 4
        },
        "costo": 3,
        "descripcion": "Barca Solar del Mediodía: Incinera el campo de batalla con luz solar que revela enemigos ocultos.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Mundiales_1_a_10.htm · Enéada / Sol Supremo)",
        "nota": "Tradición / Origen: Enéada / Sol Supremo · Clase / Rol: Artillero Cósmico / Luz · HTML (1-10): FUE 8.8, MAG 10.0, DEF 9.0, VEL 8.8, AST 9.2 · Total 45.8/50 · Promedio 9.2",
        "itemDesbloqueable": {
            "id": "item_ra",
            "categoria": "cabeza",
            "nombre": "Barca Solar del Mediodía",
            "color": "#fde047",
            "sprite": sprites['item_ra']
        }
    },
    {
        "id": "osiris",
        "nombre": "Osiris",
        "cultura": "Egipcia",
        "origen": "mito",
        "rareza": "rara",
        "nivel": 1,
        "ataque": 9,
        "defensa": 5,
        "vida": 15,
        "habilidad": {
            "tipo": "curar",
            "valor": 3
        },
        "costo": 2,
        "descripcion": "Renacimiento del Duat: Al morir revive tras unos segundos y otorga regeneración al equipo.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Mundiales_1_a_10.htm · Enéada / Duat)",
        "nota": "Tradición / Origen: Enéada / Duat · Clase / Rol: Soporte / Resurrección · HTML (1-10): FUE 7.8, MAG 9.6, DEF 8.8, VEL 7.0, AST 9.4 · Total 42.6/50 · Promedio 8.5",
        "itemDesbloqueable": {
            "id": "item_osiris",
            "categoria": "torso",
            "nombre": "Renacimiento del Duat",
            "color": "#d97706",
            "sprite": sprites['item_osiris']
        }
    },
    {
        "id": "isis",
        "nombre": "Isis",
        "cultura": "Egipcia",
        "origen": "mito",
        "rareza": "rara",
        "nivel": 1,
        "ataque": 9,
        "defensa": 5,
        "vida": 14,
        "habilidad": {
            "tipo": "curar",
            "valor": 3
        },
        "costo": 2,
        "descripcion": "Alas de la Magia: Escudos mágicos de absorción, curación masiva y transferencia de energía.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Mundiales_1_a_10.htm · Enéada / Magia)",
        "nota": "Tradición / Origen: Enéada / Magia · Clase / Rol: Maga Suprema / Sanadora · HTML (1-10): FUE 6.4, MAG 9.9, DEF 8.2, VEL 8.4, AST 9.8 · Total 42.7/50 · Promedio 8.5",
        "itemDesbloqueable": {
            "id": "item_isis",
            "categoria": "capa",
            "nombre": "Alas de la Magia",
            "color": "#d97706",
            "sprite": sprites['item_isis']
        }
    },
    {
        "id": "horus",
        "nombre": "Horus",
        "cultura": "Egipcia",
        "origen": "mito",
        "rareza": "epica",
        "nivel": 1,
        "ataque": 9,
        "defensa": 5,
        "vida": 15,
        "habilidad": {
            "tipo": "escudo",
            "valor": 4
        },
        "costo": 3,
        "descripcion": "Ojo de Horus: Precisión absoluta, visión total del mapa y embestidas aéreas de alto impacto.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Mundiales_1_a_10.htm · Panteón Real / Cielo)",
        "nota": "Tradición / Origen: Panteón Real / Cielo · Clase / Rol: Vanguardia Aérea / Duelista · HTML (1-10): FUE 9.2, MAG 8.8, DEF 8.7, VEL 9.7, AST 9.0 · Total 45.4/50 · Promedio 9.1",
        "itemDesbloqueable": {
            "id": "item_horus",
            "categoria": "cabeza",
            "nombre": "Ojo de Horus",
            "color": "#fde047",
            "sprite": sprites['item_horus']
        }
    },
    {
        "id": "set",
        "nombre": "Set",
        "cultura": "Egipcia",
        "origen": "mito",
        "rareza": "epica",
        "nivel": 1,
        "ataque": 10,
        "defensa": 5,
        "vida": 15,
        "habilidad": {
            "tipo": "dano_extra",
            "valor": 4
        },
        "costo": 3,
        "descripcion": "Tormenta del Desierto: Ciega enemigos con arena, se teletransporta y golpea por la espalda.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Mundiales_1_a_10.htm · Enéada / Tormentas)",
        "nota": "Tradición / Origen: Enéada / Tormentas · Clase / Rol: Asesino / Caos y Arena · HTML (1-10): FUE 9.5, MAG 9.1, DEF 8.5, VEL 9.4, AST 9.3 · Total 45.8/50 · Promedio 9.2",
        "itemDesbloqueable": {
            "id": "item_set",
            "categoria": "cuerpo",
            "nombre": "Tormenta del Desierto",
            "color": "#fde047",
            "sprite": sprites['item_set']
        }
    },
    {
        "id": "thoth",
        "nombre": "Thoth",
        "cultura": "Egipcia",
        "origen": "mito",
        "rareza": "rara",
        "nivel": 1,
        "ataque": 9,
        "defensa": 5,
        "vida": 13,
        "habilidad": {
            "tipo": "escudo",
            "valor": 3
        },
        "costo": 2,
        "descripcion": "Grimorio de Thoth: Copia habilidades enemigas, reduce tiempos de espera y amplifica magia.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Mundiales_1_a_10.htm · Ogdóada / Sabiduría)",
        "nota": "Tradición / Origen: Ogdóada / Sabiduría · Clase / Rol: Estratega / Mago Tiempo · HTML (1-10): FUE 6.0, MAG 9.7, DEF 7.8, VEL 8.0, AST 10.0 · Total 41.5/50 · Promedio 8.3",
        "itemDesbloqueable": {
            "id": "item_thoth",
            "categoria": "arma",
            "nombre": "Grimorio de Thoth",
            "color": "#d97706",
            "sprite": sprites['item_thoth']
        }
    },
    {
        "id": "sekhmet",
        "nombre": "Sekhmet",
        "cultura": "Egipcia",
        "origen": "mito",
        "rareza": "epica",
        "nivel": 1,
        "ataque": 10,
        "defensa": 5,
        "vida": 15,
        "habilidad": {
            "tipo": "dano_extra",
            "valor": 4
        },
        "costo": 3,
        "descripcion": "Sed de Sangre Solar: Cada golpe aplica quemadura y aumenta su velocidad de ataque sin límite.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Mundiales_1_a_10.htm · Panteón Menfita / Guerra)",
        "nota": "Tradición / Origen: Panteón Menfita / Guerra · Clase / Rol: Berserker / Furia Solar · HTML (1-10): FUE 9.9, MAG 8.9, DEF 8.8, VEL 9.5, AST 7.2 · Total 44.3/50 · Promedio 8.9",
        "itemDesbloqueable": {
            "id": "item_sekhmet",
            "categoria": "cuerpo",
            "nombre": "Sed de Sangre Solar",
            "color": "#fde047",
            "sprite": sprites['item_sekhmet']
        }
    },
    {
        "id": "bastet",
        "nombre": "Bastet",
        "cultura": "Egipcia",
        "origen": "mito",
        "rareza": "rara",
        "nivel": 1,
        "ataque": 8,
        "defensa": 5,
        "vida": 13,
        "habilidad": {
            "tipo": "curar",
            "valor": 3
        },
        "costo": 2,
        "descripcion": "Sigilo Felino: Esquiva ataques básicos, se mueve oculta y purifica maldiciones cercanas.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Mundiales_1_a_10.htm · Panteón Egipcio / Protección)",
        "nota": "Tradición / Origen: Panteón Egipcio / Protección · Clase / Rol: Asesina Ágil / Sigilo · HTML (1-10): FUE 7.6, MAG 8.4, DEF 7.4, VEL 9.9, AST 9.1 · Total 42.4/50 · Promedio 8.5",
        "itemDesbloqueable": {
            "id": "item_bastet",
            "categoria": "cabeza",
            "nombre": "Sigilo Felino",
            "color": "#d97706",
            "sprite": sprites['item_bastet']
        }
    },
    {
        "id": "sobek",
        "nombre": "Sobek",
        "cultura": "Egipcia",
        "origen": "mito",
        "rareza": "rara",
        "nivel": 1,
        "ataque": 10,
        "defensa": 6,
        "vida": 16,
        "habilidad": {
            "tipo": "escudo",
            "valor": 3
        },
        "costo": 2,
        "descripcion": "Fauces del Nilo: Inmoviliza un objetivo triturando su armadura y recupera salud al morder.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Mundiales_1_a_10.htm · Panteón del Nilo / Agua)",
        "nota": "Tradición / Origen: Panteón del Nilo / Agua · Clase / Rol: Tanque Colosal / Depredador · HTML (1-10): FUE 9.8, MAG 7.6, DEF 9.7, VEL 7.8, AST 7.5 · Total 42.4/50 · Promedio 8.5",
        "itemDesbloqueable": {
            "id": "item_sobek",
            "categoria": "torso",
            "nombre": "Fauces del Nilo",
            "color": "#d97706",
            "sprite": sprites['item_sobek']
        }
    },
    {
        "id": "ptah",
        "nombre": "Ptah",
        "cultura": "Egipcia",
        "origen": "mito",
        "rareza": "rara",
        "nivel": 1,
        "ataque": 9,
        "defensa": 6,
        "vida": 15,
        "habilidad": {
            "tipo": "escudo",
            "valor": 3
        },
        "costo": 2,
        "descripcion": "Palabra Creadora: Construye obeliscos defensivos que potencian ataque y defensa en zona.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Mundiales_1_a_10.htm · Tríada de Menfis / Creación)",
        "nota": "Tradición / Origen: Tríada de Menfis / Creación · Clase / Rol: Creador / Arquitecto Soporte · HTML (1-10): FUE 8.0, MAG 9.4, DEF 9.0, VEL 7.2, AST 9.6 · Total 43.2/50 · Promedio 8.6",
        "itemDesbloqueable": {
            "id": "item_ptah",
            "categoria": "torso",
            "nombre": "Palabra Creadora",
            "color": "#d97706",
            "sprite": sprites['item_ptah']
        }
    },
    {
        "id": "nephthys",
        "nombre": "Nephthys",
        "cultura": "Egipcia",
        "origen": "mito",
        "rareza": "rara",
        "nivel": 1,
        "ataque": 8,
        "defensa": 5,
        "vida": 14,
        "habilidad": {
            "tipo": "escudo",
            "valor": 3
        },
        "costo": 2,
        "descripcion": "Velo del Crepúsculo: Otorga invisibilidad breve a aliados heridos y convierte daño en escudos.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Mundiales_1_a_10.htm · Enéada / Crepúsculo)",
        "nota": "Tradición / Origen: Enéada / Crepúsculo · Clase / Rol: Soporte Oscuro / Escudos · HTML (1-10): FUE 6.6, MAG 9.1, DEF 8.4, VEL 8.5, AST 9.0 · Total 41.6/50 · Promedio 8.3",
        "itemDesbloqueable": {
            "id": "item_nephthys",
            "categoria": "capa",
            "nombre": "Velo del Crepúsculo",
            "color": "#d97706",
            "sprite": sprites['item_nephthys']
        }
    },
    {
        "id": "ammit",
        "nombre": "Ammit",
        "cultura": "Egipcia",
        "origen": "mito",
        "rareza": "rara",
        "nivel": 1,
        "ataque": 10,
        "defensa": 6,
        "vida": 15,
        "habilidad": {
            "tipo": "escudo",
            "valor": 3
        },
        "costo": 2,
        "descripcion": "Devoradora de Corazones: Daño verdadero contra enemigos con alta defensa y absorción de escudos.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Mundiales_1_a_10.htm · Duat / Bestia Primordial)",
        "nota": "Tradición / Origen: Duat / Bestia Primordial · Clase / Rol: Bestia / Anti-Tanques · HTML (1-10): FUE 9.7, MAG 8.0, DEF 9.3, VEL 8.2, AST 6.8 · Total 42.0/50 · Promedio 8.4",
        "itemDesbloqueable": {
            "id": "item_ammit",
            "categoria": "cuerpo",
            "nombre": "Devoradora de Corazones",
            "color": "#d97706",
            "sprite": sprites['item_ammit']
        }
    },
    {
        "id": "the_dagda",
        "nombre": "The Dagda",
        "cultura": "Celta",
        "origen": "mito",
        "rareza": "epica",
        "nivel": 1,
        "ataque": 10,
        "defensa": 6,
        "vida": 16,
        "habilidad": {
            "tipo": "curar",
            "valor": 4
        },
        "costo": 3,
        "descripcion": "Caldero de la Abundancia y Clava: Alterna golpes devastadores en área y curación continua.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Mundiales_1_a_10.htm · Tuatha Dé Danann)",
        "nota": "Tradición / Origen: Tuatha Dé Danann · Clase / Rol: Tanque / Soporte Supremo · HTML (1-10): FUE 9.6, MAG 9.3, DEF 9.5, VEL 6.8, AST 8.8 · Total 44.0/50 · Promedio 8.8",
        "itemDesbloqueable": {
            "id": "item_the_dagda",
            "categoria": "arma",
            "nombre": "Caldero de la Abundancia y Clava",
            "color": "#eab308",
            "sprite": sprites['item_the_dagda']
        }
    },
    {
        "id": "morrigan",
        "nombre": "Morrígan",
        "cultura": "Celta",
        "origen": "mito",
        "rareza": "epica",
        "nivel": 1,
        "ataque": 9,
        "defensa": 5,
        "vida": 14,
        "habilidad": {
            "tipo": "dano_extra",
            "valor": 4
        },
        "costo": 3,
        "descripcion": "Vuelo del Cuervo: Se transforma en cuervo para reposicionarse y reduce el ataque de rivales asustados.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Mundiales_1_a_10.htm · Tuatha Dé Danann)",
        "nota": "Tradición / Origen: Tuatha Dé Danann · Clase / Rol: Asesina / Presagio Bélico · HTML (1-10): FUE 8.6, MAG 9.5, DEF 7.8, VEL 9.6, AST 9.5 · Total 45.0/50 · Promedio 9.0",
        "itemDesbloqueable": {
            "id": "item_morrigan",
            "categoria": "capa",
            "nombre": "Vuelo del Cuervo",
            "color": "#eab308",
            "sprite": sprites['item_morrigan']
        }
    },
    {
        "id": "lugh",
        "nombre": "Lugh",
        "cultura": "Celta",
        "origen": "mito",
        "rareza": "epica",
        "nivel": 1,
        "ataque": 9,
        "defensa": 5,
        "vida": 15,
        "habilidad": {
            "tipo": "dano_extra",
            "valor": 4
        },
        "costo": 3,
        "descripcion": "Lanza de Assal: Lanza teledirigida de luz que siempre regresa a su mano tras atravesar enemigos.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Mundiales_1_a_10.htm · Tuatha Dé Danann)",
        "nota": "Tradición / Origen: Tuatha Dé Danann · Clase / Rol: Guerrero / Artillero Luz · HTML (1-10): FUE 9.2, MAG 9.1, DEF 8.6, VEL 9.5, AST 9.6 · Total 46.0/50 · Promedio 9.2",
        "itemDesbloqueable": {
            "id": "item_lugh",
            "categoria": "arma",
            "nombre": "Lanza de Assal",
            "color": "#eab308",
            "sprite": sprites['item_lugh']
        }
    },
    {
        "id": "cernunnos",
        "nombre": "Cernunnos",
        "cultura": "Celta",
        "origen": "mito",
        "rareza": "epica",
        "nivel": 1,
        "ataque": 9,
        "defensa": 6,
        "vida": 15,
        "habilidad": {
            "tipo": "curar",
            "valor": 4
        },
        "costo": 3,
        "descripcion": "Señor de las Bestias: Invoca manadas espectrales, enraíza enemigos y regenera salud.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Mundiales_1_a_10.htm · Panteón Galo / Naturaleza)",
        "nota": "Tradición / Origen: Panteón Galo / Naturaleza · Clase / Rol: Control Naturaleza / Cazador · HTML (1-10): FUE 9.1, MAG 9.2, DEF 9.0, VEL 8.6, AST 8.9 · Total 44.8/50 · Promedio 9.0",
        "itemDesbloqueable": {
            "id": "item_cernunnos",
            "categoria": "cabeza",
            "nombre": "Señor de las Bestias",
            "color": "#eab308",
            "sprite": sprites['item_cernunnos']
        }
    },
    {
        "id": "brigid",
        "nombre": "Brigid",
        "cultura": "Celta",
        "origen": "mito",
        "rareza": "rara",
        "nivel": 1,
        "ataque": 9,
        "defensa": 5,
        "vida": 14,
        "habilidad": {
            "tipo": "curar",
            "valor": 3
        },
        "costo": 2,
        "descripcion": "Triple Llama de Kildare: Cura aliados, purifica estados negativos y potencia daño elemental.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Mundiales_1_a_10.htm · Tuatha Dé Danann)",
        "nota": "Tradición / Origen: Tuatha Dé Danann · Clase / Rol: Sanadora / Llama Sagrada · HTML (1-10): FUE 6.4, MAG 9.4, DEF 8.2, VEL 8.0, AST 9.3 · Total 41.3/50 · Promedio 8.3",
        "itemDesbloqueable": {
            "id": "item_brigid",
            "categoria": "capa",
            "nombre": "Triple Llama de Kildare",
            "color": "#16a34a",
            "sprite": sprites['item_brigid']
        }
    },
    {
        "id": "nuada",
        "nombre": "Nuada",
        "cultura": "Celta",
        "origen": "mito",
        "rareza": "epica",
        "nivel": 1,
        "ataque": 9,
        "defensa": 6,
        "vida": 15,
        "habilidad": {
            "tipo": "escudo",
            "valor": 4
        },
        "costo": 3,
        "descripcion": "Claíomh Solais (Espada de Luz): Cortes imparables que ciegan enemigos y rompen defensas.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Mundiales_1_a_10.htm · Tuatha Dé Danann)",
        "nota": "Tradición / Origen: Tuatha Dé Danann · Clase / Rol: Duelista / Rey Guerrero · HTML (1-10): FUE 9.3, MAG 8.0, DEF 9.1, VEL 8.9, AST 8.7 · Total 44.0/50 · Promedio 8.8",
        "itemDesbloqueable": {
            "id": "item_nuada",
            "categoria": "arma",
            "nombre": "Claíomh Solais (Espada de Luz)",
            "color": "#eab308",
            "sprite": sprites['item_nuada']
        }
    },
    {
        "id": "aengus",
        "nombre": "Aengus",
        "cultura": "Celta",
        "origen": "mito",
        "rareza": "rara",
        "nivel": 1,
        "ataque": 8,
        "defensa": 4,
        "vida": 12,
        "habilidad": {
            "tipo": "escudo",
            "valor": 3
        },
        "costo": 2,
        "descripcion": "Aves del Amor: Encanta objetivos rivales anulando su agresividad y acelerando al equipo.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Mundiales_1_a_10.htm · Tuatha Dé Danann)",
        "nota": "Tradición / Origen: Tuatha Dé Danann · Clase / Rol: Soporte / Encanto · HTML (1-10): FUE 6.2, MAG 8.9, DEF 7.0, VEL 9.0, AST 9.2 · Total 40.3/50 · Promedio 8.1",
        "itemDesbloqueable": {
            "id": "item_aengus",
            "categoria": "capa",
            "nombre": "Aves del Amor",
            "color": "#16a34a",
            "sprite": sprites['item_aengus']
        }
    },
    {
        "id": "manannan_mac_lir",
        "nombre": "Manannán mac Lir",
        "cultura": "Celta",
        "origen": "mito",
        "rareza": "epica",
        "nivel": 1,
        "ataque": 9,
        "defensa": 5,
        "vida": 15,
        "habilidad": {
            "tipo": "escudo",
            "valor": 4
        },
        "costo": 3,
        "descripcion": "Niebla de Tir na nÓg: Oculta a su equipo bajo una niebla ilusoria y controla corrientes marinas.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Mundiales_1_a_10.htm · Tuatha Dé Danann / Mar)",
        "nota": "Tradición / Origen: Tuatha Dé Danann / Mar · Clase / Rol: Mago Marino / Ilusionista · HTML (1-10): FUE 8.0, MAG 9.4, DEF 8.4, VEL 8.8, AST 9.4 · Total 44.0/50 · Promedio 8.8",
        "itemDesbloqueable": {
            "id": "item_manannan_mac_lir",
            "categoria": "torso",
            "nombre": "Niebla de Tir na nÓg",
            "color": "#eab308",
            "sprite": sprites['item_manannan_mac_lir']
        }
    },
    {
        "id": "scathach",
        "nombre": "Scáthach",
        "cultura": "Celta",
        "origen": "mito",
        "rareza": "epica",
        "nivel": 1,
        "ataque": 9,
        "defensa": 5,
        "vida": 14,
        "habilidad": {
            "tipo": "dano_extra",
            "valor": 4
        },
        "costo": 3,
        "descripcion": "Gáe Bulg: Estocada letal que ignora defensas e inflige sangrado profundo continuo.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Mundiales_1_a_10.htm · Ciclo del Úlster / Guerra)",
        "nota": "Tradición / Origen: Ciclo del Úlster / Guerra · Clase / Rol: Ejecutora / Maestra Armas · HTML (1-10): FUE 9.4, MAG 7.8, DEF 8.4, VEL 9.7, AST 9.3 · Total 44.6/50 · Promedio 8.9",
        "itemDesbloqueable": {
            "id": "item_scathach",
            "categoria": "arma",
            "nombre": "Gáe Bulg",
            "color": "#eab308",
            "sprite": sprites['item_scathach']
        }
    },
    {
        "id": "balor",
        "nombre": "Balor",
        "cultura": "Celta",
        "origen": "mito",
        "rareza": "rara",
        "nivel": 1,
        "ataque": 10,
        "defensa": 6,
        "vida": 16,
        "habilidad": {
            "tipo": "dano_extra",
            "valor": 3
        },
        "costo": 2,
        "descripcion": "Ojo Maléfico: Libera un haz destructivo lineal que desintegra estructuras y enemigos.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Mundiales_1_a_10.htm · Fomoriano / Gigante)",
        "nota": "Tradición / Origen: Fomoriano / Gigante · Clase / Rol: Coloso / Destructor Lineal · HTML (1-10): FUE 9.8, MAG 9.6, DEF 9.4, VEL 5.5, AST 7.0 · Total 41.3/50 · Promedio 8.3",
        "itemDesbloqueable": {
            "id": "item_balor",
            "categoria": "cabeza",
            "nombre": "Ojo Maléfico",
            "color": "#16a34a",
            "sprite": sprites['item_balor']
        }
    },
    {
        "id": "viracocha",
        "nombre": "Viracocha",
        "cultura": "Inca",
        "origen": "mito",
        "rareza": "epica",
        "nivel": 1,
        "ataque": 9,
        "defensa": 6,
        "vida": 16,
        "habilidad": {
            "tipo": "curar",
            "valor": 4
        },
        "costo": 3,
        "descripcion": "Báculos de la Creación: Invoca rayos cósmicos, remodela el terreno y restaura aliados.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Mundiales_1_a_10.htm · Cosmogonía Andina)",
        "nota": "Tradición / Origen: Cosmogonía Andina · Clase / Rol: Creador / Entidad Cósmica · HTML (1-10): FUE 8.6, MAG 10.0, DEF 9.4, VEL 8.2, AST 9.9 · Total 46.1/50 · Promedio 9.2",
        "itemDesbloqueable": {
            "id": "item_viracocha",
            "categoria": "arma",
            "nombre": "Báculos de la Creación",
            "color": "#facc15",
            "sprite": sprites['item_viracocha']
        }
    },
    {
        "id": "inti",
        "nombre": "Inti",
        "cultura": "Inca",
        "origen": "mito",
        "rareza": "epica",
        "nivel": 1,
        "ataque": 9,
        "defensa": 5,
        "vida": 15,
        "habilidad": {
            "tipo": "curar",
            "valor": 4
        },
        "costo": 3,
        "descripcion": "Disco Solar Dorado: Irradia calor que quema enemigos cercanos y regenera energía grupal.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Mundiales_1_a_10.htm · Tawantinsuyu / Sol)",
        "nota": "Tradición / Origen: Tawantinsuyu / Sol · Clase / Rol: Artillero Solar / Soporte · HTML (1-10): FUE 8.8, MAG 9.7, DEF 8.8, VEL 8.6, AST 9.0 · Total 44.9/50 · Promedio 9.0",
        "itemDesbloqueable": {
            "id": "item_inti",
            "categoria": "cabeza",
            "nombre": "Disco Solar Dorado",
            "color": "#facc15",
            "sprite": sprites['item_inti']
        }
    },
    {
        "id": "mama_quilla",
        "nombre": "Mama Quilla",
        "cultura": "Inca",
        "origen": "mito",
        "rareza": "rara",
        "nivel": 1,
        "ataque": 9,
        "defensa": 5,
        "vida": 14,
        "habilidad": {
            "tipo": "escudo",
            "valor": 3
        },
        "costo": 2,
        "descripcion": "Manto Plateado: Otorga escudos mágicos, revela enemigos sigilosos y ralentiza proyectiles.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Mundiales_1_a_10.htm · Tawantinsuyu / Luna)",
        "nota": "Tradición / Origen: Tawantinsuyu / Luna · Clase / Rol: Maga Lunar / Control · HTML (1-10): FUE 6.5, MAG 9.3, DEF 8.0, VEL 8.8, AST 9.4 · Total 42.0/50 · Promedio 8.4",
        "itemDesbloqueable": {
            "id": "item_mama_quilla",
            "categoria": "capa",
            "nombre": "Manto Plateado",
            "color": "#d97706",
            "sprite": sprites['item_mama_quilla']
        }
    },
    {
        "id": "illapa",
        "nombre": "Illapa",
        "cultura": "Inca",
        "origen": "mito",
        "rareza": "epica",
        "nivel": 1,
        "ataque": 9,
        "defensa": 5,
        "vida": 15,
        "habilidad": {
            "tipo": "dano_extra",
            "valor": 4
        },
        "costo": 3,
        "descripcion": "Honda Celestial: Dispara proyectiles de granizo y rayos que aturden en área y apagan fuego.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Mundiales_1_a_10.htm · Tawantinsuyu / Clima)",
        "nota": "Tradición / Origen: Tawantinsuyu / Clima · Clase / Rol: Artillero / Trueno y Lluvia · HTML (1-10): FUE 9.3, MAG 9.5, DEF 8.6, VEL 9.1, AST 8.2 · Total 44.7/50 · Promedio 8.9",
        "itemDesbloqueable": {
            "id": "item_illapa",
            "categoria": "arma",
            "nombre": "Honda Celestial",
            "color": "#facc15",
            "sprite": sprites['item_illapa']
        }
    },
    {
        "id": "pachamama",
        "nombre": "Pachamama",
        "cultura": "Inca",
        "origen": "mito",
        "rareza": "epica",
        "nivel": 1,
        "ataque": 9,
        "defensa": 6,
        "vida": 17,
        "habilidad": {
            "tipo": "escudo",
            "valor": 4
        },
        "costo": 3,
        "descripcion": "Abrazo de los Andes: Crea terremotos defensivos, otorga armadura pétrea y cura en tierra.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Mundiales_1_a_10.htm · Cosmogonía Andina / Tierra)",
        "nota": "Tradición / Origen: Cosmogonía Andina / Tierra · Clase / Rol: Tanque Colosal / Naturaleza · HTML (1-10): FUE 9.4, MAG 9.5, DEF 10.0, VEL 5.4, AST 9.0 · Total 43.3/50 · Promedio 8.7",
        "itemDesbloqueable": {
            "id": "item_pachamama",
            "categoria": "torso",
            "nombre": "Abrazo de los Andes",
            "color": "#facc15",
            "sprite": sprites['item_pachamama']
        }
    },
    {
        "id": "supay",
        "nombre": "Supay",
        "cultura": "Inca",
        "origen": "mito",
        "rareza": "epica",
        "nivel": 1,
        "ataque": 9,
        "defensa": 5,
        "vida": 15,
        "habilidad": {
            "tipo": "dano_extra",
            "valor": 4
        },
        "costo": 3,
        "descripcion": "Legión del Uku Pacha: Invoca espectros subterráneos, drena fuerza vital y aplica terror.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Mundiales_1_a_10.htm · Uku Pacha / Inframundo)",
        "nota": "Tradición / Origen: Uku Pacha / Inframundo · Clase / Rol: Nigromante / Debuffer · HTML (1-10): FUE 8.4, MAG 9.5, DEF 8.4, VEL 8.5, AST 9.3 · Total 44.1/50 · Promedio 8.8",
        "itemDesbloqueable": {
            "id": "item_supay",
            "categoria": "cuerpo",
            "nombre": "Legión del Uku Pacha",
            "color": "#facc15",
            "sprite": sprites['item_supay']
        }
    },
    {
        "id": "mama_cocha",
        "nombre": "Mama Cocha",
        "cultura": "Inca",
        "origen": "mito",
        "rareza": "rara",
        "nivel": 1,
        "ataque": 9,
        "defensa": 5,
        "vida": 14,
        "habilidad": {
            "tipo": "curar",
            "valor": 3
        },
        "costo": 2,
        "descripcion": "Corriente Abisal: Invoca oleajes que arrastran enemigos y purifican debuffs del grupo.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Mundiales_1_a_10.htm · Tawantinsuyu / Océanos)",
        "nota": "Tradición / Origen: Tawantinsuyu / Océanos · Clase / Rol: Maga Elemental / Aguas · HTML (1-10): FUE 7.6, MAG 9.3, DEF 8.5, VEL 8.2, AST 8.8 · Total 42.4/50 · Promedio 8.5",
        "itemDesbloqueable": {
            "id": "item_mama_cocha",
            "categoria": "capa",
            "nombre": "Corriente Abisal",
            "color": "#d97706",
            "sprite": sprites['item_mama_cocha']
        }
    },
    {
        "id": "chaska",
        "nombre": "Chaska",
        "cultura": "Inca",
        "origen": "mito",
        "rareza": "rara",
        "nivel": 1,
        "ataque": 8,
        "defensa": 5,
        "vida": 13,
        "habilidad": {
            "tipo": "dano_extra",
            "valor": 3
        },
        "costo": 2,
        "descripcion": "Destello del Crepúsculo: Aumenta velocidad del equipo y ciega brevemente al iniciar combate.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Mundiales_1_a_10.htm · Tawantinsuyu / Astros)",
        "nota": "Tradición / Origen: Tawantinsuyu / Astros · Clase / Rol: Exploradora / Velocista · HTML (1-10): FUE 7.2, MAG 8.7, DEF 7.4, VEL 9.8, AST 9.1 · Total 42.2/50 · Promedio 8.4",
        "itemDesbloqueable": {
            "id": "item_chaska",
            "categoria": "cabeza",
            "nombre": "Destello del Crepúsculo",
            "color": "#d97706",
            "sprite": sprites['item_chaska']
        }
    },
    {
        "id": "kon",
        "nombre": "Kon",
        "cultura": "Inca",
        "origen": "mito",
        "rareza": "rara",
        "nivel": 1,
        "ataque": 8,
        "defensa": 4,
        "vida": 13,
        "habilidad": {
            "tipo": "dano_extra",
            "valor": 3
        },
        "costo": 2,
        "descripcion": "Cuerpo Sin Huesos: Intangibilidad breve ante ataques físicos y desplazamientos con ráfagas de arena.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Mundiales_1_a_10.htm · Mitología Costera / Viento)",
        "nota": "Tradición / Origen: Mitología Costera / Viento · Clase / Rol: Velocista / Intangibilidad · HTML (1-10): FUE 8.0, MAG 9.0, DEF 7.2, VEL 10.0, AST 8.9 · Total 43.1/50 · Promedio 8.6",
        "itemDesbloqueable": {
            "id": "item_kon",
            "categoria": "cuerpo",
            "nombre": "Cuerpo Sin Huesos",
            "color": "#d97706",
            "sprite": sprites['item_kon']
        }
    },
    {
        "id": "urcuchillay",
        "nombre": "Urcuchillay",
        "cultura": "Inca",
        "origen": "mito",
        "rareza": "rara",
        "nivel": 1,
        "ataque": 8,
        "defensa": 5,
        "vida": 14,
        "habilidad": {
            "tipo": "escudo",
            "valor": 3
        },
        "costo": 2,
        "descripcion": "Constelación Protectora: Reduce daño recibido por aliados heridos y da resistencia elemental.",
        "fuente": "Pendiente de fuente primaria (HTML: Estadisticas_Dioses_Mundiales_1_a_10.htm · Hanan Pacha / Constelación)",
        "nota": "Tradición / Origen: Hanan Pacha / Constelación · Clase / Rol: Soporte / Guardián · HTML (1-10): FUE 7.8, MAG 8.6, DEF 8.8, VEL 8.4, AST 8.7 · Total 42.3/50 · Promedio 8.5",
        "itemDesbloqueable": {
            "id": "item_urcuchillay",
            "categoria": "torso",
            "nombre": "Constelación Protectora",
            "color": "#d97706",
            "sprite": sprites['item_urcuchillay']
        }
    }
  );

  Object.assign(datos.ATRIBUTOS_ITEMS, {
    "item_izanagi": {
      "stats": {
        "ataque": 2,
        "defensa": 3,
        "vida": 8
      },
      "habilidad": {
        "id": "hab_item_izanagi",
        "nombre": "Ame-no-Nuhoko (Lanza Celestial)",
        "tipo": "activa",
        "efecto": "regeneracion",
        "objetivo": "jugador",
        "valor": 4,
        "duracion": 3,
        "enfriamiento": 3,
        "costoEnergia": 2,
        "descripcion": "Inspirada en Ame-no-Nuhoko (Lanza Celestial): aplica Regeneración +4 al Viajero durante 3 turnos."
      }
    },
    "item_izanami": {
      "stats": {
        "ataque": 2,
        "defensa": 3,
        "vida": 5
      },
      "habilidad": {
        "id": "hab_item_izanami",
        "nombre": "Reina del Yomi",
        "tipo": "activa",
        "efecto": "veneno",
        "objetivo": "rival",
        "valor": 3,
        "duracion": 2,
        "enfriamiento": 3,
        "costoEnergia": 1,
        "descripcion": "Inspirada en Reina del Yomi: aplica Veneno 3 al rival durante 2 turnos."
      }
    },
    "item_amaterasu": {
      "stats": {
        "ataque": 2,
        "defensa": 3,
        "vida": 8
      },
      "habilidad": {
        "id": "hab_item_amaterasu",
        "nombre": "Yata no Kagami",
        "tipo": "activa",
        "efecto": "regeneracion",
        "objetivo": "jugador",
        "valor": 4,
        "duracion": 3,
        "enfriamiento": 3,
        "costoEnergia": 2,
        "descripcion": "Inspirada en Yata no Kagami: aplica Regeneración +4 al Viajero durante 3 turnos."
      }
    },
    "item_susanoo": {
      "stats": {
        "ataque": 4,
        "defensa": 2,
        "vida": 6
      },
      "habilidad": {
        "id": "hab_item_susanoo",
        "nombre": "Kusanagi-no-Tsurugi",
        "tipo": "activa",
        "efecto": "berserk",
        "objetivo": "jugador",
        "valor": 4,
        "duracion": 2,
        "enfriamiento": 3,
        "costoEnergia": 2,
        "descripcion": "Inspirada en Kusanagi-no-Tsurugi: aplica Berserk +4 al Viajero durante 2 turnos."
      }
    },
    "item_tsukuyomi": {
      "stats": {
        "ataque": 2,
        "defensa": 3,
        "vida": 5
      },
      "habilidad": {
        "id": "hab_item_tsukuyomi",
        "nombre": "Manto Nocturno",
        "tipo": "activa",
        "efecto": "debilitar",
        "objetivo": "rival",
        "valor": 3,
        "duracion": 2,
        "enfriamiento": 3,
        "costoEnergia": 1,
        "descripcion": "Inspirada en Manto Nocturno: aplica Debilitar -3 al rival durante 2 turnos."
      }
    },
    "item_raijin": {
      "stats": {
        "ataque": 3,
        "defensa": 2,
        "vida": 4
      },
      "habilidad": {
        "id": "hab_item_raijin",
        "nombre": "Tambores del Trueno",
        "tipo": "activa",
        "efecto": "berserk",
        "objetivo": "jugador",
        "valor": 3,
        "duracion": 2,
        "enfriamiento": 3,
        "costoEnergia": 1,
        "descripcion": "Inspirada en Tambores del Trueno: aplica Berserk +3 al Viajero durante 2 turnos."
      }
    },
    "item_fujin": {
      "stats": {
        "ataque": 2,
        "defensa": 3,
        "vida": 5
      },
      "habilidad": {
        "id": "hab_item_fujin",
        "nombre": "Saco de los Vientos",
        "tipo": "pasiva",
        "efecto": "escudo",
        "objetivo": "jugador",
        "valor": 3,
        "duracion": 2,
        "enfriamiento": 0,
        "costoEnergia": 0,
        "descripcion": "Inspirada en Saco de los Vientos: otorga Escudo +3 durante 2 turnos al iniciar el duelo."
      }
    },
    "item_hachiman": {
      "stats": {
        "ataque": 4,
        "defensa": 2,
        "vida": 6
      },
      "habilidad": {
        "id": "hab_item_hachiman",
        "nombre": "Arco Divino",
        "tipo": "activa",
        "efecto": "berserk",
        "objetivo": "jugador",
        "valor": 4,
        "duracion": 2,
        "enfriamiento": 3,
        "costoEnergia": 2,
        "descripcion": "Inspirada en Arco Divino: aplica Berserk +4 al Viajero durante 2 turnos."
      }
    },
    "item_inari_okami": {
      "stats": {
        "ataque": 2,
        "defensa": 3,
        "vida": 5
      },
      "habilidad": {
        "id": "hab_item_inari_okami",
        "nombre": "Espíritus Kitsune",
        "tipo": "activa",
        "efecto": "debilitar",
        "objetivo": "rival",
        "valor": 3,
        "duracion": 2,
        "enfriamiento": 3,
        "costoEnergia": 1,
        "descripcion": "Inspirada en Espíritus Kitsune: aplica Debilitar -3 al rival durante 2 turnos."
      }
    },
    "item_bishamonten": {
      "stats": {
        "ataque": 2,
        "defensa": 3,
        "vida": 5
      },
      "habilidad": {
        "id": "hab_item_bishamonten",
        "nombre": "Pagoda del Norte",
        "tipo": "activa",
        "efecto": "escudo",
        "objetivo": "jugador",
        "valor": 3,
        "duracion": 2,
        "enfriamiento": 3,
        "costoEnergia": 1,
        "descripcion": "Inspirada en Pagoda del Norte: aplica Escudo +3 al Viajero durante 2 turnos."
      }
    },
    "item_benzaiten": {
      "stats": {
        "ataque": 1,
        "defensa": 2,
        "vida": 4
      },
      "habilidad": {
        "id": "hab_item_benzaiten",
        "nombre": "Melodía del Biwa",
        "tipo": "activa",
        "efecto": "debilitar",
        "objetivo": "rival",
        "valor": 2,
        "duracion": 2,
        "enfriamiento": 3,
        "costoEnergia": 1,
        "descripcion": "Inspirada en Melodía del Biwa: aplica Debilitar -2 al rival durante 2 turnos."
      }
    },
    "item_kagutsuchi": {
      "stats": {
        "ataque": 3,
        "defensa": 2,
        "vida": 4
      },
      "habilidad": {
        "id": "hab_item_kagutsuchi",
        "nombre": "Llama Primordial",
        "tipo": "activa",
        "efecto": "quemadura",
        "objetivo": "rival",
        "valor": 3,
        "duracion": 2,
        "enfriamiento": 3,
        "costoEnergia": 1,
        "descripcion": "Inspirada en Llama Primordial: aplica Quemadura 3 al rival durante 2 turnos."
      }
    },
    "item_emperador_de_jade": {
      "stats": {
        "ataque": 3,
        "defensa": 3,
        "vida": 7
      },
      "habilidad": {
        "id": "hab_item_emperador_de_jade",
        "nombre": "Decreto Celestial",
        "tipo": "activa",
        "efecto": "escudo",
        "objetivo": "jugador",
        "valor": 4,
        "duracion": 2,
        "enfriamiento": 3,
        "costoEnergia": 2,
        "descripcion": "Inspirada en Decreto Celestial: aplica Escudo +4 al Viajero durante 2 turnos."
      }
    },
    "item_guan_yu": {
      "stats": {
        "ataque": 3,
        "defensa": 2,
        "vida": 4
      },
      "habilidad": {
        "id": "hab_item_guan_yu",
        "nombre": "Guandao Dragón Verde",
        "tipo": "activa",
        "efecto": "berserk",
        "objetivo": "jugador",
        "valor": 3,
        "duracion": 2,
        "enfriamiento": 3,
        "costoEnergia": 1,
        "descripcion": "Inspirada en Guandao Dragón Verde: aplica Berserk +3 al Viajero durante 2 turnos."
      }
    },
    "item_guanyin": {
      "stats": {
        "ataque": 1,
        "defensa": 3,
        "vida": 6
      },
      "habilidad": {
        "id": "hab_item_guanyin",
        "nombre": "Loto de la Compasión",
        "tipo": "activa",
        "efecto": "regeneracion",
        "objetivo": "jugador",
        "valor": 3,
        "duracion": 3,
        "enfriamiento": 3,
        "costoEnergia": 1,
        "descripcion": "Inspirada en Loto de la Compasión: aplica Regeneración +3 al Viajero durante 3 turnos."
      }
    },
    "item_yanluo_wang": {
      "stats": {
        "ataque": 2,
        "defensa": 3,
        "vida": 5
      },
      "habilidad": {
        "id": "hab_item_yanluo_wang",
        "nombre": "Libro de la Vida y la Muerte",
        "tipo": "activa",
        "efecto": "debilitar",
        "objetivo": "rival",
        "valor": 3,
        "duracion": 2,
        "enfriamiento": 3,
        "costoEnergia": 1,
        "descripcion": "Inspirada en Libro de la Vida y la Muerte: aplica Debilitar -3 al rival durante 2 turnos."
      }
    },
    "item_brahma": {
      "stats": {
        "ataque": 3,
        "defensa": 3,
        "vida": 7
      },
      "habilidad": {
        "id": "hab_item_brahma",
        "nombre": "Cuatro Rostros del Conocimiento",
        "tipo": "pasiva",
        "efecto": "escudo",
        "objetivo": "jugador",
        "valor": 4,
        "duracion": 2,
        "enfriamiento": 0,
        "costoEnergia": 0,
        "descripcion": "Inspirada en Cuatro Rostros del Conocimiento: otorga Escudo +4 durante 2 turnos al iniciar el duelo."
      }
    },
    "item_vishnu": {
      "stats": {
        "ataque": 2,
        "defensa": 3,
        "vida": 8
      },
      "habilidad": {
        "id": "hab_item_vishnu",
        "nombre": "Sudarshana Chakra",
        "tipo": "activa",
        "efecto": "regeneracion",
        "objetivo": "jugador",
        "valor": 4,
        "duracion": 3,
        "enfriamiento": 3,
        "costoEnergia": 2,
        "descripcion": "Inspirada en Sudarshana Chakra: aplica Regeneración +4 al Viajero durante 3 turnos."
      }
    },
    "item_shiva": {
      "stats": {
        "ataque": 4,
        "defensa": 2,
        "vida": 6
      },
      "habilidad": {
        "id": "hab_item_shiva",
        "nombre": "Tandava y Tercer Ojo",
        "tipo": "activa",
        "efecto": "quemadura",
        "objetivo": "rival",
        "valor": 4,
        "duracion": 2,
        "enfriamiento": 3,
        "costoEnergia": 2,
        "descripcion": "Inspirada en Tandava y Tercer Ojo: aplica Quemadura 4 al rival durante 2 turnos."
      }
    },
    "item_kali": {
      "stats": {
        "ataque": 4,
        "defensa": 2,
        "vida": 6
      },
      "habilidad": {
        "id": "hab_item_kali",
        "nombre": "Danza de Sangre",
        "tipo": "activa",
        "efecto": "berserk",
        "objetivo": "jugador",
        "valor": 4,
        "duracion": 2,
        "enfriamiento": 3,
        "costoEnergia": 2,
        "descripcion": "Inspirada en Danza de Sangre: aplica Berserk +4 al Viajero durante 2 turnos."
      }
    },
    "item_durga": {
      "stats": {
        "ataque": 3,
        "defensa": 3,
        "vida": 7
      },
      "habilidad": {
        "id": "hab_item_durga",
        "nombre": "Diez Brazos Divinos",
        "tipo": "activa",
        "efecto": "escudo",
        "objetivo": "jugador",
        "valor": 4,
        "duracion": 2,
        "enfriamiento": 3,
        "costoEnergia": 2,
        "descripcion": "Inspirada en Diez Brazos Divinos: aplica Escudo +4 al Viajero durante 2 turnos."
      }
    },
    "item_indra": {
      "stats": {
        "ataque": 4,
        "defensa": 2,
        "vida": 6
      },
      "habilidad": {
        "id": "hab_item_indra",
        "nombre": "Vajra (Rayo Indestructible)",
        "tipo": "activa",
        "efecto": "berserk",
        "objetivo": "jugador",
        "valor": 4,
        "duracion": 2,
        "enfriamiento": 3,
        "costoEnergia": 2,
        "descripcion": "Inspirada en Vajra (Rayo Indestructible): aplica Berserk +4 al Viajero durante 2 turnos."
      }
    },
    "item_ganesha": {
      "stats": {
        "ataque": 3,
        "defensa": 3,
        "vida": 7
      },
      "habilidad": {
        "id": "hab_item_ganesha",
        "nombre": "Removedor de Obstáculos",
        "tipo": "pasiva",
        "efecto": "escudo",
        "objetivo": "jugador",
        "valor": 4,
        "duracion": 2,
        "enfriamiento": 0,
        "costoEnergia": 0,
        "descripcion": "Inspirada en Removedor de Obstáculos: otorga Escudo +4 durante 2 turnos al iniciar el duelo."
      }
    },
    "item_hanuman": {
      "stats": {
        "ataque": 4,
        "defensa": 2,
        "vida": 6
      },
      "habilidad": {
        "id": "hab_item_hanuman",
        "nombre": "Salto Cósmico y Montaña Dronagiri",
        "tipo": "activa",
        "efecto": "berserk",
        "objetivo": "jugador",
        "valor": 4,
        "duracion": 2,
        "enfriamiento": 3,
        "costoEnergia": 2,
        "descripcion": "Inspirada en Salto Cósmico y Montaña Dronagiri: aplica Berserk +4 al Viajero durante 2 turnos."
      }
    },
    "item_saraswati": {
      "stats": {
        "ataque": 0,
        "defensa": 2,
        "vida": 6
      },
      "habilidad": {
        "id": "hab_item_saraswati",
        "nombre": "Flujo de la Sabiduría",
        "tipo": "pasiva",
        "efecto": "regeneracion",
        "objetivo": "jugador",
        "valor": 2,
        "duracion": 2,
        "enfriamiento": 0,
        "costoEnergia": 0,
        "descripcion": "Inspirada en Flujo de la Sabiduría: otorga Regeneración +2 durante 2 turnos al iniciar el duelo."
      }
    },
    "item_lakshmi": {
      "stats": {
        "ataque": 0,
        "defensa": 2,
        "vida": 6
      },
      "habilidad": {
        "id": "hab_item_lakshmi",
        "nombre": "Lluvia de Prosperidad",
        "tipo": "activa",
        "efecto": "regeneracion",
        "objetivo": "jugador",
        "valor": 2,
        "duracion": 2,
        "enfriamiento": 3,
        "costoEnergia": 1,
        "descripcion": "Inspirada en Lluvia de Prosperidad: aplica Regeneración +2 al Viajero durante 2 turnos."
      }
    },
    "item_agni": {
      "stats": {
        "ataque": 3,
        "defensa": 2,
        "vida": 4
      },
      "habilidad": {
        "id": "hab_item_agni",
        "nombre": "Llama Sacrificial",
        "tipo": "activa",
        "efecto": "quemadura",
        "objetivo": "rival",
        "valor": 3,
        "duracion": 2,
        "enfriamiento": 3,
        "costoEnergia": 1,
        "descripcion": "Inspirada en Llama Sacrificial: aplica Quemadura 3 al rival durante 2 turnos."
      }
    },
    "item_yama": {
      "stats": {
        "ataque": 3,
        "defensa": 3,
        "vida": 7
      },
      "habilidad": {
        "id": "hab_item_yama",
        "nombre": "Lazo de la Muerte",
        "tipo": "activa",
        "efecto": "debilitar",
        "objetivo": "rival",
        "valor": 4,
        "duracion": 2,
        "enfriamiento": 3,
        "costoEnergia": 2,
        "descripcion": "Inspirada en Lazo de la Muerte: aplica Debilitar -4 al rival durante 2 turnos."
      }
    },
    "item_hwanin": {
      "stats": {
        "ataque": 3,
        "defensa": 3,
        "vida": 7
      },
      "habilidad": {
        "id": "hab_item_hwanin",
        "nombre": "Mandato del Cielo",
        "tipo": "pasiva",
        "efecto": "escudo",
        "objetivo": "jugador",
        "valor": 4,
        "duracion": 2,
        "enfriamiento": 0,
        "costoEnergia": 0,
        "descripcion": "Inspirada en Mandato del Cielo: otorga Escudo +4 durante 2 turnos al iniciar el duelo."
      }
    },
    "item_hwanung": {
      "stats": {
        "ataque": 3,
        "defensa": 3,
        "vida": 7
      },
      "habilidad": {
        "id": "hab_item_hwanung",
        "nombre": "Señores del Viento, Lluvia y Nubes",
        "tipo": "activa",
        "efecto": "debilitar",
        "objetivo": "rival",
        "valor": 4,
        "duracion": 2,
        "enfriamiento": 3,
        "costoEnergia": 2,
        "descripcion": "Inspirada en Señores del Viento, Lluvia y Nubes: aplica Debilitar -4 al rival durante 2 turnos."
      }
    },
    "item_dangun": {
      "stats": {
        "ataque": 3,
        "defensa": 3,
        "vida": 7
      },
      "habilidad": {
        "id": "hab_item_dangun",
        "nombre": "Legado de Gojoseon",
        "tipo": "activa",
        "efecto": "escudo",
        "objetivo": "jugador",
        "valor": 4,
        "duracion": 2,
        "enfriamiento": 3,
        "costoEnergia": 2,
        "descripcion": "Inspirada en Legado de Gojoseon: aplica Escudo +4 al Viajero durante 2 turnos."
      }
    },
    "item_haemosu": {
      "stats": {
        "ataque": 4,
        "defensa": 2,
        "vida": 6
      },
      "habilidad": {
        "id": "hab_item_haemosu",
        "nombre": "Carro de Cinco Dragones",
        "tipo": "activa",
        "efecto": "quemadura",
        "objetivo": "rival",
        "valor": 4,
        "duracion": 2,
        "enfriamiento": 3,
        "costoEnergia": 2,
        "descripcion": "Inspirada en Carro de Cinco Dragones: aplica Quemadura 4 al rival durante 2 turnos."
      }
    },
    "item_mago": {
      "stats": {
        "ataque": 2,
        "defensa": 3,
        "vida": 5
      },
      "habilidad": {
        "id": "hab_item_mago",
        "nombre": "Fortaleza de la Tierra",
        "tipo": "activa",
        "efecto": "escudo",
        "objetivo": "jugador",
        "valor": 3,
        "duracion": 2,
        "enfriamiento": 3,
        "costoEnergia": 1,
        "descripcion": "Inspirada en Fortaleza de la Tierra: aplica Escudo +3 al Viajero durante 2 turnos."
      }
    },
    "item_sansin": {
      "stats": {
        "ataque": 4,
        "defensa": 2,
        "vida": 6
      },
      "habilidad": {
        "id": "hab_item_sansin",
        "nombre": "Espíritu de la Montaña y Tigre",
        "tipo": "pasiva",
        "efecto": "berserk",
        "objetivo": "jugador",
        "valor": 4,
        "duracion": 2,
        "enfriamiento": 0,
        "costoEnergia": 0,
        "descripcion": "Inspirada en Espíritu de la Montaña y Tigre: otorga Berserk +4 durante 2 turnos al iniciar el duelo."
      }
    },
    "item_loki": {
      "stats": {
        "ataque": 1,
        "defensa": 2,
        "vida": 4
      },
      "habilidad": {
        "id": "hab_item_loki",
        "nombre": "Metamorfosis",
        "tipo": "activa",
        "efecto": "veneno",
        "objetivo": "rival",
        "valor": 2,
        "duracion": 2,
        "enfriamiento": 3,
        "costoEnergia": 1,
        "descripcion": "Inspirada en Metamorfosis: aplica Veneno 2 al rival durante 2 turnos."
      }
    },
    "item_freyja": {
      "stats": {
        "ataque": 2,
        "defensa": 3,
        "vida": 5
      },
      "habilidad": {
        "id": "hab_item_freyja",
        "nombre": "Brísingamen",
        "tipo": "activa",
        "efecto": "debilitar",
        "objetivo": "rival",
        "valor": 3,
        "duracion": 2,
        "enfriamiento": 3,
        "costoEnergia": 1,
        "descripcion": "Inspirada en Brísingamen: aplica Debilitar -3 al rival durante 2 turnos."
      }
    },
    "item_tyr": {
      "stats": {
        "ataque": 2,
        "defensa": 3,
        "vida": 5
      },
      "habilidad": {
        "id": "hab_item_tyr",
        "nombre": "Juramento Inquebrantable",
        "tipo": "activa",
        "efecto": "escudo",
        "objetivo": "jugador",
        "valor": 3,
        "duracion": 2,
        "enfriamiento": 3,
        "costoEnergia": 1,
        "descripcion": "Inspirada en Juramento Inquebrantable: aplica Escudo +3 al Viajero durante 2 turnos."
      }
    },
    "item_baldr": {
      "stats": {
        "ataque": 2,
        "defensa": 3,
        "vida": 5
      },
      "habilidad": {
        "id": "hab_item_baldr",
        "nombre": "Bendición de Frigg",
        "tipo": "pasiva",
        "efecto": "escudo",
        "objetivo": "jugador",
        "valor": 3,
        "duracion": 2,
        "enfriamiento": 0,
        "costoEnergia": 0,
        "descripcion": "Inspirada en Bendición de Frigg: otorga Escudo +3 durante 2 turnos al iniciar el duelo."
      }
    },
    "item_frigg": {
      "stats": {
        "ataque": 1,
        "defensa": 2,
        "vida": 4
      },
      "habilidad": {
        "id": "hab_item_frigg",
        "nombre": "Tejido del Destino",
        "tipo": "activa",
        "efecto": "debilitar",
        "objetivo": "rival",
        "valor": 2,
        "duracion": 2,
        "enfriamiento": 3,
        "costoEnergia": 1,
        "descripcion": "Inspirada en Tejido del Destino: aplica Debilitar -2 al rival durante 2 turnos."
      }
    },
    "item_ullr": {
      "stats": {
        "ataque": 3,
        "defensa": 1,
        "vida": 2
      },
      "habilidad": {
        "id": "hab_item_ullr",
        "nombre": "Paso de Esquí",
        "tipo": "activa",
        "efecto": "berserk",
        "objetivo": "jugador",
        "valor": 2,
        "duracion": 2,
        "enfriamiento": 3,
        "costoEnergia": 1,
        "descripcion": "Inspirada en Paso de Esquí: aplica Berserk +2 al Viajero durante 2 turnos."
      }
    },
    "item_vidarr": {
      "stats": {
        "ataque": 3,
        "defensa": 1,
        "vida": 2
      },
      "habilidad": {
        "id": "hab_item_vidarr",
        "nombre": "Bota Primordial",
        "tipo": "activa",
        "efecto": "berserk",
        "objetivo": "jugador",
        "valor": 2,
        "duracion": 2,
        "enfriamiento": 3,
        "costoEnergia": 1,
        "descripcion": "Inspirada en Bota Primordial: aplica Berserk +2 al Viajero durante 2 turnos."
      }
    },
    "item_hel": {
      "stats": {
        "ataque": 1,
        "defensa": 2,
        "vida": 4
      },
      "habilidad": {
        "id": "hab_item_hel",
        "nombre": "Reina de Helheim",
        "tipo": "activa",
        "efecto": "veneno",
        "objetivo": "rival",
        "valor": 2,
        "duracion": 2,
        "enfriamiento": 3,
        "costoEnergia": 1,
        "descripcion": "Inspirada en Reina de Helheim: aplica Veneno 2 al rival durante 2 turnos."
      }
    },
    "item_forseti": {
      "stats": {
        "ataque": 1,
        "defensa": 2,
        "vida": 4
      },
      "habilidad": {
        "id": "hab_item_forseti",
        "nombre": "Veredicto de Glitnir",
        "tipo": "activa",
        "efecto": "debilitar",
        "objetivo": "rival",
        "valor": 2,
        "duracion": 2,
        "enfriamiento": 3,
        "costoEnergia": 1,
        "descripcion": "Inspirada en Veredicto de Glitnir: aplica Debilitar -2 al rival durante 2 turnos."
      }
    },
    "item_fenrir": {
      "stats": {
        "ataque": 3,
        "defensa": 2,
        "vida": 4
      },
      "habilidad": {
        "id": "hab_item_fenrir",
        "nombre": "Fauces del Ragnarök",
        "tipo": "activa",
        "efecto": "berserk",
        "objetivo": "jugador",
        "valor": 3,
        "duracion": 2,
        "enfriamiento": 3,
        "costoEnergia": 1,
        "descripcion": "Inspirada en Fauces del Ragnarök: aplica Berserk +3 al Viajero durante 2 turnos."
      }
    },
    "item_ometeotl": {
      "stats": {
        "ataque": 2,
        "defensa": 3,
        "vida": 8
      },
      "habilidad": {
        "id": "hab_item_ometeotl",
        "nombre": "Dualidad Cósmica",
        "tipo": "activa",
        "efecto": "regeneracion",
        "objetivo": "jugador",
        "valor": 4,
        "duracion": 3,
        "enfriamiento": 3,
        "costoEnergia": 2,
        "descripcion": "Inspirada en Dualidad Cósmica: aplica Regeneración +4 al Viajero durante 3 turnos."
      }
    },
    "item_tlaloc": {
      "stats": {
        "ataque": 2,
        "defensa": 3,
        "vida": 5
      },
      "habilidad": {
        "id": "hab_item_tlaloc",
        "nombre": "Furia del Tlalocan",
        "tipo": "activa",
        "efecto": "debilitar",
        "objetivo": "rival",
        "valor": 3,
        "duracion": 2,
        "enfriamiento": 3,
        "costoEnergia": 1,
        "descripcion": "Inspirada en Furia del Tlalocan: aplica Debilitar -3 al rival durante 2 turnos."
      }
    },
    "item_xipe_totec": {
      "stats": {
        "ataque": 1,
        "defensa": 3,
        "vida": 6
      },
      "habilidad": {
        "id": "hab_item_xipe_totec",
        "nombre": "Muda de Piel",
        "tipo": "pasiva",
        "efecto": "regeneracion",
        "objetivo": "jugador",
        "valor": 3,
        "duracion": 3,
        "enfriamiento": 0,
        "costoEnergia": 0,
        "descripcion": "Inspirada en Muda de Piel: otorga Regeneración +3 durante 3 turnos al iniciar el duelo."
      }
    },
    "item_coatlicue": {
      "stats": {
        "ataque": 2,
        "defensa": 3,
        "vida": 5
      },
      "habilidad": {
        "id": "hab_item_coatlicue",
        "nombre": "Falda de Serpientes",
        "tipo": "activa",
        "efecto": "escudo",
        "objetivo": "jugador",
        "valor": 3,
        "duracion": 2,
        "enfriamiento": 3,
        "costoEnergia": 1,
        "descripcion": "Inspirada en Falda de Serpientes: aplica Escudo +3 al Viajero durante 2 turnos."
      }
    },
    "item_mictlantecuhtli": {
      "stats": {
        "ataque": 2,
        "defensa": 3,
        "vida": 5
      },
      "habilidad": {
        "id": "hab_item_mictlantecuhtli",
        "nombre": "Señor del Mictlán",
        "tipo": "activa",
        "efecto": "veneno",
        "objetivo": "rival",
        "valor": 3,
        "duracion": 2,
        "enfriamiento": 3,
        "costoEnergia": 1,
        "descripcion": "Inspirada en Señor del Mictlán: aplica Veneno 3 al rival durante 2 turnos."
      }
    },
    "item_tonatiuh": {
      "stats": {
        "ataque": 3,
        "defensa": 2,
        "vida": 4
      },
      "habilidad": {
        "id": "hab_item_tonatiuh",
        "nombre": "Quinto Sol",
        "tipo": "activa",
        "efecto": "quemadura",
        "objetivo": "rival",
        "valor": 3,
        "duracion": 2,
        "enfriamiento": 3,
        "costoEnergia": 1,
        "descripcion": "Inspirada en Quinto Sol: aplica Quemadura 3 al rival durante 2 turnos."
      }
    },
    "item_chalchiuhtlicue": {
      "stats": {
        "ataque": 1,
        "defensa": 3,
        "vida": 6
      },
      "habilidad": {
        "id": "hab_item_chalchiuhtlicue",
        "nombre": "Enagua de Jade",
        "tipo": "activa",
        "efecto": "regeneracion",
        "objetivo": "jugador",
        "valor": 3,
        "duracion": 3,
        "enfriamiento": 3,
        "costoEnergia": 1,
        "descripcion": "Inspirada en Enagua de Jade: aplica Regeneración +3 al Viajero durante 3 turnos."
      }
    },
    "item_tepeyollotl": {
      "stats": {
        "ataque": 2,
        "defensa": 3,
        "vida": 5
      },
      "habilidad": {
        "id": "hab_item_tepeyollotl",
        "nombre": "Corazón de la Montaña",
        "tipo": "activa",
        "efecto": "escudo",
        "objetivo": "jugador",
        "valor": 3,
        "duracion": 2,
        "enfriamiento": 3,
        "costoEnergia": 1,
        "descripcion": "Inspirada en Corazón de la Montaña: aplica Escudo +3 al Viajero durante 2 turnos."
      }
    },
    "item_xochiquetzal": {
      "stats": {
        "ataque": 1,
        "defensa": 2,
        "vida": 4
      },
      "habilidad": {
        "id": "hab_item_xochiquetzal",
        "nombre": "Encanto Floral",
        "tipo": "activa",
        "efecto": "debilitar",
        "objetivo": "rival",
        "valor": 2,
        "duracion": 2,
        "enfriamiento": 3,
        "costoEnergia": 1,
        "descripcion": "Inspirada en Encanto Floral: aplica Debilitar -2 al rival durante 2 turnos."
      }
    },
    "item_xochipilli": {
      "stats": {
        "ataque": 3,
        "defensa": 1,
        "vida": 2
      },
      "habilidad": {
        "id": "hab_item_xochipilli",
        "nombre": "Príncipe de las Flores",
        "tipo": "activa",
        "efecto": "berserk",
        "objetivo": "jugador",
        "valor": 2,
        "duracion": 2,
        "enfriamiento": 3,
        "costoEnergia": 1,
        "descripcion": "Inspirada en Príncipe de las Flores: aplica Berserk +2 al Viajero durante 2 turnos."
      }
    },
    "item_tlazolteotl": {
      "stats": {
        "ataque": 1,
        "defensa": 2,
        "vida": 4
      },
      "habilidad": {
        "id": "hab_item_tlazolteotl",
        "nombre": "Devoradora de Inmundicia",
        "tipo": "activa",
        "efecto": "veneno",
        "objetivo": "rival",
        "valor": 2,
        "duracion": 2,
        "enfriamiento": 3,
        "costoEnergia": 1,
        "descripcion": "Inspirada en Devoradora de Inmundicia: aplica Veneno 2 al rival durante 2 turnos."
      }
    },
    "item_centeotl": {
      "stats": {
        "ataque": 0,
        "defensa": 2,
        "vida": 6
      },
      "habilidad": {
        "id": "hab_item_centeotl",
        "nombre": "Espiga Sagrada",
        "tipo": "pasiva",
        "efecto": "regeneracion",
        "objetivo": "jugador",
        "valor": 2,
        "duracion": 2,
        "enfriamiento": 0,
        "costoEnergia": 0,
        "descripcion": "Inspirada en Espiga Sagrada: otorga Regeneración +2 durante 2 turnos al iniciar el duelo."
      }
    },
    "item_mayahuel": {
      "stats": {
        "ataque": 1,
        "defensa": 2,
        "vida": 4
      },
      "habilidad": {
        "id": "hab_item_mayahuel",
        "nombre": "Esencia de Maguey",
        "tipo": "pasiva",
        "efecto": "escudo",
        "objetivo": "jugador",
        "valor": 2,
        "duracion": 2,
        "enfriamiento": 0,
        "costoEnergia": 0,
        "descripcion": "Inspirada en Esencia de Maguey: otorga Escudo +2 durante 2 turnos al iniciar el duelo."
      }
    },
    "item_cihuacoatl": {
      "stats": {
        "ataque": 3,
        "defensa": 2,
        "vida": 4
      },
      "habilidad": {
        "id": "hab_item_cihuacoatl",
        "nombre": "Mujer Serpiente",
        "tipo": "activa",
        "efecto": "berserk",
        "objetivo": "jugador",
        "valor": 3,
        "duracion": 2,
        "enfriamiento": 3,
        "costoEnergia": 1,
        "descripcion": "Inspirada en Mujer Serpiente: aplica Berserk +3 al Viajero durante 2 turnos."
      }
    },
    "item_olodumare": {
      "stats": {
        "ataque": 3,
        "defensa": 3,
        "vida": 7
      },
      "habilidad": {
        "id": "hab_item_olodumare",
        "nombre": "Aliento de Asé",
        "tipo": "pasiva",
        "efecto": "escudo",
        "objetivo": "jugador",
        "valor": 4,
        "duracion": 2,
        "enfriamiento": 0,
        "costoEnergia": 0,
        "descripcion": "Inspirada en Aliento de Asé: otorga Escudo +4 durante 2 turnos al iniciar el duelo."
      }
    },
    "item_obatala": {
      "stats": {
        "ataque": 3,
        "defensa": 3,
        "vida": 7
      },
      "habilidad": {
        "id": "hab_item_obatala",
        "nombre": "Manto de Pureza",
        "tipo": "activa",
        "efecto": "escudo",
        "objetivo": "jugador",
        "valor": 4,
        "duracion": 2,
        "enfriamiento": 3,
        "costoEnergia": 2,
        "descripcion": "Inspirada en Manto de Pureza: aplica Escudo +4 al Viajero durante 2 turnos."
      }
    },
    "item_shango": {
      "stats": {
        "ataque": 4,
        "defensa": 2,
        "vida": 6
      },
      "habilidad": {
        "id": "hab_item_shango",
        "nombre": "Oshé (Hacha Doble) y Rayo",
        "tipo": "activa",
        "efecto": "berserk",
        "objetivo": "jugador",
        "valor": 4,
        "duracion": 2,
        "enfriamiento": 3,
        "costoEnergia": 2,
        "descripcion": "Inspirada en Oshé (Hacha Doble) y Rayo: aplica Berserk +4 al Viajero durante 2 turnos."
      }
    },
    "item_oggun": {
      "stats": {
        "ataque": 4,
        "defensa": 2,
        "vida": 6
      },
      "habilidad": {
        "id": "hab_item_oggun",
        "nombre": "Forja Indestructible",
        "tipo": "activa",
        "efecto": "berserk",
        "objetivo": "jugador",
        "valor": 4,
        "duracion": 2,
        "enfriamiento": 3,
        "costoEnergia": 2,
        "descripcion": "Inspirada en Forja Indestructible: aplica Berserk +4 al Viajero durante 2 turnos."
      }
    },
    "item_yemaya": {
      "stats": {
        "ataque": 2,
        "defensa": 3,
        "vida": 8
      },
      "habilidad": {
        "id": "hab_item_yemaya",
        "nombre": "Marea Maternal",
        "tipo": "activa",
        "efecto": "regeneracion",
        "objetivo": "jugador",
        "valor": 4,
        "duracion": 3,
        "enfriamiento": 3,
        "costoEnergia": 2,
        "descripcion": "Inspirada en Marea Maternal: aplica Regeneración +4 al Viajero durante 3 turnos."
      }
    },
    "item_oya": {
      "stats": {
        "ataque": 4,
        "defensa": 2,
        "vida": 6
      },
      "habilidad": {
        "id": "hab_item_oya",
        "nombre": "Tornado de Nueve Colores",
        "tipo": "activa",
        "efecto": "berserk",
        "objetivo": "jugador",
        "valor": 4,
        "duracion": 2,
        "enfriamiento": 3,
        "costoEnergia": 2,
        "descripcion": "Inspirada en Tornado de Nueve Colores: aplica Berserk +4 al Viajero durante 2 turnos."
      }
    },
    "item_elegua": {
      "stats": {
        "ataque": 2,
        "defensa": 3,
        "vida": 5
      },
      "habilidad": {
        "id": "hab_item_elegua",
        "nombre": "Encrucijada del Destino",
        "tipo": "activa",
        "efecto": "debilitar",
        "objetivo": "rival",
        "valor": 3,
        "duracion": 2,
        "enfriamiento": 3,
        "costoEnergia": 1,
        "descripcion": "Inspirada en Encrucijada del Destino: aplica Debilitar -3 al rival durante 2 turnos."
      }
    },
    "item_orunmila": {
      "stats": {
        "ataque": 1,
        "defensa": 2,
        "vida": 4
      },
      "habilidad": {
        "id": "hab_item_orunmila",
        "nombre": "Tablero de Ifá",
        "tipo": "pasiva",
        "efecto": "escudo",
        "objetivo": "jugador",
        "valor": 2,
        "duracion": 2,
        "enfriamiento": 0,
        "costoEnergia": 0,
        "descripcion": "Inspirada en Tablero de Ifá: otorga Escudo +2 durante 2 turnos al iniciar el duelo."
      }
    },
    "item_oshosi": {
      "stats": {
        "ataque": 3,
        "defensa": 2,
        "vida": 4
      },
      "habilidad": {
        "id": "hab_item_oshosi",
        "nombre": "Flecha Infalible",
        "tipo": "activa",
        "efecto": "berserk",
        "objetivo": "jugador",
        "valor": 3,
        "duracion": 2,
        "enfriamiento": 3,
        "costoEnergia": 1,
        "descripcion": "Inspirada en Flecha Infalible: aplica Berserk +3 al Viajero durante 2 turnos."
      }
    },
    "item_babalu_aye": {
      "stats": {
        "ataque": 2,
        "defensa": 3,
        "vida": 5
      },
      "habilidad": {
        "id": "hab_item_babalu_aye",
        "nombre": "Aura de Aflicción y Cura",
        "tipo": "activa",
        "efecto": "veneno",
        "objetivo": "rival",
        "valor": 3,
        "duracion": 2,
        "enfriamiento": 3,
        "costoEnergia": 1,
        "descripcion": "Inspirada en Aura de Aflicción y Cura: aplica Veneno 3 al rival durante 2 turnos."
      }
    },
    "item_agayu_sola": {
      "stats": {
        "ataque": 3,
        "defensa": 2,
        "vida": 4
      },
      "habilidad": {
        "id": "hab_item_agayu_sola",
        "nombre": "Furia Volcánica",
        "tipo": "activa",
        "efecto": "quemadura",
        "objetivo": "rival",
        "valor": 3,
        "duracion": 2,
        "enfriamiento": 3,
        "costoEnergia": 1,
        "descripcion": "Inspirada en Furia Volcánica: aplica Quemadura 3 al rival durante 2 turnos."
      }
    },
    "item_zeus": {
      "stats": {
        "ataque": 4,
        "defensa": 2,
        "vida": 6
      },
      "habilidad": {
        "id": "hab_item_zeus",
        "nombre": "Rayo Maestro",
        "tipo": "activa",
        "efecto": "berserk",
        "objetivo": "jugador",
        "valor": 4,
        "duracion": 2,
        "enfriamiento": 3,
        "costoEnergia": 2,
        "descripcion": "Inspirada en Rayo Maestro: aplica Berserk +4 al Viajero durante 2 turnos."
      }
    },
    "item_poseidon": {
      "stats": {
        "ataque": 3,
        "defensa": 3,
        "vida": 7
      },
      "habilidad": {
        "id": "hab_item_poseidon",
        "nombre": "Tridente y Maremoto",
        "tipo": "activa",
        "efecto": "debilitar",
        "objetivo": "rival",
        "valor": 4,
        "duracion": 2,
        "enfriamiento": 3,
        "costoEnergia": 2,
        "descripcion": "Inspirada en Tridente y Maremoto: aplica Debilitar -4 al rival durante 2 turnos."
      }
    },
    "item_hades": {
      "stats": {
        "ataque": 3,
        "defensa": 3,
        "vida": 7
      },
      "habilidad": {
        "id": "hab_item_hades",
        "nombre": "Yelmo de la Oscuridad",
        "tipo": "activa",
        "efecto": "veneno",
        "objetivo": "rival",
        "valor": 4,
        "duracion": 3,
        "enfriamiento": 3,
        "costoEnergia": 2,
        "descripcion": "Inspirada en Yelmo de la Oscuridad: aplica Veneno 4 al rival durante 3 turnos."
      }
    },
    "item_atenea": {
      "stats": {
        "ataque": 3,
        "defensa": 3,
        "vida": 7
      },
      "habilidad": {
        "id": "hab_item_atenea",
        "nombre": "Égida y Sabiduría Táctica",
        "tipo": "activa",
        "efecto": "escudo",
        "objetivo": "jugador",
        "valor": 4,
        "duracion": 2,
        "enfriamiento": 3,
        "costoEnergia": 2,
        "descripcion": "Inspirada en Égida y Sabiduría Táctica: aplica Escudo +4 al Viajero durante 2 turnos."
      }
    },
    "item_ares": {
      "stats": {
        "ataque": 3,
        "defensa": 2,
        "vida": 4
      },
      "habilidad": {
        "id": "hab_item_ares",
        "nombre": "Frenesí Bélico",
        "tipo": "activa",
        "efecto": "berserk",
        "objetivo": "jugador",
        "valor": 3,
        "duracion": 2,
        "enfriamiento": 3,
        "costoEnergia": 1,
        "descripcion": "Inspirada en Frenesí Bélico: aplica Berserk +3 al Viajero durante 2 turnos."
      }
    },
    "item_apolo": {
      "stats": {
        "ataque": 1,
        "defensa": 3,
        "vida": 6
      },
      "habilidad": {
        "id": "hab_item_apolo",
        "nombre": "Lira y Flechas Solares",
        "tipo": "activa",
        "efecto": "regeneracion",
        "objetivo": "jugador",
        "valor": 3,
        "duracion": 3,
        "enfriamiento": 3,
        "costoEnergia": 1,
        "descripcion": "Inspirada en Lira y Flechas Solares: aplica Regeneración +3 al Viajero durante 3 turnos."
      }
    },
    "item_artemisa": {
      "stats": {
        "ataque": 3,
        "defensa": 2,
        "vida": 4
      },
      "habilidad": {
        "id": "hab_item_artemisa",
        "nombre": "Cacería Lunar",
        "tipo": "activa",
        "efecto": "berserk",
        "objetivo": "jugador",
        "valor": 3,
        "duracion": 2,
        "enfriamiento": 3,
        "costoEnergia": 1,
        "descripcion": "Inspirada en Cacería Lunar: aplica Berserk +3 al Viajero durante 2 turnos."
      }
    },
    "item_hermes": {
      "stats": {
        "ataque": 2,
        "defensa": 3,
        "vida": 5
      },
      "habilidad": {
        "id": "hab_item_hermes",
        "nombre": "Sandalias Aladas y Caduceo",
        "tipo": "activa",
        "efecto": "debilitar",
        "objetivo": "rival",
        "valor": 3,
        "duracion": 2,
        "enfriamiento": 3,
        "costoEnergia": 1,
        "descripcion": "Inspirada en Sandalias Aladas y Caduceo: aplica Debilitar -3 al rival durante 2 turnos."
      }
    },
    "item_hefesto": {
      "stats": {
        "ataque": 2,
        "defensa": 3,
        "vida": 5
      },
      "habilidad": {
        "id": "hab_item_hefesto",
        "nombre": "Autómatas y Fragua",
        "tipo": "pasiva",
        "efecto": "escudo",
        "objetivo": "jugador",
        "valor": 3,
        "duracion": 2,
        "enfriamiento": 0,
        "costoEnergia": 0,
        "descripcion": "Inspirada en Autómatas y Fragua: otorga Escudo +3 durante 2 turnos al iniciar el duelo."
      }
    },
    "item_hera": {
      "stats": {
        "ataque": 2,
        "defensa": 3,
        "vida": 5
      },
      "habilidad": {
        "id": "hab_item_hera",
        "nombre": "Soberanía Olímpica",
        "tipo": "activa",
        "efecto": "debilitar",
        "objetivo": "rival",
        "valor": 3,
        "duracion": 2,
        "enfriamiento": 3,
        "costoEnergia": 1,
        "descripcion": "Inspirada en Soberanía Olímpica: aplica Debilitar -3 al rival durante 2 turnos."
      }
    },
    "item_demeter": {
      "stats": {
        "ataque": 1,
        "defensa": 3,
        "vida": 6
      },
      "habilidad": {
        "id": "hab_item_demeter",
        "nombre": "Ciclo de las Estaciones",
        "tipo": "pasiva",
        "efecto": "regeneracion",
        "objetivo": "jugador",
        "valor": 3,
        "duracion": 3,
        "enfriamiento": 0,
        "costoEnergia": 0,
        "descripcion": "Inspirada en Ciclo de las Estaciones: otorga Regeneración +3 durante 3 turnos al iniciar el duelo."
      }
    },
    "item_dioniso": {
      "stats": {
        "ataque": 2,
        "defensa": 3,
        "vida": 5
      },
      "habilidad": {
        "id": "hab_item_dioniso",
        "nombre": "Éxtasis y Locura",
        "tipo": "activa",
        "efecto": "veneno",
        "objetivo": "rival",
        "valor": 3,
        "duracion": 2,
        "enfriamiento": 3,
        "costoEnergia": 1,
        "descripcion": "Inspirada en Éxtasis y Locura: aplica Veneno 3 al rival durante 2 turnos."
      }
    },
    "item_cronos": {
      "stats": {
        "ataque": 3,
        "defensa": 3,
        "vida": 7
      },
      "habilidad": {
        "id": "hab_item_cronos",
        "nombre": "Distorsión Temporal",
        "tipo": "activa",
        "efecto": "debilitar",
        "objetivo": "rival",
        "valor": 4,
        "duracion": 2,
        "enfriamiento": 3,
        "costoEnergia": 2,
        "descripcion": "Inspirada en Distorsión Temporal: aplica Debilitar -4 al rival durante 2 turnos."
      }
    },
    "item_hecate": {
      "stats": {
        "ataque": 3,
        "defensa": 2,
        "vida": 4
      },
      "habilidad": {
        "id": "hab_item_hecate",
        "nombre": "Triple Luna",
        "tipo": "activa",
        "efecto": "quemadura",
        "objetivo": "rival",
        "valor": 3,
        "duracion": 2,
        "enfriamiento": 3,
        "costoEnergia": 1,
        "descripcion": "Inspirada en Triple Luna: aplica Quemadura 3 al rival durante 2 turnos."
      }
    },
    "item_ra": {
      "stats": {
        "ataque": 4,
        "defensa": 2,
        "vida": 6
      },
      "habilidad": {
        "id": "hab_item_ra",
        "nombre": "Barca Solar del Mediodía",
        "tipo": "activa",
        "efecto": "quemadura",
        "objetivo": "rival",
        "valor": 4,
        "duracion": 2,
        "enfriamiento": 3,
        "costoEnergia": 2,
        "descripcion": "Inspirada en Barca Solar del Mediodía: aplica Quemadura 4 al rival durante 2 turnos."
      }
    },
    "item_osiris": {
      "stats": {
        "ataque": 1,
        "defensa": 3,
        "vida": 6
      },
      "habilidad": {
        "id": "hab_item_osiris",
        "nombre": "Renacimiento del Duat",
        "tipo": "pasiva",
        "efecto": "regeneracion",
        "objetivo": "jugador",
        "valor": 3,
        "duracion": 3,
        "enfriamiento": 0,
        "costoEnergia": 0,
        "descripcion": "Inspirada en Renacimiento del Duat: otorga Regeneración +3 durante 3 turnos al iniciar el duelo."
      }
    },
    "item_isis": {
      "stats": {
        "ataque": 1,
        "defensa": 3,
        "vida": 6
      },
      "habilidad": {
        "id": "hab_item_isis",
        "nombre": "Alas de la Magia",
        "tipo": "activa",
        "efecto": "regeneracion",
        "objetivo": "jugador",
        "valor": 3,
        "duracion": 3,
        "enfriamiento": 3,
        "costoEnergia": 1,
        "descripcion": "Inspirada en Alas de la Magia: aplica Regeneración +3 al Viajero durante 3 turnos."
      }
    },
    "item_horus": {
      "stats": {
        "ataque": 4,
        "defensa": 2,
        "vida": 6
      },
      "habilidad": {
        "id": "hab_item_horus",
        "nombre": "Ojo de Horus",
        "tipo": "activa",
        "efecto": "berserk",
        "objetivo": "jugador",
        "valor": 4,
        "duracion": 2,
        "enfriamiento": 3,
        "costoEnergia": 2,
        "descripcion": "Inspirada en Ojo de Horus: aplica Berserk +4 al Viajero durante 2 turnos."
      }
    },
    "item_set": {
      "stats": {
        "ataque": 3,
        "defensa": 3,
        "vida": 7
      },
      "habilidad": {
        "id": "hab_item_set",
        "nombre": "Tormenta del Desierto",
        "tipo": "activa",
        "efecto": "debilitar",
        "objetivo": "rival",
        "valor": 4,
        "duracion": 2,
        "enfriamiento": 3,
        "costoEnergia": 2,
        "descripcion": "Inspirada en Tormenta del Desierto: aplica Debilitar -4 al rival durante 2 turnos."
      }
    },
    "item_thoth": {
      "stats": {
        "ataque": 2,
        "defensa": 3,
        "vida": 5
      },
      "habilidad": {
        "id": "hab_item_thoth",
        "nombre": "Grimorio de Thoth",
        "tipo": "activa",
        "efecto": "debilitar",
        "objetivo": "rival",
        "valor": 3,
        "duracion": 2,
        "enfriamiento": 3,
        "costoEnergia": 1,
        "descripcion": "Inspirada en Grimorio de Thoth: aplica Debilitar -3 al rival durante 2 turnos."
      }
    },
    "item_sekhmet": {
      "stats": {
        "ataque": 4,
        "defensa": 2,
        "vida": 6
      },
      "habilidad": {
        "id": "hab_item_sekhmet",
        "nombre": "Sed de Sangre Solar",
        "tipo": "activa",
        "efecto": "quemadura",
        "objetivo": "rival",
        "valor": 4,
        "duracion": 2,
        "enfriamiento": 3,
        "costoEnergia": 2,
        "descripcion": "Inspirada en Sed de Sangre Solar: aplica Quemadura 4 al rival durante 2 turnos."
      }
    },
    "item_bastet": {
      "stats": {
        "ataque": 1,
        "defensa": 3,
        "vida": 6
      },
      "habilidad": {
        "id": "hab_item_bastet",
        "nombre": "Sigilo Felino",
        "tipo": "pasiva",
        "efecto": "regeneracion",
        "objetivo": "jugador",
        "valor": 3,
        "duracion": 3,
        "enfriamiento": 0,
        "costoEnergia": 0,
        "descripcion": "Inspirada en Sigilo Felino: otorga Regeneración +3 durante 3 turnos al iniciar el duelo."
      }
    },
    "item_sobek": {
      "stats": {
        "ataque": 2,
        "defensa": 3,
        "vida": 5
      },
      "habilidad": {
        "id": "hab_item_sobek",
        "nombre": "Fauces del Nilo",
        "tipo": "activa",
        "efecto": "escudo",
        "objetivo": "jugador",
        "valor": 3,
        "duracion": 2,
        "enfriamiento": 3,
        "costoEnergia": 1,
        "descripcion": "Inspirada en Fauces del Nilo: aplica Escudo +3 al Viajero durante 2 turnos."
      }
    },
    "item_ptah": {
      "stats": {
        "ataque": 2,
        "defensa": 3,
        "vida": 5
      },
      "habilidad": {
        "id": "hab_item_ptah",
        "nombre": "Palabra Creadora",
        "tipo": "pasiva",
        "efecto": "escudo",
        "objetivo": "jugador",
        "valor": 3,
        "duracion": 2,
        "enfriamiento": 0,
        "costoEnergia": 0,
        "descripcion": "Inspirada en Palabra Creadora: otorga Escudo +3 durante 2 turnos al iniciar el duelo."
      }
    },
    "item_nephthys": {
      "stats": {
        "ataque": 2,
        "defensa": 3,
        "vida": 5
      },
      "habilidad": {
        "id": "hab_item_nephthys",
        "nombre": "Velo del Crepúsculo",
        "tipo": "activa",
        "efecto": "escudo",
        "objetivo": "jugador",
        "valor": 3,
        "duracion": 2,
        "enfriamiento": 3,
        "costoEnergia": 1,
        "descripcion": "Inspirada en Velo del Crepúsculo: aplica Escudo +3 al Viajero durante 2 turnos."
      }
    },
    "item_ammit": {
      "stats": {
        "ataque": 2,
        "defensa": 3,
        "vida": 5
      },
      "habilidad": {
        "id": "hab_item_ammit",
        "nombre": "Devoradora de Corazones",
        "tipo": "activa",
        "efecto": "veneno",
        "objetivo": "rival",
        "valor": 3,
        "duracion": 2,
        "enfriamiento": 3,
        "costoEnergia": 1,
        "descripcion": "Inspirada en Devoradora de Corazones: aplica Veneno 3 al rival durante 2 turnos."
      }
    },
    "item_the_dagda": {
      "stats": {
        "ataque": 2,
        "defensa": 3,
        "vida": 8
      },
      "habilidad": {
        "id": "hab_item_the_dagda",
        "nombre": "Caldero de la Abundancia y Clava",
        "tipo": "activa",
        "efecto": "regeneracion",
        "objetivo": "jugador",
        "valor": 4,
        "duracion": 3,
        "enfriamiento": 3,
        "costoEnergia": 2,
        "descripcion": "Inspirada en Caldero de la Abundancia y Clava: aplica Regeneración +4 al Viajero durante 3 turnos."
      }
    },
    "item_morrigan": {
      "stats": {
        "ataque": 3,
        "defensa": 3,
        "vida": 7
      },
      "habilidad": {
        "id": "hab_item_morrigan",
        "nombre": "Vuelo del Cuervo",
        "tipo": "activa",
        "efecto": "debilitar",
        "objetivo": "rival",
        "valor": 4,
        "duracion": 2,
        "enfriamiento": 3,
        "costoEnergia": 2,
        "descripcion": "Inspirada en Vuelo del Cuervo: aplica Debilitar -4 al rival durante 2 turnos."
      }
    },
    "item_lugh": {
      "stats": {
        "ataque": 4,
        "defensa": 2,
        "vida": 6
      },
      "habilidad": {
        "id": "hab_item_lugh",
        "nombre": "Lanza de Assal",
        "tipo": "activa",
        "efecto": "berserk",
        "objetivo": "jugador",
        "valor": 4,
        "duracion": 2,
        "enfriamiento": 3,
        "costoEnergia": 2,
        "descripcion": "Inspirada en Lanza de Assal: aplica Berserk +4 al Viajero durante 2 turnos."
      }
    },
    "item_cernunnos": {
      "stats": {
        "ataque": 2,
        "defensa": 3,
        "vida": 8
      },
      "habilidad": {
        "id": "hab_item_cernunnos",
        "nombre": "Señor de las Bestias",
        "tipo": "pasiva",
        "efecto": "regeneracion",
        "objetivo": "jugador",
        "valor": 4,
        "duracion": 3,
        "enfriamiento": 0,
        "costoEnergia": 0,
        "descripcion": "Inspirada en Señor de las Bestias: otorga Regeneración +4 durante 3 turnos al iniciar el duelo."
      }
    },
    "item_brigid": {
      "stats": {
        "ataque": 1,
        "defensa": 3,
        "vida": 6
      },
      "habilidad": {
        "id": "hab_item_brigid",
        "nombre": "Triple Llama de Kildare",
        "tipo": "activa",
        "efecto": "regeneracion",
        "objetivo": "jugador",
        "valor": 3,
        "duracion": 3,
        "enfriamiento": 3,
        "costoEnergia": 1,
        "descripcion": "Inspirada en Triple Llama de Kildare: aplica Regeneración +3 al Viajero durante 3 turnos."
      }
    },
    "item_nuada": {
      "stats": {
        "ataque": 4,
        "defensa": 2,
        "vida": 6
      },
      "habilidad": {
        "id": "hab_item_nuada",
        "nombre": "Claíomh Solais (Espada de Luz)",
        "tipo": "activa",
        "efecto": "berserk",
        "objetivo": "jugador",
        "valor": 4,
        "duracion": 2,
        "enfriamiento": 3,
        "costoEnergia": 2,
        "descripcion": "Inspirada en Claíomh Solais (Espada de Luz): aplica Berserk +4 al Viajero durante 2 turnos."
      }
    },
    "item_aengus": {
      "stats": {
        "ataque": 2,
        "defensa": 3,
        "vida": 5
      },
      "habilidad": {
        "id": "hab_item_aengus",
        "nombre": "Aves del Amor",
        "tipo": "activa",
        "efecto": "debilitar",
        "objetivo": "rival",
        "valor": 3,
        "duracion": 2,
        "enfriamiento": 3,
        "costoEnergia": 1,
        "descripcion": "Inspirada en Aves del Amor: aplica Debilitar -3 al rival durante 2 turnos."
      }
    },
    "item_manannan_mac_lir": {
      "stats": {
        "ataque": 3,
        "defensa": 3,
        "vida": 7
      },
      "habilidad": {
        "id": "hab_item_manannan_mac_lir",
        "nombre": "Niebla de Tir na nÓg",
        "tipo": "activa",
        "efecto": "escudo",
        "objetivo": "jugador",
        "valor": 4,
        "duracion": 2,
        "enfriamiento": 3,
        "costoEnergia": 2,
        "descripcion": "Inspirada en Niebla de Tir na nÓg: aplica Escudo +4 al Viajero durante 2 turnos."
      }
    },
    "item_scathach": {
      "stats": {
        "ataque": 3,
        "defensa": 3,
        "vida": 7
      },
      "habilidad": {
        "id": "hab_item_scathach",
        "nombre": "Gáe Bulg",
        "tipo": "activa",
        "efecto": "veneno",
        "objetivo": "rival",
        "valor": 4,
        "duracion": 3,
        "enfriamiento": 3,
        "costoEnergia": 2,
        "descripcion": "Inspirada en Gáe Bulg: aplica Veneno 4 al rival durante 3 turnos."
      }
    },
    "item_balor": {
      "stats": {
        "ataque": 3,
        "defensa": 2,
        "vida": 4
      },
      "habilidad": {
        "id": "hab_item_balor",
        "nombre": "Ojo Maléfico",
        "tipo": "activa",
        "efecto": "quemadura",
        "objetivo": "rival",
        "valor": 3,
        "duracion": 2,
        "enfriamiento": 3,
        "costoEnergia": 1,
        "descripcion": "Inspirada en Ojo Maléfico: aplica Quemadura 3 al rival durante 2 turnos."
      }
    },
    "item_viracocha": {
      "stats": {
        "ataque": 2,
        "defensa": 3,
        "vida": 8
      },
      "habilidad": {
        "id": "hab_item_viracocha",
        "nombre": "Báculos de la Creación",
        "tipo": "activa",
        "efecto": "regeneracion",
        "objetivo": "jugador",
        "valor": 4,
        "duracion": 3,
        "enfriamiento": 3,
        "costoEnergia": 2,
        "descripcion": "Inspirada en Báculos de la Creación: aplica Regeneración +4 al Viajero durante 3 turnos."
      }
    },
    "item_inti": {
      "stats": {
        "ataque": 4,
        "defensa": 2,
        "vida": 6
      },
      "habilidad": {
        "id": "hab_item_inti",
        "nombre": "Disco Solar Dorado",
        "tipo": "activa",
        "efecto": "quemadura",
        "objetivo": "rival",
        "valor": 4,
        "duracion": 2,
        "enfriamiento": 3,
        "costoEnergia": 2,
        "descripcion": "Inspirada en Disco Solar Dorado: aplica Quemadura 4 al rival durante 2 turnos."
      }
    },
    "item_mama_quilla": {
      "stats": {
        "ataque": 2,
        "defensa": 3,
        "vida": 5
      },
      "habilidad": {
        "id": "hab_item_mama_quilla",
        "nombre": "Manto Plateado",
        "tipo": "activa",
        "efecto": "escudo",
        "objetivo": "jugador",
        "valor": 3,
        "duracion": 2,
        "enfriamiento": 3,
        "costoEnergia": 1,
        "descripcion": "Inspirada en Manto Plateado: aplica Escudo +3 al Viajero durante 2 turnos."
      }
    },
    "item_illapa": {
      "stats": {
        "ataque": 4,
        "defensa": 2,
        "vida": 6
      },
      "habilidad": {
        "id": "hab_item_illapa",
        "nombre": "Honda Celestial",
        "tipo": "activa",
        "efecto": "berserk",
        "objetivo": "jugador",
        "valor": 4,
        "duracion": 2,
        "enfriamiento": 3,
        "costoEnergia": 2,
        "descripcion": "Inspirada en Honda Celestial: aplica Berserk +4 al Viajero durante 2 turnos."
      }
    },
    "item_pachamama": {
      "stats": {
        "ataque": 3,
        "defensa": 3,
        "vida": 7
      },
      "habilidad": {
        "id": "hab_item_pachamama",
        "nombre": "Abrazo de los Andes",
        "tipo": "pasiva",
        "efecto": "escudo",
        "objetivo": "jugador",
        "valor": 4,
        "duracion": 2,
        "enfriamiento": 0,
        "costoEnergia": 0,
        "descripcion": "Inspirada en Abrazo de los Andes: otorga Escudo +4 durante 2 turnos al iniciar el duelo."
      }
    },
    "item_supay": {
      "stats": {
        "ataque": 3,
        "defensa": 3,
        "vida": 7
      },
      "habilidad": {
        "id": "hab_item_supay",
        "nombre": "Legión del Uku Pacha",
        "tipo": "activa",
        "efecto": "veneno",
        "objetivo": "rival",
        "valor": 4,
        "duracion": 3,
        "enfriamiento": 3,
        "costoEnergia": 2,
        "descripcion": "Inspirada en Legión del Uku Pacha: aplica Veneno 4 al rival durante 3 turnos."
      }
    },
    "item_mama_cocha": {
      "stats": {
        "ataque": 1,
        "defensa": 3,
        "vida": 6
      },
      "habilidad": {
        "id": "hab_item_mama_cocha",
        "nombre": "Corriente Abisal",
        "tipo": "activa",
        "efecto": "regeneracion",
        "objetivo": "jugador",
        "valor": 3,
        "duracion": 3,
        "enfriamiento": 3,
        "costoEnergia": 1,
        "descripcion": "Inspirada en Corriente Abisal: aplica Regeneración +3 al Viajero durante 3 turnos."
      }
    },
    "item_chaska": {
      "stats": {
        "ataque": 2,
        "defensa": 3,
        "vida": 5
      },
      "habilidad": {
        "id": "hab_item_chaska",
        "nombre": "Destello del Crepúsculo",
        "tipo": "activa",
        "efecto": "debilitar",
        "objetivo": "rival",
        "valor": 3,
        "duracion": 2,
        "enfriamiento": 3,
        "costoEnergia": 1,
        "descripcion": "Inspirada en Destello del Crepúsculo: aplica Debilitar -3 al rival durante 2 turnos."
      }
    },
    "item_kon": {
      "stats": {
        "ataque": 2,
        "defensa": 3,
        "vida": 5
      },
      "habilidad": {
        "id": "hab_item_kon",
        "nombre": "Cuerpo Sin Huesos",
        "tipo": "pasiva",
        "efecto": "escudo",
        "objetivo": "jugador",
        "valor": 3,
        "duracion": 2,
        "enfriamiento": 0,
        "costoEnergia": 0,
        "descripcion": "Inspirada en Cuerpo Sin Huesos: otorga Escudo +3 durante 2 turnos al iniciar el duelo."
      }
    },
    "item_urcuchillay": {
      "stats": {
        "ataque": 2,
        "defensa": 3,
        "vida": 5
      },
      "habilidad": {
        "id": "hab_item_urcuchillay",
        "nombre": "Constelación Protectora",
        "tipo": "pasiva",
        "efecto": "escudo",
        "objetivo": "jugador",
        "valor": 3,
        "duracion": 2,
        "enfriamiento": 0,
        "costoEnergia": 0,
        "descripcion": "Inspirada en Constelación Protectora: otorga Escudo +3 durante 2 turnos al iniciar el duelo."
      }
    }
  });

  if (Array.isArray(datos.MAPAS)) {
    const ubicaciones = {
      "mapa_nordica": [
        [
          "loki",
          1,
          1
        ],
        [
          "hel",
          4,
          5
        ],
        [
          "fenrir",
          26,
          1
        ],
        [
          "baldr",
          21,
          5
        ],
        [
          "freyja",
          9,
          4
        ],
        [
          "tyr",
          18,
          4
        ],
        [
          "frigg",
          3,
          13
        ],
        [
          "ullr",
          2,
          17
        ],
        [
          "vidarr",
          25,
          10
        ],
        [
          "forseti",
          25,
          17
        ]
      ],
      "mapa_mexica": [
        [
          "ometeotl",
          26,
          14
        ],
        [
          "mictlantecuhtli",
          22,
          18
        ],
        [
          "coatlicue",
          1,
          13
        ],
        [
          "tonatiuh",
          7,
          17
        ],
        [
          "tlaloc",
          2,
          4
        ],
        [
          "xipe_totec",
          25,
          4
        ],
        [
          "chalchiuhtlicue",
          2,
          6
        ],
        [
          "tepeyollotl",
          25,
          6
        ],
        [
          "xochiquetzal",
          2,
          10
        ],
        [
          "xochipilli",
          25,
          10
        ],
        [
          "tlazolteotl",
          10,
          1
        ],
        [
          "centeotl",
          18,
          1
        ],
        [
          "mayahuel",
          10,
          18
        ],
        [
          "cihuacoatl",
          18,
          18
        ]
      ],
      "mapa_japonesa": [
        [
          "amaterasu",
          19,
          2
        ],
        [
          "izanagi",
          22,
          2
        ],
        [
          "izanami",
          22,
          6
        ],
        [
          "inari_okami",
          18,
          6
        ],
        [
          "susanoo",
          2,
          1
        ],
        [
          "tsukuyomi",
          14,
          1
        ],
        [
          "raijin",
          2,
          6
        ],
        [
          "fujin",
          14,
          6
        ],
        [
          "hachiman",
          22,
          8
        ],
        [
          "bishamonten",
          2,
          12
        ],
        [
          "benzaiten",
          15,
          12
        ],
        [
          "kagutsuchi",
          11,
          16
        ]
      ],
      "mapa_china": [
        [
          "guanyin",
          1,
          1
        ],
        [
          "emperador_de_jade",
          31,
          18
        ]
      ],
      "subzona_cueva_kunlun": [
        [
          "yanluo_wang",
          2,
          1
        ]
      ],
      "subzona_camara_cristal": [
        [
          "guan_yu",
          15,
          2
        ]
      ],
      "mapa_yoruba": [
        [
          "olodumare",
          14,
          1
        ],
        [
          "obatala",
          9,
          4
        ],
        [
          "shango",
          14,
          4
        ],
        [
          "oggun",
          2,
          1
        ],
        [
          "yemaya",
          21,
          1
        ],
        [
          "oya",
          2,
          4
        ],
        [
          "elegua",
          21,
          4
        ],
        [
          "orunmila",
          2,
          12
        ],
        [
          "oshosi",
          12,
          12
        ],
        [
          "babalu_aye",
          2,
          16
        ],
        [
          "agayu_sola",
          15,
          16
        ]
      ],
      "mapa_griega": [
        [
          "zeus",
          1,
          1
        ],
        [
          "cronos",
          5,
          1
        ],
        [
          "hades",
          1,
          5
        ],
        [
          "poseidon",
          6,
          13
        ],
        [
          "atenea",
          6,
          16
        ],
        [
          "ares",
          8,
          1
        ],
        [
          "apolo",
          21,
          1
        ],
        [
          "artemisa",
          21,
          4
        ],
        [
          "hermes",
          8,
          5
        ],
        [
          "hefesto",
          21,
          7
        ],
        [
          "hera",
          10,
          8
        ],
        [
          "demeter",
          14,
          11
        ],
        [
          "dioniso",
          21,
          13
        ],
        [
          "hecate",
          14,
          16
        ]
      ],
      "mapa_egipcia": [
        [
          "ra",
          10,
          1
        ],
        [
          "osiris",
          15,
          1
        ],
        [
          "isis",
          10,
          5
        ],
        [
          "horus",
          15,
          5
        ],
        [
          "set",
          2,
          1
        ],
        [
          "thoth",
          21,
          1
        ],
        [
          "sekhmet",
          2,
          5
        ],
        [
          "bastet",
          21,
          5
        ],
        [
          "sobek",
          2,
          12
        ],
        [
          "ptah",
          12,
          12
        ],
        [
          "nephthys",
          2,
          16
        ],
        [
          "ammit",
          16,
          16
        ]
      ],
      "hub_encrucijada": [
        [
          "shiva",
          1,
          18
        ],
        [
          "vishnu",
          4,
          18
        ],
        [
          "brahma",
          1,
          17
        ],
        [
          "kali",
          2,
          1
        ],
        [
          "durga",
          25,
          1
        ],
        [
          "indra",
          2,
          4
        ],
        [
          "ganesha",
          25,
          4
        ],
        [
          "hanuman",
          2,
          7
        ],
        [
          "saraswati",
          25,
          7
        ],
        [
          "lakshmi",
          2,
          13
        ],
        [
          "agni",
          25,
          12
        ],
        [
          "yama",
          9,
          17
        ],
        [
          "the_dagda",
          10,
          1
        ],
        [
          "morrigan",
          18,
          1
        ],
        [
          "lugh",
          10,
          4
        ],
        [
          "cernunnos",
          18,
          4
        ],
        [
          "brigid",
          2,
          12
        ],
        [
          "nuada",
          25,
          13
        ],
        [
          "aengus",
          10,
          14
        ],
        [
          "manannan_mac_lir",
          18,
          13
        ],
        [
          "scathach",
          10,
          16
        ],
        [
          "balor",
          17,
          17
        ]
      ],
      "subzona_cueva_encrucijada": [
        [
          "hwanin",
          1,
          1
        ],
        [
          "hwanung",
          16,
          1
        ],
        [
          "dangun",
          8,
          1
        ],
        [
          "haemosu",
          1,
          5
        ],
        [
          "mago",
          16,
          5
        ],
        [
          "sansin",
          15,
          10
        ],
        [
          "viracocha",
          6,
          1
        ],
        [
          "inti",
          11,
          1
        ],
        [
          "mama_quilla",
          1,
          3
        ],
        [
          "illapa",
          16,
          3
        ],
        [
          "pachamama",
          6,
          4
        ],
        [
          "supay",
          12,
          4
        ],
        [
          "mama_cocha",
          2,
          6
        ],
        [
          "chaska",
          15,
          6
        ],
        [
          "kon",
          2,
          10
        ],
        [
          "urcuchillay",
          6,
          10
        ]
      ]
    };
    for (const [mapaId, lista] of Object.entries(ubicaciones)) {
      const mapa = datos.MAPAS.find((m) => m.id === mapaId);
      if (!mapa) continue;
      mapa.objetos = mapa.objetos || [];
      for (const [cartaId, x, y] of lista) {
        if (!mapa.objetos.some((o) => o.tipo === 'carta' && o.cartaId === cartaId)) {
          mapa.objetos.push({ id: 'carta_' + cartaId, tipo: 'carta', x: x, y: y, cartaId: cartaId });
        }
      }
    }
  }
})();

// === CONSTRUCTOR MODULAR DE MAPAS, ZONAS, SUBZONAS, SITIOS, PUZZLES Y NPCS ===
(function () {
  'use strict';
  const datos = window.Juego.datos;
  const sprites = datos.sprites || {};

  function clonarSpriteNpc(paletaBase, overrideColor) {
    const base = sprites.default_cuerpo || {
      paleta: { o: '#0f172a', h: '#6b4226', p: '#eab676', t: '#0f766e', c: '#38bdf8', g: '#eab308', z: '#334155' },
      matriz: []
    };
    const pal = {
      o: '#0f172a',
      h: overrideColor.pelo || '#4a3728',
      p: overrideColor.piel || '#eab676',
      t: overrideColor.tunica || '#1d4ed8',
      c: overrideColor.detalle || '#38bdf8',
      g: overrideColor.oro || '#facc15',
      z: overrideColor.botas || '#1e293b',
      ...paletaBase
    };
    return {
      paleta: pal,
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
    };
  }

  function esCharTransitable(ch) {
    return ch === '.' || ch === ',';
  }

  // Genera una grilla de 36x24 con 3 zonas claramente diferenciadas, caminos de conexión, agua con puente y cámara secreta noreste
  function construirGrilla36x24(variante) {
    const ancho = 36;
    const alto = 24;
    const grid = [];
    for (let y = 0; y < alto; y++) {
      const fila = [];
      for (let x = 0; x < ancho; x++) {
        if (x === 0 || x === ancho - 1 || y === 0 || y === alto - 1) {
          fila.push('#');
        } else if (x >= 12 && x <= 23) {
          // Zona central: más vegetación natural (pasto)
          fila.push(',');
        } else if (x >= 24) {
          // Zona este: santuario / acrópolis / tierra sagrada
          fila.push(y % 3 === 0 && x % 4 === 0 ? ',' : '.');
        } else {
          // Zona oeste: plaza / ribera / poblado
          fila.push(x <= 4 || y <= 4 || y >= 19 ? ',' : '.');
        }
      }
      grid.push(fila);
    }

    // Eje de calzada principal este-oeste (y = 11..12) y norte-sur en cada zona
    for (let x = 1; x < ancho - 1; x++) {
      grid[11][x] = '.';
      grid[12][x] = '.';
    }
    for (let y = 2; y < alto - 2; y++) {
      grid[y][6] = '.';
      grid[y][18] = '.';
      grid[y][30] = '.';
    }

    // Curso de agua en zona central (x=15..16) con puente firme en y=10..13 y vado en y=5..6
    const canalX = variante === 'islas' ? 14 : 15;
    for (let y = 2; y < alto - 2; y++) {
      if ((y >= 5 && y <= 6) || (y >= 10 && y <= 13) || (y >= 18 && y <= 19)) continue;
      grid[y][canalX] = '~';
      grid[y][canalX + 1] = '~';
    }

    // Muralla parcial del santuario este (x = 25) con abertura central en y = 11..12 y puerta sur opcional en y = 18
    for (let y = 2; y < 22; y++) {
      if ((y >= 10 && y <= 13) || y === 18 || y === 4) continue;
      grid[y][25] = '#';
    }

    // Recinto secreto en el noreste (x = 27..34, y = 1..6) cerrado por muro salvo (28, 6) = muro_secreto
    for (let x = 27; x < 35; x++) grid[6][x] = '#';
    for (let y = 1; y <= 6; y++) grid[y][27] = '#';
    for (let y = 2; y <= 5; y++) {
      for (let x = 28; x <= 34; x++) grid[y][x] = '.';
    }
    // Muro secreto transitable al descubrirlo
    grid[6][28] = '.';

    // Recinto sur-este (x = 27..34, y = 17..22) con acceso en x=27, y=19 (o puerta condicional)
    for (let x = 27; x < 35; x++) grid[17][x] = '#';
    for (let y = 17; y <= 22; y++) grid[y][27] = '#';
    for (let y = 18; y <= 22; y++) {
      for (let x = 28; x <= 34; x++) grid[y][x] = '.';
    }
    grid[19][27] = '.';

    // Estanque pequeño oeste/sur decorativo
    grid[18][9] = '~'; grid[18][10] = '~';
    grid[19][9] = '~'; grid[19][10] = '~';

    // Apertura hacia el borde indicado según conexión con el Hub o vecino
    return grid;
  }

  function construirGrillaSubzona(tipo) {
    // 18x14 uniforme y sin colisiones accidentales
    const tiles = tipo === 'cueva'
      ? [
          '##################',
          '#................#',
          '#..###......###..#',
          '#..#..........#..#',
          '#................#',
          '#......#..#......#',
          '#................#',
          '#..~~........~~..#',
          '#................#',
          '#....#......#....#',
          '#................#',
          '#................#',
          '#########.########',
          '##################'
        ]
      : [
          '##################',
          '#................#',
          '#..#..#....#..#..#',
          '#................#',
          '#....~~~~~~~~....#',
          '#....~......~....#',
          '#....~......~....#',
          '#................#',
          '#..#..........#..#',
          '#................#',
          '#..##......##....#',
          '#................#',
          '#########.########',
          '##################'
        ];
    return tiles;
  }

  function tileEsLibreYTransitable(mapa, x, y, ocupados) {
    if (!mapa || y <= 0 || y >= mapa.alto - 1 || x <= 0 || x >= mapa.ancho - 1) return false;
    const ch = mapa.tiles[y] && mapa.tiles[y][x];
    if (!esCharTransitable(ch)) return false;
    const key = x + ',' + y;
    return !ocupados.has(key);
  }

  function recolectarOcupadosMapa(mapa, extraSitios, extraNpcs) {
    const oc = new Set();
    const mark = (x, y) => oc.add(x + ',' + y);
    if (mapa.spawns) {
      Object.values(mapa.spawns).forEach((s) => s && mark(s.x, s.y));
    }
    (mapa.conexiones || []).forEach((c) => mark(c.x, c.y));
    (mapa.objetos || []).forEach((o) => mark(o.x, o.y));
    (extraSitios || []).filter((s) => s.mapa === mapa.id).forEach((s) => mark(s.posicion.x, s.posicion.y));
    (extraNpcs || []).filter((n) => n.mapa === mapa.id).forEach((n) => mark(n.posicion.x, n.posicion.y));
    return oc;
  }

  function poblarDecoracionesMapa(mapa, culturaKey, tiposPreferidos, extraSitios, extraNpcs) {
    const kit = (datos.DECORACION && datos.DECORACION[culturaKey]) || {};
    const claves = Object.keys(kit);
    if (claves.length === 0) return;

    const oc = recolectarOcupadosMapa(mapa, extraSitios, extraNpcs);
    // Reservar pasillos principales y spawns adyacentes
    if (mapa.spawns) {
      for (const s of Object.values(mapa.spawns)) {
        if (s) {
          oc.add(s.x + ',' + s.y);
          oc.add((s.x + 1) + ',' + s.y);
          oc.add((s.x - 1) + ',' + s.y);
          oc.add(s.x + ',' + (s.y + 1));
          oc.add(s.x + ',' + (s.y - 1));
        }
      }
    }

    const candidatos = [];
    for (let y = 2; y < mapa.alto - 2; y++) {
      for (let x = 2; x < mapa.ancho - 2; x++) {
        // Evitar la vía central x=6,18,30 o y=11,12 para dejar tránsito fluido
        if (y === 11 || y === 12 || x === 6 || x === 18 || x === 30) continue;
        // Evitar encerrar secretos
        if (x >= 27 && y <= 7) continue;
        if (!tileEsLibreYTransitable(mapa, x, y, oc)) continue;
        // Distanciamiento regular para no saturar un solo bloque
        if ((x * 7 + y * 13) % 11 === 0) {
          candidatos.push({ x, y });
        }
      }
    }

    const existentes = new Set((mapa.decoraciones || []).map((d) => d.x + ',' + d.y));
    const listaTipos = tiposPreferidos && tiposPreferidos.length > 0 ? tiposPreferidos : claves;
    let idx = 0;
    for (const pos of candidatos) {
      const k = pos.x + ',' + pos.y;
      if (existentes.has(k) || oc.has(k)) continue;
      const tipo = listaTipos[idx % listaTipos.length];
      idx++;
      mapa.decoraciones = mapa.decoraciones || [];
      mapa.decoraciones.push({ tipo: tipo, cultura: culturaKey, x: pos.x, y: pos.y });
      existentes.add(k);
    }
  }

  function buscarCoordenadaLibre(mapa, prefX, prefY, oc) {
    if (tileEsLibreYTransitable(mapa, prefX, prefY, oc)) return { x: prefX, y: prefY };
    for (let r = 1; r < 12; r++) {
      for (let dy = -r; dy <= r; dy++) {
        for (let dx = -r; dx <= r; dx++) {
          const nx = prefX + dx;
          const ny = prefY + dy;
          if (tileEsLibreYTransitable(mapa, nx, ny, oc)) return { x: nx, y: ny };
        }
      }
    }
    return { x: prefX, y: prefY };
  }

  function reemplazarOAgregarMapa(mapaObj) {
    const idx = datos.MAPAS.findIndex((m) => m.id === mapaObj.id);
    if (idx !== -1) datos.MAPAS[idx] = mapaObj;
    else datos.MAPAS.push(mapaObj);
  }

  function registrarSitio(sitioObj) {
    const idx = datos.SITIOS.findIndex((s) => s.id === sitioObj.id);
    if (idx !== -1) datos.SITIOS[idx] = sitioObj;
    else datos.SITIOS.push(sitioObj);
  }

  function registrarPuzzle(puzzleObj) {
    const idx = datos.PUZZLES.findIndex((p) => p.id === puzzleObj.id);
    if (idx !== -1) datos.PUZZLES[idx] = puzzleObj;
    else datos.PUZZLES.push(puzzleObj);
  }

  function registrarNpc(npcObj) {
    const idx = datos.NPCS.findIndex((n) => n.id === npcObj.id);
    if (idx !== -1) datos.NPCS[idx] = npcObj;
    else datos.NPCS.push(npcObj);
  }

  function asegurarPortalEnHub(portalCfg) {
    const hub = datos.MAPAS.find((m) => m.id === 'hub_encrucijada');
    if (!hub) return;
    hub.conexiones = hub.conexiones || [];
    if (!hub.conexiones.some((c) => c.destinoMapa === portalCfg.destinoMapa)) {
      hub.conexiones.push(portalCfg.conexion);
    }
    if (portalCfg.spawnName && portalCfg.spawnPos) {
      hub.spawns = hub.spawns || {};
      hub.spawns[portalCfg.spawnName] = portalCfg.spawnPos;
    }
  }

  function limpiarCartasDeMapa(mapaId, cartaIdsSet) {
    const m = datos.MAPAS.find((x) => x.id === mapaId);
    if (!m || !Array.isArray(m.objetos)) return;
    m.objetos = m.objetos.filter((o) => !(o.tipo === 'carta' && cartaIdsSet.has(o.cartaId)));
  }

  // Construye los 7 sitios + 1 puzzle (con recompensa de carta rara exclusiva) + NPCs + subzonas estándar para una cultura
  function construirCulturaEstandar(cfg) {
    const pref = cfg.prefijo; // ej. 'nordica', 'hindu'
    const mapaId = cfg.mapaId || 'mapa_' + pref;
    const cuevaId = 'subzona_cueva_' + pref;
    const camaraId = 'subzona_camara_' + pref;

    const grid = construirGrilla36x24(cfg.variante || 'rio');
    // Abrir borde hacia Hub según cfg.bordeHub ('sur'|'norte'|'este'|'oeste'|null)
    if (cfg.bordeHub === 'sur') grid[23][18] = '.';
    else if (cfg.bordeHub === 'norte') grid[0][18] = '.';
    else if (cfg.bordeHub === 'este') grid[11][35] = '.';
    else if (cfg.bordeHub === 'oeste') grid[11][0] = '.';

    const mapaPrincipal = {
      id: mapaId,
      nombre: cfg.nombre,
      cultura: cfg.cultura,
      ancho: 36,
      alto: 24,
      tema: cfg.tema,
      zonas: cfg.zonas,
      decoraciones: [...(cfg.decoracionesFijas || [])],
      spawns: {
        inicio: cfg.spawnInicio || { x: 4, y: 11 },
        desde_hub: cfg.spawnInicio || { x: 4, y: 11 },
        desde_cueva: { x: 17, y: 8 },
        desde_camara: { x: 31, y: 11 },
        desde_atajo_hub: { x: 4, y: 19 },
        ...(cfg.spawnsExtra || {})
      },
      tiles: grid.map((r) => r.join('')),
      conexiones: [...(cfg.conexiones || [])],
      objetos: [
        { id: 'sec_muro_' + pref, tipo: 'muro_secreto', x: 28, y: 6, nombre: cfg.nombreMuroSecreto || 'Muro Antiguo Sellado' },
        { id: 'zsec_' + pref, tipo: 'zona_secreta', x: 30, y: 3, nombre: cfg.nombreZonaSecreta || 'Sagrario Oculto' },
        ...(cfg.objetosExtra || [])
      ]
    };

    const subCueva = {
      id: cuevaId,
      nombre: cfg.nombreCueva,
      cultura: cfg.cultura,
      esSubzona: true,
      mapaPadre: mapaId,
      visionLimitada: true,
      radioLuzBase: 48,
      ancho: 18,
      alto: 14,
      tema: {
        ...cfg.tema,
        suelo: '#475569',
        pasto: '#334155',
        muro: '#1e293b',
        ambiente: 'polvo',
        colorAmbiente: '#cbd5e1'
      },
      decoraciones: [
        { tipo: 'antorcha', cultura: pref, x: 7, y: 10 },
        { tipo: 'antorcha', cultura: pref, x: 11, y: 10 },
        { tipo: 'brasero', cultura: pref, x: 4, y: 4 },
        { tipo: 'brasero', cultura: pref, x: 13, y: 4 }
      ],
      spawns: { inicio: { x: 9, y: 11 }, entrada: { x: 9, y: 11 } },
      tiles: construirGrillaSubzona('cueva'),
      conexiones: [
        { x: 9, y: 12, tipo: 'puerta', etiqueta: 'Salida: ' + cfg.nombre, destinoMapa: mapaId, destinoSpawn: 'desde_cueva' }
      ],
      objetos: [...(cfg.objetosCueva || [])]
    };

    const subCamara = {
      id: camaraId,
      nombre: cfg.nombreCamara,
      cultura: cfg.cultura,
      esSubzona: true,
      mapaPadre: mapaId,
      visionLimitada: true,
      radioLuzBase: 62,
      ancho: 18,
      alto: 14,
      tema: {
        ...cfg.tema,
        suelo: '#312e81',
        pasto: '#1e1b4b',
        muro: '#0f172a',
        ambiente: 'luciernagas',
        colorAmbiente: '#fde047'
      },
      decoraciones: [
        { tipo: 'brasero', cultura: pref, x: 5, y: 9 },
        { tipo: 'brasero', cultura: pref, x: 12, y: 9 }
      ],
      spawns: { inicio: { x: 9, y: 11 }, entrada: { x: 9, y: 11 } },
      tiles: construirGrillaSubzona('camara'),
      conexiones: [
        { x: 9, y: 12, tipo: 'puerta', etiqueta: 'Salida: ' + cfg.nombre, destinoMapa: mapaId, destinoSpawn: 'desde_camara' }
      ],
      objetos: [...(cfg.objetosCamara || [])]
    };

    reemplazarOAgregarMapa(mapaPrincipal);
    reemplazarOAgregarMapa(subCueva);
    reemplazarOAgregarMapa(subCamara);

    if (cfg.portalHub) asegurarPortalEnHub(cfg.portalHub);

    // 7+ Sitios obligatorios por cultura (2 vestigios, 2 runas, 1 cueva, 1 camara, 1 monumento + opcional cofre interior)
    const puzzleId = 'puzzle_' + pref;
    const sitios = [
      {
        id: 'sitio_' + pref + '_vestigio_1',
        mapa: mapaId,
        tipo: 'vestigio',
        posicion: { x: 4, y: 6 },
        nombre: cfg.sitiosTextos.vestigio1.nombre,
        aspecto: { color: '#b45309', borde: '#451a03', icono: '#fef08a' },
        interaccion: {
          etiqueta: 'Examinar ' + cfg.sitiosTextos.vestigio1.nombre + ' [E]',
          textoTitulo: cfg.sitiosTextos.vestigio1.nombre,
          textoDetalle: cfg.sitiosTextos.vestigio1.detalle
        },
        recompensa: {
          tesoro: { tipo: 'moneda', cantidad: 24 },
          lore: {
            id: 'lore_' + pref + '_1',
            titulo: cfg.sitiosTextos.vestigio1.nombre,
            texto: cfg.sitiosTextos.vestigio1.lore
          }
        }
      },
      {
        id: 'sitio_' + pref + '_vestigio_2',
        mapa: mapaId,
        tipo: 'vestigio',
        posicion: { x: 14, y: 15 },
        nombre: cfg.sitiosTextos.vestigio2.nombre,
        aspecto: { color: '#78716c', borde: '#1c1917', icono: '#fde68a' },
        interaccion: {
          etiqueta: 'Examinar ' + cfg.sitiosTextos.vestigio2.nombre + ' [E]',
          textoTitulo: cfg.sitiosTextos.vestigio2.nombre,
          textoDetalle: cfg.sitiosTextos.vestigio2.detalle
        },
        recompensa: {
          tesoro: { tipo: 'esencia', cantidad: 2 },
          lore: {
            id: 'lore_' + pref + '_2',
            titulo: cfg.sitiosTextos.vestigio2.nombre,
            texto: cfg.sitiosTextos.vestigio2.lore
          }
        }
      },
      {
        id: 'sitio_' + pref + '_runa_1',
        mapa: mapaId,
        tipo: 'runa',
        posicion: { x: 9, y: 8 },
        nombre: cfg.sitiosTextos.runa1.nombre,
        aspecto: { color: '#0284c7', borde: '#0f172a', icono: '#bae6fd' },
        interaccion: {
          etiqueta: 'Leer ' + cfg.sitiosTextos.runa1.nombre + ' [E]',
          inscripcion: {
            id: 'ins_' + pref + '_1',
            titulo: cfg.sitiosTextos.runa1.nombre,
            texto: cfg.sitiosTextos.runa1.texto
          },
          textoTitulo: cfg.sitiosTextos.runa1.nombre,
          textoDetalle: cfg.sitiosTextos.runa1.texto
        }
      },
      {
        id: 'sitio_' + pref + '_runa_2',
        mapa: mapaId,
        tipo: 'runa',
        posicion: { x: 21, y: 7 },
        nombre: cfg.sitiosTextos.runa2.nombre,
        aspecto: { color: '#0284c7', borde: '#0f172a', icono: '#fde047' },
        interaccion: {
          etiqueta: 'Leer ' + cfg.sitiosTextos.runa2.nombre + ' [E]',
          inscripcion: {
            id: 'ins_' + pref + '_2',
            titulo: cfg.sitiosTextos.runa2.nombre,
            texto: cfg.sitiosTextos.runa2.texto,
            revelaRasgos: cfg.revelaRasgos || []
          },
          textoTitulo: cfg.sitiosTextos.runa2.nombre,
          textoDetalle: cfg.sitiosTextos.runa2.texto
        }
      },
      {
        id: 'sitio_' + pref + '_cueva',
        mapa: mapaId,
        tipo: 'cueva',
        posicion: { x: 17, y: 7 },
        nombre: cfg.nombreCueva,
        destinoMapa: cuevaId,
        destinoSpawn: 'entrada',
        aspecto: { color: '#334155', borde: '#0f172a', icono: '#fb923c' },
        interaccion: {
          etiqueta: 'Entrar a ' + cfg.nombreCueva + ' [E]',
          textoTitulo: cfg.nombreCueva,
          textoDetalle: 'Pasaje oscuro hacia la gruta interior.'
        }
      },
      {
        id: 'sitio_' + pref + '_camara',
        mapa: mapaId,
        tipo: 'camara',
        posicion: { x: 31, y: 10 },
        nombre: cfg.nombreCamara,
        destinoMapa: camaraId,
        destinoSpawn: 'entrada',
        aspecto: { color: '#4338ca', borde: '#1e1b4b', icono: '#fde047' },
        interaccion: {
          etiqueta: 'Acceder a ' + cfg.nombreCamara + ' [E]',
          textoTitulo: cfg.nombreCamara,
          textoDetalle: 'Cámara interior resguardada.'
        }
      },
      {
        id: 'sitio_' + pref + '_monumento',
        mapa: mapaId,
        tipo: 'monumento',
        posicion: { x: 22, y: 14 },
        nombre: cfg.puzzle.nombre,
        puzzleId: puzzleId,
        aspecto: { color: '#eab308', borde: '#713f12', icono: '#fef9c3' },
        interaccion: {
          etiqueta: 'Examinar ' + cfg.puzzle.nombre + ' [E]',
          textoTitulo: cfg.puzzle.nombre,
          textoDetalle: cfg.puzzle.descripcion
        }
      },
      {
        id: 'sitio_' + pref + '_camara_altar',
        mapa: camaraId,
        tipo: 'vestigio',
        posicion: { x: 8, y: 3 },
        nombre: 'Cofre de la ' + cfg.nombreCamara,
        aspecto: { color: '#d97706', borde: '#78350f', icono: '#fef08a' },
        interaccion: {
          etiqueta: 'Abrir cofre interior [E]',
          textoTitulo: 'Tesoro de la cámara',
          textoDetalle: 'Un cofre ceremonial aguarda en silencio.'
        },
        recompensa: {
          tesoro: cfg.tesoroCamara || { tipo: 'moneda', cantidad: 35 }
        }
      }
    ];
    sitios.forEach(registrarSitio);

    const palOps = ['#38bdf8', '#facc15', '#4ade80', '#f97316'];
    const rawElems = Array.isArray(cfg.puzzle.elementos) ? cfg.puzzle.elementos : [];
    const elemsNorm = rawElems.map((el, idx) =>
      typeof el === 'string'
        ? { id: 'op_' + idx, nombre: el, etiqueta: el, simbolo: String(idx + 1), color: palOps[idx % palOps.length] }
        : el
    );
    const solNorm = (Array.isArray(cfg.puzzle.solucion) ? cfg.puzzle.solucion : [cfg.puzzle.solucion]).map((s) => {
      const idx = rawElems.indexOf(s);
      return idx !== -1 ? 'op_' + idx : s;
    });
    const tipoNorm = cfg.puzzle.tipo === 'secuencia' ? 'secuencia' : 'inscripcion';

    registrarPuzzle({
      id: puzzleId,
      tipo: tipoNorm,
      nombre: cfg.puzzle.nombre,
      descripcion: cfg.puzzle.descripcion,
      elementos: elemsNorm,
      solucion: solNorm,
      pistas: cfg.puzzle.pistas,
      inscripcionesRelacionadas: ['ins_' + pref + '_1', 'ins_' + pref + '_2'],
      recompensa: {
        cartaId: cfg.cartaPuzzleRaraId,
        tesoro: { tipo: 'esencia', cantidad: 2 },
        lore: {
          id: 'lore_' + pref + '_puzzle',
          titulo: cfg.puzzle.nombre,
          texto: cfg.puzzle.loreExito
        }
      }
    });

    // Registrar NPCs (3-4 locales + 1 estratega + mercader opcional)
    for (const npc of cfg.npcs) registrarNpc(npc);

    // Colocar las cartas comunes/raras asignadas a este mapa de forma 100% transitable y sin solapar
    const mapaActual = datos.MAPAS.find((m) => m.id === mapaId);
    const oc = recolectarOcupadosMapa(mapaActual, sitios, cfg.npcs);
    // Retirar del suelo la carta rara exclusiva de puzzle si estuviera en otro mapa
    const exclusivas = new Set([cfg.cartaPuzzleRaraId]);
    for (const m of datos.MAPAS) limpiarCartasDeMapa(m.id, exclusivas);

    if (cfg.limpiarDeHub) {
      const setLimpiar = new Set(cfg.cartasMapaPrincipal.concat(cfg.cartasCueva || [], cfg.cartasCamara || [], [cfg.cartaPuzzleRaraId]));
      limpiarCartasDeMapa('hub_encrucijada', setLimpiar);
      limpiarCartasDeMapa('subzona_cueva_encrucijada', setLimpiar);
    }

    const posPreferidas = [
      [3, 3], [8, 3], [3, 15], [9, 16], [13, 4], [19, 4], [13, 19], [20, 19],
      [27, 9], [33, 9], [33, 14], [7, 16], [21, 17],
      [5, 20], [11, 8], [16, 17], [22, 19], [26, 3]
    ];
    let pIdx = 0;
    for (const cartaId of cfg.cartasMapaPrincipal || []) {
      const esSecreta = pIdx === (cfg.indiceCartaSecreta || 0);
      const prefPos = esSecreta ? [31, 3] : posPreferidas[pIdx % posPreferidas.length];
      pIdx++;
      const pos = buscarCoordenadaLibre(mapaActual, prefPos[0], prefPos[1], oc);
      oc.add(pos.x + ',' + pos.y);
      mapaActual.objetos.push({ id: 'carta_' + cartaId, tipo: 'carta', x: pos.x, y: pos.y, cartaId: cartaId });
    }

    if (Array.isArray(cfg.cartasCueva) && cfg.cartasCueva.length > 0) {
      const ocC = recolectarOcupadosMapa(subCueva, [], []);
      cfg.cartasCueva.forEach((cId, i) => {
        const pos = buscarCoordenadaLibre(subCueva, i === 0 ? 4 : 13, 3, ocC);
        ocC.add(pos.x + ',' + pos.y);
        subCueva.objetos.push({ id: 'carta_' + cId, tipo: 'carta', x: pos.x, y: pos.y, cartaId: cId });
      });
    }

    if (Array.isArray(cfg.cartasCamara) && cfg.cartasCamara.length > 0) {
      const ocCam = recolectarOcupadosMapa(subCamara, sitios, []);
      cfg.cartasCamara.forEach((cId, i) => {
        const pos = buscarCoordenadaLibre(subCamara, i === 0 ? 3 : 14, 7, ocCam);
        ocCam.add(pos.x + ',' + pos.y);
        subCamara.objetos.push({ id: 'carta_' + cId, tipo: 'carta', x: pos.x, y: pos.y, cartaId: cId });
      });
    }

    poblarDecoracionesMapa(mapaActual, pref, cfg.decoracionesTipos, sitios, cfg.npcs);
  }

  datos._constructorMundo = {
    clonarSpriteNpc: clonarSpriteNpc,
    construirGrilla36x24: construirGrilla36x24,
    construirGrillaSubzona: construirGrillaSubzona,
    recolectarOcupadosMapa: recolectarOcupadosMapa,
    buscarCoordenadaLibre: buscarCoordenadaLibre,
    poblarDecoracionesMapa: poblarDecoracionesMapa,
    reemplazarOAgregarMapa: reemplazarOAgregarMapa,
    registrarSitio: registrarSitio,
    registrarPuzzle: registrarPuzzle,
    registrarNpc: registrarNpc,
    asegurarPortalEnHub: asegurarPortalEnHub,
    limpiarCartasDeMapa: limpiarCartasDeMapa,
    construirCulturaEstandar: construirCulturaEstandar
  };
})();

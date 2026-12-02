// === GENERADOR Y APLICADOR DE REPARTO DISPERSO CON SEMILLA ===
(function () {
  'use strict';
  const Juego = window.Juego;

  const TIPOS_ESPACIALES = new Set([
    'a_la_vista',
    'oculto',
    'excavacion',
    'cofre',
    'cueva_camara',
    'mirador'
  ]);

  let plantillasOriginales = null;
  let cacheGrafoBFS = null;
  let indiceActivo = {
    reparto: null,
    porMapa: new Map(),
    porNpc: new Map(),
    porSitio: new Map(),
    porPuzzle: new Map(),
    porId: new Map()
  };

  function obtenerGrafoBFS() {
    const datos = Juego.datos;
    const mapas = datos.MAPAS || [];
    if (cacheGrafoBFS && cacheGrafoBFS.totalMapas === mapas.length) {
      return cacheGrafoBFS;
    }
    const mapIdxById = new Map();
    const mapOffsets = new Int32Array(mapas.length);
    const mapAncho = new Int32Array(mapas.length);
    const mapAlto = new Int32Array(mapas.length);
    let totalNodos = 0;

    for (let i = 0; i < mapas.length; i++) {
      mapIdxById.set(mapas[i].id, i);
      mapOffsets[i] = totalNodos;
      mapAncho[i] = mapas[i].ancho;
      mapAlto[i] = mapas[i].alto;
      totalNodos += mapas[i].ancho * mapas[i].alto;
    }

    // Nodo flags: 1 = transitable/muro_secreto, 2 = puerta condicional
    const flags = new Uint8Array(totalNodos);
    const puertaEnNodo = new Map();
    const edgesEspeciales = new Map(); // nodeIdx -> array of target nodeIdx (conexiones, atajos)
    const jefesLista = []; // { nodeAdjList, jefeId }
    const sitiosLista = []; // { id, mapaIdx, nodeAdjList, destinoNodeIdx, condicion }

    const agregarEdge = (desde, hacia) => {
      if (desde < 0 || hacia < 0) return;
      if (!edgesEspeciales.has(desde)) edgesEspeciales.set(desde, []);
      edgesEspeciales.get(desde).push(hacia);
    };

    const coordANodo = (mIdx, x, y) => {
      const w = mapAncho[mIdx];
      const h = mapAlto[mIdx];
      if (x < 0 || y < 0 || x >= w || y >= h) return -1;
      return mapOffsets[mIdx] + y * w + x;
    };

    for (let mIdx = 0; mIdx < mapas.length; mIdx++) {
      const m = mapas[mIdx];
      const murosSet = new Set();
      for (const o of m.objetos || []) {
        if (o.tipo === 'muro_secreto') murosSet.add(o.x + ',' + o.y);
      }
      for (let y = 0; y < m.alto; y++) {
        for (let x = 0; x < m.ancho; x++) {
          if (esTileTransitableStatic(m, x, y) || murosSet.has(x + ',' + y)) {
            flags[coordANodo(mIdx, x, y)] = 1;
          }
        }
      }
      for (const o of m.objetos || []) {
        const nIdx = coordANodo(mIdx, o.x, o.y);
        if (nIdx < 0) continue;
        if (o.tipo === 'puerta_condicional') {
          flags[nIdx] = 3; // transitable pero condicionado
          puertaEnNodo.set(nIdx, o.condicion || null);
        } else if (o.tipo === 'atajo') {
          const dmIdx = mapIdxById.get(o.destinoMapa);
          if (dmIdx !== undefined) {
            const dm = mapas[dmIdx];
            const sp = dm.spawns && (dm.spawns[o.destinoSpawn] || dm.spawns.inicio);
            if (sp) agregarEdge(nIdx, coordANodo(dmIdx, sp.x, sp.y));
          }
        } else if (o.tipo === 'jefe') {
          const adj = [];
          for (const [dx, dy] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]]) {
            const aIdx = coordANodo(mIdx, o.x + dx, o.y + dy);
            if (aIdx >= 0) adj.push(aIdx);
          }
          jefesLista.push({ jefeId: o.jefeId, adj: adj });
        }
      }
      for (const con of m.conexiones || []) {
        const nIdx = coordANodo(mIdx, con.x, con.y);
        const dmIdx = mapIdxById.get(con.destinoMapa);
        if (nIdx >= 0 && dmIdx !== undefined) {
          const dm = mapas[dmIdx];
          const sp = dm.spawns && (dm.spawns[con.destinoSpawn] || dm.spawns.inicio);
          if (sp) agregarEdge(nIdx, coordANodo(dmIdx, sp.x, sp.y));
        }
      }
    }

    for (const s of datos.SITIOS || []) {
      const mIdx = mapIdxById.get(s.mapa);
      if (mIdx === undefined || !s.posicion) continue;
      const adj = [];
      for (const [dx, dy] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const aIdx = coordANodo(mIdx, s.posicion.x + dx, s.posicion.y + dy);
        if (aIdx >= 0) adj.push(aIdx);
      }
      let destinoIdx = -1;
      if (s.destinoMapa) {
        const dmIdx = mapIdxById.get(s.destinoMapa);
        if (dmIdx !== undefined) {
          const dm = mapas[dmIdx];
          const sp = dm.spawns && (dm.spawns[s.destinoSpawn] || dm.spawns.inicio);
          if (sp) destinoIdx = coordANodo(dmIdx, sp.x, sp.y);
        }
      }
      if (destinoIdx >= 0) {
        for (const aIdx of adj) {
          // Portal de sitio evaluado dinámicamente según condición del sitio
          if (!edgesEspeciales.has(aIdx)) edgesEspeciales.set(aIdx, []);
        }
      }
      sitiosLista.push({
        id: s.id,
        adj: adj,
        destinoIdx: destinoIdx,
        condicion: s.condicion || null
      });
    }

    cacheGrafoBFS = {
      totalMapas: mapas.length,
      totalNodos: totalNodos,
      mapIdxById: mapIdxById,
      mapOffsets: mapOffsets,
      mapAncho: mapAncho,
      mapAlto: mapAlto,
      flags: flags,
      puertaEnNodo: puertaEnNodo,
      edgesEspeciales: edgesEspeciales,
      jefesLista: jefesLista,
      sitiosLista: sitiosLista,
      coordANodo: coordANodo
    };
    return cacheGrafoBFS;
  }

  function clonar(obj) {
    return obj == null ? obj : JSON.parse(JSON.stringify(obj));
  }

  function obtenerCfgReparto() {
    return (Juego.config && Juego.config.REPARTO) || {};
  }

  function esTileTransitableStatic(mapa, x, y) {
    const cfg = Juego.config;
    if (!mapa || y < 0 || y >= mapa.alto || x < 0 || x >= mapa.ancho) return false;
    const fila = mapa.tiles[y];
    const ch = fila ? fila[x] : null;
    const t = ch in cfg.TILE_CHARS ? cfg.TILE_CHARS[ch] : null;
    return t !== null && cfg.TILE_INFO[t] && !cfg.TILE_INFO[t].solido;
  }

  function obtenerCartasRecompensaJefe() {
    return new Set((Juego.datos.JEFES || []).map((j) => j.recompensa).filter(Boolean));
  }

  function obtenerCartasLlavePuertas() {
    const llaves = new Set();
    for (const m of Juego.datos.MAPAS || []) {
      for (const o of m.objetos || []) {
        if (o.tipo === 'puerta_condicional' && o.condicion && o.condicion.tipo === 'carta' && o.condicion.id) {
          llaves.add(o.condicion.id);
        }
      }
    }
    return llaves;
  }

  function evaluarTokenSimple(carta, tok) {
    if (!carta || !tok) return true;
    if (Juego.duelo && typeof Juego.duelo.cartaCumpleToken === 'function') {
      return Juego.duelo.cartaCumpleToken(carta, tok);
    }
    return carta.rareza === tok || carta.cultura === tok || carta.id === tok;
  }

  function construirMapaNombresZonas(mapa) {
    const res = new Map();
    if (mapa && Array.isArray(mapa.zonas)) {
      for (const z of mapa.zonas) {
        res.set(z.id, z.nombre || z.id);
      }
    }
    res.set('plaza_central', 'Plaza Central');
    res.set('ala_oeste', 'Ala Oeste');
    res.set('ala_este', 'Ala Este');
    res.set('cueva', 'Interior de la Gruta');
    res.set('camara', 'Cámara Sagrada');
    res.set('general', mapa ? mapa.nombre : 'Zona');
    return res;
  }

  function crearInstanciaPuzzleSegura(slotId, rng) {
    if (!slotId) return null;
    if (Juego.puzles && typeof Juego.puzles.instanciar === 'function') {
      return Juego.puzles.instanciar(slotId, rng);
    }
    const base = (Juego.datos.PUZZLES || []).find((p) => p.id === slotId);
    return base ? clonar(base) : null;
  }

  function distanciaManhattan(a, b) {
    return Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
  }

  function intentarGenerarConSubsemilla(semillaIntento, opciones) {
    const S = Juego.semilla;
    const cfgRep = obtenerCfgReparto();
    const datos = Juego.datos;
    const mapById = new Map((datos.MAPAS || []).map((m) => [m.id, m]));
    const hallazgos = datos.HALLAZGOS || [];
    const recompensasJefe = obtenerCartasRecompensaJefe();
    const llavesPuertas = obtenerCartasLlavePuertas();

    const cartasRecogidasSet = new Set((opciones && opciones.cartasRecogidas) || []);
    const tesorosCobradosSet = new Set((opciones && opciones.tesorosCobrados) || []);

    const cartasPendientes = (datos.CARTAS || []).filter(
      (c) => !recompensasJefe.has(c.id) && !cartasRecogidasSet.has(c.id)
    );

    const usadosPuntoId = new Set();
    const coordsPorMapa = new Map();
    const conteoPorMapaZona = new Map();
    const foraneasPorMapa = new Map();
    const zonasPorMapa = new Map();
    const asignacionesCartas = [];
    const cartasAsignadasIds = new Set();

    const espaciadoMin = cfgRep.ESPACIADO_MIN_TILES || 3;
    const maxPorZona = cfgRep.MAX_CARTAS_POR_ZONA || 4;
    const maxPorSubzona = cfgRep.MAX_CARTAS_POR_SUBZONA || 2;
    const minZonasMain = cfgRep.MIN_ZONAS_CON_CARTAS_POR_MAPA || 3;
    const maxForaneasMapa = cfgRep.MAX_FORANEAS_POR_MAPA || 2;

    const llaveMapaZona = (mId, zId) => mId + '::' + zId;

    const respetaRestriccionesEspaciales = (punto, relajarEspaciado) => {
      const m = mapById.get(punto.mapa);
      if (!m) return false;
      const keyZ = llaveMapaZona(punto.mapa, punto.zona);
      const limiteZ = m.esSubzona ? maxPorSubzona : maxPorZona;
      const curZ = conteoPorMapaZona.get(keyZ) || 0;
      if (!relajarEspaciado && curZ >= limiteZ) return false;
      if (TIPOS_ESPACIALES.has(punto.tipo) && !relajarEspaciado) {
        const listaC = coordsPorMapa.get(punto.mapa) || [];
        for (let i = 0; i < listaC.length; i++) {
          if (distanciaManhattan(listaC[i], punto.posicion) < espaciadoMin) {
            return false;
          }
        }
      }
      return true;
    };

    const registrarAsignacionCarta = (carta, punto, extra) => {
      usadosPuntoId.add(punto.id);
      cartasAsignadasIds.add(carta.id);
      const keyZ = llaveMapaZona(punto.mapa, punto.zona);
      conteoPorMapaZona.set(keyZ, (conteoPorMapaZona.get(keyZ) || 0) + 1);
      if (!zonasPorMapa.has(punto.mapa)) zonasPorMapa.set(punto.mapa, new Set());
      zonasPorMapa.get(punto.mapa).add(punto.zona);
      if (TIPOS_ESPACIALES.has(punto.tipo)) {
        if (!coordsPorMapa.has(punto.mapa)) coordsPorMapa.set(punto.mapa, []);
        coordsPorMapa.get(punto.mapa).push({ x: punto.posicion.x, y: punto.posicion.y });
      }
      if (extra && extra.foranea) {
        foraneasPorMapa.set(punto.mapa, (foraneasPorMapa.get(punto.mapa) || 0) + 1);
      }
      const instanciaPuzzle =
        punto.tipo === 'tras_puzzle' && punto.puzzleSlotId
          ? crearInstanciaPuzzleSegura(
              punto.puzzleSlotId,
              S.rng('puzzle:' + punto.puzzleSlotId, semillaIntento)
            )
          : null;
      asignacionesCartas.push({
        hallazgoId: punto.id,
        cartaId: carta.id,
        mapa: punto.mapa,
        posicion: { x: punto.posicion.x, y: punto.posicion.y },
        zona: punto.zona,
        tipo: punto.tipo,
        profundidad: punto.profundidad,
        requisitos: clonar(punto.requisitos || []),
        puzzleSlotId: punto.puzzleSlotId || null,
        puzzleInstancia: instanciaPuzzle ? { id: instanciaPuzzle.id, slotId: instanciaPuzzle.slotId } : null,
        sitioId: punto.sitioId || null,
        npcId: punto.npcId || null,
        culturaCarta: carta.cultura,
        culturaMapa: (mapById.get(punto.mapa) && mapById.get(punto.mapa).cultura) || null,
        foranea: Boolean(extra && extra.foranea),
        origenViaje: extra && extra.foranea ? carta.cultura : null
      });
    };

    const elegirPuntoPonderado = (rng, candidatos, carta) => {
      const pesosRareza = (cfgRep.PESOS_TIPO_POR_RAREZA && cfgRep.PESOS_TIPO_POR_RAREZA[carta.rareza]) || {};
      const rangoProf = (cfgRep.PROFUNDIDAD_POR_RAREZA && cfgRep.PROFUNDIDAD_POR_RAREZA[carta.rareza]) || [1, 3];
      const opcionesPeso = [];
      for (const p of candidatos) {
        const m = mapById.get(p.mapa);
        let peso = Number(pesosRareza[p.tipo] != null ? pesosRareza[p.tipo] : 5);
        if (peso <= 0) peso = 1;
        // Progresión por profundidad según rareza
        if (p.profundidad >= rangoProf[0] && p.profundidad <= rangoProf[1]) {
          peso *= 3.0;
        } else {
          peso *= 0.45;
        }
        // Priorizar zonas vacías del mapa principal para garantizar cobertura >= MIN_ZONAS
        const zSet = zonasPorMapa.get(p.mapa);
        if (m && !m.esSubzona && m.cultura && (!zSet || !zSet.has(p.zona))) {
          peso *= zSet && zSet.size < minZonasMain ? 8.0 : 2.5;
        }
        // Balancear carga entre zonas para evitar concentraciones
        const carga = conteoPorMapaZona.get(llaveMapaZona(p.mapa, p.zona)) || 0;
        peso *= 1 / (1 + carga * 0.7);
        opcionesPeso.push({ peso: peso, valor: p });
      }
      return S.ponderado(rng, opcionesPeso);
    };

    // --- 1. Arranque suave en Hub central ---
    const rngHub = S.rng('arranque_hub', semillaIntento);
    const metaHub = (cfgRep.ARRANQUE_SUAVE && cfgRep.ARRANQUE_SUAVE.cartasEnHub) || 2;
    const puntosHub = hallazgos.filter(
      (p) =>
        p.mapa === Juego.config.MAPA_INICIAL &&
        p.tipo === 'a_la_vista' &&
        p.profundidad === 1 &&
        (!p.requisitos || p.requisitos.length === 0)
    );
    const candidatasHub = S.barajar(
      rngHub,
      cartasPendientes.filter(
        (c) =>
          c.rareza === 'comun' &&
          !llavesPuertas.has(c.id) &&
          // Dejar siempre comunes disponibles para el primer mapa de su cultura
          cartasPendientes.filter((o) => o.cultura === c.cultura && o.rareza === 'comun').length >= 2
      )
    );
    let puestasHub = 0;
    for (const c of candidatasHub) {
      if (puestasHub >= metaHub) break;
      const disp = puntosHub.filter((p) => !usadosPuntoId.has(p.id) && respetaRestriccionesEspaciales(p, false));
      const pto = S.elegir(rngHub, disp);
      if (pto) {
        registrarAsignacionCarta(c, pto, { foranea: false });
        puestasHub++;
      }
    }

    // --- 2. Cartas foráneas (~15% de no épicas en otras culturas vía viajero/mercader/cofre) ---
    const rngFor = S.rng('foraneas', semillaIntento);
    const pctForaneo = cfgRep.PORCENTAJE_FORANEO != null ? cfgRep.PORCENTAJE_FORANEO : 0.15;
    const noEpicasDisponibles = cartasPendientes.filter(
      (c) => c.rareza !== 'epica' && !cartasAsignadasIds.has(c.id) && !llavesPuertas.has(c.id)
    );
    const metaForaneas = Math.round(noEpicasDisponibles.length * pctForaneo);
    // No vaciar culturas pequeñas (ej. Coreana debe mantener al menos 4 cartas locales en su mapa/subzonas)
    const conteoLocalCultura = new Map();
    for (const c of cartasPendientes) {
      if (!cartasAsignadasIds.has(c.id)) {
        conteoLocalCultura.set(c.cultura, (conteoLocalCultura.get(c.cultura) || 0) + 1);
      }
    }
    const barajaForaneas = S.barajar(rngFor, noEpicasDisponibles);
    const puntosForaneos = hallazgos.filter((p) => {
      const m = mapById.get(p.mapa);
      if (!m || !m.cultura) return false;
      if (p.tipo === 'viajero' || p.tipo === 'cofre') return true;
      if (p.tipo === 'obsequio_npc' && p.npcId) {
        const npc = (datos.NPCS || []).find((n) => n.id === p.npcId);
        const rol = npc ? npc.tipo || npc.rol : '';
        return rol === 'mercader' || rol === 'viajero';
      }
      return false;
    });

    let puestasFor = 0;
    for (const c of barajaForaneas) {
      if (puestasFor >= metaForaneas) break;
      const restantesCult = conteoLocalCultura.get(c.cultura) || 0;
      if (restantesCult <= 5) continue; // Conservar cartas suficientes para la cultura de origen

      const disp = puntosForaneos.filter((p) => {
        if (usadosPuntoId.has(p.id)) return false;
        const m = mapById.get(p.mapa);
        if (!m || !m.cultura || m.cultura === c.cultura) return false;
        if ((foraneasPorMapa.get(p.mapa) || 0) >= maxForaneasMapa) return false;
        return respetaRestriccionesEspaciales(p, false);
      });
      if (disp.length === 0) continue;
      // Priorizar NPC viajero sobre cofre
      const soloViajeros = disp.filter((p) => p.tipo === 'viajero');
      const elegido = S.elegir(rngFor, soloViajeros.length > 0 ? soloViajeros : disp);
      if (elegido) {
        registrarAsignacionCarta(c, elegido, { foranea: true });
        conteoLocalCultura.set(c.cultura, restantesCult - 1);
        puestasFor++;
      }
    }

    // --- 3. Distribución por cultura usando subsemilla independiente por cultura ---
    const culturasLista = Array.from(new Set(cartasPendientes.map((c) => c.cultura)));
    for (const cultura of culturasLista) {
      const rngC = S.rng('reparto:' + cultura, semillaIntento);
      const pendientesC = cartasPendientes.filter(
        (c) => c.cultura === cultura && !cartasAsignadasIds.has(c.id)
      );
      if (pendientesC.length === 0) continue;

      const mapasCultura = (datos.MAPAS || []).filter((m) => m.cultura === cultura);
      const primerMapa = mapasCultura.find((m) => !m.esSubzona) || mapasCultura[0];
      const mapasIdsC = new Set(mapasCultura.map((m) => m.id));
      const puntosC = hallazgos.filter((p) => mapasIdsC.has(p.mapa));

      // 3a. Garantizar carta fácil de arranque en el primer mapa de la cultura
      const metaFacilCult =
        (cfgRep.ARRANQUE_SUAVE && cfgRep.ARRANQUE_SUAVE.cartasFacilesPrimerMapaCultura) || 1;
      if (primerMapa && metaFacilCult > 0) {
        const candidatasFaciles = pendientesC.filter((c) => c.rareza === 'comun');
        const poolStarter = S.barajar(
          rngC,
          candidatasFaciles.length > 0
            ? candidatasFaciles
            : pendientesC.filter((c) => c.rareza === 'rara')
        );
        const puntosFaciles = puntosC.filter(
          (p) =>
            p.mapa === primerMapa.id &&
            p.tipo === 'a_la_vista' &&
            p.profundidad === 1 &&
            (!p.requisitos || p.requisitos.length === 0)
        );
        let puestasFacil = 0;
        for (const c of poolStarter) {
          if (puestasFacil >= metaFacilCult) break;
          const disp = puntosFaciles.filter((p) => !usadosPuntoId.has(p.id) && respetaRestriccionesEspaciales(p, false));
          const elegido = S.elegir(rngC, disp);
          if (elegido) {
            registrarAsignacionCarta(c, elegido, { foranea: false });
            puestasFacil++;
          }
        }
      }

      // 3b. Cartas llave de puertas condicionales en puntos abiertos (requisitos: [])
      const cartasLlaveC = pendientesC.filter((c) => llavesPuertas.has(c.id) && !cartasAsignadasIds.has(c.id));
      for (const c of cartasLlaveC) {
        const disp = puntosC.filter(
          (p) =>
            !usadosPuntoId.has(p.id) &&
            (!p.requisitos || p.requisitos.length === 0) &&
            p.tipo !== 'tras_puzzle' &&
            respetaRestriccionesEspaciales(p, false)
        );
        const elegido = disp.length > 0 ? elegirPuntoPonderado(rngC, disp, c) : null;
        if (elegido) {
          registrarAsignacionCarta(c, elegido, { foranea: false });
        }
      }

      // 3c. Garantizar al menos 1 carta rara en los slots tras_puzzle de la cultura
      const slotsPuzzle = puntosC.filter((p) => p.tipo === 'tras_puzzle' && !usadosPuntoId.has(p.id));
      for (const spPunto of slotsPuzzle) {
        const candidatasPuzzle = S.barajar(
          rngC,
          pendientesC.filter(
            (c) =>
              !cartasAsignadasIds.has(c.id) &&
              !llavesPuertas.has(c.id) &&
              c.rareza === 'rara'
          )
        );
        const fallbackPuzzle = S.barajar(
          rngC,
          pendientesC.filter((c) => !cartasAsignadasIds.has(c.id) && !llavesPuertas.has(c.id))
        );
        const elegida = candidatasPuzzle[0] || fallbackPuzzle[0];
        if (elegida && respetaRestriccionesEspaciales(spPunto, false)) {
          registrarAsignacionCarta(elegida, spPunto, { foranea: false });
        }
      }

      // 3d. Ordenar el resto (comunes primero para asegurar cobertura y profundidad temprana, luego raras/epicas)
      const restantesC = S.barajar(
        rngC,
        pendientesC.filter((c) => !cartasAsignadasIds.has(c.id))
      ).sort((a, b) => {
        const ord = { comun: 0, rara: 1, epica: 2 };
        return (ord[a.rareza] || 1) - (ord[b.rareza] || 1);
      });

      for (const c of restantesC) {
        // Primero intentar respetar todas las reglas y cubrir zonas faltantes del mapa principal
        let disp = puntosC.filter(
          (p) =>
            !usadosPuntoId.has(p.id) &&
            (!llavesPuertas.has(c.id) || !p.requisitos || p.requisitos.length === 0) &&
            respetaRestriccionesEspaciales(p, false)
        );
        if (disp.length === 0) {
          // Relajar solo si alguna cultura queda sin espacio estricto (permitir puntos extra)
          disp = puntosC.filter(
            (p) => !usadosPuntoId.has(p.id) && respetaRestriccionesEspaciales(p, true)
          );
        }
        const elegido = disp.length > 0 ? elegirPuntoPonderado(rngC, disp, c) : null;
        if (elegido) {
          registrarAsignacionCarta(c, elegido, { foranea: false });
        }
      }
    }

    // --- 4. Tesoros ({ tipo: 'moneda'|'esencia'|'reliquia', id?, cantidad }) en puntos sobrantes ---
    const asignacionesTesoros = [];
    const reliquiasUsadas = new Set();
    const catalogoRel = (datos.RELIQUIAS || []).map((r) => r.id);
    const maxTesMapa = cfgRep.MAX_TESOROS_POR_MAPA || 3;

    for (const mapa of datos.MAPAS || []) {
      const rngT = S.rng('tesoros:' + mapa.id, semillaIntento);
      const candidatosTes = hallazgos.filter(
        (p) =>
          p.mapa === mapa.id &&
          !usadosPuntoId.has(p.id) &&
          !tesorosCobradosSet.has('hall_' + p.id) &&
          (p.tipo === 'cofre' || p.tipo === 'excavacion' || p.tipo === 'oculto' || p.tipo === 'cueva_camara' || p.tipo === 'mirador')
      );
      const barajados = S.barajar(rngT, candidatosTes);
      let puestosTes = 0;
      for (const pto of barajados) {
        if (puestosTes >= maxTesMapa) break;
        if (TIPOS_ESPACIALES.has(pto.tipo)) {
          const listaC = coordsPorMapa.get(mapa.id) || [];
          let cerca = false;
          for (let i = 0; i < listaC.length; i++) {
            if (distanciaManhattan(listaC[i], pto.posicion) < 2) {
              cerca = true;
              break;
            }
          }
          if (cerca) continue;
        }
        let recompensaTesoro;
        const roll = S.ponderado(rngT, [
          { peso: 55, valor: 'moneda' },
          { peso: 32, valor: 'esencia' },
          { peso: 13, valor: 'reliquia' }
        ]);
        const relDisp = catalogoRel.filter((id) => !reliquiasUsadas.has(id));
        if (roll === 'reliquia' && relDisp.length > 0 && pto.profundidad >= 2) {
          const rId = S.elegir(rngT, relDisp);
          reliquiasUsadas.add(rId);
          recompensaTesoro = { tipo: 'reliquia', id: rId, cantidad: 1 };
        } else if (roll === 'esencia') {
          recompensaTesoro = { tipo: 'esencia', cantidad: S.entero(rngT, 1, pto.profundidad >= 3 ? 3 : 2) };
        } else {
          const baseM = pto.profundidad >= 3 ? 25 : pto.profundidad === 2 ? 16 : 10;
          recompensaTesoro = { tipo: 'moneda', cantidad: baseM + S.entero(rngT, 0, 10) };
        }
        usadosPuntoId.add(pto.id);
        if (!coordsPorMapa.has(mapa.id)) coordsPorMapa.set(mapa.id, []);
        coordsPorMapa.get(mapa.id).push({ x: pto.posicion.x, y: pto.posicion.y });
        asignacionesTesoros.push({
          hallazgoId: pto.id,
          mapa: pto.mapa,
          posicion: { x: pto.posicion.x, y: pto.posicion.y },
          zona: pto.zona,
          tipo: pto.tipo,
          profundidad: pto.profundidad,
          recompensa: recompensaTesoro
        });
        puestosTes++;
      }
    }

    return {
      versionDatos: cfgRep.VERSION_DATOS || 1,
      semilla: opciones && opciones.semillaPublica ? opciones.semillaPublica : semillaIntento,
      asignacionesCartas: asignacionesCartas,
      asignacionesTesoros: asignacionesTesoros,
      cartasRecogidasPreservadas: Array.from(cartasRecogidasSet),
      usoReserva: false
    };
  }

  /**
   * Simulación progresiva de punto fijo sobre todo el reparto:
   * comprueba cartas únicas, 0 recompensas de jefe, casillas transitables,
   * espaciado, topes por zona, >=3 zonas en mapas principales y 100% alcanzabilidad.
   */
  function validarReparto(reparto, opciones) {
    const cfgRep = obtenerCfgReparto();
    const datos = Juego.datos;
    const cfg = Juego.config;
    const errores = [];

    if (!reparto || !Array.isArray(reparto.asignacionesCartas)) {
      return { valido: false, errores: ['Reparto nulo o sin asignacionesCartas.'], alcanzables: 0 };
    }

    const recompensasJefe = obtenerCartasRecompensaJefe();
    const cartasRecogidasSet = new Set((opciones && opciones.cartasRecogidas) || reparto.cartasRecogidasPreservadas || []);
    const esperadas = (datos.CARTAS || []).filter(
      (c) => !recompensasJefe.has(c.id) && !cartasRecogidasSet.has(c.id)
    );
    const esperadasIds = new Set(esperadas.map((c) => c.id));

    const vistas = new Set();
    const mapById = new Map((datos.MAPAS || []).map((m) => [m.id, m]));
    const espaciadoMin = cfgRep.ESPACIADO_MIN_TILES || 3;
    const maxZona = cfgRep.MAX_CARTAS_POR_ZONA || 4;
    const maxSub = cfgRep.MAX_CARTAS_POR_SUBZONA || 2;
    const minZonasMain = cfgRep.MIN_ZONAS_CON_CARTAS_POR_MAPA || 3;

    const coordsMapa = new Map();
    const zonaCount = new Map();
    const zonasPorMapa = new Map();

    for (const a of reparto.asignacionesCartas) {
      if (recompensasJefe.has(a.cartaId)) {
        errores.push('Carta de recompensa de jefe colocada: ' + a.cartaId);
      }
      if (!esperadasIds.has(a.cartaId)) {
        errores.push('Carta inesperada en reparto: ' + a.cartaId);
      }
      if (vistas.has(a.cartaId)) {
        errores.push('Carta duplicada en reparto: ' + a.cartaId);
      }
      vistas.add(a.cartaId);

      const m = mapById.get(a.mapa);
      if (!m || !a.posicion) {
        errores.push('Mapa o posición inválida para ' + a.cartaId);
        continue;
      }
      // Para tras_puzzle / obsequio_npc / viajero el jugador interactúa desde tile adyacente transitable
      if (TIPOS_ESPACIALES.has(a.tipo)) {
        if (!esTileTransitableStatic(m, a.posicion.x, a.posicion.y)) {
          errores.push('Punto espacial no transitable: ' + a.hallazgoId + ' en ' + a.mapa);
        }
        const lista = coordsMapa.get(a.mapa) || [];
        for (let i = 0; i < lista.length; i++) {
          if (distanciaManhattan(lista[i], a.posicion) < espaciadoMin) {
            errores.push(
              'Espaciado < ' + espaciadoMin + ' en ' + a.mapa + ' (' + a.cartaId + ')'
            );
            break;
          }
        }
        lista.push(a.posicion);
        coordsMapa.set(a.mapa, lista);
      }

      const zk = a.mapa + '::' + a.zona;
      const nc = (zonaCount.get(zk) || 0) + 1;
      zonaCount.set(zk, nc);
      const lim = m.esSubzona ? maxSub : maxZona;
      if (nc > lim) {
        errores.push('Tope por zona superado en ' + zk + ' (' + nc + ' > ' + lim + ')');
      }
      if (!zonasPorMapa.has(a.mapa)) zonasPorMapa.set(a.mapa, new Set());
      zonasPorMapa.get(a.mapa).add(a.zona);
    }

    for (const c of esperadas) {
      if (!vistas.has(c.id)) {
        errores.push('Falta carta en reparto: ' + c.id);
      }
    }

    // Verificar mínimo de zonas distintas en cada mapa cultural principal (solo en reparto completo)
    if (cartasRecogidasSet.size === 0) {
      for (const m of datos.MAPAS || []) {
        if (!m.esSubzona && m.cultura && Array.isArray(m.zonas) && m.zonas.length >= minZonasMain) {
          const zSet = zonasPorMapa.get(m.id);
          const count = zSet ? zSet.size : 0;
          if (count < minZonasMain) {
            errores.push(m.id + ' solo cubre ' + count + ' zonas (< ' + minZonasMain + ')');
          }
        }
      }
    }

    // Simulación progresiva de punto fijo O(V) sobre grafo entero plano
    const g = obtenerGrafoBFS();
    const cartasPorId = new Map((datos.CARTAS || []).map((c) => [c.id, c]));
    const puzzlesPorId = new Map((datos.PUZZLES || []).map((p) => [p.id, p]));

    const nodosAsignaciones = reparto.asignacionesCartas.map((a) => {
      const mIdx = g.mapIdxById.get(a.mapa);
      const nodosReq = [];
      if (mIdx !== undefined && a.posicion) {
        const esAdj =
          a.tipo === 'tras_puzzle' ||
          a.tipo === 'obsequio_npc' ||
          a.tipo === 'viajero' ||
          a.tipo === 'cofre' ||
          a.tipo === 'excavacion';
        const dirs = esAdj ? [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]] : [[0, 0]];
        for (const [dx, dy] of dirs) {
          const nIdx = g.coordANodo(mIdx, a.posicion.x + dx, a.posicion.y + dy);
          if (nIdx >= 0) nodosReq.push(nIdx);
        }
      }
      return { asig: a, nodosReq: nodosReq };
    });

    const obtenidas = new Set(cartasRecogidasSet);
    const bossesDone = new Set();
    const puzzlesDone = new Set((opciones && opciones.puzzlesResueltos) || []);
    const sitiosDone = new Set();
    const visited = new Uint8Array(g.totalNodos);
    const queue = new Int32Array(g.totalNodos);

    const mIni = mapById.get(cfg.MAPA_INICIAL);
    const mIniIdx = g.mapIdxById.get(cfg.MAPA_INICIAL);
    const startPos =
      mIni && mIni.spawns && mIni.spawns.inicio ? mIni.spawns.inicio : cfg.POSICION_INICIAL;
    const startNode = mIniIdx !== undefined ? g.coordANodo(mIniIdx, startPos.x, startPos.y) : -1;

    const cumpleCond = (cond) => {
      if (!cond) return true;
      if (cond.tipo === 'carta') return obtenidas.has(cond.id);
      if (cond.tipo === 'jefe') return bossesDone.has(cond.id);
      if (cond.tipo === 'puzzle') return puzzlesDone.has(cond.id);
      if (cond.tipo === 'sitio') return sitiosDone.has(cond.id);
      return true;
    };

    // Mapa inverso nodo -> mapaIdx para saltos rápidos de vecinos cardinales sin división
    const nodeToMap = new Int16Array(g.totalNodos);
    for (let mIdx = 0; mIdx < g.totalMapas; mIdx++) {
      const ini = g.mapOffsets[mIdx];
      const fin = ini + g.mapAncho[mIdx] * g.mapAlto[mIdx];
      for (let k = ini; k < fin; k++) nodeToMap[k] = mIdx;
    }

    let progreso = true;
    let rondas = 0;
    while (progreso && rondas < 40) {
      rondas++;
      progreso = false;
      visited.fill(0);
      let qHead = 0;
      let qTail = 0;

      const pushNode = (nIdx) => {
        if (nIdx < 0 || visited[nIdx]) return;
        const f = g.flags[nIdx];
        if (f === 0) return;
        if (f === 3) {
          const cond = g.puertaEnNodo.get(nIdx);
          if (!cumpleCond(cond)) return;
        }
        visited[nIdx] = 1;
        queue[qTail++] = nIdx;
      };

      pushNode(startNode);
      while (qHead < qTail) {
        const cur = queue[qHead++];
        const mIdx = nodeToMap[cur];
        const w = g.mapAncho[mIdx];
        const h = g.mapAlto[mIdx];
        const local = cur - g.mapOffsets[mIdx];
        const lx = local % w;
        const ly = (local / w) | 0;
        if (lx + 1 < w) pushNode(cur + 1);
        if (lx > 0) pushNode(cur - 1);
        if (ly + 1 < h) pushNode(cur + w);
        if (ly > 0) pushNode(cur - w);

        const esp = g.edgesEspeciales.get(cur);
        if (esp) {
          for (let i = 0; i < esp.length; i++) pushNode(esp[i]);
        }
      }

      // Evaluar sitios (y sus entradas destino a cuevas/cámaras)
      for (let i = 0; i < g.sitiosLista.length; i++) {
        const s = g.sitiosLista[i];
        if (!cumpleCond(s.condicion)) continue;
        let adj = false;
        for (let k = 0; k < s.adj.length; k++) {
          if (visited[s.adj[k]]) {
            adj = true;
            break;
          }
        }
        if (!adj) continue;
        if (!sitiosDone.has(s.id)) {
          sitiosDone.add(s.id);
          progreso = true;
        }
        if (s.destinoIdx >= 0 && !visited[s.destinoIdx]) {
          // Propagar dentro de la misma ronda reanudando BFS desde la entrada de la subzona
          pushNode(s.destinoIdx);
          while (qHead < qTail) {
            const cur = queue[qHead++];
            const mIdx = nodeToMap[cur];
            const w = g.mapAncho[mIdx];
            const h = g.mapAlto[mIdx];
            const local = cur - g.mapOffsets[mIdx];
            const lx = local % w;
            const ly = (local / w) | 0;
            if (lx + 1 < w) pushNode(cur + 1);
            if (lx > 0) pushNode(cur - 1);
            if (ly + 1 < h) pushNode(cur + w);
            if (ly > 0) pushNode(cur - w);
            const esp = g.edgesEspeciales.get(cur);
            if (esp) {
              for (let j = 0; j < esp.length; j++) pushNode(esp[j]);
            }
          }
        }
      }

      // Evaluar qué asignaciones del reparto son alcanzables en este estado
      for (let i = 0; i < nodosAsignaciones.length; i++) {
        const item = nodosAsignaciones[i];
        const a = item.asig;
        if (obtenidas.has(a.cartaId)) continue;
        let alcanzado = false;
        for (let k = 0; k < item.nodosReq.length; k++) {
          if (visited[item.nodosReq[k]]) {
            alcanzado = true;
            break;
          }
        }
        if (!alcanzado) continue;

        if (a.tipo === 'tras_puzzle' && a.puzzleSlotId) {
          const pz = puzzlesPorId.get(a.puzzleSlotId);
          if (pz && pz.tipo === 'ofrenda') {
            const req = Array.isArray(pz.solucion) ? pz.solucion : [pz.solucion];
            const tieneOfrenda = Array.from(obtenidas).some((cId) => {
              const card = cartasPorId.get(cId);
              return card && req.some((tok) => evaluarTokenSimple(card, tok));
            });
            if (!tieneOfrenda) continue;
          }
          puzzlesDone.add(a.puzzleSlotId);
        }

        obtenidas.add(a.cartaId);
        progreso = true;
      }

      // Jefes alcanzables cuando ya hay >= 3 cartas obtenibles
      if (obtenidas.size >= 3) {
        for (let i = 0; i < g.jefesLista.length; i++) {
          const jObj = g.jefesLista[i];
          if (bossesDone.has(jObj.jefeId)) continue;
          for (let k = 0; k < jObj.adj.length; k++) {
            if (visited[jObj.adj[k]]) {
              bossesDone.add(jObj.jefeId);
              progreso = true;
              break;
            }
          }
        }
      }
    }

    for (const c of esperadas) {
      if (!obtenidas.has(c.id)) {
        errores.push('Carta inalcanzable en simulación progresiva: ' + c.id);
      }
    }

    return {
      valido: errores.length === 0,
      errores: errores,
      alcanzables: obtenidas.size
    };
  }

  function generarRepartoReserva(semilla, opciones, erroresPrevios) {
    const cfgRep = obtenerCfgReparto();
    const datos = Juego.datos;
    const recompensasJefe = obtenerCartasRecompensaJefe();
    const cartasRecogidasSet = new Set((opciones && opciones.cartasRecogidas) || []);
    const pendientes = (datos.CARTAS || []).filter(
      (c) => !recompensasJefe.has(c.id) && !cartasRecogidasSet.has(c.id)
    );
    const hallazgosAbiertos = (datos.HALLAZGOS || []).filter(
      (p) => (!p.requisitos || p.requisitos.length === 0) && p.tipo !== 'tras_puzzle'
    );
    const asignacionesCartas = [];
    const usados = new Set();
    let idx = 0;

    for (const c of pendientes) {
      let candidato = hallazgosAbiertos.find(
        (p) => !usados.has(p.id) && p.cultura === c.cultura
      );
      if (!candidato) {
        candidato = hallazgosAbiertos.find((p) => !usados.has(p.id));
      }
      if (!candidato) {
        candidato = (datos.HALLAZGOS || [])[idx % (datos.HALLAZGOS || []).length];
      }
      idx++;
      if (!candidato) continue;
      usados.add(candidato.id);
      asignacionesCartas.push({
        hallazgoId: candidato.id,
        cartaId: c.id,
        mapa: candidato.mapa,
        posicion: { x: candidato.posicion.x, y: candidato.posicion.y },
        zona: candidato.zona,
        tipo: candidato.tipo,
        profundidad: candidato.profundidad,
        requisitos: [],
        puzzleSlotId: null,
        sitioId: candidato.sitioId || null,
        npcId: candidato.npcId || null,
        culturaCarta: c.cultura,
        culturaMapa: candidato.cultura || null,
        foranea: Boolean(candidato.cultura && candidato.cultura !== c.cultura),
        origenViaje: candidato.cultura && candidato.cultura !== c.cultura ? c.cultura : null
      });
    }

    return {
      versionDatos: cfgRep.VERSION_DATOS || 1,
      semilla: semilla,
      asignacionesCartas: asignacionesCartas,
      asignacionesTesoros: [],
      cartasRecogidasPreservadas: Array.from(cartasRecogidasSet),
      usoReserva: true,
      erroresValidacion: erroresPrevios || []
    };
  }

  function generarReparto(semilla, opciones) {
    const cfgRep = obtenerCfgReparto();
    const S = Juego.semilla;
    const semillaLimpia = S ? S.normalizar(String(semilla || '')) || S.actual() : String(semilla || 'MITO-DEFAULT');
    const maxReintentos = cfgRep.MAX_REINTENTOS || 50;

    let ultimoReparto = null;
    let ultimaValidacion = { valido: false, errores: [] };

    for (let intento = 0; intento < maxReintentos; intento++) {
      const subSemilla = intento === 0 ? semillaLimpia : semillaLimpia + ':r' + intento;
      const candidato = intentarGenerarConSubsemilla(subSemilla, {
        ...(opciones || {}),
        semillaPublica: semillaLimpia
      });
      const val = validarReparto(candidato, opciones);
      if (val.valido) {
        candidato.reintentos = intento;
        candidato.usoReserva = false;
        return candidato;
      }
      ultimoReparto = candidato;
      ultimaValidacion = val;
    }

    if (typeof console !== 'undefined' && console.error) {
      console.error(
        'Error verificando reparto tras ' + maxReintentos + ' intentos para semilla ' + semillaLimpia + ':',
        ultimaValidacion.errores
      );
    }
    return generarRepartoReserva(semillaLimpia, opciones, ultimaValidacion.errores) || ultimoReparto;
  }

  function invalidarCacheReparto() {
    cacheGrafoBFS = null;
  }

  function refrescarPlantillasDesdeMundoActual() {
    plantillasOriginales = null;
    invalidarCacheReparto();
    capturarPlantillasOriginales();
  }

  function capturarPlantillasOriginales() {
    if (plantillasOriginales) return;
    const datos = Juego.datos;
    plantillasOriginales = {
      objetosPorMapa: new Map(),
      recompensaSitio: new Map(),
      puzzles: new Map(),
      npcs: new Map()
    };
    for (const m of datos.MAPAS || []) {
      const objsSinCartas = (m.objetos || []).filter((o) => o.tipo !== 'carta');
      plantillasOriginales.objetosPorMapa.set(m.id, clonar(objsSinCartas));
    }
    for (const s of datos.SITIOS || []) {
      plantillasOriginales.recompensaSitio.set(s.id, clonar(s.recompensa || null));
    }
    for (const p of datos.PUZZLES || []) {
      plantillasOriginales.puzzles.set(p.id, clonar(p));
    }
    for (const n of datos.NPCS || []) {
      plantillasOriginales.npcs.set(n.id, clonar(n));
    }
  }

  function reconstruirIndices(reparto) {
    indiceActivo.reparto = reparto || null;
    indiceActivo.porMapa = new Map();
    indiceActivo.porNpc = new Map();
    indiceActivo.porSitio = new Map();
    indiceActivo.porPuzzle = new Map();
    indiceActivo.porId = new Map();

    if (!reparto) return;
    const registrar = (entry, esTesoro) => {
      const rec = { ...entry, esTesoro: Boolean(esTesoro) };
      indiceActivo.porId.set(entry.hallazgoId, rec);
      if (!indiceActivo.porMapa.has(entry.mapa)) indiceActivo.porMapa.set(entry.mapa, []);
      indiceActivo.porMapa.get(entry.mapa).push(rec);
      if (entry.npcId) {
        if (!indiceActivo.porNpc.has(entry.npcId)) indiceActivo.porNpc.set(entry.npcId, []);
        indiceActivo.porNpc.get(entry.npcId).push(rec);
      }
      if (entry.sitioId) {
        if (!indiceActivo.porSitio.has(entry.sitioId)) indiceActivo.porSitio.set(entry.sitioId, []);
        indiceActivo.porSitio.get(entry.sitioId).push(rec);
      }
      if (entry.puzzleSlotId) {
        indiceActivo.porPuzzle.set(entry.puzzleSlotId, rec);
      }
    };

    for (const a of reparto.asignacionesCartas || []) registrar(a, false);
    for (const t of reparto.asignacionesTesoros || []) registrar(t, true);
  }

  function aplicarRepartoAlMundo(reparto) {
    if (!reparto) return false;
    capturarPlantillasOriginales();
    const datos = Juego.datos;

    // 1. Restaurar objetos base sin cartas fijas, sitios y puzzles base
    for (const m of datos.MAPAS || []) {
      const baseObjs = plantillasOriginales.objetosPorMapa.get(m.id) || [];
      m.objetos = clonar(baseObjs);
    }
    for (const s of datos.SITIOS || []) {
      s.recompensa = clonar(plantillasOriginales.recompensaSitio.get(s.id) || null);
      if (s.puzzleId && s.recompensa && s.recompensa.cartaId) {
        delete s.recompensa.cartaId;
      }
    }
    if (Array.isArray(datos.PUZZLES)) {
      for (let i = 0; i < datos.PUZZLES.length; i++) {
        const baseP = plantillasOriginales.puzzles.get(datos.PUZZLES[i].id);
        if (baseP) datos.PUZZLES[i] = clonar(baseP);
      }
    }

    const mapById = new Map((datos.MAPAS || []).map((m) => [m.id, m]));
    const sitioById = new Map((datos.SITIOS || []).map((s) => [s.id, s]));
    const puzzleIdxById = new Map((datos.PUZZLES || []).map((p, i) => [p.id, i]));

    // 2. Hidratar asignaciones de cartas desde el reparto
    for (const a of reparto.asignacionesCartas || []) {
      const m = mapById.get(a.mapa);
      if (!m) continue;

      if (a.tipo === 'tras_puzzle' && a.puzzleSlotId && puzzleIdxById.has(a.puzzleSlotId)) {
        const pIdx = puzzleIdxById.get(a.puzzleSlotId);
        const instancia = crearInstanciaPuzzleSegura(
          a.puzzleSlotId,
          Juego.semilla ? Juego.semilla.rng('puzzle:' + a.puzzleSlotId, reparto.semilla) : null
        );
        if (instancia) {
          instancia.recompensa = {
            ...(instancia.recompensa || {}),
            cartaId: a.cartaId,
            hallazgoId: a.hallazgoId,
            foranea: a.foranea,
            culturaCarta: a.culturaCarta
          };
          datos.PUZZLES[pIdx] = instancia;
        }
      } else if (a.tipo === 'obsequio_npc' || a.tipo === 'viajero') {
        // Se maneja vía diálogo interactivo de NPC / índice por NPC
      } else if (a.tipo === 'oculto') {
        m.objetos.push({
          tipo: 'hallazgo_oculto',
          hallazgoId: a.hallazgoId,
          cartaId: a.cartaId,
          x: a.posicion.x,
          y: a.posicion.y,
          zona: a.zona,
          foranea: a.foranea,
          origenViaje: a.origenViaje
        });
      } else if (a.tipo === 'excavacion') {
        m.objetos.push({
          tipo: 'hallazgo_excavacion',
          hallazgoId: a.hallazgoId,
          cartaId: a.cartaId,
          x: a.posicion.x,
          y: a.posicion.y,
          zona: a.zona,
          foranea: a.foranea,
          origenViaje: a.origenViaje
        });
      } else if (a.tipo === 'cofre') {
        m.objetos.push({
          tipo: 'hallazgo_cofre',
          hallazgoId: a.hallazgoId,
          cartaId: a.cartaId,
          x: a.posicion.x,
          y: a.posicion.y,
          zona: a.zona,
          foranea: a.foranea,
          origenViaje: a.origenViaje
        });
      } else {
        // a_la_vista, cueva_camara, mirador -> carta coleccionable visible en el tile
        m.objetos.push({
          tipo: 'carta',
          hallazgoId: a.hallazgoId,
          cartaId: a.cartaId,
          x: a.posicion.x,
          y: a.posicion.y,
          zona: a.zona,
          origenTipo: a.tipo,
          foranea: a.foranea,
          origenViaje: a.origenViaje
        });
      }

      if (a.sitioId && a.tipo !== 'tras_puzzle') {
        const s = sitioById.get(a.sitioId);
        if (s && s.recompensa && s.recompensa.cartaId && s.recompensa.cartaId !== a.cartaId) {
          delete s.recompensa.cartaId;
        }
      }
    }

    // 3. Hidratar tesoros del reparto
    for (const t of reparto.asignacionesTesoros || []) {
      const m = mapById.get(t.mapa);
      if (!m) continue;
      const tipoObj =
        t.tipo === 'cofre'
          ? 'hallazgo_cofre'
          : t.tipo === 'excavacion'
            ? 'hallazgo_excavacion'
            : 'hallazgo_oculto';
      m.objetos.push({
        tipo: tipoObj,
        hallazgoId: t.hallazgoId,
        tesoro: clonar(t.recompensa),
        x: t.posicion.x,
        y: t.posicion.y,
        zona: t.zona
      });
    }

    reconstruirIndices(reparto);
    if (typeof Juego.mapa.invalidarCacheEstaticoMapa === 'function') {
      Juego.mapa.invalidarCacheEstaticoMapa();
    }
    if (Juego.nucleo && typeof Juego.nucleo.marcarMinimapaSucio === 'function') {
      Juego.nucleo.marcarMinimapaSucio();
    }
    return true;
  }

  function obtenerHallazgosDeNpc(npcId) {
    if (!npcId) return [];
    const lista = indiceActivo.porNpc.get(npcId) || [];
    const recogidas = new Set((Juego.estado && Juego.estado.cartasObtenidas) || []);
    const hallRec = new Set((Juego.estado && Juego.estado.hallazgosRecogidos) || []);
    return lista.filter((h) => {
      if (hallRec.has(h.hallazgoId)) return false;
      if (h.cartaId && recogidas.has(h.cartaId)) return false;
      return true;
    });
  }

  function esHallazgoCartaPendiente(entry) {
    if (!entry || !entry.cartaId) return false;
    const recogidas = (Juego.estado && Juego.estado.cartasObtenidas) || [];
    return !recogidas.includes(entry.cartaId);
  }

  /**
   * Contadores por mapa y por zona sin revelar jamás coordenadas ni posiciones exactas.
   */
  function obtenerContadoresRestantesMapa(mapaId) {
    const targetId = mapaId || (Juego.estado && Juego.estado.mapaActual);
    const mapa = (Juego.datos.MAPAS || []).find((m) => m.id === targetId);
    const nombresZonas = construirMapaNombresZonas(mapa);
    const entradas = (indiceActivo.porMapa.get(targetId) || []).filter((e) => !e.esTesoro && e.cartaId);
    const recogidasSet = new Set((Juego.estado && Juego.estado.cartasObtenidas) || []);

    const porZonaMap = new Map();
    if (mapa && Array.isArray(mapa.zonas)) {
      for (const z of mapa.zonas) {
        porZonaMap.set(z.id, {
          zonaId: z.id,
          nombreZona: z.nombre || z.id,
          total: 0,
          recogidas: 0,
          restantes: 0
        });
      }
    }

    let total = 0;
    let recogidas = 0;
    for (const e of entradas) {
      total++;
      const obt = recogidasSet.has(e.cartaId);
      if (obt) recogidas++;
      const zId = e.zona || 'general';
      if (!porZonaMap.has(zId)) {
        porZonaMap.set(zId, {
          zonaId: zId,
          nombreZona: nombresZonas.get(zId) || zId,
          total: 0,
          recogidas: 0,
          restantes: 0
        });
      }
      const reg = porZonaMap.get(zId);
      reg.total++;
      if (obt) reg.recogidas++;
      else reg.restantes++;
    }

    return {
      mapaId: targetId,
      total: total,
      recogidas: recogidas,
      restantes: total - recogidas,
      porZona: Array.from(porZonaMap.values())
    };
  }

  /**
   * Devuelve una pista aproximada de zona y radio desplazado (NUNCA la casilla exacta).
   */
  function obtenerPistaAproximadaMapa(mapaId) {
    const targetId = mapaId || (Juego.estado && Juego.estado.mapaActual);
    const mapa = (Juego.datos.MAPAS || []).find((m) => m.id === targetId);
    if (!mapa) return null;
    const nombresZonas = construirMapaNombresZonas(mapa);
    const pendientes = (indiceActivo.porMapa.get(targetId) || []).filter(
      (e) => !e.esTesoro && esHallazgoCartaPendiente(e)
    );
    if (pendientes.length === 0) return null;

    const cfgRep = obtenerCfgReparto();
    const radio = cfgRep.RADIO_PISTA_CARTOGRAFO || 4;
    const seed = Juego.semilla ? Juego.semilla.actual() : 'PISTA';
    const rngP = Juego.semilla
      ? Juego.semilla.rng('pista:' + targetId + ':' + pendientes.length, seed)
      : () => 0.5;
    const objetivo = Juego.semilla ? Juego.semilla.elegir(rngP, pendientes) : pendientes[0];

    // Desplazar centro 1..2 tiles determinísticamente para nunca señalar la casilla exacta
    const dx = rngP() < 0.5 ? -2 : 2;
    const dy = rngP() < 0.5 ? -1 : 2;
    const cx = Math.max(1, Math.min(mapa.ancho - 2, objetivo.posicion.x + dx));
    const cy = Math.max(1, Math.min(mapa.alto - 2, objetivo.posicion.y + dy));

    return {
      mapaId: targetId,
      mapaNombre: mapa.nombre,
      zonaId: objetivo.zona,
      zonaNombre: nombresZonas.get(objetivo.zona) || objetivo.zona,
      restantesEnZona: pendientes.filter((e) => e.zona === objetivo.zona).length,
      centroAprox: { x: cx, y: cy },
      radio: radio
    };
  }

  /**
   * Calcula el porcentaje explorado (0..100) de un mapa para el Diario.
   */
  function obtenerPorcentajeExploradoMapa(mapaId) {
    const mapa = (Juego.datos.MAPAS || []).find((m) => m.id === mapaId);
    if (!mapa) return 0;

    let totalElementos = 0;
    let completados = 0;

    // Visitado general del mapa
    totalElementos += 1;
    if (Juego.estado && (Juego.estado.zonasVisitadas || []).includes(mapaId)) {
      completados += 1;
    }

    // Cartas del mapa
    const cont = obtenerContadoresRestantesMapa(mapaId);
    totalElementos += cont.total;
    completados += cont.recogidas;

    // Sitios y puzzles del mapa
    const sitiosM = (Juego.datos.SITIOS || []).filter((s) => s.mapa === mapaId);
    for (const s of sitiosM) {
      totalElementos += 1;
      if (Juego.mapa && Juego.mapa.esSitioDescubierto && Juego.mapa.esSitioDescubierto(s.id)) {
        completados += 1;
      }
      if (s.puzzleId) {
        totalElementos += 1;
        if (Juego.mapa && Juego.mapa.estaPuzzleResuelto && Juego.mapa.estaPuzzleResuelto(s.puzzleId)) {
          completados += 1;
        }
      }
    }

    // Secretos del mapa
    for (const o of mapa.objetos || []) {
      if (o.tipo === 'muro_secreto' || o.tipo === 'zona_secreta') {
        totalElementos += 1;
        if (Juego.mapa && Juego.mapa.esSecretoDescubierto && Juego.mapa.esSecretoDescubierto(o.id)) {
          completados += 1;
        }
      }
    }

    if (totalElementos <= 0) return 0;
    return Math.round((completados / totalElementos) * 100);
  }

  function calcularEstadisticasReparto(reparto) {
    if (!reparto || !Array.isArray(reparto.asignacionesCartas)) return null;
    const porTipo = {};
    const porRarezaYTipo = {};
    const porMapaZona = new Map();
    const porMapaCoords = new Map();
    let totalForaneas = 0;
    let totalNoEpicas = 0;
    const cartasPorId = new Map((Juego.datos.CARTAS || []).map((c) => [c.id, c]));

    for (const a of reparto.asignacionesCartas) {
      porTipo[a.tipo] = (porTipo[a.tipo] || 0) + 1;
      const c = cartasPorId.get(a.cartaId);
      const rar = c ? c.rareza : 'comun';
      if (rar !== 'epica') {
        totalNoEpicas++;
        if (a.foranea) totalForaneas++;
      }
      if (!porRarezaYTipo[rar]) porRarezaYTipo[rar] = {};
      porRarezaYTipo[rar][a.tipo] = (porRarezaYTipo[rar][a.tipo] || 0) + 1;

      const zk = a.mapa + '::' + a.zona;
      porMapaZona.set(zk, (porMapaZona.get(zk) || 0) + 1);

      if (TIPOS_ESPACIALES.has(a.tipo)) {
        if (!porMapaCoords.has(a.mapa)) porMapaCoords.set(a.mapa, []);
        porMapaCoords.get(a.mapa).push(a.posicion);
      }
    }

    let sumaDistPares = 0;
    let cuentaPares = 0;
    let minDistObs = Infinity;
    for (const coords of porMapaCoords.values()) {
      for (let i = 0; i < coords.length; i++) {
        for (let j = i + 1; j < coords.length; j++) {
          const d = distanciaManhattan(coords[i], coords[j]);
          sumaDistPares += d;
          cuentaPares++;
          if (d < minDistObs) minDistObs = d;
        }
      }
    }

    let sumaCartasZona = 0;
    for (const cnt of porMapaZona.values()) sumaCartasZona += cnt;

    return {
      totalCartas: reparto.asignacionesCartas.length,
      totalNoEpicas: totalNoEpicas,
      totalForaneas: totalForaneas,
      porcentajeForaneo: totalNoEpicas > 0 ? (totalForaneas / totalNoEpicas) * 100 : 0,
      distanciaMediaTiles: cuentaPares > 0 ? sumaDistPares / cuentaPares : 0,
      distanciaMinimaObservada: cuentaPares > 0 ? minDistObs : 0,
      mediaCartasPorZona: porMapaZona.size > 0 ? sumaCartasZona / porMapaZona.size : 0,
      porTipo: porTipo,
      porRarezaYTipo: porRarezaYTipo
    };
  }

  Object.assign(Juego.mapa, {
    generarReparto: generarReparto,
    validarReparto: validarReparto,
    aplicarRepartoAlMundo: aplicarRepartoAlMundo,
    invalidarCacheReparto: invalidarCacheReparto,
    refrescarPlantillasDesdeMundoActual: refrescarPlantillasDesdeMundoActual,
    obtenerHallazgosDeNpc: obtenerHallazgosDeNpc,
    obtenerContadoresRestantesMapa: obtenerContadoresRestantesMapa,
    obtenerPistaAproximadaMapa: obtenerPistaAproximadaMapa,
    obtenerPorcentajeExploradoMapa: obtenerPorcentajeExploradoMapa,
    calcularEstadisticasReparto: calcularEstadisticasReparto
  });
})();

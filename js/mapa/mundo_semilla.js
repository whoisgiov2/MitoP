// === GENERADOR DETERMINISTA DE TOPOLOGIA Y DISPOSICION INTERNA DEL MUNDO (FASES 2 y 3) ===
(function () {
  'use strict';
  const Juego = window.Juego;

  let snapshotClasico = null;
  let estadoMundoActivo = {
    semilla: null,
    codigo: null,
    versionDatos: 2,
    esMundoClasico: true,
    topologia: null,
    disposicion: null,
    hashes: { topologia: 'clasico', disposicion: 'clasico', cartas: 'clasico', puzles: 'clasico' },
    tiempoMs: 0
  };

  function clonar(obj) {
    return obj == null ? obj : JSON.parse(JSON.stringify(obj));
  }

  function hashCorto(obj) {
    const str = typeof obj === 'string' ? obj : JSON.stringify(obj);
    if (Juego.semilla && typeof Juego.semilla.hashTexto32 === 'function') {
      return Juego.semilla.hashTexto32(str).toString(16).padStart(8, '0');
    }
    return String(str.length);
  }

  function esCharTransitable(ch) {
    return ch === '.' || ch === ',';
  }

  function esTileTransitableRaw(mapa, x, y) {
    if (!mapa || y < 0 || y >= mapa.alto || x < 0 || x >= mapa.ancho) return false;
    const row = mapa.tiles && mapa.tiles[y];
    return row ? esCharTransitable(row[x]) : false;
  }

  function setTileChar(mapa, x, y, ch) {
    if (!mapa || y < 0 || y >= mapa.alto || x < 0 || x >= mapa.ancho) return;
    const row = mapa.tiles[y];
    if (!row) return;
    mapa.tiles[y] = row.slice(0, x) + ch + row.slice(x + 1);
  }

  function obtenerClaveCulturaDec(cultura) {
    if (!cultura) return 'nordica';
    const raw = String(cultura).toLowerCase();
    if (typeof raw.normalize === 'function') {
      return raw.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    }
    return raw;
  }

  function direccionDesdeCoords(mapa, x, y) {
    if (!mapa) return { dir: 'Interior', opuesta: 'Salida' };
    if (y <= 1) return { dir: 'Norte', opuesta: 'Sur' };
    if (y >= mapa.alto - 2) return { dir: 'Sur', opuesta: 'Norte' };
    if (x <= 1) return { dir: 'Oeste', opuesta: 'Este' };
    if (x >= mapa.ancho - 2) return { dir: 'Este', opuesta: 'Oeste' };
    if (x < mapa.ancho / 2 && y < mapa.alto / 2) return { dir: 'Noroeste (Portal)', opuesta: 'Portal' };
    if (x >= mapa.ancho / 2 && y < mapa.alto / 2) return { dir: 'Noreste (Portal)', opuesta: 'Portal' };
    if (x < mapa.ancho / 2 && y >= mapa.alto / 2) return { dir: 'Suroeste (Portal)', opuesta: 'Portal' };
    return { dir: 'Sureste (Portal)', opuesta: 'Portal' };
  }

  function clonarMapaRapido(m) {
    return {
      ...m,
      tema: m.tema ? { ...m.tema } : m.tema,
      zonas: Array.isArray(m.zonas) ? m.zonas.map((z) => ({ ...z })) : m.zonas,
      spawns: m.spawns ? { ...m.spawns } : {},
      tiles: Array.isArray(m.tiles) ? m.tiles.slice() : [],
      decoraciones: Array.isArray(m.decoraciones) ? m.decoraciones.map((d) => ({ ...d })) : [],
      conexiones: Array.isArray(m.conexiones) ? m.conexiones.map((c) => ({ ...c })) : [],
      objetos: Array.isArray(m.objetos)
        ? m.objetos.map((o) => ({
            ...o,
            condicion: o.condicion ? { ...o.condicion } : o.condicion
          }))
        : []
    };
  }

  function clonarSitioRapido(s) {
    return {
      ...s,
      posicion: s.posicion ? { x: s.posicion.x, y: s.posicion.y } : null,
      recompensa: s.recompensa ? clonar(s.recompensa) : s.recompensa
    };
  }

  function clonarNpcRapido(n) {
    return {
      ...n,
      posicion: n.posicion ? { x: n.posicion.x, y: n.posicion.y } : null
    };
  }

  function capturarSnapshotClasico() {
    if (snapshotClasico) return snapshotClasico;
    const datos = Juego.datos || {};
    const hallazgosSnap = {};
    if (datos.HALLAZGOS) {
      for (const [mId, lista] of Object.entries(datos.HALLAZGOS)) {
        if (!Array.isArray(lista)) continue;
        hallazgosSnap[mId] = lista.map((h) => ({
          ...h,
          posicion: h.posicion ? { x: h.posicion.x, y: h.posicion.y } : null
        }));
      }
    }
    const hub = (datos.MAPAS || []).find((m) => m.id === 'hub_encrucijada');
    const principalesSet = new Set(
      hub && Array.isArray(hub.conexiones)
        ? hub.conexiones.map((c) => c.destinoMapa).filter(Boolean)
        : []
    );
    snapshotClasico = {
      principalesIds: Array.from(principalesSet).sort(),
      mapas: (datos.MAPAS || []).map(clonarMapaRapido),
      sitios: (datos.SITIOS || []).map(clonarSitioRapido),
      npcs: (datos.NPCS || []).map(clonarNpcRapido),
      puzzles: (datos.PUZZLES || []).map((p) => clonar(p)),
      hallazgos: hallazgosSnap
    };
    return snapshotClasico;
  }

  function restaurarMundoClasico() {
    const snap = capturarSnapshotClasico();
    const datos = Juego.datos || {};
    datos.MAPAS = snap.mapas.map(clonarMapaRapido);
    datos.SITIOS = snap.sitios.map(clonarSitioRapido);
    datos.NPCS = snap.npcs.map(clonarNpcRapido);
    datos.PUZZLES = snap.puzzles.map((p) => clonar(p));
    if (datos.HALLAZGOS && snap.hallazgos) {
      for (const k of Object.keys(snap.hallazgos)) {
        if (!Array.isArray(snap.hallazgos[k])) continue;
        datos.HALLAZGOS[k] = snap.hallazgos[k].map((h) => ({
          ...h,
          posicion: h.posicion ? { x: h.posicion.x, y: h.posicion.y } : null
        }));
      }
    }
    if (Juego.mapa && typeof Juego.mapa.refrescarPlantillasDesdeMundoActual === 'function') {
      Juego.mapa.refrescarPlantillasDesdeMundoActual();
    }
    if (Juego.mapa && typeof Juego.mapa.invalidarCacheEstaticoMapa === 'function') {
      Juego.mapa.invalidarCacheEstaticoMapa();
    }
  }

  // Conectores salientes de hub_encrucijada (ancla fija) y destinos principales (11 culturas)
  function obtenerMapasPrincipalesOrdenados() {
    const snap = capturarSnapshotClasico();
    const idsSet = new Set(snap.principalesIds || []);
    const mapas = Juego.datos.MAPAS || [];
    return mapas
      .filter((m) => idsSet.has(m.id))
      .slice()
      .sort((a, b) => a.id.localeCompare(b.id));
  }

  function construirCatalogoConectores() {
    const snap = capturarSnapshotClasico();
    const hub = (snap.mapas || []).find((m) => m.id === 'hub_encrucijada');
    if (!hub) return { conectoresHub: [], principales: [] };

    // Orden determinista por posición + tipo para no depender de orden de carga
    const conectoresHub = (hub.conexiones || [])
      .slice()
      .sort((a, b) => (a.destinoMapa || '').localeCompare(b.destinoMapa || ''))
      .map((con, idx) => {
        const metaDir = direccionDesdeCoords(hub, con.x, con.y);
        // Spawn de llegada en el Hub correspondiente a este conector
        const spHub = (hub.spawns && con.destinoMapa && hub.spawns['desde_' + con.destinoMapa.replace('mapa_', '')]) || {
          x: Math.max(1, Math.min(hub.ancho - 2, con.x + (con.x === 0 ? 1 : con.x === hub.ancho - 1 ? -1 : 0))),
          y: Math.max(1, Math.min(hub.alto - 2, con.y + (con.y === 0 ? 1 : con.y === hub.alto - 1 ? -1 : 0)))
        };
        return {
          id: 'con_hub_' + idx,
          x: con.x,
          y: con.y,
          tipo: con.tipo || 'puerta',
          direccionTexto: metaDir.dir,
          direccionOpuesta: metaDir.opuesta,
          destinoClasico: con.destinoMapa,
          spawnHubId: 'desde_con_hub_' + idx,
          spawnHubPos: clonar(spHub)
        };
      });

    const principales = obtenerMapasPrincipalesOrdenados().map((m) => ({
      id: m.id,
      nombre: m.nombre,
      cultura: m.cultura,
      ancho: m.ancho,
      alto: m.alto
    }));

    return { conectoresHub: conectoresHub, principales: principales };
  }

  function aplicarTopologiaSembrada(semilla) {
    const S = Juego.semilla;
    const datos = Juego.datos;
    const hub = (datos.MAPAS || []).find((m) => m.id === 'hub_encrucijada');
    if (!hub) return null;

    const catalogo = construirCatalogoConectores();
    const rngTop = S.rng('mundo:topologia', semilla);
    const destinosOrdenados = catalogo.principales.slice();
    const barajados = S.barajar(rngTop, destinosOrdenados);
    const mapById = new Map((datos.MAPAS || []).map((m) => [m.id, m]));

    const conectoresHub = catalogo.conectoresHub;
    const enlacesHub = [];
    const enlacesAtajos = [];

    // 1. Conectar cada conector del Hub a la cultura barajada correspondiente
    const nuevasConexHub = [];
    hub.spawns = hub.spawns || {};
    for (let i = 0; i < conectoresHub.length && i < barajados.length; i++) {
      const slot = conectoresHub[i];
      const destMeta = barajados[i];
      const mDest = mapById.get(destMeta.id);
      if (!mDest) continue;

      // Garantizar que el spawn de retorno en el Hub es transitable
      hub.spawns[slot.spawnHubId] = slot.spawnHubPos;
      // Conservar también el nombre antiguo por compatibilidad si algo externo lo consulta
      const claveCorto = 'desde_' + mDest.id.replace('mapa_', '');
      hub.spawns[claveCorto] = slot.spawnHubPos;

      nuevasConexHub.push({
        x: slot.x,
        y: slot.y,
        tipo: slot.tipo,
        etiqueta: slot.direccionTexto + ': ' + mDest.nombre,
        destinoMapa: mDest.id,
        destinoSpawn: 'desde_hub'
      });

      // Actualizar enlace de retorno desde mDest hacia hub_encrucijada
      const conRet = (mDest.conexiones || []).find((c) => c.destinoMapa === 'hub_encrucijada');
      if (conRet) {
        conRet.destinoSpawn = slot.spawnHubId;
        const dirMapaRet = direccionDesdeCoords(mDest, conRet.x, conRet.y);
        conRet.etiqueta = dirMapaRet.dir + ': ' + hub.nombre;
      }

      // Orientación de llegada al mapa destino: si es mapa estándar 36x24, podemos elegir qué lado de llegada usa
      if (mDest.ancho === 36 && mDest.alto === 24 && conRet && conRet.tipo === 'borde') {
        const opcionesBorde = [
          { x: 18, y: 23, spawn: { x: 18, y: 22 }, dir: 'Sur' },
          { x: 18, y: 0, spawn: { x: 18, y: 1 }, dir: 'Norte' },
          { x: 0, y: 11, spawn: { x: 1, y: 11 }, dir: 'Oeste' }
        ];
        const elegida = S.elegir(rngTop, opcionesBorde);
        // Cerrar borde anterior si era borde exterior y abrir el elegido
        if (conRet.y === 0 || conRet.y === 23 || conRet.x === 0 || conRet.x === 35) {
          setTileChar(mDest, conRet.x, conRet.y, '#');
        }
        setTileChar(mDest, elegida.x, elegida.y, '.');
        setTileChar(mDest, elegida.spawn.x, elegida.spawn.y, '.');
        conRet.x = elegida.x;
        conRet.y = elegida.y;
        conRet.etiqueta = elegida.dir + ': ' + hub.nombre;
        mDest.spawns = mDest.spawns || {};
        mDest.spawns.desde_hub = { x: elegida.spawn.x, y: elegida.spawn.y };
        mDest.spawns.inicio = { x: elegida.spawn.x, y: elegida.spawn.y };
      }

      enlacesHub.push({
        conector: slot.id,
        direccionDesdeHub: slot.direccionTexto,
        mapaId: mDest.id,
        mapaNombre: mDest.nombre,
        cultura: mDest.cultura
      });
    }
    hub.conexiones = nuevasConexHub;

    // Reenlazar los 2 atajos rápidos del Hub hacia culturas del ciclo sembrado (sin romper kitsune puerta)
    const atjHubLista = (hub.objetos || [])
      .filter((o) => o.tipo === 'atajo')
      .sort((a, b) => a.id.localeCompare(b.id));
    for (let k = 0; k < atjHubLista.length && k < barajados.length; k++) {
      const mObj = mapById.get(barajados[(k * 3) % barajados.length].id);
      if (mObj) {
        atjHubLista[k].destinoMapa = mObj.id;
        atjHubLista[k].destinoSpawn = 'desde_hub';
        atjHubLista[k].nombre = 'Atajo hacia ' + mObj.nombre;
      }
    }

    // Actualizar etiqueta de atajos a Hub en los mapas principales
    for (const mMeta of barajados) {
      const m = mapById.get(mMeta.id);
      if (!m) continue;
      for (const o of m.objetos || []) {
        if (o.tipo === 'atajo' && o.destinoMapa === 'hub_encrucijada') {
          o.destinoSpawn = 'inicio';
          o.nombre = 'Atajo a ' + hub.nombre;
        }
      }
    }

    // 2. Sembrar atajos entre culturas vecinas (ciclo dirigido sobre las 11 culturas principales)
    for (let i = 0; i < barajados.length; i++) {
      const orig = mapById.get(barajados[i].id);
      const dest = mapById.get(barajados[(i + 1) % barajados.length].id);
      if (!orig || !dest) continue;

      const atjExt = (orig.objetos || []).find(
        (o) =>
          o.tipo === 'atajo' &&
          o.destinoMapa !== orig.id &&
          o.destinoMapa !== 'hub_encrucijada' &&
          !((o.destinoMapa || '').startsWith(orig.id))
      );
      if (atjExt) {
        atjExt.destinoMapa = dest.id;
        atjExt.destinoSpawn = 'desde_hub';
        atjExt.nombre = 'Ruta hacia ' + dest.nombre;
        enlacesAtajos.push({ desde: orig.id, hacia: dest.id, atajoId: atjExt.id });
      } else {
        // Si algún mapa principal no tenía atajo externo libre, colocar atajo seguro en esquina sur-oeste/oeste
        const posCand = [
          { x: 2, y: 18 },
          { x: 3, y: 19 },
          { x: 3, y: 14 },
          { x: 2, y: 8 }
        ];
        const occ = new Set((orig.objetos || []).map((o) => o.x + ',' + o.y));
        const pos = posCand.find((p) => esTileTransitableRaw(orig, p.x, p.y) && !occ.has(p.x + ',' + p.y));
        if (pos) {
          const atjId = 'atj_sem_' + orig.id + '_' + dest.id;
          orig.objetos.push({
            id: atjId,
            tipo: 'atajo',
            x: pos.x,
            y: pos.y,
            nombre: 'Ruta hacia ' + dest.nombre,
            destinoMapa: dest.id,
            destinoSpawn: 'desde_hub'
          });
          enlacesAtajos.push({ desde: orig.id, hacia: dest.id, atajoId: atjId });
        }
      }
    }

    return {
      enlacesHub: enlacesHub,
      enlacesAtajos: enlacesAtajos,
      ordenCulturas: barajados.map((b) => b.id),
      hash: hashCorto({ h: enlacesHub, a: enlacesAtajos })
    };
  }

  function recogerProtegidosMapa(mapa, hallazgosMapa) {
    const prot = new Set();
    const marcar = (x, y, radio) => {
      const r = radio || 0;
      for (let dy = -r; dy <= r; dy++) {
        for (let dx = -r; dx <= r; dx++) {
          prot.add((x + dx) + ',' + (y + dy));
        }
      }
    };
    if (mapa.spawns) {
      Object.values(mapa.spawns).forEach((s) => s && marcar(s.x, s.y, 1));
    }
    (mapa.conexiones || []).forEach((c) => marcar(c.x, c.y, 1));
    for (const o of mapa.objetos || []) {
      marcar(o.x, o.y, o.tipo === 'jefe' || o.tipo === 'muro_secreto' || o.tipo === 'puerta_condicional' ? 1 : 0);
    }
    for (const h of hallazgosMapa || []) {
      if (h.posicion) marcar(h.posicion.x, h.posicion.y, 0);
    }
    return prot;
  }

  function esZonaCorredorPrincipal(mapa, x, y) {
    if (mapa.ancho === 36 && mapa.alto === 24) {
      if (y === 11 || y === 12 || x === 6 || x === 18 || x === 30) return true;
      if (x >= 27 && y <= 7) return true; // Recinto secreto
      if (x >= 27 && y >= 17) return true; // Recinto jefe/santuario
    }
    if (mapa.id === 'mapa_china') {
      if (y >= 11 && y <= 13) return true;
      if (x <= 7 && y <= 6) return true; // Zona secreta Guanghan
      if (x >= 19 && y >= 17) return true; // Recinto Ao Guang
    }
    return false;
  }

  function aplicarVarianteTerreno(mapa, variante, rng, prot) {
    if (mapa.ancho === 36 && mapa.alto === 24) {
      if (variante === 'v1_cauces_desplazados') {
        // Desplazar ligeramente vegetación en zona central y añadir un par de estanques laterales seguros
        for (let y = 3; y < 21; y++) {
          if (y >= 10 && y <= 13) continue;
          for (let x = 12; x <= 23; x++) {
            const key = x + ',' + y;
            if (prot.has(key) || esZonaCorredorPrincipal(mapa, x, y)) continue;
            const ch = mapa.tiles[y][x];
            if (ch === ',' && S_elegirBool(rng, 0.35)) setTileChar(mapa, x, y, '.');
            else if (ch === '.' && S_elegirBool(rng, 0.22)) setTileChar(mapa, x, y, ',');
          }
        }
        // Pequeño estanque decorativo en zona oeste si libre
        const ests = [
          { x: 3, y: 15 },
          { x: 4, y: 15 },
          { x: 8, y: 4 },
          { x: 9, y: 4 }
        ];
        for (const p of ests) {
          if (!prot.has(p.x + ',' + p.y) && !esZonaCorredorPrincipal(mapa, p.x, p.y)) {
            setTileChar(mapa, p.x, p.y, '~');
          }
        }
      } else if (variante === 'v2_paso_ampliado') {
        // Abrir un arco adicional en la muralla del santuario (x=25, y=15) y alternar senderos de piedra
        if (!prot.has('25,15')) setTileChar(mapa, 25, 15, '.');
        for (let y = 3; y < 21; y++) {
          if (y === 11 || y === 12) continue;
          for (let x = 2; x <= 10; x++) {
            if (prot.has(x + ',' + y) || esZonaCorredorPrincipal(mapa, x, y)) continue;
            const ch = mapa.tiles[y][x];
            if (ch === '.' && ((x + y) % 3 === 0)) setTileChar(mapa, x, y, ',');
          }
        }
      }
    } else if (mapa.id === 'mapa_china') {
      if (variante === 'v1_terrazas' || variante === 'v2_sendero_lago') {
        for (let y = 8; y < 17; y++) {
          if (y >= 11 && y <= 13) continue;
          for (let x = 4; x < 31; x++) {
            const key = x + ',' + y;
            if (prot.has(key) || esZonaCorredorPrincipal(mapa, x, y)) continue;
            const ch = mapa.tiles[y][x];
            if (variante === 'v1_terrazas' && ch === ',' && (x % 4 === 0)) {
              setTileChar(mapa, x, y, '.');
            } else if (variante === 'v2_sendero_lago' && ch === '.' && y >= 14 && (x % 5 === 0)) {
              setTileChar(mapa, x, y, ',');
            }
          }
        }
      }
    }
  }

  function S_elegirBool(rng, prob) {
    return typeof rng === 'function' ? rng() < prob : false;
  }

  function asegurarCaminabilidadMapa(mapa, sitiosMapa, npcsMapa) {
    const start = (mapa.spawns && (mapa.spawns.desde_hub || mapa.spawns.inicio)) || { x: 1, y: 1 };
    const w = mapa.ancho;
    const h = mapa.alto;
    const muroSecretoSet = new Set(
      (mapa.objetos || []).filter((o) => o.tipo === 'muro_secreto').map((o) => o.x + ',' + o.y)
    );

    const bfs = () => {
      const vis = new Uint8Array(w * h);
      const q = [];
      const sIdx = start.y * w + start.x;
      if (esTileTransitableRaw(mapa, start.x, start.y)) {
        vis[sIdx] = 1;
        q.push(start.x, start.y);
      }
      for (let head = 0; head < q.length; head += 2) {
        const cx = q[head];
        const cy = q[head + 1];
        const dirs = [
          [1, 0],
          [-1, 0],
          [0, 1],
          [0, -1]
        ];
        for (const [dx, dy] of dirs) {
          const nx = cx + dx;
          const ny = cy + dy;
          if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
          const nIdx = ny * w + nx;
          if (vis[nIdx]) continue;
          if (esTileTransitableRaw(mapa, nx, ny) || muroSecretoSet.has(nx + ',' + ny)) {
            vis[nIdx] = 1;
            q.push(nx, ny);
          }
        }
      }
      return vis;
    };

    let vis = bfs();
    const esAlcanzableOAdj = (x, y) => {
      for (const [dx, dy] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nx = x + dx;
        const ny = y + dy;
        if (nx >= 0 && ny >= 0 && nx < w && ny < h && vis[ny * w + nx]) return true;
      }
      return false;
    };

    const objetivos = [];
    for (const c of mapa.conexiones || []) objetivos.push({ x: c.x, y: c.y });
    for (const o of mapa.objetos || []) objetivos.push({ x: o.x, y: o.y });
    for (const s of sitiosMapa) if (s.posicion) objetivos.push({ x: s.posicion.x, y: s.posicion.y });
    for (const n of npcsMapa) if (n.posicion) objetivos.push({ x: n.posicion.x, y: n.posicion.y });

    for (const ob of objetivos) {
      if (esAlcanzableOAdj(ob.x, ob.y)) continue;
      // Conectar determinísticamente trazando paso horizontal luego vertical hacia start
      let cx = ob.x;
      let cy = ob.y;
      const sx = Math.max(1, Math.min(w - 2, start.x));
      const sy = Math.max(1, Math.min(h - 2, start.y));
      while (cx !== sx) {
        cx += cx < sx ? 1 : -1;
        if (cx > 0 && cx < w - 1 && cy > 0 && cy < h - 1) setTileChar(mapa, cx, cy, '.');
      }
      while (cy !== sy) {
        cy += cy < sy ? 1 : -1;
        if (cx > 0 && cx < w - 1 && cy > 0 && cy < h - 1) setTileChar(mapa, cx, cy, '.');
      }
      vis = bfs();
    }
    return true;
  }

  function generarDisposicionInterna(semilla) {
    const S = Juego.semilla;
    const datos = Juego.datos;
    const variantesElegidas = {};
    const anclajesSitios = {};
    const anclajesNpcs = {};

    const principales = (datos.MAPAS || [])
      .filter((m) => m.id !== 'hub_encrucijada' && !m.esSubzona)
      .slice()
      .sort((a, b) => a.id.localeCompare(b.id));

    for (const m of principales) {
      const rngDisp = S.rng('mundo:disposicion:' + m.id, semilla);
      const variantes =
        m.ancho === 36 && m.alto === 24
          ? ['v0_estandar', 'v1_cauces_desplazados', 'v2_paso_ampliado']
          : m.id === 'mapa_china'
            ? ['v0_base', 'v1_terrazas', 'v2_sendero_lago']
            : ['v0_base'];

      const variante = S.elegir(rngDisp, variantes);
      variantesElegidas[m.id] = variante;

      const hallazgosMapa = (datos.HALLAZGOS && datos.HALLAZGOS[m.id]) || [];
      const protBase = recogerProtegidosMapa(m, hallazgosMapa);
      aplicarVarianteTerreno(m, variante, rngDisp, protBase);

      // Asegurar que ningún hallazgo quedó sobre tile no transitable
      for (const h of hallazgosMapa) {
        if (!h.posicion) continue;
        if (!esTileTransitableRaw(m, h.posicion.x, h.posicion.y)) {
          setTileChar(m, h.posicion.x, h.posicion.y, ',');
        }
      }

      // Anclajes seguros para sitios móviles del mapa principal (excluyendo cuevas/cámaras especiales de china con coordenadas en lore)
      const sitiosMapa = (datos.SITIOS || [])
        .filter((s) => s.mapa === m.id && s.posicion)
        .sort((a, b) => a.id.localeCompare(b.id));
      const npcsMapa = (datos.NPCS || [])
        .filter((n) => n.mapa === m.id && n.posicion)
        .sort((a, b) => a.id.localeCompare(b.id));

      const ocupadosDin = recogerProtegidosMapa(m, hallazgosMapa);
      // Guardar las posiciones actuales originales y luego liberar cada elemento móvil antes de re-anclar
      const esMapaEstandar36 = m.ancho === 36 && m.alto === 24 && m.id !== 'mapa_nordica_fiordo' && m.id !== 'mapa_mexica_volcan';

      if (esMapaEstandar36) {
        for (const s of sitiosMapa) {
          // Sitios compatibles con re-anclaje manteniendo su zona original
          const sx = s.posicion.x;
          const sy = s.posicion.y;
          const candidatos = [
            { x: sx, y: sy },
            { x: sx + 1, y: sy },
            { x: sx - 1, y: sy },
            { x: sx, y: sy + 1 },
            { x: sx, y: sy - 1 }
          ].filter(
            (p) =>
              p.x > 1 &&
              p.x < m.ancho - 2 &&
              p.y > 1 &&
              p.y < m.alto - 2 &&
              !esZonaCorredorPrincipal(m, p.x, p.y) &&
              esTileTransitableRaw(m, p.x, p.y) &&
              (!ocupadosDin.has(p.x + ',' + p.y) || (p.x === sx && p.y === sy))
          );

          if (candidatos.length > 0) {
            const elegido = S.elegir(rngDisp, candidatos);
            s.posicion.x = elegido.x;
            s.posicion.y = elegido.y;
            ocupadosDin.add(elegido.x + ',' + elegido.y);
            anclajesSitios[s.id] = { x: elegido.x, y: elegido.y };

            // Si abre subzona cueva/cámara, mantener spawn de retorno adyacente válido
            if (s.tipo === 'cueva' && m.spawns && m.spawns.desde_cueva) {
              const adjC = [
                { x: elegido.x, y: elegido.y + 1 },
                { x: elegido.x, y: elegido.y - 1 },
                { x: elegido.x + 1, y: elegido.y },
                { x: elegido.x - 1, y: elegido.y }
              ].find((a) => esTileTransitableRaw(m, a.x, a.y));
              if (adjC) m.spawns.desde_cueva = adjC;
            } else if (s.tipo === 'camara' && m.spawns && m.spawns.desde_camara) {
              const adjM = [
                { x: elegido.x, y: elegido.y + 1 },
                { x: elegido.x, y: elegido.y - 1 },
                { x: elegido.x - 1, y: elegido.y },
                { x: elegido.x + 1, y: elegido.y }
              ].find((a) => esTileTransitableRaw(m, a.x, a.y));
              if (adjM) m.spawns.desde_camara = adjM;
            }
          }
        }

        for (const n of npcsMapa) {
          const nx = n.posicion.x;
          const ny = n.posicion.y;
          const candidatosN = [
            { x: nx, y: ny },
            { x: nx + 1, y: ny },
            { x: nx - 1, y: ny },
            { x: nx, y: ny + 1 }
          ].filter(
            (p) =>
              p.x > 1 &&
              p.x < m.ancho - 2 &&
              p.y > 1 &&
              p.y < m.alto - 2 &&
              !esZonaCorredorPrincipal(m, p.x, p.y) &&
              esTileTransitableRaw(m, p.x, p.y) &&
              (!ocupadosDin.has(p.x + ',' + p.y) || (p.x === nx && p.y === ny))
          );
          if (candidatosN.length > 0) {
            const elegidoN = S.elegir(rngDisp, candidatosN);
            n.posicion.x = elegidoN.x;
            n.posicion.y = elegidoN.y;
            ocupadosDin.add(elegidoN.x + ',' + elegidoN.y);
            anclajesNpcs[n.id] = { x: elegidoN.x, y: elegidoN.y };
          }
        }
      }

      // Sembrar grupos de decoración cultural usando el kit existente sin bloquear pasillos ni puntos
      const cultKey = obtenerClaveCulturaDec(m.cultura);
      const kit = (datos.DECORACION && datos.DECORACION[cultKey]) || null;
      if (kit) {
        const clavesKit = Object.keys(kit).sort();
        if (clavesKit.length > 0) {
          const decPosSet = new Set((m.decoraciones || []).map((d) => d.x + ',' + d.y));
          for (const s of sitiosMapa) if (s.posicion) ocupadosDin.add(s.posicion.x + ',' + s.posicion.y);
          for (const n of npcsMapa) if (n.posicion) ocupadosDin.add(n.posicion.x + ',' + n.posicion.y);

          let gruposAgregados = 0;
          for (let intento = 0; intento < 18 && gruposAgregados < 3; intento++) {
            const gx = S.entero(rngDisp, 2, m.ancho - 3);
            const gy = S.entero(rngDisp, 2, m.alto - 3);
            const keyG = gx + ',' + gy;
            if (
              esZonaCorredorPrincipal(m, gx, gy) ||
              ocupadosDin.has(keyG) ||
              decPosSet.has(keyG) ||
              !esTileTransitableRaw(m, gx, gy)
            ) {
              continue;
            }
            const tipoDec = S.elegir(rngDisp, clavesKit);
            m.decoraciones = m.decoraciones || [];
            m.decoraciones.push({ tipo: tipoDec, cultura: cultKey, x: gx, y: gy });
            decPosSet.add(keyG);
            gruposAgregados++;
          }
        }
      }

      asegurarCaminabilidadMapa(m, sitiosMapa, npcsMapa);
    }

    return {
      variantes: variantesElegidas,
      sitios: anclajesSitios,
      npcs: anclajesNpcs,
      hash: hashCorto({ v: variantesElegidas, s: anclajesSitios, n: anclajesNpcs })
    };
  }

  function obtenerRutasDesde(mapaId) {
    const mapa = (Juego.datos.MAPAS || []).find((m) => m.id === mapaId);
    if (!mapa) return [];
    const mapById = new Map((Juego.datos.MAPAS || []).map((m) => [m.id, m]));
    const rutas = [];

    for (const c of mapa.conexiones || []) {
      const dest = mapById.get(c.destinoMapa);
      if (!dest) continue;
      const meta = direccionDesdeCoords(mapa, c.x, c.y);
      rutas.push({
        tipo: c.tipo || 'puerta',
        direccion: meta.dir,
        destinoId: dest.id,
        destinoNombre: dest.nombre,
        cultura: dest.cultura || 'Central',
        texto: 'Al ' + meta.dir + ' conduce a ' + dest.nombre
      });
    }
    for (const o of mapa.objetos || []) {
      if (o.tipo !== 'atajo' || !o.destinoMapa || o.destinoMapa === mapa.id) continue;
      const dest = mapById.get(o.destinoMapa);
      if (!dest) continue;
      const meta = direccionDesdeCoords(mapa, o.x, o.y);
      rutas.push({
        tipo: 'atajo',
        direccion: meta.dir,
        destinoId: dest.id,
        destinoNombre: dest.nombre,
        cultura: dest.cultura || 'Central',
        texto: 'Atajo (' + meta.dir + ') hacia ' + dest.nombre
      });
    }
    return rutas;
  }

  function formatearRuta(origenId, destinoId) {
    const rutas = obtenerRutasDesde(origenId);
    const enc = rutas.find((r) => r.destinoId === destinoId);
    if (enc) return enc.texto;
    const orig = (Juego.datos.MAPAS || []).find((m) => m.id === origenId);
    const dest = (Juego.datos.MAPAS || []).find((m) => m.id === destinoId);
    return (orig ? orig.nombre : origenId) + ' enlaza con ' + (dest ? dest.nombre : destinoId);
  }

  function verificarTopologiaYConectividad() {
    const mapas = Juego.datos.MAPAS || [];
    const mapById = new Map(mapas.map((m) => [m.id, m]));
    const adj = new Map();
    for (const m of mapas) adj.set(m.id, new Set());

    for (const m of mapas) {
      for (const c of m.conexiones || []) {
        if (c.destinoMapa && mapById.has(c.destinoMapa)) {
          adj.get(m.id).add(c.destinoMapa);
        }
      }
      for (const o of m.objetos || []) {
        if (o.tipo === 'atajo' && o.destinoMapa && mapById.has(o.destinoMapa)) {
          adj.get(m.id).add(o.destinoMapa);
        }
      }
    }
    for (const s of Juego.datos.SITIOS || []) {
      if (s.mapa && s.destinoMapa && mapById.has(s.mapa) && mapById.has(s.destinoMapa)) {
        adj.get(s.mapa).add(s.destinoMapa);
      }
    }

    // BFS desde hub_encrucijada
    const dist = new Map();
    const q = [Juego.config.MAPA_INICIAL];
    dist.set(Juego.config.MAPA_INICIAL, 0);
    for (let head = 0; head < q.length; head++) {
      const cur = q[head];
      const dCur = dist.get(cur);
      for (const vec of adj.get(cur) || []) {
        if (!dist.has(vec)) {
          dist.set(vec, dCur + 1);
          q.push(vec);
        }
      }
    }

    const principales = obtenerMapasPrincipalesOrdenados();
    const maxSaltosCentro = (Juego.config.MUNDO && Juego.config.MUNDO.MAX_SALTOS_DESDE_CENTRO) || 2;
    const maxSaltosVecino = (Juego.config.MUNDO && Juego.config.MUNDO.MAX_SALTOS_VECINO_OTRA_CULTURA) || 2;

    const errores = [];
    for (const m of mapas) {
      if (!dist.has(m.id)) errores.push('Mapa inalcanzable: ' + m.id);
    }
    for (const mp of principales) {
      const d = dist.get(mp.id);
      if (d == null || d > maxSaltosCentro) {
        errores.push('Distancia desde centro > ' + maxSaltosCentro + ' en ' + mp.id + ' (' + d + ')');
      }
      // Verificar que existe algún mapa de otra cultura alcanzable en <= maxSaltosVecino saltos desde mp
      const qC = [{ id: mp.id, d: 0 }];
      const visC = new Set([mp.id]);
      let vecinoOtra = false;
      for (let h = 0; h < qC.length; h++) {
        const it = qC[h];
        const mObj = mapById.get(it.id);
        if (it.id !== mp.id && mObj && mObj.cultura && mObj.cultura !== mp.cultura) {
          vecinoOtra = true;
          break;
        }
        if (it.d >= maxSaltosVecino) continue;
        for (const nx of adj.get(it.id) || []) {
          if (!visC.has(nx)) {
            visC.add(nx);
            qC.push({ id: nx, d: it.d + 1 });
          }
        }
      }
      if (!vecinoOtra) {
        errores.push('Sin vecino de otra cultura a <= ' + maxSaltosVecino + ' saltos desde ' + mp.id);
      }
    }

    return {
      ok: errores.length === 0,
      totalMapasAlcanzables: dist.size,
      totalMapas: mapas.length,
      errores: errores
    };
  }

  function generarYAplicarMundo(semillaEntrada, opciones) {
    const t0 = typeof performance !== 'undefined' && performance.now ? performance.now() : Date.now();
    const opts = opciones || {};
    const S = Juego.semilla;
    capturarSnapshotClasico();
    restaurarMundoClasico();

    const verDatos =
      typeof opts.versionDatos === 'number'
        ? opts.versionDatos
        : S && typeof S.versionActual === 'function'
          ? S.versionActual()
          : 2;
    const semilla = S && typeof S.establecer === 'function' ? S.establecer(semillaEntrada, verDatos) : String(semillaEntrada || 'CLASICO');
    const codigo = S && typeof S.codigoCompartible === 'function' ? S.codigoCompartible(semilla, verDatos) : 'V' + verDatos + ':' + semilla;

    let topologia = null;
    let disposicion = null;

    if (!opts.esMundoClasico) {
      topologia = aplicarTopologiaSembrada(semilla);
      disposicion = generarDisposicionInterna(semilla);
      if (Juego.mapa && typeof Juego.mapa.refrescarPlantillasDesdeMundoActual === 'function') {
        Juego.mapa.refrescarPlantillasDesdeMundoActual();
      }
      if (Juego.mapa && typeof Juego.mapa.invalidarCacheReparto === 'function') {
        Juego.mapa.invalidarCacheReparto();
      }
    }

    if (Juego.puzles && typeof Juego.puzles.prepararInstanciasMundo === 'function') {
      if (
        Juego.estado &&
        !opts.conservarPuzles &&
        !(opts.opcionesReparto && opts.opcionesReparto.repartoPrevio)
      ) {
        Juego.estado.puzlesInstancias = {};
      }
      Juego.puzles.prepararInstanciasMundo(semilla);
    }

    let reparto = null;
    if (Juego.mapa && typeof Juego.mapa.generarReparto === 'function') {
      reparto = Juego.mapa.generarReparto(semilla, opts.opcionesReparto || {});
      if (typeof Juego.mapa.aplicarRepartoAlMundo === 'function') {
        Juego.mapa.aplicarRepartoAlMundo(reparto);
      }
    }

    const puzHash = hashCorto(
      Object.keys((Juego.estado && Juego.estado.puzlesInstancias) || {})
        .sort()
        .map((k) => {
          const ins = Juego.estado.puzlesInstancias[k];
          return k + ':' + (ins ? ins.plantillaId + ':' + ins.nombre + ':' + JSON.stringify(ins.solucion) : '');
        })
    );
    const cartasHash = hashCorto(
      ((reparto && reparto.asignacionesCartas) || []).map((a) => a.cartaId + '@' + a.hallazgoId)
    );

    const t1 = typeof performance !== 'undefined' && performance.now ? performance.now() : Date.now();
    estadoMundoActivo = {
      semilla: semilla,
      codigo: codigo,
      versionDatos: verDatos,
      esMundoClasico: Boolean(opts.esMundoClasico),
      topologia: topologia,
      disposicion: disposicion,
      reparto: reparto,
      hashes: {
        topologia: topologia ? topologia.hash : 'clasico',
        disposicion: disposicion ? disposicion.hash : 'clasico',
        cartas: cartasHash,
        puzles: puzHash
      },
      tiempoMs: Number((t1 - t0).toFixed(2))
    };

    if (Juego.estado) {
      Juego.estado.reparto = reparto;
      Juego.estado.versionDatosMundo = verDatos;
      Juego.estado.mundoGenerado = {
        versionDatos: verDatos,
        esMundoClasico: Boolean(opts.esMundoClasico),
        topologiaHash: estadoMundoActivo.hashes.topologia,
        disposicionHash: estadoMundoActivo.hashes.disposicion
      };
    }

    if (Juego.mapa && typeof Juego.mapa.cargarMapaActivo === 'function' && Juego.estado) {
      Juego.mapa.cargarMapaActivo(Juego.estado.mapaActual);
    }
    return estadoMundoActivo;
  }

  function calcularDistanciaMundos(resA, resB) {
    if (!resA || !resB) return { topologia: 0, disposicion: 0, cartas: 0, puzles: 0, total: 0 };
    const topA = (resA.topologia && resA.topologia.ordenCulturas) || [];
    const topB = (resB.topologia && resB.topologia.ordenCulturas) || [];
    let diffTop = 0;
    const lenTop = Math.max(topA.length, topB.length, 1);
    for (let i = 0; i < lenTop; i++) if (topA[i] !== topB[i]) diffTop++;
    const dTop = diffTop / lenTop;

    const varA = (resA.disposicion && resA.disposicion.variantes) || {};
    const varB = (resB.disposicion && resB.disposicion.variantes) || {};
    const sitA = (resA.disposicion && resA.disposicion.sitios) || {};
    const sitB = (resB.disposicion && resB.disposicion.sitios) || {};
    let diffDisp = 0;
    let totDisp = 0;
    for (const k of Object.keys(varA)) {
      totDisp++;
      if (varA[k] !== varB[k]) diffDisp++;
    }
    for (const k of Object.keys(sitA)) {
      totDisp++;
      const a = sitA[k];
      const b = sitB[k];
      if (!b || a.x !== b.x || a.y !== b.y) diffDisp++;
    }
    const dDisp = totDisp > 0 ? diffDisp / totDisp : 0;

    const cartA = new Map(((resA.reparto && resA.reparto.asignacionesCartas) || []).map((a) => [a.cartaId, a.hallazgoId]));
    const cartB = new Map(((resB.reparto && resB.reparto.asignacionesCartas) || []).map((a) => [a.cartaId, a.hallazgoId]));
    let diffCart = 0;
    const totCart = Math.max(cartA.size, 1);
    for (const [id, hall] of cartA.entries()) {
      if (cartB.get(id) !== hall) diffCart++;
    }
    const dCart = diffCart / totCart;

    const dPuz = resA.hashes && resB.hashes && resA.hashes.puzles !== resB.hashes.puzles ? 1 : 0;

    return {
      topologia: Number(dTop.toFixed(4)),
      disposicion: Number(dDisp.toFixed(4)),
      cartas: Number(dCart.toFixed(4)),
      puzles: dPuz,
      total: Number(((dTop + dDisp + dCart + dPuz) / 4).toFixed(4))
    };
  }

  function obtenerEstadoMundo() {
    return estadoMundoActivo;
  }

  Juego.mundo = Object.assign(Juego.mundo || {}, {
    capturarSnapshotClasico: capturarSnapshotClasico,
    restaurarMundoClasico: restaurarMundoClasico,
    construirCatalogoConectores: construirCatalogoConectores,
    generarYAplicarMundo: generarYAplicarMundo,
    verificarTopologiaYConectividad: verificarTopologiaYConectividad,
    obtenerRutasDesde: obtenerRutasDesde,
    formatearRuta: formatearRuta,
    calcularDistanciaMundos: calcularDistanciaMundos,
    obtenerEstadoMundo: obtenerEstadoMundo
  });
})();

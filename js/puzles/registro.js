// === MARCO DE PUZZLES GENERATIVOS: REGISTRO, INSTANCIACION Y FRAGMENTOS ===
(function () {
  'use strict';
  const Juego = window.Juego;

  const plantillasPorId = new Map();
  const ordenRegistro = [];
  let plantillasEstaticasCache = null;

  function clonar(obj) {
    return obj == null ? obj : JSON.parse(JSON.stringify(obj));
  }

  function obtenerCfgPuzles() {
    return (Juego.config && Juego.config.PUZLES) || {
      VERSION_DATOS: 1,
      COSTO_PISTA_NIVEL_3: 10,
      MAX_REPETICIONES_POR_MAPA: 2,
      NO_REPETIR_SEGUIDOS: true,
      TIEMPO_MAX_GENERACION_MS: 50,
      FRAGMENTOS_MIN: 2,
      FRAGMENTOS_MAX: 3
    };
  }

  function asegurarPlantillasEstaticas() {
    if (plantillasEstaticasCache) return plantillasEstaticasCache;
    plantillasEstaticasCache = new Map();
    for (const p of Juego.datos.PUZZLES || []) {
      plantillasEstaticasCache.set(p.id, clonar(p));
    }
    return plantillasEstaticasCache;
  }

  function registrarPlantilla(def) {
    if (!def || !def.id || typeof def.generar !== 'function' || typeof def.resolver !== 'function' || typeof def.validar !== 'function') {
      throw new Error('Plantilla de puzzle inválida: faltan métodos obligatorios del contrato.');
    }
    if (typeof def.pistasSuficientes !== 'function') {
      throw new Error('Plantilla "' + def.id + '" debe definir pistasSuficientes(instancia).');
    }
    plantillasPorId.set(def.id, def);
    if (!ordenRegistro.includes(def.id)) {
      ordenRegistro.push(def.id);
    }
    return def;
  }

  function obtenerPlantilla(id) {
    return plantillasPorId.get(id) || null;
  }

  function listarPlantillas(incluirMigradas) {
    const res = [];
    for (const id of ordenRegistro) {
      const p = plantillasPorId.get(id);
      if (!p) continue;
      if (!incluirMigradas && p.esMigrada) continue;
      res.push(p);
    }
    return res;
  }

  function obtenerPielCultural(cultura) {
    if (Juego.datos && typeof Juego.datos.obtenerPielCultural === 'function') {
      return Juego.datos.obtenerPielCultural(cultura);
    }
    return {
      cultura: cultura || 'Central',
      colorAcento: '#38bdf8',
      material: 'piedra tallada',
      recipiente: 'pedestal antiguo',
      soporte: 'losa grabada',
      nombresObjetos: ['Sello', 'Lente', 'Piedra', 'Llave', 'Broche', 'Vasija'],
      guardianesLocales: ['Guardia', 'Vigía', 'Artesano', 'Cronista'],
      nombresSalas: ['Atrio', 'Galería', 'Pasaje', 'Recinto', 'Cámara'],
      fasesCiclo: ['Alba', 'Cenit', 'Ocaso', 'Penumbra'],
      motivosMosaico: ['Espiral', 'Rombo', 'Arco', 'Estrella'],
      glifosPreferidos: ['g_espiral', 'g_rombo', 'g_triangulo', 'g_arco', 'g_estrella', 'g_ondas', 'g_cruz_geom', 'g_creciente'],
      plantillasPermitidas: []
    };
  }

  function esTileTransitableEnMapa(mapa, x, y) {
    const cfg = Juego.config;
    if (!mapa || y < 0 || y >= mapa.alto || x < 0 || x >= mapa.ancho) return false;
    const row = mapa.tiles && mapa.tiles[y];
    const ch = row ? row[x] : null;
    const t = ch in cfg.TILE_CHARS ? cfg.TILE_CHARS[ch] : null;
    return t !== null && cfg.TILE_INFO[t] && !cfg.TILE_INFO[t].solido;
  }

  function resolverContextoSlot(slotId) {
    const datos = Juego.datos || {};
    const estaticas = asegurarPlantillasEstaticas();
    const basePuzzle = estaticas.get(slotId) || (datos.PUZZLES || []).find((p) => p.id === slotId) || null;
    const sitio = (datos.SITIOS || []).find((s) => s.puzzleId === slotId) || null;
    const mapa = sitio
      ? (datos.MAPAS || []).find((m) => m.id === sitio.mapa) || null
      : (datos.MAPAS || [])[0] || null;
    const mapaPadre = mapa && mapa.esSubzona && mapa.mapaPadre
      ? (datos.MAPAS || []).find((m) => m.id === mapa.mapaPadre) || null
      : null;

    const cultura =
      (mapa && mapa.cultura) ||
      (mapaPadre && mapaPadre.cultura) ||
      'Central';

    // Mapas seguros accesibles antes de resolver el puzzle actual (mapa actual y su mapaPadre si es subzona)
    const mapasSeguros = [];
    if (mapa) mapasSeguros.push(mapa);
    if (mapaPadre && !mapasSeguros.includes(mapaPadre)) mapasSeguros.push(mapaPadre);
    const idsSeguros = new Set(mapasSeguros.map((m) => m.id));

    // Puntos de referencia reales en el mapa para mapa_tesoro u otros puzzles espaciales
    const mapaRef = mapaPadre && (mapa.esSubzona || (sitiosCountEnMapa(mapa.id) < 2)) ? mapaPadre : mapa;
    const sitiosRef = (datos.SITIOS || []).filter(
      (s) => s.mapa === (mapaRef && mapaRef.id) && s.id !== (sitio && sitio.id) && s.posicion
    );

    // Candidatos seguros para fragmentos (sitios sin puzzle y NPCs no detrás del puzzle)
    const sitiosFragmento = (datos.SITIOS || []).filter(
      (s) =>
        idsSeguros.has(s.mapa) &&
        s.id !== (sitio && sitio.id) &&
        !s.puzzleId &&
        (!s.condicion || s.condicion.tipo !== 'puzzle' || s.condicion.id !== slotId) &&
        s.tipo !== 'cueva' &&
        s.tipo !== 'camara'
    );
    const npcsFragmento = (datos.NPCS || []).filter((n) => {
      if (!n.posicion || !idsSeguros.has(n.mapa)) return false;
      const rol = n.tipo || n.rol;
      return rol !== 'estratega' && rol !== 'mercader';
    });

    const dificultadSugerida =
      basePuzzle && basePuzzle.tipo === 'secuencia'
        ? 2
        : basePuzzle && basePuzzle.tipo === 'alineacion'
          ? 2
          : 1;

    return {
      slotId: slotId,
      sitio: sitio,
      mapa: mapa,
      mapaPadre: mapaPadre,
      mapaRef: mapaRef,
      cultura: cultura,
      piel: obtenerPielCultural(cultura),
      basePuzzle: basePuzzle,
      sitiosRef: sitiosRef,
      sitiosFragmento: sitiosFragmento,
      npcsFragmento: npcsFragmento,
      dificultad: dificultadSugerida
    };
  }

  function sitiosCountEnMapa(mapaId) {
    return (Juego.datos.SITIOS || []).filter((s) => s.mapa === mapaId).length;
  }

  function elegirPlantillaParaSlot(slotId, contexto, rng, historialMapa) {
    const cfgP = obtenerCfgPuzles();
    const piel = (contexto && contexto.piel) || obtenerPielCultural(contexto && contexto.cultura);
    const cultura = (contexto && contexto.cultura) || 'Central';
    const matrizCult =
      Juego.datos && Juego.datos.MATRIZ_PLANTILLAS_CULTURA && Juego.datos.MATRIZ_PLANTILLAS_CULTURA[cultura];
    const S = Juego.semilla;

    // Priorizar plantillas generativas nuevas permitidas por la piel y la matriz cultural
    let candidatas = listarPlantillas(false).filter((p) => {
      if (matrizCult && matrizCult[p.id] && !matrizCult[p.id].compatible) {
        return false;
      }
      if (Array.isArray(piel.plantillasPermitidas) && piel.plantillasPermitidas.length > 0) {
        return piel.plantillasPermitidas.includes(p.id);
      }
      return true;
    });

    if (candidatas.length < 4) {
      candidatas = listarPlantillas(true);
    }

    // Evitar mapa_tesoro si el mapa de referencia no tiene suficientes referencias espaciales
    candidatas = candidatas.filter((p) => {
      if (p.id === 'mapa_tesoro') {
        return contexto && contexto.mapaRef && Array.isArray(contexto.sitiosRef) && contexto.sitiosRef.length >= 1;
      }
      return true;
    });

    if (historialMapa && Array.isArray(historialMapa.usadas)) {
      const ultima = historialMapa.usadas[historialMapa.usadas.length - 1];
      const conteo = new Map();
      for (const u of historialMapa.usadas) conteo.set(u, (conteo.get(u) || 0) + 1);
      const filtradas = candidatas.filter((p) => {
        if (cfgP.NO_REPETIR_SEGUIDOS && p.id === ultima) return false;
        if ((conteo.get(p.id) || 0) >= (cfgP.MAX_REPETICIONES_POR_MAPA || 2)) return false;
        return true;
      });
      if (filtradas.length > 0) candidatas = filtradas;
    }

    if (contexto && typeof contexto.forzarPlantillaId === 'string') {
      const forzada = obtenerPlantilla(contexto.forzarPlantillaId);
      if (forzada) return forzada;
    }

    if (candidatas.length === 0) return null;
    return S && typeof rng === 'function' ? S.elegir(rng, candidatas) : candidatas[0];
  }

  function distribuirFragmentosPistas(resultadoGen, plantilla, slotId, contexto, rng) {
    const S = Juego.semilla;
    const fragmentsRaw = Array.isArray(resultadoGen.instancia && resultadoGen.instancia.fragmentos)
      ? resultadoGen.instancia.fragmentos
      : null;

    const piezasBase = [];
    if (fragmentsRaw && fragmentsRaw.length >= 2) {
      for (let i = 0; i < Math.min(3, fragmentsRaw.length); i++) {
        piezasBase.push(fragmentsRaw[i]);
      }
    } else {
      const pistas = resultadoGen.pistas || [];
      piezasBase.push({
        titulo: 'Fragmento I · ' + plantilla.nombre,
        texto: pistas[0] || 'Observa los trazos grabados en el recinto.',
        dibujo: Juego.datos.serializarDibujoGlifos
          ? Juego.datos.serializarDibujoGlifos(
              [contexto.piel.glifosPreferidos[0], contexto.piel.glifosPreferidos[1]],
              'Trazo I',
              contexto.piel.colorAcento
            )
          : null
      });
      piezasBase.push({
        titulo: 'Fragmento II · ' + plantilla.nombre,
        texto: pistas[1] || 'Aplica la regla sin apresurarte.',
        dibujo: Juego.datos.serializarDibujoGlifos
          ? Juego.datos.serializarDibujoGlifos(
              [contexto.piel.glifosPreferidos[2]],
              'Trazo II',
              contexto.piel.colorAcento
            )
          : null
      });
    }

    const destinos = [];
    for (const s of contexto.sitiosFragmento || []) {
      destinos.push({
        tipo: 'sitio',
        id: s.id,
        mapa: s.mapa,
        nombre: s.nombre
      });
    }
    for (const n of contexto.npcsFragmento || []) {
      destinos.push({
        tipo: 'npc',
        id: n.id,
        mapa: n.mapa,
        nombre: n.nombre
      });
    }

    const barajados = S && typeof rng === 'function' ? S.barajar(rng, destinos) : destinos.slice();
    const fragmentos = [];

    for (let i = 0; i < piezasBase.length; i++) {
      const pBase = piezasBase[i];
      const dest = barajados.length > 0 ? barajados[i % barajados.length] : null;
      fragmentos.push({
        id: 'frag_' + slotId + '_' + (i + 1),
        slotId: slotId,
        indice: i + 1,
        titulo: pBase.titulo || 'Pista (' + (i + 1) + '/' + piezasBase.length + ')',
        texto: pBase.texto || '',
        dibujo: pBase.dibujo || null,
        ubicacionTipo: dest ? dest.tipo : 'diario',
        ubicacionId: dest ? dest.id : null,
        ubicacionNombre: dest ? dest.nombre : 'Registro de campo',
        mapa: dest ? dest.mapa : (contexto.mapa && contexto.mapa.id) || 'hub_encrucijada'
      });
    }
    return fragmentos;
  }

  function crearInstanciaDesdePlantilla(plantilla, slotId, contexto, rng) {
    const t0 = typeof performance !== 'undefined' && performance.now ? performance.now() : Date.now();
    const generado = plantilla.generar(rng, contexto);
    const solucionVerif = plantilla.resolver(generado.instancia);
    const valCheck = plantilla.validar(generado.instancia, solucionVerif);
    const sufPistas = plantilla.pistasSuficientes(generado.instancia);
    const t1 = typeof performance !== 'undefined' && performance.now ? performance.now() : Date.now();

    if (!valCheck || !valCheck.correcto || !sufPistas) {
      return { ok: false, generado: generado, tiempoMs: t1 - t0 };
    }

    const fragmentos = distribuirFragmentosPistas(generado, plantilla, slotId, contexto, rng);
    const piel = contexto.piel || obtenerPielCultural(contexto.cultura);
    const base = contexto.basePuzzle || {};

    return {
      ok: true,
      tiempoMs: t1 - t0,
      datos: {
        id: slotId,
        slotId: slotId,
        plantillaId: plantilla.id,
        tipo: plantilla.id,
        nombre:
          (generado.reglasUI && generado.reglasUI.titulo) ||
          plantilla.nombre + ' (' + piel.cultura + ')',
        descripcion:
          (generado.reglasUI && generado.reglasUI.instrucciones) ||
          'Resuelve el mecanismo siguiendo las pistas.',
        dificultad: plantilla.dificultad || contexto.dificultad || 1,
        cultura: piel.cultura,
        colorAcento: piel.colorAcento,
        instancia: generado.instancia,
        solucion: solucionVerif,
        pistas: clonar(generado.pistas || []),
        reglasUI: clonar(generado.reglasUI || {}),
        fragmentos: fragmentos,
        inscripcionesRelacionadas: clonar(base.inscripcionesRelacionadas || []),
        recompensa: clonar(base.recompensa || {}),
        elementos: [],
        esGenerativo: true
      }
    };
  }

  function generarConSubsemillas(plantilla, slotId, contexto, semillaSlot) {
    const S = Juego.semilla;
    for (let intento = 0; intento < 12; intento++) {
      const ctxStr = intento === 0 ? 'puzle:' + slotId : 'puzle:' + slotId + ':r' + intento;
      const rng = S
        ? S.rng(ctxStr, semillaSlot)
        : () => 0.37;
      const res = crearInstanciaDesdePlantilla(plantilla, slotId, contexto, rng);
      if (res.ok) return res.datos;
    }
    return null;
  }

  /**
   * Contrato público con Prompt C y módulo de mapas:
   * devuelve una instancia lista para jugar del slotId.
   * Si ya existe en Juego.estado.puzlesInstancias, la reutiliza sin regenerar al recargar.
   */
  function instanciar(slotId, rng, contextoOpcional) {
    const opts = contextoOpcional || {};
    if (
      !opts.ignorarEstado &&
      Juego.estado &&
      Juego.estado.puzlesInstancias &&
      Juego.estado.puzlesInstancias[slotId]
    ) {
      return Juego.estado.puzlesInstancias[slotId];
    }

    const contexto = resolverContextoSlot(slotId);
    if (opts.forzarPlantillaId) contexto.forzarPlantillaId = opts.forzarPlantillaId;
    const S = Juego.semilla;
    const semillaBase =
      opts.semilla ||
      (Juego.estado && Juego.estado.semilla) ||
      (S && typeof S.actual === 'function' ? S.actual() : 'MITO-PUZLE');

    const rngEleccion =
      typeof rng === 'function'
        ? rng
        : S
          ? S.rng('eleccion_plantilla:' + slotId, semillaBase)
          : () => 0.25;

    const historial = opts.historialMapa || null;
    const plantilla = elegirPlantillaParaSlot(slotId, contexto, rngEleccion, historial);
    let resultado = plantilla
      ? generarConSubsemillas(plantilla, slotId, contexto, semillaBase)
      : null;

    if (!resultado) {
      // Respaldo garantizado sobre plantilla clásica migrada o primera plantilla disponible
      const respaldo = listarPlantillas(true)[0];
      if (respaldo) {
        resultado = generarConSubsemillas(respaldo, slotId, contexto, semillaBase);
      }
    }

    if (resultado && !opts.sinPersistir && Juego.estado) {
      if (!Juego.estado.puzlesInstancias) Juego.estado.puzlesInstancias = {};
      Juego.estado.puzlesInstancias[slotId] = resultado;
    }
    return resultado;
  }

  function prepararInstanciasMundo(semilla) {
    const estaticas = asegurarPlantillasEstaticas();
    if (!Juego.estado) return 0;
    if (!Juego.estado.puzlesInstancias) Juego.estado.puzlesInstancias = {};

    const historialPorMapa = new Map();
    let nuevos = 0;

    for (const [slotId] of estaticas.entries()) {
      if (Juego.estado.puzlesInstancias[slotId]) {
        const prev = Juego.estado.puzlesInstancias[slotId];
        const ctxPrev = resolverContextoSlot(slotId);
        const mKey = (ctxPrev.mapa && ctxPrev.mapa.id) || 'global';
        if (!historialPorMapa.has(mKey)) historialPorMapa.set(mKey, { usadas: [] });
        historialPorMapa.get(mKey).usadas.push(prev.plantillaId);
        continue;
      }

      const ctx = resolverContextoSlot(slotId);
      const mKey = (ctx.mapa && ctx.mapa.id) || 'global';
      if (!historialPorMapa.has(mKey)) historialPorMapa.set(mKey, { usadas: [] });
      const hist = historialPorMapa.get(mKey);
      const inst = instanciar(slotId, null, {
        semilla: semilla,
        historialMapa: hist
      });
      if (inst) {
        hist.usadas.push(inst.plantillaId);
        nuevos++;
      }
    }
    return nuevos;
  }

  function obtenerInstanciaActiva(slotId) {
    if (Juego.estado && Juego.estado.puzlesInstancias && Juego.estado.puzlesInstancias[slotId]) {
      return Juego.estado.puzlesInstancias[slotId];
    }
    return instanciar(slotId, null, {});
  }

  function obtenerFragmentosDeUbicacion(tipo, ubicacionId) {
    if (!ubicacionId || !Juego.estado || !Juego.estado.puzlesInstancias) return [];
    const encontrados = [];
    for (const inst of Object.values(Juego.estado.puzlesInstancias)) {
      if (!inst || !Array.isArray(inst.fragmentos)) continue;
      for (const frag of inst.fragmentos) {
        if (frag.ubicacionTipo === tipo && frag.ubicacionId === ubicacionId) {
          encontrados.push(frag);
        }
      }
    }
    return encontrados;
  }

  function obtenerFragmentosDeSitio(sitioId) {
    return obtenerFragmentosDeUbicacion('sitio', sitioId);
  }

  function obtenerFragmentosDeNpc(npcId) {
    return obtenerFragmentosDeUbicacion('npc', npcId);
  }

  Juego.puzles = Object.assign(Juego.puzles || {}, {
    obtenerCfgPuzles: obtenerCfgPuzles,
    asegurarPlantillasEstaticas: asegurarPlantillasEstaticas,
    registrarPlantilla: registrarPlantilla,
    obtenerPlantilla: obtenerPlantilla,
    listarPlantillas: listarPlantillas,
    obtenerPielCultural: obtenerPielCultural,
    esTileTransitableEnMapa: esTileTransitableEnMapa,
    resolverContextoSlot: resolverContextoSlot,
    elegirPlantillaParaSlot: elegirPlantillaParaSlot,
    crearInstanciaDesdePlantilla: crearInstanciaDesdePlantilla,
    instanciar: instanciar,
    prepararInstanciasMundo: prepararInstanciasMundo,
    obtenerInstanciaActiva: obtenerInstanciaActiva,
    obtenerFragmentosDeSitio: obtenerFragmentosDeSitio,
    obtenerFragmentosDeNpc: obtenerFragmentosDeNpc
  });
})();

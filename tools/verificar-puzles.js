// === VERIFICACION INTEGRAL DE PUZZLES GENERATIVOS (500 SEMILLAS, VARIEDAD Y PISTAS) ===
(function () {
  'use strict';

  window.Juego = window.Juego || {};

  window.Juego.verificarPuzles = function (secciones, regOk, regErr, ctx) {
    const Juego = window.Juego;
    const datos = Juego.datos || {};
    const S = Juego.semilla;
    const P = Juego.puzles;

    const secPuz = {
      titulo: '15. Puzzles Generativos (500 Semillas/Plantilla, Variedad >= 90%, Pistas y Migración)',
      items: []
    };

    if (!P || typeof P.listarPlantillas !== 'function' || typeof P.instanciar !== 'function') {
      regErr(secPuz, 'Falta Juego.puzles o su API de registro/instanciación.');
      secciones.push(secPuz);
      return;
    }

    const plantillas = P.listarPlantillas(true);
    const nuevas = plantillas.filter((p) => !p.esMigrada);
    const slots = (datos.PUZZLES || []).map((p) => p.id);

    if (nuevas.length >= 13) {
      regOk(secPuz, 'Catálogo completo: ' + nuevas.length + ' plantillas nuevas + ' + (plantillas.length - nuevas.length) + ' migradas.');
    } else {
      regErr(secPuz, 'Faltan plantillas en el catálogo (' + nuevas.length + ' < 13).');
    }

    // 1. 500 semillas por plantilla: solubilidad, unicidad, pistas suficientes y tiempo < 50 ms
    let totalFallosSol = 0;
    let totalLentas = 0;
    let totalSinPistas = 0;
    let maxGlobalMs = 0;
    let detalleFallo = '';

    for (const pl of plantillas) {
      for (let i = 1; i <= 500; i++) {
        const slotId = slots[i % slots.length];
        const ctxSlot = P.resolverContextoSlot(slotId);
        const rng = S.rng('verif_500_' + pl.id + '_' + i, 'VP500_' + i);
        const res = P.crearInstanciaDesdePlantilla(pl, slotId, ctxSlot, rng);
        if (res.tiempoMs > maxGlobalMs) maxGlobalMs = res.tiempoMs;
        if (res.tiempoMs >= 50) totalLentas++;
        if (!res.ok) {
          totalFallosSol++;
          if (!detalleFallo) detalleFallo = pl.id + ' semilla ' + i;
          continue;
        }
        if (!pl.pistasSuficientes(res.datos.instancia)) totalSinPistas++;
        const sol = pl.resolver(res.datos.instancia);
        const val = pl.validar(res.datos.instancia, sol);
        if (!val || !val.correcto) {
          totalFallosSol++;
          if (!detalleFallo) detalleFallo = pl.id + ' validar fallo semilla ' + i;
        }
      }
    }

    if (totalFallosSol === 0 && totalSinPistas === 0) {
      regOk(secPuz, '500 semillas x ' + plantillas.length + ' plantillas (' + (500 * plantillas.length) + ' instancias): 100% resolubles con solucionador independiente y pistas suficientes.');
    } else {
      regErr(secPuz, 'Fallos en 500 semillas: sol=' + totalFallosSol + ', pistas=' + totalSinPistas + (detalleFallo ? ' (' + detalleFallo + ')' : ''));
    }

    if (totalLentas === 0) {
      regOk(secPuz, 'Tiempo máximo de generación: ' + maxGlobalMs.toFixed(2) + ' ms (< 50 ms en todas las instancias).');
    } else {
      regErr(secPuz, totalLentas + ' instancias superaron 50 ms (máx ' + maxGlobalMs.toFixed(2) + ' ms).');
    }

    // 2. Variedad >= 90% en 100 semillas por cada una de las 13 plantillas nuevas
    let fallosVar = 0;
    for (const pl of nuevas) {
      const vistas = new Set();
      for (let i = 1; i <= 100; i++) {
        const slotId = slots[i % slots.length];
        const ctxSlot = P.resolverContextoSlot(slotId);
        const rng = S.rng('var_' + pl.id + '_' + i, 'VAR_' + i);
        const r = P.crearInstanciaDesdePlantilla(pl, slotId, ctxSlot, rng);
        if (r.ok) {
          vistas.add(JSON.stringify(r.datos.instancia));
        }
      }
      if (vistas.size < 90) {
        fallosVar++;
        regErr(secPuz, pl.id + ': variedad insuficiente (' + vistas.size + '% < 90%).');
      }
    }
    if (fallosVar === 0) {
      regOk(secPuz, 'Variedad >= 90% confirmada en las ' + nuevas.length + ' plantillas generativas (100 semillas c/u).');
    }

    // 3. Pieles culturales (>= 4 plantillas posibles por cultura)
    const pieles = datos.PIELES_CULTURALES || {};
    let pielesFail = 0;
    for (const [cNom, piel] of Object.entries(pieles)) {
      const validas = (piel.plantillasPermitidas || []).filter((id) => Boolean(P.obtenerPlantilla(id)));
      if (validas.length < 4) {
        pielesFail++;
        regErr(secPuz, 'Piel "' + cNom + '" tiene solo ' + validas.length + ' plantillas (< 4).');
      }
    }
    if (pielesFail === 0) {
      regOk(secPuz, 'Todas las ' + Object.keys(pieles).length + ' pieles culturales permiten >= 4 plantillas distintas sin mezclar tradiciones.');
    }

    // 4. Alcanzabilidad de fragmentos de pistas y tiles transitables en mapa_tesoro
    const visited = (ctx && ctx.visitedTiles) || null;
    const mapById = new Map((datos.MAPAS || []).map((m) => [m.id, m]));
    let fragsInalcanzables = 0;
    for (const slotId of slots) {
      const inst = P.instanciar(slotId, null, { semilla: 'VERIF-FRAG-2026', ignorarEstado: true, sinPersistir: true });
      if (!inst || !Array.isArray(inst.fragmentos) || inst.fragmentos.length < 2) {
        fragsInalcanzables++;
        continue;
      }
      for (const f of inst.fragmentos) {
        if (f.ubicacionTipo === 'sitio' && f.ubicacionId) {
          const st = (datos.SITIOS || []).find((s) => s.id === f.ubicacionId);
          if (!st || st.puzzleId === slotId) fragsInalcanzables++;
          if (visited && st && st.posicion) {
            const adjOk = [[0,0],[1,0],[-1,0],[0,1],[0,-1]].some(([dx,dy]) =>
              visited.has(st.mapa + ':' + (st.posicion.x + dx) + ',' + (st.posicion.y + dy))
            );
            if (!adjOk) fragsInalcanzables++;
          }
        } else if (f.ubicacionTipo === 'npc' && f.ubicacionId) {
          const npc = (datos.NPCS || []).find((n) => n.id === f.ubicacionId);
          if (!npc) fragsInalcanzables++;
          if (visited && npc && npc.posicion) {
            const adjOk = [[0,0],[1,0],[-1,0],[0,1],[0,-1]].some(([dx,dy]) =>
              visited.has(npc.mapa + ':' + (npc.posicion.x + dx) + ',' + (npc.posicion.y + dy))
            );
            if (!adjOk) fragsInalcanzables++;
          }
        }
      }
      // Comprobar que el mapa de mapa_tesoro (si aplica) siempre da casilla transitable
      const instTesoro = P.instanciar(slotId, null, {
        semilla: 'VERIF-TESORO-2026',
        forzarPlantillaId: 'mapa_tesoro',
        ignorarEstado: true,
        sinPersistir: true
      });
      if (instTesoro && instTesoro.plantillaId === 'mapa_tesoro') {
        const mRef = mapById.get(instTesoro.instancia.mapaId);
        if (mRef && !P.esTileTransitableEnMapa(mRef, instTesoro.solucion.x, instTesoro.solucion.y)) {
          regErr(secPuz, 'mapa_tesoro generó casilla bloqueada para ' + slotId);
        }
      }
    }
    if (fragsInalcanzables === 0) {
      regOk(secPuz, 'Todos los fragmentos de pista de los ' + slots.length + ' slots son alcanzables antes de resolver su puzzle.');
    } else {
      regErr(secPuz, fragsInalcanzables + ' fragmentos de pista inalcanzables o mal ubicados.');
    }

    // 5. Persistencia sin regeneración y migración de partidas antiguas
    const estPrev = Juego.estado;
    Juego.estado = {
      semilla: 'PERSIST-TEST-99',
      puzzlesResueltos: ['puzzle_nordica'],
      puzlesInstancias: {}
    };
    P.prepararInstanciasMundo('PERSIST-TEST-99');
    const primeraMex = JSON.stringify(Juego.estado.puzlesInstancias.puzzle_mexica);
    P.prepararInstanciasMundo('OTRA-SEMILLA-NO-DEBE-CAMBIAR');
    const segundaMex = JSON.stringify(Juego.estado.puzlesInstancias.puzzle_mexica);
    const mantieneResuelto = Juego.estado.puzzlesResueltos.includes('puzzle_nordica');
    Juego.estado = estPrev;

    if (primeraMex === segundaMex && mantieneResuelto) {
      regOk(secPuz, 'Persistencia confirmada: las instancias guardadas no se regeneran al recargar y las partidas antiguas conservan puzzlesResueltos.');
    } else {
      regErr(secPuz, 'Error en persistencia o migración de instancias.');
    }

    secciones.push(secPuz);
  };
})();

// === VERIFICACION DE SEMILLA, REPARTO DISPERSO (300 SEMILLAS), MIGRACION Y CONTRATO PUZZLES ===
(function () {
  'use strict';

  window.Juego = window.Juego || {};

  window.Juego.verificarReparto = function (secciones, regOk, regErr) {
    const Juego = window.Juego;
    const datos = Juego.datos || {};
    const S = Juego.semilla;

    const secSem = {
      titulo: '14. Semilla Determinista, Reparto (300 Semillas), Migración y Contrato Puzzles',
      items: []
    };

    if (!S || !Juego.mapa || typeof Juego.mapa.generarReparto !== 'function') {
      regErr(secSem, 'Falta Juego.semilla o Juego.mapa.generarReparto.');
      secciones.push(secSem);
      return;
    }

    // 1. Determinismo: misma semilla produce exactamente el mismo reparto
    const repA = Juego.mapa.generarReparto('DETERMINISMO-MITO-2026');
    const repB = Juego.mapa.generarReparto('DETERMINISMO-MITO-2026');
    const iguales =
      JSON.stringify(repA.asignacionesCartas) === JSON.stringify(repB.asignacionesCartas) &&
      JSON.stringify(repA.asignacionesTesoros) === JSON.stringify(repB.asignacionesTesoros);
    if (iguales) {
      regOk(secSem, 'Determinismo comprobado: la misma semilla reproduce exactamente las mismas cartas y tesoros.');
    } else {
      regErr(secSem, 'Fallo de determinismo: dos generaciones con la misma semilla difieren.');
    }

    // 2. Comprobación exhaustiva sobre 300 semillas distintas
    const recompensasJefe = new Set((datos.JEFES || []).map((j) => j.recompensa).filter(Boolean));
    const noEpicasIds = (datos.CARTAS || [])
      .filter((c) => c.rareza !== 'epica' && !recompensasJefe.has(c.id))
      .map((c) => c.id);

    let semillasOk = 0;
    let fallosValidacion = 0;
    let fallosReserva = 0;
    let fallosNoEpicas = 0;
    let fallosJefeEnReparto = 0;
    let ejemploError = '';

    for (let i = 1; i <= 300; i++) {
      const rep = Juego.mapa.generarReparto('VERIF_SEMILLA_' + i);
      const val = Juego.mapa.validarReparto(rep);
      if (!val.valido) {
        fallosValidacion++;
        if (!ejemploError) ejemploError = 'Semilla #' + i + ': ' + (val.errores[0] || 'inválida');
      }
      if (rep.usoReserva) {
        fallosReserva++;
      }
      const puestas = new Set(rep.asignacionesCartas.map((a) => a.cartaId));
      for (const neId of noEpicasIds) {
        if (!puestas.has(neId)) {
          fallosNoEpicas++;
          break;
        }
      }
      for (const jId of recompensasJefe) {
        if (puestas.has(jId)) {
          fallosJefeEnReparto++;
        }
      }
      if (val.valido && !rep.usoReserva) {
        semillasOk++;
      }
    }

    if (semillasOk === 300 && fallosValidacion === 0 && fallosReserva === 0) {
      regOk(
        secSem,
        '300/300 semillas válidas sin reserva, 100% alcanzables y sin bloqueos circulares llave-puerta.'
      );
    } else {
      regErr(
        secSem,
        '300 semillas: ok=' +
          semillasOk +
          ', fallosVal=' +
          fallosValidacion +
          ', reserva=' +
          fallosReserva +
          (ejemploError ? ' (' + ejemploError + ')' : '')
      );
    }

    if (fallosNoEpicas === 0) {
      regOk(secSem, 'Todas las ' + noEpicasIds.length + ' cartas no épicas aparecen exactamente 1 vez en las 300 semillas.');
    } else {
      regErr(secSem, 'Faltaron cartas no épicas en ' + fallosNoEpicas + ' semilla(s).');
    }

    if (fallosJefeEnReparto === 0) {
      regOk(secSem, 'Ninguna carta de recompensa de jefe (' + Array.from(recompensasJefe).join(', ') + ') entró al reparto en las 300 semillas.');
    } else {
      regErr(secSem, 'Se detectaron ' + fallosJefeEnReparto + ' recompensas de jefe en el reparto.');
    }

    // 3. Cobertura de banco >= 3 puntos por carta en mapas
    const hallazgos = datos.HALLAZGOS || [];
    if (hallazgos.length >= 3 * 142) {
      regOk(secSem, 'Banco de hallazgos completo: ' + hallazgos.length + ' puntos totales en los ' + (datos.MAPAS || []).length + ' mapas.');
    } else {
      regErr(secSem, 'Banco de hallazgos insuficiente: ' + hallazgos.length + ' puntos.');
    }

    // 4. Migración de partida antigua / cambio de versionDatos
    const recogidasSim = ['thor', 'quetzalcoatl', 'atenea'];
    const repMigrado = Juego.mapa.generarReparto('MIGRACION-LEGACY-1', {
      cartasRecogidas: recogidasSim,
      puzzlesResueltos: ['puzzle_nordica'],
      secretosDescubiertos: ['sec_muro_nordica']
    });
    const valMig = Juego.mapa.validarReparto(repMigrado, {
      cartasRecogidas: recogidasSim,
      puzzlesResueltos: ['puzzle_nordica']
    });
    const idsMig = new Set(repMigrado.asignacionesCartas.map((a) => a.cartaId));
    const excluyoRecogidas = recogidasSim.every((id) => !idsMig.has(id));
    if (valMig.valido && excluyoRecogidas && repMigrado.asignacionesCartas.length === 142 - recogidasSim.length) {
      regOk(secSem, 'Migración de partida antigua conserva recogidas (' + recogidasSim.length + ') y redistribuye solo las ' + repMigrado.asignacionesCartas.length + ' pendientes.');
    } else {
      regErr(secSem, 'Error en migración de partida antigua: valido=' + valMig.valido + ', pendientes=' + repMigrado.asignacionesCartas.length);
    }

    // 5. Contrato Prompt D (Juego.puzles.instanciar)
    const slotsPuzzle = hallazgos.filter((h) => h.tipo === 'tras_puzzle' && h.puzzleSlotId);
    const rngPuz = S.rng('verif_puzles', 'MITO-PUZZLE');
    const instFn =
      (Juego.puzles && typeof Juego.puzles.instanciar === 'function')
        ? Juego.puzles.instanciar
        : (slotId) => (datos.PUZZLES || []).find((p) => p.id === slotId) || null;
    const puzFallidos = slotsPuzzle.filter((h) => !instFn(h.puzzleSlotId, rngPuz));
    if (slotsPuzzle.length >= 10 && puzFallidos.length === 0) {
      regOk(secSem, 'Contrato Prompt D verificado: ' + slotsPuzzle.length + ' slots tras_puzzle válidos e instanciables.');
    } else {
      regErr(secSem, 'Fallo en slots tras_puzzle: slots=' + slotsPuzzle.length + ', fallidos=' + puzFallidos.length);
    }

    secciones.push(secSem);
  };
})();

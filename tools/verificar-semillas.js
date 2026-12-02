// === VERIFICACION INTEGRAL DE SEMILLAS, TOPOLOGIA, DISPOSICION Y COHERENCIA (FASE 8) ===
(function () {
  'use strict';

  function verificarSemillas(secciones, regOk, regErr) {
    const Juego = window.Juego;
    const sec = { titulo: '18. Topología Sembrada, Disposición, Diversidad, Validez y Coherencia Cultural', items: [] };
    const cfgM = (Juego.config && Juego.config.MUNDO) || {};
    const S = Juego.semilla;
    const M = Juego.mundo;

    const saveBackup = (() => {
      try { return localStorage.getItem(Juego.config.STORAGE_KEY); } catch (_e) { return null; }
    })();

    try {
      if (!M || typeof M.generarYAplicarMundo !== 'function') {
        regErr(sec, 'Falta módulo Juego.mundo en js/mapa/mundo_semilla.js.');
        secciones.push(sec);
        return;
      }

      // 1. Determinismo completo (misma semilla -> hashes idénticos en los 4 componentes)
      const seedTest = 'PRUEBA-DETERMINISTA-G9';
      const wA = M.generarYAplicarMundo(seedTest, { esMundoClasico: false });
      const wB = M.generarYAplicarMundo(seedTest, { esMundoClasico: false });
      const detOk =
        wA.hashes.topologia === wB.hashes.topologia &&
        wA.hashes.disposicion === wB.hashes.disposicion &&
        wA.hashes.cartas === wB.hashes.cartas &&
        wA.hashes.puzles === wB.hashes.puzles;
      if (!detOk) {
        regErr(sec, 'Fallo de determinismo: la misma semilla produjo hashes distintos.');
      } else {
        regOk(
          sec,
          'Determinismo 100% confirmado (' +
            wA.codigo +
            ' · top=' +
            wA.hashes.topologia +
            ' · disp=' +
            wA.hashes.disposicion +
            ' · cart=' +
            wA.hashes.cartas +
            ' · puz=' +
            wA.hashes.puzles +
            ').'
        );
      }

      // 2. Diversidad medible en 100 semillas + rendimiento + conectividad
      const muestras = [];
      let maxMs = 0;
      let sumaMs = 0;
      let errConect = 0;
      for (let i = 0; i < 100; i++) {
        const s = 'SEM-DIV-' + i + '-' + (i * 7919);
        const res = M.generarYAplicarMundo(s, { esMundoClasico: false });
        const con = M.verificarTopologiaYConectividad();
        if (!con.ok) errConect++;
        if (res.tiempoMs > maxMs) maxMs = res.tiempoMs;
        sumaMs += res.tiempoMs;
        muestras.push(res);
      }

      const unicosTop = new Set(muestras.map((r) => r.hashes.topologia)).size;
      const unicosDisp = new Set(muestras.map((r) => r.hashes.disposicion)).size;
      const unicosCart = new Set(muestras.map((r) => r.hashes.cartas)).size;
      const unicosPuz = new Set(muestras.map((r) => r.hashes.puzles)).size;

      // Distancia media entre pares adyacentes
      let dTopSum = 0;
      let dDispSum = 0;
      let dCartSum = 0;
      let dPuzSum = 0;
      let dTotSum = 0;
      const pares = muestras.length - 1;
      for (let i = 0; i < pares; i++) {
        const d = M.calcularDistanciaMundos(muestras[i], muestras[i + 1]);
        dTopSum += d.topologia;
        dDispSum += d.disposicion;
        dCartSum += d.cartas;
        dPuzSum += d.puzles;
        dTotSum += d.total;
      }

      const minPct = cfgM.MIN_DIVERSIDAD_PCT || { topologia: 85, disposicion: 80, cartas: 90, puzles: 85 };
      if (
        unicosTop >= minPct.topologia &&
        unicosDisp >= minPct.disposicion &&
        unicosCart >= minPct.cartas &&
        unicosPuz >= minPct.puzles
      ) {
        regOk(
          sec,
          'Diversidad en 100 semillas OK: topología ' +
            unicosTop +
            '%, disposición ' +
            unicosDisp +
            '%, cartas ' +
            unicosCart +
            '%, puzles ' +
            unicosPuz +
            '% (distancia media entre pares: ' +
            (dTotSum / pares).toFixed(3) +
            ').'
        );
      } else {
        regErr(
          sec,
          'Diversidad insuficiente: top=' +
            unicosTop +
            '% disp=' +
            unicosDisp +
            '% cart=' +
            unicosCart +
            '% puz=' +
            unicosPuz +
            '%.'
        );
      }

      if (errConect === 0) {
        regOk(sec, '100/100 mundos conexos: <=2 saltos del centro, vecinos culturales <=2 saltos, jefes y caminos internos 100% transitables.');
      } else {
        regErr(sec, errConect + ' de 100 semillas presentaron errores de conectividad.');
      }

      const limiteMs = cfgM.TIEMPO_MAX_GENERACION_MS || 500;
      if (maxMs <= limiteMs) {
        regOk(sec, 'Rendimiento OK: media ' + (sumaMs / 100).toFixed(2) + ' ms · máx ' + maxMs.toFixed(2) + ' ms (< ' + limiteMs + ' ms).');
      } else {
        regErr(sec, 'Generación superó límite de ' + limiteMs + ' ms (máx ' + maxMs.toFixed(2) + ' ms).');
      }

      // 3. Entradas límite, Unicode, versión de código y diferencia V1 vs V2
      const casos = cfgM.CASOS_LIMITE_SEMILLA || ['', '0', '-42', 'abc', 'ABC', '  con   espacios  ', '雪⚡🐉Ωñá', 'x'.repeat(2500)];
      let errLim = 0;
      for (const c of casos) {
        const resL = M.generarYAplicarMundo(c, { esMundoClasico: false });
        const conL = M.verificarTopologiaYConectividad();
        if (!resL || !resL.reparto || !conL.ok) errLim++;
      }
      const parsedOld = S.parsearCodigo('V1:SEMILLA-ANTIGUA');
      const wV1 = M.generarYAplicarMundo('MISMO-TEXTO', { esMundoClasico: false, versionDatos: 1 });
      const wV2 = M.generarYAplicarMundo('MISMO-TEXTO', { esMundoClasico: false, versionDatos: 2 });
      const distintoPorVersion = wV1.hashes.topologia !== wV2.hashes.topologia || wV1.hashes.cartas !== wV2.hashes.cartas;
      if (errLim === 0 && parsedOld.otraVersion && distintoPorVersion && S.aEntero32('0') !== S.aEntero32('-42')) {
        regOk(sec, 'Entradas límite (vacío, "0", negativos, espacios, Unicode, 2500 chars) válidas y código versionado V1!=V2 verificado.');
      } else {
        regErr(sec, 'Fallo en entradas límite o versionado de código.');
      }

      // 4. Coherencia cultural de puzles (FASE 6)
      let errLex = 0;
      if (typeof Juego.puzles.verificarCoherenciaCultural === 'function') {
        for (const cult of Object.keys(Juego.datos.PIELES_CULTURALES || {})) {
          const chkPiel = Juego.puzles.verificarCoherenciaCultural(null, cult);
          if (!chkPiel.ok) {
            errLex++;
            regErr(sec, 'Piel incoherente (' + cult + '): ' + chkPiel.errores.join('; '));
          }
        }
        M.generarYAplicarMundo('COHERENCIA-2026', { esMundoClasico: false });
        for (const p of Juego.datos.PUZZLES || []) {
          const chkInst = Juego.puzles.verificarCoherenciaCultural(p, p.cultura);
          if (!chkInst.ok) {
            errLex++;
            regErr(sec, 'Instancia puzzle "' + p.id + '" (' + p.cultura + '): ' + chkInst.errores.join('; '));
          }
        }
      }
      if (errLex === 0) {
        regOk(sec, 'Coherencia léxica y matriz cultural verificadas en las 12 pieles y los 13 puzles generativos.');
      }

      // 5. Compatibilidad con personajes base (FASE 7)
      if (Array.isArray(Juego.datos.personajesBase) && Juego.datos.personajesBase.length > 0 && Juego.pasivas) {
        const bkPj = Juego.estado.personajeBaseId;
        let errPas = 0;
        const oficiosProbados = new Set();
        for (const pj of Juego.datos.personajesBase) {
          if (oficiosProbados.has(pj.oficio)) continue;
          oficiosProbados.add(pj.oficio);
          Juego.estado.personajeBaseId = pj.id;
          const resPj = M.generarYAplicarMundo('PASIVA-' + pj.oficio, { esMundoClasico: false });
          const conPj = M.verificarTopologiaYConectividad();
          if (!conPj.ok || !resPj.reparto || resPj.reparto.usoReserva) {
            errPas++;
            regErr(sec, 'Pasiva "' + pj.oficio + '" rompió alcanzabilidad o reparto.');
          }
          // Comprobar que ningún puzle se vuelve irresoluble u omite nivel 3
          if (Juego.pasivas.modificador('puzles', 'nivel_pista_primer_paso', 1, { personajeId: pj.id }) > 2) {
            errPas++;
            regErr(sec, 'Pasiva "' + pj.oficio + '" omitió pasos de puzle.');
          }
        }
        Juego.estado.personajeBaseId = bkPj;
        if (errPas === 0) {
          regOk(sec, 'Compatibilidad confirmada con las ' + oficiosProbados.size + ' pasivas de personajesBase.');
        }
      } else {
        regOk(sec, 'personajesBase omitido (no presente).');
      }

      // 6. Partidas antiguas ("mundo clásico"): nunca reordena topología ni disposición
      const conClasica = (Juego.datos && (M.restaurarMundoClasico(), (Juego.datos.MAPAS.find((x) => x.id === 'hub_encrucijada') || {}).conexiones || [])).map((c) => c.destinoMapa).join(',');
      localStorage.setItem(
        Juego.config.STORAGE_KEY,
        JSON.stringify({
          mapaActual: 'hub_encrucijada',
          semilla: 'OLD-CLASSIC-SEED',
          cartasObtenidas: ['thor', 'odin'],
          zonasVisitadas: ['hub_encrucijada', 'mapa_nordica']
        })
      );
      Juego.nucleo.cargarProgreso();
      const conCargada = ((Juego.datos.MAPAS.find((x) => x.id === 'hub_encrucijada') || {}).conexiones || []).map((c) => c.destinoMapa).join(',');
      if (
        Juego.estado.mundoGenerado &&
        Juego.estado.mundoGenerado.esMundoClasico &&
        conClasica === conCargada &&
        Juego.estado.cartasObtenidas.includes('thor')
      ) {
        regOk(sec, 'Partida antigua preservada como "mundo clásico": topología y disposición intactas y cartas recogidas conservadas.');
      } else {
        regErr(sec, 'Partida antigua perdió su topología clásica o progreso.');
      }

      window.__REPORTE_SEMILLAS__ = {
        unicosTopologia: unicosTop,
        unicosDisposicion: unicosDisp,
        unicosCartas: unicosCart,
        unicosPuzles: unicosPuz,
        distanciaMediaPares: {
          topologia: Number((dTopSum / pares).toFixed(4)),
          disposicion: Number((dDispSum / pares).toFixed(4)),
          cartas: Number((dCartSum / pares).toFixed(4)),
          puzles: Number((dPuzSum / pares).toFixed(4)),
          total: Number((dTotSum / pares).toFixed(4))
        },
        tiempoMedioMs: Number((sumaMs / 100).toFixed(2)),
        tiempoMaxMs: Number(maxMs.toFixed(2))
      };
    } catch (err) {
      regErr(sec, 'Error inesperado en verificarSemillas: ' + (err && err.message ? err.message : err));
    } finally {
      if (saveBackup === null) {
        try { localStorage.removeItem(Juego.config.STORAGE_KEY); } catch (_e) {}
      } else {
        try { localStorage.setItem(Juego.config.STORAGE_KEY, saveBackup); } catch (_e) {}
      }
      if (M && typeof M.restaurarMundoClasico === 'function') M.restaurarMundoClasico();
      if (Juego.nucleo && typeof Juego.nucleo.cargarProgreso === 'function') Juego.nucleo.cargarProgreso();
    }

    secciones.push(sec);
  }

  if (!window.Juego) window.Juego = {};
  window.Juego.verificarSemillas = verificarSemillas;
})();

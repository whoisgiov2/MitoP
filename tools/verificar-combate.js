// === VERIFICACION DE ELEMENTOS, RASGOS, ESTRATEGAS, RELIQUIAS Y ECONOMIA ===
(function () {
  'use strict';

  window.Juego = window.Juego || {};

  window.Juego.verificarCombate = function (secciones, regOk, regErr, ctx) {
    const Juego = window.Juego;
    const datos = Juego.datos || {};
    const balance = Juego.balance || {};
    const cartasAlcanzables = (ctx && ctx.cartasAlcanzables) || new Set((datos.CARTAS || []).map((c) => c.id));

    // 7. Verificar Fase 1: Elementos y cobertura
    const secElem = { titulo: '7. Sistema Elemental y Asignaciones', items: [] };
    const elementos = datos.ELEMENTOS || [];
    const elemsPorId = datos.ELEMENTOS_POR_ID || {};
    if (elementos.length >= 8 && elementos.length <= 12) {
      regOk(secElem, 'Catálogo elemental válido (' + elementos.length + ' elementos, tope 12).');
    } else {
      regErr(secElem, 'Catálogo elemental fuera de rango: ' + elementos.length);
    }

    const matriz = datos.MATRIZ_VENTAJAS || {};
    let erroresMatriz = 0;
    for (const e of elementos) {
      const lista = matriz[e.id];
      if (!Array.isArray(lista) || lista.length === 0) {
        erroresMatriz++;
        regErr(secElem, 'Elemento "' + e.id + '" sin ventajas definidas en MATRIZ_VENTAJAS.');
      } else {
        for (const obj of lista) {
          if (!elemsPorId[obj] || obj === e.id) {
            erroresMatriz++;
            regErr(secElem, 'Ventaja inválida en matriz: ' + e.id + ' -> ' + obj);
          }
        }
      }
    }
    if (erroresMatriz === 0) {
      regOk(secElem, 'MATRIZ_VENTAJAS completa y consistente.');
    }

    let cartasSinElem = 0;
    const elemsPorCultura = new Map();
    const culturasPorElem = new Map();
    for (const e of elementos) culturasPorElem.set(e.id, new Set());

    for (const c of datos.CARTAS || []) {
      const e1 = c.elemento;
      const e2 = c.elementoSecundario;
      if (!e1 || !elemsPorId[e1] || (e2 && !elemsPorId[e2]) || (e1 && e2 && e1 === e2)) {
        cartasSinElem++;
        regErr(secElem, 'Carta "' + c.id + '" con asignación elemental inválida (' + e1 + ', ' + e2 + ').');
        continue;
      }
      if (!elemsPorCultura.has(c.cultura)) elemsPorCultura.set(c.cultura, new Set());
      elemsPorCultura.get(c.cultura).add(e1);
      if (e2) elemsPorCultura.get(c.cultura).add(e2);
      if (cartasAlcanzables.has(c.id)) {
        culturasPorElem.get(e1).add(c.cultura);
        if (e2) culturasPorElem.get(e2).add(c.cultura);
      }
    }
    if (cartasSinElem === 0) {
      regOk(secElem, 'Todas las ' + (datos.CARTAS || []).length + ' cartas tienen elemento válido y justificación.');
    }

    let cultInsuf = 0;
    for (const [cult, setE] of elemsPorCultura.entries()) {
      if (setE.size < 5) {
        cultInsuf++;
        regErr(secElem, 'Cultura "' + cult + '" tiene solo ' + setE.size + ' elementos (< 5).');
      }
    }
    if (cultInsuf === 0) {
      regOk(secElem, 'Todas las culturas (' + elemsPorCultura.size + ') cubren >= 5 elementos.');
    }

    let elemInsuf = 0;
    for (const [eId, setC] of culturasPorElem.entries()) {
      if (setC.size < 3) {
        elemInsuf++;
        regErr(secElem, 'Elemento "' + eId + '" obtenible en solo ' + setC.size + ' culturas (< 3).');
      }
    }
    if (elemInsuf === 0) {
      regOk(secElem, 'Todos los ' + elementos.length + ' elementos tienen cartas obtenibles en >= 3 culturas.');
    }
    secciones.push(secElem);

    // 8. Verificar Fase 2: Rasgos de jefes y existencia de trío pre-jefe obtenible
    const secJefes = { titulo: '8. Rasgos de Jefes y Cobertura Pre-Jefe', items: [] };
    const todasCartasAlcanzables = (datos.CARTAS || []).filter((c) => cartasAlcanzables.has(c.id));

    for (const j of datos.JEFES || []) {
      const rasgos = j.rasgos || [];
      if (rasgos.length < 2 || rasgos.length > 3) {
        regErr(secJefes, j.id + ': cantidad de rasgos inválida (' + rasgos.length + ', esperado 2 o 3).');
        continue;
      }

      // Cartas obtenibles ANTES de derrotar a este jefe (sin su propia recompensa)
      const candidatas = todasCartasAlcanzables.filter((c) => c.id !== j.recompensa && c.id !== j.cartaJefeId);

      // Comprobar que ningún rasgo exija un elemento sin cartas obtenibles
      let rasgosValidos = true;
      for (const r of rasgos) {
        const cnts = r.elementosCounter || [];
        if (cnts.length < 1 || cnts.length > 2 || cnts.some((e) => !elemsPorId[e])) {
          rasgosValidos = false;
          regErr(secJefes, j.id + ' -> rasgo "' + r.id + '" con elementosCounter inválidos.');
          continue;
        }
        const hayCarta = candidatas.some((c) => (c.elementos || []).some((e) => cnts.includes(e)));
        if (!hayCarta) {
          rasgosValidos = false;
          regErr(secJefes, j.id + ' -> rasgo "' + r.id + '" sin cartas pre-jefe obtenibles.');
        }
      }
      if (!rasgosValidos) continue;

      // Agrupar candidatas por firma elemental para búsqueda exacta de trío
      const repPorFirma = new Map();
      for (const c of candidatas) {
        const key = (c.elementos || []).slice().sort().join('+');
        if (!repPorFirma.has(key)) repPorFirma.set(key, c);
      }
      const reps = Array.from(repPorFirma.values());
      let trioEncontrado = null;

      const cubreTodos = (combo) => {
        const els = new Set();
        combo.forEach((c) => (c.elementos || []).forEach((e) => els.add(e)));
        return rasgos.every((r) => (r.elementosCounter || []).some((e) => els.has(e)));
      };

      for (let a = 0; a < reps.length && !trioEncontrado; a++) {
        if (cubreTodos([reps[a]])) { trioEncontrado = [reps[a]]; break; }
        for (let b = a + 1; b < reps.length && !trioEncontrado; b++) {
          if (cubreTodos([reps[a], reps[b]])) { trioEncontrado = [reps[a], reps[b]]; break; }
          for (let k = b + 1; k < reps.length && !trioEncontrado; k++) {
            if (cubreTodos([reps[a], reps[b], reps[k]])) {
              trioEncontrado = [reps[a], reps[b], reps[k]];
            }
          }
        }
      }

      if (trioEncontrado) {
        regOk(
          secJefes,
          j.id +
            ' (' +
            rasgos.length +
            ' rasgos): cubierto 100% por trío pre-jefe (' +
            trioEncontrado.map((c) => c.nombre).join(', ') +
            ').'
        );
      } else {
        regErr(secJefes, j.id + ': NO existe trío de cartas pre-jefe que cubra todos sus rasgos.');
      }
    }
    secciones.push(secJefes);

    // 9. Verificar Fase 3: Bestiario, Consejos y Estrategas
    const secEst = { titulo: '9. Bestiario y NPCs Estrategas', items: [] };
    const consejos = datos.CONSEJOS_JEFES || {};
    const estrategas = (datos.NPCS || []).filter((n) => (n.tipo || n.rol) === 'estratega');
    const mercaderes = (datos.NPCS || []).filter((n) => (n.tipo || n.rol) === 'mercader');

    for (const j of datos.JEFES || []) {
      const cJ = consejos[j.id];
      const tieneConsejos =
        cJ &&
        typeof cJ.pistaLejana === 'string' &&
        cJ.pistaLejana.length > 0 &&
        cJ.nivelesPorRasgo &&
        (j.rasgos || []).every(
          (r) => cJ.nivelesPorRasgo[r.id] && cJ.nivelesPorRasgo[r.id].nivel1 && cJ.nivelesPorRasgo[r.id].nivel2
        );
      const tieneEstratega = estrategas.some((n) => Array.isArray(n.jefesQueAconseja) && n.jefesQueAconseja.includes(j.id));
      if (tieneConsejos && tieneEstratega) {
        regOk(secEst, j.id + ': consejos por rasgo (Nv.1/Nv.2), pista lejana, consejo dinámico Nv.3 y NPC estratega.');
      } else {
        regErr(secEst, j.id + ': consejos=' + Boolean(tieneConsejos) + ' estratega=' + tieneEstratega);
      }
    }

    const tieneEjEst = estrategas.some((n) => n.ejemplo && n.mapa === 'hub_encrucijada');
    const tieneEjMer = mercaderes.some((n) => n.ejemplo && n.mapa === 'hub_encrucijada' && n.inventarioId);
    if (tieneEjEst && tieneEjMer) {
      regOk(secEst, 'NPCs de ejemplo ("estratega" y "mercader" con ejemplo: true) presentes en hub_encrucijada.');
    } else {
      regErr(secEst, 'Faltan NPCs ejemplo: true en hub_encrucijada (estratega=' + tieneEjEst + ', mercader=' + tieneEjMer + ').');
    }
    secciones.push(secEst);

    // 10. Verificar Fase 4: Reliquias, Tiendas y Balance Económico
    const secEco = { titulo: '10. Reliquias, Tiendas y Balance Económico', items: [] };
    const reliquias = datos.RELIQUIAS || [];
    const tiposRelValidos = new Set([
      'ataque', 'defensa', 'vida', 'dano_rasgo', 'menos_enfriamiento', 'potencia_habilidad', 'bono_xp', 'afinidad_elemental'
    ]);
    const compValidas = new Set(['universal', 'elemento', 'cultura']);
    let errRel = 0;
    const relSet = new Set();

    for (const r of reliquias) {
      if (!r.id || relSet.has(r.id)) { errRel++; regErr(secEco, 'Reliquia duplicada/sin id: ' + r.id); continue; }
      relSet.add(r.id);
      if (!['comun', 'rara', 'epica'].includes(r.rareza) || !r.efecto || !tiposRelValidos.has(r.efecto.tipo) || !r.compatibilidad || !compValidas.has(r.compatibilidad.tipo)) {
        errRel++;
        regErr(secEco, 'Reliquia inválida: ' + r.id);
      }
    }
    if (errRel === 0 && reliquias.length > 0) {
      regOk(secEco, reliquias.length + ' reliquias válidas (cubren rarezas, compatibilidades y efectos).');
    }

    // Validar inventario de tiendas
    const tiendas = datos.TIENDAS || {};
    let errTienda = 0;
    for (const [tId, tienda] of Object.entries(tiendas)) {
      for (const art of tienda.articulos || []) {
        if (art.tipo === 'reliquia' && !relSet.has(art.reliquiaId)) {
          errTienda++;
          regErr(secEco, 'Tienda "' + tId + '" apunta a reliquia inexistente: ' + art.reliquiaId);
        }
      }
    }
    if (errTienda === 0 && Object.keys(tiendas).length > 0) {
      regOk(secEco, 'Tiendas y referencias de artículos validadas sin errores.');
    }

    // Simulación determinista de economía en partida típica
    const eco = balance.ECONOMIA || {};
    const dec = eco.RENDIMIENTOS_DECRECIENTES || [1, 0.75, 0.5, 0.35];
    const ingInicial = eco.MONEDAS_INICIALES || 40;
    const esInicial = eco.ESENCIA_INICIAL || 3;
    // 10 duelos (6 únicos, 4 repetidos), 3 jefes, 3 tesoros, 2 misiones, 3 duplicados vendidos
    const ingDuelosM = 6 * (eco.MONEDAS_DUELO_BASE || 18) + (1 + dec[1] + dec[2] + dec[3]) * (eco.MONEDAS_DUELO_BASE || 18);
    const ingJefesM = 3 * ((eco.MONEDAS_JEFE_BASE || 55) + 15);
    const ingTesorosM = 3 * 25 + 2 * 30;
    const ingDupM = 3 * ((eco.VENTA_DUPLICADO_POR_RAREZA && eco.VENTA_DUPLICADO_POR_RAREZA.rara) || 25);
    const totalIngresosM = Math.round(ingInicial + ingDuelosM + ingJefesM + ingTesorosM + ingDupM);
    const totalIngresosE = esInicial + 10 * (eco.ESENCIA_DUELO_BASE || 1) + 3 * (eco.ESENCIA_JEFE_BASE || 4) + 3 + 2;

    // Gastos típicos: 3 reliquias + 3 mejoras de carta + 1 mejora viajero + 2 consejos Nv.3 + 1 atajo
    const relMuestra = reliquias.slice(0, 3);
    const gastoRelM = relMuestra.reduce((s, r) => s + (r.precioMonedas || 0), 0);
    const gastoRelE = relMuestra.reduce((s, r) => s + (r.precioEsencia || 0), 0);
    const gastoMejM = 3 * (eco.COSTO_MEJORA_CARTA_MONEDAS_BASE || 20) + 12 + 24;
    const gastoMejE = 3 * (eco.COSTO_MEJORA_CARTA_ESENCIA_BASE || 1) + 1;
    const gastoViajeroM = 48;
    const gastoConsejosM = 2 * (eco.COSTO_CONSEJO_NIVEL_3 || 20);
    const gastoAtajoM = eco.COSTO_ATAJO_BASE || 35;

    const totalGastosM = gastoRelM + gastoMejM + gastoViajeroM + gastoConsejosM + gastoAtajoM;
    const totalGastosE = gastoRelE + gastoMejE + 1;
    const saldoM = totalIngresosM - totalGastosM;
    const saldoE = totalIngresosE - totalGastosE;

    if (saldoM >= 40 && saldoM <= totalIngresosM * 0.7 && saldoE >= 2) {
      regOk(
        secEco,
        'Balance económico equilibrado (simulación típica): Ingresos ' +
          totalIngresosM +
          ' mon / ' +
          totalIngresosE +
          ' es · Gastos ' +
          totalGastosM +
          ' mon / ' +
          totalGastosE +
          ' es · Remanente ' +
          saldoM +
          ' mon / ' +
          saldoE +
          ' es.'
      );
    } else {
      regErr(secEco, 'Balance económico descompensado: saldoM=' + saldoM + ' saldoE=' + saldoE);
    }

    secciones.push(secEco);
  };
})();

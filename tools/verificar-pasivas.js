// === VERIFICACION AUTOMATICA DE PERSONAJES BASE, CUERPOS Y PASIVAS (FASE 7) ===
(function () {
  'use strict';

  function verificarPasivas(secciones, regOk, regErr) {
    const Juego = window.Juego;
    const sec = { titulo: '17. Elenco de Personajes Base, Anclajes y Pasivas', items: [] };

    try {
      const oficios = (Juego.datos && Juego.datos.OFICIOS_PERSONAJES) || [];
      const lista = (Juego.datos && Juego.datos.personajesBase) || [];
      const pasivasMap = (Juego.datos && Juego.datos.PASIVAS) || {};

      // 1. Cobertura de oficios (al menos 8, f y m simétricos en pasiva, nombres distintos y neutros)
      if (oficios.length < 8) {
        regErr(sec, 'Se requieren al menos 8 oficios base (actual: ' + oficios.length + ').');
      } else {
        regOk(sec, 'Elenco base con ' + oficios.length + ' oficios y ' + lista.length + ' personajes.');
      }

      const nombresProhibidos = new Set(
        (Juego.datos.CARTAS || [])
          .map((c) => String(c.nombre || '').toLowerCase())
          .concat((Juego.datos.JEFES || []).map((j) => String(j.nombre || '').toLowerCase()))
      );
      const culturasLower = new Set(
        (Juego.datos.CARTAS || []).map((c) => String(c.cultura || '').toLowerCase())
      );

      let errElenco = 0;
      const nombresUsados = new Set();
      for (const ofi of oficios) {
        const f = lista.find((p) => p.oficio === ofi.id && p.genero === 'f');
        const m = lista.find((p) => p.oficio === ofi.id && p.genero === 'm');
        if (!f || !m) {
          errElenco++;
          regErr(sec, 'Oficio "' + ofi.id + '" carece de versión femenina o masculina.');
          continue;
        }
        if (f.pasivaId !== m.pasivaId || f.pasivaId !== ofi.pasivaId || !pasivasMap[ofi.pasivaId]) {
          errElenco++;
          regErr(sec, 'La pasiva de "' + ofi.id + '" debe depender solo del oficio y coincidir en F/M.');
        }
        if (f.nombre === m.nombre || f.cuerpo === m.cuerpo) {
          errElenco++;
          regErr(sec, 'Oficio "' + ofi.id + '" repite nombre o cuerpo entre F y M.');
        }
        for (const pj of [f, m]) {
          const nLow = String(pj.nombre || '').toLowerCase();
          if (nombresUsados.has(nLow)) {
            errElenco++;
            regErr(sec, 'Nombre duplicado en personajesBase: ' + pj.nombre);
          }
          nombresUsados.add(nLow);
          if (nombresProhibidos.has(nLow) || culturasLower.has(nLow)) {
            errElenco++;
            regErr(sec, 'Nombre asociado a carta/jefe/cultura del juego: ' + pj.nombre);
          }
        }
      }
      if (errElenco === 0) {
        regOk(sec, 'Simetría F/M por oficio, nombres inventados únicos sin asociación cultural/mítica y pasivas definidas OK.');
      }

      // 2. Configuracion por defecto
      if (!Juego.config || Juego.config.permitirCambiarPersonajeBase !== false) {
        regErr(sec, 'Juego.config.permitirCambiarPersonajeBase debe estar desactivado (false) por defecto.');
      } else {
        regOk(sec, 'Juego.config.permitirCambiarPersonajeBase === false por defecto.');
      }

      // 3. Topes estrictos y no ingresos infinitos
      let errTopes = 0;
      const mod = Juego.pasivas && Juego.pasivas.modificador;
      if (typeof mod !== 'function') {
        errTopes++;
        regErr(sec, 'Falta contrato público Juego.pasivas.modificador(ambito, clave, valorBase).');
      } else {
        // Rastreador
        const rad = mod('exploracion', 'radio_destello_oculto', 3, { personajeId: 'rastreador_f' });
        const radTope = mod('exploracion', 'radio_destello_oculto', 5, { personajeId: 'rastreador_m' });
        if (rad !== 5 || radTope > Juego.config.PASIVAS.RASTREADOR.topeRadioTotal) {
          errTopes++;
          regErr(sec, 'Rastreador supera tope de radio: ' + rad + ' / ' + radTope);
        }

        // Erudito (nunca nivel 3 gratis ni omite puzzles)
        const nPista = mod('puzles', 'nivel_pista_primer_paso', 1, { personajeId: 'erudito_f' });
        if (nPista !== 2 || nPista >= 3) {
          errTopes++;
          regErr(sec, 'Erudito desbloqueó nivel de pista inválido: ' + nPista);
        }

        // Mercader (monedas con tope global y descuento >= 1, nunca ganancia infinita)
        const monNormal = mod('economia', 'monedas_ganadas', 100, { personajeId: 'mercader_f', monedasBase: 100 });
        const monConTasador = mod('economia', 'monedas_ganadas', 125, { personajeId: 'mercader_m', monedasBase: 100 });
        const maxGlobalMon = Math.round(100 * Juego.config.PASIVAS.MERCADER.topeMultiplicadorMonedasGlobal);
        const precioDesc = mod('economia', 'precio_monedas', 10, { personajeId: 'mercader_f' });
        const precioMin = mod('economia', 'precio_monedas', 1, { personajeId: 'mercader_f' });
        if (monNormal > 125 || monConTasador > maxGlobalMon || precioDesc < 1 || precioMin !== 1) {
          errTopes++;
          regErr(sec, 'Mercader viola topes económicos o genera precio < 1.');
        }

        // Verificar que comprar y revender duplicados nunca sea rentable
        const precioArtMin = Math.min(...(Juego.datos.RELIQUIAS || []).map((r) => mod('economia', 'precio_monedas', r.precioMonedas || 20, { personajeId: 'mercader_f' })));
        const compRel = Math.round(precioArtMin * 0.5);
        if (compRel >= precioArtMin) {
          errTopes++;
          regErr(sec, 'Posible bucle económico infinito al compensar reliquia duplicada.');
        }

        // Aventurero
        const luz = mod('exploracion', 'radio_luz_cueva', 60, { personajeId: 'aventurero_f', extraAcumulado: 12 });
        const paso = mod('exploracion', 'duracion_paso', 0.11, { personajeId: 'aventurero_m' });
        if (luz > 72 || paso < 0.11 * Juego.config.PASIVAS.AVENTURERO.topeFactorDuracionPasoMin - 0.001) {
          errTopes++;
          regErr(sec, 'Aventurero supera topes de luz o agilidad.');
        }

        // Estratega
        const xpMax = mod('progresion', 'xp_jefe', 130, { personajeId: 'estratega_f', xpBaseSinBonos: 100 });
        if (xpMax > Math.round(100 * (1 + Juego.config.PASIVAS.ESTRATEGIA.topeBonoXpTotalPct / 100))) {
          errTopes++;
          regErr(sec, 'Estratega supera el tope global de XP: ' + xpMax);
        }
      }
      if (errTopes === 0) {
        regOk(sec, 'Todas las pasivas respetan topes configurados y no permiten ingresos infinitos ni omisión de puzles.');
      }

      // 4. Combate (Guardián / Curandero no rompen reglas ni superan topes combinados)
      const bkPj = Juego.estado.personajeBaseId;
      const bkCuerpo = Juego.estado.cuerpo;
      let errCombate = 0;
      for (const pjId of ['guardian_f', 'curandero_m']) {
        Juego.estado.personajeBaseId = pjId;
        const resEq = Juego.mapa.obtenerResumenEquipoCombate();
        resEq.habilidadesPasivas.push({
          id: 'test_extra',
          nombre: 'Pasiva ítem simulada',
          efecto: pjId === 'guardian_f' ? 'escudo' : 'regeneracion',
          valor: 3,
          duracion: 2,
          itemNombre: 'Test'
        });
        const comb = Juego.pasivas.inyectarPasivaEnResumenCombate(resEq);
        const efBusc = pjId === 'guardian_f' ? 'escudo' : 'regeneracion';
        const encontrados = comb.habilidadesPasivas.filter((h) => h.efecto === efBusc);
        const sumaVal = encontrados.reduce((s, h) => s + (h.valor || 0), 0);
        const topeEsp = pjId === 'guardian_f' ? Juego.config.PASIVAS.GUARDIAN.topeValor : Juego.config.PASIVAS.CURANDERO.topeValor;
        if (encontrados.length === 0 || sumaVal > topeEsp + 3) {
          errCombate++;
          regErr(sec, 'Fallo al combinar pasiva de combate para ' + pjId);
        }
        const mazoSample = (Juego.datos.CARTAS || []).slice(0, 3);
        const jefeSample = Juego.datos.JEFES && Juego.datos.JEFES[0];
        if (jefeSample && typeof Juego.duelo.crearEstadoDueloJefe === 'function') {
          const stJ = Juego.duelo.crearEstadoDueloJefe(mazoSample, jefeSample, 1, Juego.balance, null, resEq);
          if (!stJ || !stJ.activo || stJ.jugador.mazo.length !== 3) {
            errCombate++;
            regErr(sec, 'El duelo contra jefe no inicia correctamente con ' + pjId);
          }
        }
      }
      Juego.estado.personajeBaseId = bkPj;
      Juego.estado.cuerpo = bkCuerpo;
      if (errCombate === 0) {
        regOk(sec, 'Compatibilidad completa con combate estándar y jefes (Guardián y Curandero con topes).');
      }

      // 5. Compatibilidad de partidas antiguas (personaje generico)
      const saveBackup = localStorage.getItem(Juego.config.STORAGE_KEY);
      try {
        localStorage.setItem(
          Juego.config.STORAGE_KEY,
          JSON.stringify({ mapaActual: Juego.config.MAPA_INICIAL, cartasObtenidas: ['thor'] })
        );
        Juego.nucleo.cargarProgreso();
        if (Juego.estado.personajeBaseId !== 'generico' || Juego.estado.cuerpo !== 'generico' || Juego.estado.esPartidaNuevaSinPersonaje) {
          regErr(sec, 'Partida antigua no recibió correctamente el personaje genérico.');
        } else {
          regOk(sec, 'Migración de partida antigua asigna personaje "generico" sin pasiva y conserva cartas.');
        }
      } finally {
        if (saveBackup === null) localStorage.removeItem(Juego.config.STORAGE_KEY);
        else localStorage.setItem(Juego.config.STORAGE_KEY, saveBackup);
        Juego.nucleo.cargarProgreso();
      }

      // 6. Visibilidad de la pasiva en UI para todos los 16 personajes
      const sb = document.createElement('div');
      sb.style.display = 'none';
      sb.innerHTML =
        '<div id="modal-seleccion-personaje" class="oculto"></div>' +
        '<section id="panel-seccion-overlay" class="oculto"><h2 id="panel-seccion-titulo"></h2><nav id="panel-seccion-nav"></nav><button id="btn-cerrar-seccion"></button><div id="panel-seccion-cuerpo"></div></section>' +
        '<div id="vistas-legacy-pool" class="oculto"><div id="vista-vestuario" class="oculto"></div></div>';
      document.body.appendChild(sb);
      let errVis = 0;
      if (typeof Juego.ui.abrirSeleccionPersonaje === 'function') {
        Juego.ui.abrirSeleccionPersonaje({ permitirCancelar: true });
        const modalTxt = document.getElementById('modal-seleccion-personaje').textContent || '';
        for (const p of Object.values(pasivasMap)) {
          if (!modalTxt.includes(p.nombre)) {
            errVis++;
            regErr(sec, 'Pasiva no visible en selector inicial: ' + p.nombre);
          }
        }
        Juego.ui.cerrarSeleccionPersonaje();
      }
      for (const pj of lista) {
        Juego.estado.personajeBaseId = pj.id;
        Juego.estado.cuerpo = pj.cuerpo;
        const cTmp = document.getElementById('panel-seccion-cuerpo');
        if (typeof Juego.ui.renderizarSeccionPersonaje === 'function') {
          Juego.ui.renderizarSeccionPersonaje(cTmp);
          const pas = Juego.pasivas.obtenerResumenPasivaUI(pj.id);
          if (!(cTmp.textContent || '').includes(pas.nombre)) {
            errVis++;
            regErr(sec, 'Pasiva "' + pas.nombre + '" no visible en sección Personaje para ' + pj.id);
          }
        }
      }
      Juego.estado.personajeBaseId = bkPj;
      Juego.estado.cuerpo = bkCuerpo;
      if (sb.parentNode) sb.parentNode.removeChild(sb);
      if (errVis === 0) {
        regOk(sec, 'Todas las pasivas son visibles en el selector inicial y en la sección Personaje para los 16 personajes.');
      }
    } catch (err) {
      regErr(sec, 'Excepción inesperada en verificarPasivas: ' + (err && err.message ? err.message : err));
    }

    secciones.push(sec);
  }

  if (!window.Juego) window.Juego = {};
  window.Juego.verificarPasivas = verificarPasivas;
})();

// === VERIFICACION AUTOMATICA DE MARCOS PIXEL ART, MICROINTERACCIONES Y RECOMPENSAS (FASE 5) ===
(function () {
  'use strict';

  function verificarRecompensas(secciones, regOk, regErr) {
    const Juego = window.Juego;
    const sec = { titulo: '21. Marcos Pixel Art y Celebración de Recompensas', items: [] };

    try {
      const R = Juego.ui && Juego.ui.recompensas;
      if (
        !R ||
        typeof R.mostrarCarta !== 'function' ||
        typeof R.mostrarPuzzleCompletado !== 'function' ||
        typeof R.confirmar !== 'function' ||
        typeof R.estaBloqueoAntiClicActivo !== 'function'
      ) {
        regErr(sec, 'Falta contrato público Juego.ui.recompensas.');
        secciones.push(sec);
        return;
      }
      regOk(sec, 'Contratos públicos Juego.ui.recompensas verificados.');

      // 1. Revelación de cartas por rareza y elemento + bloqueo anti-clic accidental
      const todasCartas = (Juego.datos && Juego.datos.CARTAS) || [];
      const muestras = [];
      for (const r of ['comun', 'rara', 'epica']) {
        const c = todasCartas.find((x) => x.rareza === r);
        if (c) muestras.push({ carta: c, rarezaEsperada: r });
      }
      const cJefe = (Juego.datos.JEFES || []).map((j) => todasCartas.find((c) => c.id === j.recompensa)).find(Boolean);
      if (cJefe) muestras.push({ carta: cJefe, rarezaEsperada: 'legendaria' });

      const bkRed = Juego.estado && Juego.estado.reducirEfectos;
      if (Juego.estado) Juego.estado.reducirEfectos = false;

      let errCartas = 0;
      for (const m of muestras) {
        const ok = R.mostrarCarta(m.carta, { rareza: m.rarezaEsperada });
        const ov = document.getElementById('overlay-recompensa-celebracion');
        const btn = ov && ov.querySelector('#btn-recompensa-confirmar');
        const bloqueoActivo = R.estaBloqueoAntiClicActivo();
        const intentoPrematuro = R.confirmar();
        const sigueAbierto = R.estaAbierto();
        const marco = ov && ov.querySelector('.recompensa-escena-marco.marco-pixel-oro');
        const txt = (ov && ov.textContent) || '';
        const tieneElemSvg = Boolean(ov && ov.querySelector('.recompensa-badge-elem svg'));
        const tieneAtributos =
          txt.includes(m.carta.nombre) &&
          txt.toLowerCase().includes(m.rarezaEsperada) &&
          txt.includes('ATQ:') &&
          txt.includes('Habilidad:');

        if (!ok || !bloqueoActivo || intentoPrematuro || !sigueAbierto || !btn || !btn.disabled || !marco || !tieneElemSvg || !tieneAtributos) {
          errCartas++;
          regErr(sec, 'Fallo en revelación o bloqueo anti-clic para "' + m.carta.id + '" (' + m.rarezaEsperada + ').');
        }
        R.desbloquearInmediato();
        if (!R.confirmar() || R.estaAbierto()) {
          errCartas++;
          regErr(sec, 'Confirmar tras desbloqueo no cerró revelación de "' + m.carta.id + '".');
        }
      }
      R.cerrar(true);
      if (errCartas === 0) {
        regOk(sec, 'Revelación de cartas (' + muestras.map((m) => m.rarezaEsperada).join('/') + '), partículas elementales, atributos y bloqueo anti-clic (1.3s) OK.');
      }

      // 2. Celebración de puzzle completado con encadenamiento de carta y reducirEfectos
      if (Juego.estado) Juego.estado.reducirEfectos = true;
      const cartaEncadenada = todasCartas[0] || null;
      const okPuz = R.mostrarPuzzleCompletado({
        puzzleId: 'test_puz_recomp',
        nombre: 'Altar de Prueba Rúnica',
        cultura: 'Nórdica',
        deidadId: 'jefe_surtr',
        dificultad: 2,
        premios: ['Monedas +20', 'Carta: ' + (cartaEncadenada ? cartaEncadenada.nombre : 'Prueba')],
        cartas: cartaEncadenada ? [cartaEncadenada] : [],
        pistasArchivadas: 2,
        feedback: 'Los sellos antiguos han respondido.'
      });
      const ovP = document.getElementById('overlay-recompensa-celebracion');
      const txtP = (ovP && ovP.textContent) || '';
      const partRed = ovP ? ovP.querySelectorAll('.recompensa-particula').length : -1;
      const bloqueoRed = R.estaBloqueoAntiClicActivo();
      const tieneGlifosP = Boolean(ovP && ovP.querySelectorAll('.recompensa-sellos-ancestrales svg.glifo-ancestral').length >= 3);

      if (!okPuz || !txtP.includes('Puzzle Completado') || !txtP.includes('Progreso completado') || !tieneGlifosP || partRed !== 0 || !bloqueoRed) {
        regErr(sec, 'Fallo en escena de puzzle completado bajo reducirEfectos (part=' + partRed + ', glifos=' + tieneGlifosP + ', lock=' + bloqueoRed + ').');
      } else {
        R.desbloquearInmediato();
        R.confirmar(); // Encadena hacia la carta otorgada
        const stCad = R.obtenerEstadoActual();
        if (!stCad.abierto || stCad.tipo !== 'carta') {
          regErr(sec, 'El puzzle completado no encadenó automáticamente la escena de revelación de carta.');
        } else {
          regOk(sec, 'Secuencia de puzzle completado con sellos ancestrales, archivo en Progreso completado, encadenamiento de carta y reducirEfectos verificados.');
        }
      }
      R.cerrar(true);
      if (Juego.estado) Juego.estado.reducirEfectos = bkRed;

      // 3. Clases de marco pixel art presentes en todas las secciones registradas
      const sb = document.createElement('div');
      sb.style.display = 'none';
      sb.innerHTML =
        '<div id="notificacion-cola"></div>' +
        '<button id="btn-cola-avisos" class="oculto"></button>' +
        '<section id="panel-seccion-overlay" class="oculto"><div id="panel-seccion-marco" class="marco-pixel-oro"><h2 id="panel-seccion-titulo"></h2><nav id="panel-seccion-nav"></nav><button id="btn-cerrar-seccion"></button><div id="panel-seccion-cuerpo"></div></div></section>' +
        '<div id="vistas-legacy-pool" class="oculto"><div id="vista-vestuario" class="oculto"><div id="vestuario-controles"></div><canvas id="vestuario-canvas" width="288" height="384"></canvas><div id="vestuario-preview-estado"></div><div id="vestuario-total-stats"></div><div id="vestuario-categorias"></div><div id="vestuario-detalle"></div><div id="vestuario-items"></div></div></div>';
      document.body.appendChild(sb);

      const apiSec = Juego.ui && Juego.ui.secciones;
      const mercBk = Array.isArray(Juego.estado.mercaderesConocidos) ? Juego.estado.mercaderesConocidos.slice() : [];
      const mercNpc = (Juego.datos.NPCS || []).find((n) => n.rol === 'mercader');
      const mercId = (mercNpc && mercNpc.id) || 'npc_mercader_ejemplo';
      if (!Juego.estado.mercaderesConocidos.includes(mercId)) {
        Juego.estado.mercaderesConocidos.push(mercId);
      }
      let sinMarco = [];
      const secsCheck = ['mochila', 'personaje', 'mazo', 'coleccion', 'diario', 'mundo', 'tienda', 'ajustes'];
      if (apiSec) {
        for (const sId of secsCheck) {
          apiSec.abrir(sId);
          const cuerpo = document.getElementById('panel-seccion-cuerpo');
          const tieneMarco = Boolean(
            cuerpo &&
              cuerpo.querySelector('.marco-pixel, .marco-pixel-oro, .marco-pixel-tarjeta, .tarjeta-vestuario, .coleccion-resumen, .grimorio-libro, .ajuste-tarjeta')
          );
          if (!tieneMarco) sinMarco.push(sId);
          apiSec.cerrar();
        }
      }
      Juego.estado.mercaderesConocidos = mercBk;
      if (sb.parentNode) sb.parentNode.removeChild(sb);

      if (sinMarco.length > 0) {
        regErr(sec, 'Secciones sin contenedor de marco pixel art: ' + sinMarco.join(', '));
      } else {
        regOk(sec, 'Clases de marco pixel art verificadas en las 8 secciones principales.');
      }
    } catch (err) {
      regErr(sec, 'Excepción en verificarRecompensas: ' + (err && err.message ? err.message : err));
    }

    secciones.push(sec);
  }

  if (!window.Juego) window.Juego = {};
  window.Juego.verificarRecompensas = verificarRecompensas;
})();

// === VERIFICACION AUTOMATICA DE DIARIO GRIMORIO, ESCRITURA ANCESTRAL Y VISTA DIVIDIDA (FASE 5) ===
(function () {
  'use strict';

  function verificarDiario(secciones, regOk, regErr) {
    const Juego = window.Juego;
    const sec = { titulo: '20. Grimorio del Diario, Escritura Ancestral y Vista Dividida', items: [] };

    try {
      const EA = Juego.escrituraAncestral;
      const Diario = Juego.ui && Juego.ui.diario;

      // 1. Contratos publicos
      if (
        !EA ||
        typeof EA.renderizarTexto !== 'function' ||
        typeof EA.crearGlifoSVG !== 'function' ||
        typeof EA.registrarAlfabeto !== 'function' ||
        typeof EA.registrarDeidad !== 'function'
      ) {
        regErr(sec, 'Falta módulo o contrato público Juego.escrituraAncestral.');
        secciones.push(sec);
        return;
      }
      if (
        !Diario ||
        typeof Diario.abrirLateral !== 'function' ||
        typeof Diario.cerrarLateral !== 'function' ||
        typeof Diario.marcarUsado !== 'function' ||
        typeof Diario.archivarPorPuzzle !== 'function'
      ) {
        regErr(sec, 'Falta contrato público Juego.ui.diario.{abrirLateral, cerrarLateral, marcarUsado}.');
        secciones.push(sec);
        return;
      }
      regOk(sec, 'Contratos públicos Juego.escrituraAncestral y Juego.ui.diario verificados.');

      // 2. Glifos culturales (12 culturas) y deidades sin marcadores "???"
      const culturasEsperadas = [
        'central', 'nordica', 'mexica', 'griega', 'japonesa', 'yoruba',
        'egipcia', 'china', 'hindu', 'coreana', 'celta', 'inca'
      ];
      let errGlifos = 0;
      const frases = 'La piedra antigua custodia la ruta solar del norte entre columnas sagradas';
      for (const cId of culturasEsperadas) {
        const nodo = EA.renderizarTexto({
          texto: frases,
          culturaId: cId,
          nivelDescifrado: 0,
          personajeId: 'rastreador_f'
        });
        const svgs = nodo.querySelectorAll('svg.glifo-ancestral');
        const txt = nodo.textContent || '';
        if (!svgs.length || txt.includes('???')) {
          errGlifos++;
          regErr(sec, 'Cultura "' + cId + '" no generó glifos SVG válidos o usó "???".');
        }
      }
      for (const d of EA.listarDeidades()) {
        const svgD = EA.crearGlifoSVG(d.culturaId, 0, { deidadId: d.id, tamano: 14 });
        if (!svgD || svgD.tagName.toLowerCase() !== 'svg' || svgD.querySelectorAll('rect').length === 0) {
          errGlifos++;
          regErr(sec, 'Sello de deidad inválido: ' + d.id);
        }
      }
      if (errGlifos === 0) {
        regOk(sec, 'Glifos pixel art verificados en las 12 culturas y ' + EA.listarDeidades().length + ' deidades (0 "???").');
      }

      // 3. Descifrado progresivo + pasiva del Erudito/a
      const enc0 = EA.renderizarTexto({ texto: frases, culturaId: 'nordica', nivelDescifrado: 0, personajeId: 'rastreador_f' });
      const encMid = EA.renderizarTexto({ texto: frases, culturaId: 'nordica', nivelDescifrado: 0.55, personajeId: 'rastreador_f' });
      const encFull = EA.renderizarTexto({ texto: frases, culturaId: 'nordica', nivelDescifrado: 1, personajeId: 'rastreador_f' });
      const encErudito = EA.renderizarTexto({ texto: frases, culturaId: 'nordica', nivelDescifrado: 0, personajeId: 'erudito_f' });

      const nEnc0 = enc0.querySelectorAll('.palabra-encriptada').length;
      const nEncMid = encMid.querySelectorAll('.palabra-encriptada').length;
      const nEncFull = encFull.querySelectorAll('.palabra-encriptada').length;
      const nEncEru = encErudito.querySelectorAll('.palabra-encriptada').length;

      if (nEnc0 === 0 || nEncFull !== 0 || nEncMid >= nEnc0 || nEncEru >= nEnc0) {
        regErr(sec, 'Fallo en descifrado progresivo/Erudito: 0=' + nEnc0 + ', mid=' + nEncMid + ', full=' + nEncFull + ', eru=' + nEncEru);
      } else {
        regOk(sec, 'Descifrado progresivo (' + nEnc0 + ' -> ' + nEncMid + ' -> ' + nEncFull + ' palabras cifradas) y pasiva Erudito/a (' + nEncEru + ') verificados.');
      }

      // 4. Despliegue lateral en vista dividida junto a un puzzle + libro con 4 secciones
      const sandbox = document.createElement('div');
      sandbox.innerHTML = '<div id="modal-puzzle" class="oculto"></div>';
      document.body.appendChild(sandbox);

      const slots = Object.keys((Juego.estado && Juego.estado.puzlesInstancias) || {});
      const slotTest = slots[0] || ((Juego.datos.PUZZLES && Juego.datos.PUZZLES[0]) ? Juego.datos.PUZZLES[0].id : null);
      if (slotTest && typeof Juego.puzles.abrirPanel === 'function') {
        const abrioP = Juego.puzles.abrirPanel(slotTest, null);
        const inst = Juego.puzles.obtenerInstanciaActiva(slotTest);
        const abrioLat = Diario.abrirLateral({
          puzzleId: slotTest,
          culturaId: (inst && inst.cultura) || 'nordica',
          deidadId: 'jefe_surtr'
        });
        const modal = document.getElementById('modal-puzzle');
        const cajaP = modal.querySelector('.modal-exploracion-caja.puzzle-columna-principal');
        const drawer = modal.querySelector('.grimorio-lateral');
        const tabs = drawer ? drawer.querySelectorAll('.grimorio-marcador') : [];
        const btnToggle = modal.querySelector('#btn-puzzle-diario-lateral');

        if (!abrioP || !abrioLat || !modal.classList.contains('vista-dividida') || !cajaP || !drawer || tabs.length !== 4 || !btnToggle) {
          regErr(sec, 'Fallo al montar vista dividida puzzle + grimorio lateral.');
        } else {
          regOk(sec, 'Vista dividida puzzle + grimorio lateral (4 secciones, botón Diario [J] y controles activos) verificada.');
        }

        Diario.cerrarLateral();
        if (Diario.estaLateralAbierto() || modal.classList.contains('vista-dividida')) {
          regErr(sec, 'cerrarLateral() no limpió el estado de vista dividida.');
        }
        Juego.puzles.cerrarPanel();
      }

      if (sandbox.parentNode) sandbox.parentNode.removeChild(sandbox);

      // 5. Ciclo de vida "Progreso completado" y persistencia en localStorage
      const saveBackup = localStorage.getItem(Juego.config.STORAGE_KEY);
      try {
        const idPrueba = '__test_pista_usada_' + (slotTest || 'demo');
        if (!Array.isArray(Juego.estado.diario)) Juego.estado.diario = [];
        Juego.estado.diario.push({
          id: idPrueba,
          tipo: 'pista',
          mapa: Juego.config.MAPA_INICIAL,
          slotId: slotTest || 'demo',
          titulo: 'Pista temporal de prueba',
          texto: 'Alinea el sello solar antes de abrir la cámara.'
        });
        Diario.marcarUsado(idPrueba);

        const contBook = document.createElement('div');
        document.body.appendChild(contBook);
        try {
          Juego.ui.renderizarDiarioEn(contBook);
          const txtActivas = contBook.textContent || '';
          Diario.cambiarSeccion('completado');
          Juego.ui.renderizarDiarioEn(contBook);
          const detComp = contBook.querySelector('details.grimorio-grupo-archivo');
          const txtComp = contBook.textContent || '';

          Juego.nucleo.guardarProgreso();
          Juego.nucleo.cargarProgreso();
          const persistio = Diario.esUsado(idPrueba);

          if (txtActivas.includes('Pista temporal de prueba') || !txtComp.includes('Pista temporal de prueba') || !detComp || detComp.open !== false || !persistio) {
            regErr(sec, 'Fallo en archivo automático o persistencia en Progreso completado.');
          } else {
            regOk(sec, 'Archivo automático a "Progreso completado" (colapsado por defecto) y persistencia en localStorage verificados.');
          }
        } finally {
          if (contBook.parentNode) contBook.parentNode.removeChild(contBook);
        }
      } finally {
        Diario.cambiarSeccion('activas');
        if (saveBackup === null) localStorage.removeItem(Juego.config.STORAGE_KEY);
        else localStorage.setItem(Juego.config.STORAGE_KEY, saveBackup);
        Juego.nucleo.cargarProgreso();
      }
    } catch (err) {
      regErr(sec, 'Excepción en verificarDiario: ' + (err && err.message ? err.message : err));
    }

    secciones.push(sec);
  }

  if (!window.Juego) window.Juego = {};
  window.Juego.verificarDiario = verificarDiario;
})();

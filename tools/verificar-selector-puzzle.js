// === VERIFICACION AUTOMATICA DEL SELECTOR VISUAL DE CARTAS PARA PUZZLES (FASE 5) ===
(function () {
  'use strict';

  function verificarSelectorPuzzle(secciones, regOk, regErr) {
    const Juego = window.Juego;
    const sec = { titulo: '22. Selector Visual de Cartas en Puzzles', items: [] };

    try {
      if (!Juego.ui || !Juego.ui.componentes || !Juego.ui.componentes.existe('selector-cartas-puzzle')) {
        regErr(sec, 'No está registrado el componente "selector-cartas-puzzle" en Juego.ui.componentes.');
        secciones.push(sec);
        return;
      }
      regOk(sec, 'Registro del componente Juego.ui.componentes("selector-cartas-puzzle") OK.');

      // 1. Verificar los 11 iconos pixel art de elementos en Juego.ui.iconos
      const elementos = (Juego.datos && Juego.datos.ELEMENTOS) || [];
      const faltantesIcono = [];
      for (const el of elementos) {
        const existe = Juego.ui.iconos && Juego.ui.iconos.existe(el.id);
        const svg = existe ? Juego.ui.iconos.obtener(el.id, { tamano: 16, color: el.color }) : null;
        if (!existe || !svg || svg.getAttribute('shape-rendering') !== 'crispEdges') {
          faltantesIcono.push(el.id);
        }
      }
      if (faltantesIcono.length > 0 || elementos.length < 11) {
        regErr(sec, 'Iconos elementales faltantes o sin crispEdges en Juego.ui.iconos: ' + faltantesIcono.join(', '));
      } else {
        regOk(sec, 'Catálogo Juego.ui.iconos cubre los ' + elementos.length + ' elementos mitológicos con crispEdges.');
      }

      // Preparar lote de cartas mixtas (2 de fuego + 4 de otros elementos sin fuego)
      const todasCartas = (Juego.datos && Juego.datos.CARTAS) || [];
      const obtenerEls = Juego.ui.selectorCartasPuzzle.obtenerElementosCarta;
      const fuegoCartas = todasCartas.filter((c) => obtenerEls(c).includes('fuego')).slice(0, 2);
      const otrasCartas = todasCartas.filter((c) => !obtenerEls(c).includes('fuego')).slice(0, 4);
      const lotePrueba = fuegoCartas.concat(otrasCartas);

      if (fuegoCartas.length < 2 || otrasCartas.length < 3) {
        regErr(sec, 'No hay suficientes cartas de prueba en Juego.datos.CARTAS para validar filtrado elemental.');
        secciones.push(sec);
        return;
      }

      const host = document.createElement('div');
      host.style.position = 'fixed';
      host.style.left = '-9999px';
      document.body.appendChild(host);

      // 2. Modo con pista descubierta: filtro inteligente + toggle + preview + confirmar
      let confirmadaConPista = null;
      Juego.ui.componentes.montar('selector-cartas-puzzle', host, {
        cartasDisponibles: lotePrueba,
        requisito: { elemento: 'fuego' },
        pistaDescubierta: true,
        alConfirmar: (c) => {
          confirmadaConPista = c;
        }
      });

      const selects = host.querySelectorAll('select');
      const itemsFiltrados = host.querySelectorAll('.selector-carta-item');
      const tieneCanvas = Array.from(itemsFiltrados).every((it) => Boolean(it.querySelector('canvas')));
      const tieneIconoEl = Array.from(itemsFiltrados).every((it) => Boolean(it.querySelector('.selector-carta-elementos svg.ico-pixel')));
      const txtFiltro = host.textContent || '';

      if (selects.length !== 0) {
        regErr(sec, 'El componente renderizó <select> en lugar de tarjetas visuales.');
      } else if (itemsFiltrados.length !== fuegoCartas.length || !tieneCanvas || !tieneIconoEl) {
        regErr(
          sec,
          'Filtrado inteligente con pistaDescubierta=true falló (esperados ' +
            fuegoCartas.length +
            ', vistos ' +
            itemsFiltrados.length +
            ').'
        );
      } else if (!txtFiltro.includes('Filtrado según pista descubierta')) {
        regErr(sec, 'Falta insignia "Filtrado según pista descubierta" al estar la pista desbloqueada.');
      } else {
        // Alternar a toda la colección y volver al filtro
        const btnToggle = host.querySelector('.selector-filtro-toggle');
        if (btnToggle) btnToggle.click();
        const cantTodas = host.querySelectorAll('.selector-carta-item').length;
        const btnToggle2 = host.querySelector('.selector-filtro-toggle');
        if (btnToggle2) btnToggle2.click();
        const cantVuelta = host.querySelectorAll('.selector-carta-item').length;

        const primeraCard = host.querySelector('.selector-carta-item');
        if (primeraCard) primeraCard.click();
        const preview = host.querySelector('.selector-carta-preview');
        const btnConf = host.querySelector('.selector-btn-confirmar');
        if (btnConf) btnConf.click();

        if (
          cantTodas !== lotePrueba.length ||
          cantVuelta !== fuegoCartas.length ||
          !preview ||
          !(preview.textContent || '').includes('ATQ') ||
          !confirmadaConPista ||
          !obtenerEls(confirmadaConPista).includes('fuego')
        ) {
          regErr(sec, 'Fallo en toggle de colección completa, vista previa de atributos o confirmación.');
        } else {
          regOk(
            sec,
            'Filtro inteligente con pistaDescubierta=true (' +
              fuegoCartas.length +
              '/' +
              lotePrueba.length +
              ' cartas), toggle de colección y vista previa OK.'
          );
        }
      }

      // 3. Modo SIN pista descubierta: todas las cartas visibles, sin revelar requisito, prueba libre y rechazo
      let seleccionadaSinPista = null;
      let confirmadaSinPista = null;
      Juego.ui.componentes.montar('selector-cartas-puzzle', host, {
        cartasDisponibles: lotePrueba,
        requisito: { elemento: 'fuego' },
        pistaDescubierta: false,
        alSeleccionar: (c) => {
          seleccionadaSinPista = c;
        },
        alConfirmar: (c) => {
          confirmadaSinPista = c;
        }
      });

      const itemsTodas = host.querySelectorAll('.selector-carta-item');
      const barraFiltroSin = host.querySelector('.selector-filtro-barra');
      const txtSin = host.textContent || '';

      // Navegación por teclado (ArrowRight) + intento con carta errónea
      if (itemsTodas.length > 0) {
        itemsTodas[0].click();
        itemsTodas[0].dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
      }
      const btnErr = host.querySelector('.selector-carta-item[data-carta-id="' + otrasCartas[0].id + '"]');
      if (btnErr) btnErr.click();
      const btnConfSin = host.querySelector('.selector-btn-confirmar');
      if (btnConfSin) btnConfSin.click();

      // Re-montar con animación de rechazo verificando que no bloquee reintentos
      Juego.ui.componentes.montar('selector-cartas-puzzle', host, {
        cartasDisponibles: lotePrueba,
        requisito: { elemento: 'fuego' },
        pistaDescubierta: false,
        mostrarRechazo: true
      });
      const raizRechazo = host.querySelector('.selector-cartas-puzzle.selector-rechazo-anim');
      const botonesDeshabilitados = Array.from(host.querySelectorAll('.selector-carta-item')).filter((b) => b.disabled);

      if (
        itemsTodas.length !== lotePrueba.length ||
        barraFiltroSin ||
        txtSin.includes('Filtrado según pista') ||
        txtSin.includes('Pide:') ||
        !seleccionadaSinPista ||
        !confirmadaSinPista ||
        confirmadaSinPista.id !== otrasCartas[0].id ||
        !raizRechazo ||
        botonesDeshabilitados.length > 0
      ) {
        regErr(sec, 'Fallo en modo sin pista (debía mostrar todas sin revelar requisito y permitir reintento tras rechazo).');
      } else {
        regOk(sec, 'Modo sin pista: muestra todas las cartas sin spoilers, soporta teclado, permite probar suerte y anima rechazo sin bloquear.');
      }

      // 4. Estado vacío cuando ninguna carta coincide con pista descubierta
      let abrioDiario = false;
      let cerroVacio = false;
      Juego.ui.componentes.montar('selector-cartas-puzzle', host, {
        cartasDisponibles: otrasCartas,
        requisito: { elemento: 'fuego' },
        pistaDescubierta: true,
        alAbrirDiario: () => {
          abrioDiario = true;
        },
        alCerrar: () => {
          cerroVacio = true;
        }
      });
      const estadoVacio = host.querySelector('.selector-estado-vacio');
      const btnDiarioVacio = host.querySelector('.selector-btn-diario');
      const btnCerrarVacio = host.querySelector('.selector-btn-cerrar');
      if (btnDiarioVacio) btnDiarioVacio.click();
      if (btnCerrarVacio) btnCerrarVacio.click();
      if (!estadoVacio || !abrioDiario || !cerroVacio) {
        regErr(sec, 'Estado vacío sin cartas elegibles no ofrece acciones claras de Diario / Cerrar.');
      } else {
        regOk(sec, 'Estado vacío claro con acciones directas para abrir Diario o cerrar panel.');
      }

      if (host.parentNode) host.parentNode.removeChild(host);

      // 5. Integración viva en js/puzles/panel.js (elementos_cartas + vista dividida con Diario)
      if (Juego.puzles && typeof Juego.puzles.abrirPanel === 'function' && Juego.estado) {
        const bkCartas = (Juego.estado.cartasObtenidas || []).slice();
        const bkFrags = (Juego.estado.fragmentosPistasDescubiertos || []).slice();
        const bkProgreso = JSON.parse(JSON.stringify(Juego.estado.puzzlesProgreso || {}));
        const bkInsts = Object.assign({}, Juego.estado.puzlesInstancias || {});
        const bkDiario = (Juego.estado.diario || []).slice();
        let modalTemp = null;

        try {
          if (!document.getElementById('modal-puzzle')) {
            modalTemp = document.createElement('div');
            modalTemp.id = 'modal-puzzle';
            modalTemp.className = 'oculto';
            document.body.appendChild(modalTemp);
          }

          const slotDemo = (Juego.datos && Juego.datos.PUZZLES && Juego.datos.PUZZLES[0] && Juego.datos.PUZZLES[0].id) || 'test_selector_altar';
          const instDemo = Juego.puzles.instanciar(slotDemo, null, {
            ignorarEstado: true,
            forzarPlantillaId: 'elementos_cartas',
            sinPersistir: true
          });
          if (!instDemo || !instDemo.instancia || !Array.isArray(instDemo.instancia.requisitos)) {
            regErr(sec, 'No se pudo generar instancia elementos_cartas para prueba viva de panel.');
          } else {
            Juego.estado.puzlesInstancias[slotDemo] = instDemo;
            Juego.estado.cartasObtenidas = todasCartas.slice(0, 8).map((c) => c.id);
            Juego.estado.fragmentosPistasDescubiertos = [];
            Juego.estado.puzzlesProgreso = {};
            Juego.estado.diario = [];

            Juego.puzles.abrirPanel(slotDemo);
            const modal = document.getElementById('modal-puzzle');
            const selectsModal = modal ? modal.querySelectorAll('select.puzle-select').length : -1;
            const selComponentes = modal ? modal.querySelectorAll('.selector-cartas-puzzle').length : 0;
            const txtModalSin = (modal && modal.textContent) || '';
            const tieneSpoilerSinPista = txtModalSin.includes('Pide:') || txtModalSin.includes('Filtrado según pista');

            // Enviar combinación incorrecta en el primer altar sin pista para verificar sacudida de rechazo sin spoilers ni bloqueo
            const req0Elem = instDemo.instancia.requisitos[0].elemento;
            const cartaErronea = todasCartas
              .slice(0, 8)
              .find((c) => !obtenerEls(c).includes(req0Elem));
            if (cartaErronea && modal) {
              const btnErrVivo = modal.querySelector('.selector-carta-item[data-carta-id="' + cartaErronea.id + '"]');
              if (btnErrVivo) btnErrVivo.click();
              const btnComprobar = Array.from(modal.querySelectorAll('button')).find((b) => (b.textContent || '').trim() === 'Comprobar');
              if (btnComprobar) btnComprobar.click();
            }
            const tieneRechazoVivo = Boolean(modal && modal.querySelector('.selector-cartas-puzzle.selector-rechazo-anim'));
            const sigueAbiertoParaReintento = Juego.puzles.estaPanelAbierto();

            // Descubrir el fragmento 0 del puzzle y reabrir para confirmar filtro inteligente + Diario lateral
            if (instDemo.fragmentos && instDemo.fragmentos[0]) {
              Juego.estado.fragmentosPistasDescubiertos.push(instDemo.fragmentos[0].id);
            } else {
              Juego.estado.puzzlesProgreso[slotDemo] = { pistaNivel: 2 };
            }
            Juego.puzles.abrirPanel(slotDemo);
            Juego.puzles.alternarDiarioLateral();

            const txtModalCon = (modal && modal.textContent) || '';
            const vistaDiv = Boolean(modal && modal.classList.contains('vista-dividida'));
            const grimorioLat = Boolean(modal && modal.querySelector('.grimorio-lateral'));
            const tieneFiltroVivo = txtModalCon.includes('Filtrado según pista descubierta');

            if (
              selectsModal !== 0 ||
              selComponentes !== instDemo.instancia.requisitos.length ||
              tieneSpoilerSinPista ||
              (cartaErronea && (!tieneRechazoVivo || !sigueAbiertoParaReintento)) ||
              !vistaDiv ||
              !grimorioLat ||
              !tieneFiltroVivo
            ) {
              regErr(
                sec,
                'Fallo en integración viva del panel (selects=' +
                  selectsModal +
                  ', sel=' +
                  selComponentes +
                  ', spoilerSinPista=' +
                  tieneSpoilerSinPista +
                  ', rechazo=' +
                  tieneRechazoVivo +
                  ', vistaDiv=' +
                  vistaDiv +
                  ', filtro=' +
                  tieneFiltroVivo +
                  ').'
              );
            } else {
              regOk(
                sec,
                'Integración viva en panel de puzzles (0 <select>, sin spoilers antes de pista, rechazo con reintento, filtro con pista y vista dividida con Diario) OK.'
              );
            }
          }
        } finally {
          if (typeof Juego.puzles.cerrarPanel === 'function') Juego.puzles.cerrarPanel();
          if (modalTemp && modalTemp.parentNode) modalTemp.parentNode.removeChild(modalTemp);
          Juego.estado.cartasObtenidas = bkCartas;
          Juego.estado.fragmentosPistasDescubiertos = bkFrags;
          Juego.estado.puzzlesProgreso = bkProgreso;
          Juego.estado.puzlesInstancias = bkInsts;
          Juego.estado.diario = bkDiario;
        }
      }
    } catch (e) {
      regErr(sec, 'Excepción en verificarSelectorPuzzle: ' + (e && e.message ? e.message : String(e)));
    }

    secciones.push(sec);
  }

  window.Juego = window.Juego || {};
  window.Juego.verificarSelectorPuzzle = verificarSelectorPuzzle;
})();

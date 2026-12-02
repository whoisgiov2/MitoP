// === VERIFICACION AUTOMATICA DE SECCION MAZO ESTILO SELECTOR DE LUCHADORES (FASE 4) ===
(function () {
  'use strict';

  function verificarMazo(secciones, regOk, regErr) {
    const Juego = window.Juego;
    const sec = { titulo: '23. Sección Mazo: Elenco, Vitrina y Mazo Activo', items: [] };

    try {
      const apiSec = Juego.ui && Juego.ui.secciones;
      const mazoApi = Juego.ui && Juego.ui.mazo;
      if (!apiSec || !apiSec.obtener('mazo') || !mazoApi || typeof Juego.ui.renderizarArmadoMazoEn !== 'function') {
        regErr(sec, 'Falta registro de sección "mazo" o API pública Juego.ui.mazo.');
        secciones.push(sec);
        return;
      }
      regOk(sec, 'Registro de sección "mazo" y API Juego.ui.mazo verificados.');

      const maxMazo =
        Juego.config && Juego.config.DUELO_CONFIG && typeof Juego.config.DUELO_CONFIG.TAMANO_MAZO === 'number'
          ? Juego.config.DUELO_CONFIG.TAMANO_MAZO
          : 3;

      const todasCartas = (Juego.datos && Juego.datos.CARTAS) || [];
      if (todasCartas.length < maxMazo + 2) {
        regErr(sec, 'No hay suficientes cartas en Juego.datos.CARTAS para probar armado y límites.');
        secciones.push(sec);
        return;
      }

      const saveBackup = localStorage.getItem(Juego.config.STORAGE_KEY);
      const bkCartas = (Juego.estado.cartasObtenidas || []).slice();
      const bkMazo = (Juego.estado.mazo || []).slice();
      const bkRed = Boolean(Juego.estado.reducirEfectos);
      const sb = document.createElement('div');
      sb.innerHTML =
        '<div id="notificacion-cola"></div>' +
        '<button id="btn-cola-avisos" class="oculto"></button>' +
        '<section id="panel-seccion-overlay" class="oculto"><div id="panel-seccion-marco" class="marco-pixel-oro"><h2 id="panel-seccion-titulo"></h2><nav id="panel-seccion-nav"></nav><button id="btn-cerrar-seccion"></button><div id="panel-seccion-cuerpo"></div></div></section>';
      document.body.appendChild(sb);

      try {
        const lote = todasCartas.slice(0, maxMazo + 2);
        Juego.estado.cartasObtenidas = lote.map((c) => c.id);
        Juego.estado.mazo = [];
        Juego.estado.reducirEfectos = false;
        if (typeof Juego.nucleo.aplicarModoReducirEfectos === 'function') {
          Juego.nucleo.aplicarModoReducirEfectos();
        }

        // 1. Apertura panorámica en 3 columnas y navegación con ratón + teclado
        apiSec.abrir('mazo');
        const marco = document.getElementById('panel-seccion-marco');
        const cuerpo = document.getElementById('panel-seccion-cuerpo');
        const colRoster = cuerpo.querySelector('.mazo-col-roster.marco-pixel');
        const colVitrina = cuerpo.querySelector('.mazo-col-vitrina.marco-pixel-oro');
        const colActivo = cuerpo.querySelector('.mazo-col-activo.marco-pixel');

        if (!marco.classList.contains('seccion-mazo-panoramica') || !colRoster || !colVitrina || !colActivo) {
          regErr(sec, 'La vista panorámica de 3 columnas no montó roster, vitrina y mazo activo correctamente.');
        } else {
          // Verificar características principales visibles y detalle extendido oculto inicialmente
          const vitTxt0 = colVitrina.textContent || '';
          const tieneCanvasVitrina = Boolean(colVitrina.querySelector('.mazo-vitrina-canvas'));
          const tieneElemSvg = Boolean(colVitrina.querySelector('.mazo-vitrina-meta svg.ico-pixel'));
          const ocultoDetalle = !colVitrina.querySelector('.mazo-detalle-extendido');

          // Navegar por roster (ArrowRight y tecla 'd')
          window.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
          const foco1 = colRoster.querySelector('.mazo-roster-item.enfocada');
          const nom1 = (colVitrina.querySelector('.mazo-vitrina-nombre') || {}).textContent;
          window.dispatchEvent(new KeyboardEvent('keydown', { key: 'd', bubbles: true }));
          const foco2 = colRoster.querySelector('.mazo-roster-item.enfocada');
          const nom2 = (colVitrina.querySelector('.mazo-vitrina-nombre') || {}).textContent;

          // Verificar toggle de detalle opcional
          const btnDet = colVitrina.querySelector('.mazo-btn-detalle');
          if (btnDet) btnDet.click();
          const detalleMostrado = Boolean(colVitrina.querySelector('.mazo-detalle-extendido'));
          const btnDet2 = colVitrina.querySelector('.mazo-btn-detalle');
          if (btnDet2) btnDet2.click();

          if (
            !tieneCanvasVitrina ||
            !tieneElemSvg ||
            !vitTxt0.includes('ATQ') ||
            !ocultoDetalle ||
            !detalleMostrado ||
            !foco1 ||
            !foco2 ||
            foco1.dataset.cartaId !== lote[1].id ||
            foco2.dataset.cartaId !== lote[2].id ||
            nom1 !== lote[1].nombre ||
            nom2 !== lote[2].nombre
          ) {
            regErr(sec, 'Fallo en navegación por teclado o actualización de vitrina principal.');
          } else {
            regOk(sec, 'Composición de 3 columnas, navegación arcade por roster y vitrina con solo características principales OK.');
          }
        }

        // 2. Añadir desde mazo vacío, añadir con cartas previas, guardar en localStorage y respetar límites
        Juego.estado.mazo = [];
        apiSec.abrir('mazo');
        const btnAdd0 = cuerpo.querySelector('.mazo-btn-anadir');
        if (btnAdd0) btnAdd0.click(); // Añade lote[0] (enfoque puede haberse quedado en lote[2], verificar exactamente cual)
        const idPrimerAdd = Juego.estado.mazo[0];

        // Cambiar enfoque a lote[0] y confirmar que marca límite de copia
        mazoApi.enfocarCarta(idPrimerAdd);
        const btnAddDup = cuerpo.querySelector('.mazo-btn-anadir');
        const txtMotivoDup = (cuerpo.querySelector('.mazo-motivo-bloqueo') || {}).textContent || '';

        // Añadir siguientes cartas por Enter y doble clic hasta completar TAMANO_MAZO
        for (const c of lote) {
          if (Juego.estado.mazo.length >= maxMazo) break;
          if (Juego.estado.mazo.includes(c.id)) continue;
          mazoApi.enfocarCarta(c.id);
          window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
        }

        const ranurasOcupadas = cuerpo.querySelectorAll('.mazo-ranura.ocupada').length;
        const ranurasVacias = cuerpo.querySelectorAll('.mazo-ranura.vacia').length;
        const contadorTxt = (cuerpo.querySelector('.mazo-contador-badge') || {}).textContent || '';

        // Probar bloqueo de tamaño máximo en una carta no equipada
        const extraNoEquipada = lote.find((c) => !Juego.estado.mazo.includes(c.id));
        if (extraNoEquipada) mazoApi.enfocarCarta(extraNoEquipada.id);
        const btnAddLleno = cuerpo.querySelector('.mazo-btn-anadir');
        const txtMotivoLleno = (cuerpo.querySelector('.mazo-motivo-bloqueo') || {}).textContent || '';
        const intentExtra = extraNoEquipada ? mazoApi.intentarAnadirCarta(extraNoEquipada.id) : false;

        // Verificar persistencia en localStorage
        const saved = JSON.parse(localStorage.getItem(Juego.config.STORAGE_KEY) || '{}');
        const guardadoOk = Array.isArray(saved.mazo) && saved.mazo.length === maxMazo && saved.mazo.every((id, i) => id === Juego.estado.mazo[i]);

        if (
          !idPrimerAdd ||
          !btnAddDup ||
          !btnAddDup.disabled ||
          !txtMotivoDup.toLowerCase().includes('copia') ||
          Juego.estado.mazo.length !== maxMazo ||
          ranurasOcupadas !== maxMazo ||
          ranurasVacias !== 0 ||
          contadorTxt !== maxMazo + ' / ' + maxMazo ||
          !btnAddLleno ||
          !btnAddLleno.disabled ||
          !txtMotivoLleno.toLowerCase().includes('completo') ||
          intentExtra !== false ||
          !guardadoOk
        ) {
          regErr(
            sec,
            'Fallo en flujo añadir/límites/guardado (mazo=' +
              Juego.estado.mazo.length +
              ', dupDisabled=' +
              Boolean(btnAddDup && btnAddDup.disabled) +
              ', llenoDisabled=' +
              Boolean(btnAddLleno && btnAddLleno.disabled) +
              ', saved=' +
              guardadoOk +
              ').'
          );
        } else {
          regOk(sec, 'Flujo añadir desde vacío y con cartas previas, límites (copia y ' + maxMazo + '/' + maxMazo + ') y guardado localStorage OK.');
        }

        // 3. Quitar carta desde panel derecho, limpiar con confirmación, restaurar válido y reducirEfectos
        const slot0 = cuerpo.querySelector('.mazo-ranura.ocupada');
        if (slot0) slot0.click();
        const trasQuitar = Juego.estado.mazo.length;

        const btnRest1 = cuerpo.querySelector('.mazo-btn-restaurar');
        if (btnRest1) btnRest1.click();
        const trasRest = Juego.estado.mazo.length;

        const btnLimpiar = cuerpo.querySelector('.mazo-btn-limpiar');
        if (btnLimpiar) btnLimpiar.click();
        const btnConfLimpiar = cuerpo.querySelector('.mazo-btn-confirmar-limpiar');
        if (btnConfLimpiar) btnConfLimpiar.click();
        const trasLimpiar = Juego.estado.mazo.length;

        const btnRest2 = cuerpo.querySelector('.mazo-btn-restaurar');
        if (btnRest2) btnRest2.click();
        const trasRest2 = Juego.estado.mazo.length;

        // Probar añadir con reducirEfectos activo (0 nodos voladores)
        Juego.estado.mazo = [];
        Juego.estado.reducirEfectos = true;
        if (typeof Juego.nucleo.aplicarModoReducirEfectos === 'function') {
          Juego.nucleo.aplicarModoReducirEfectos();
        }
        apiSec.abrir('mazo');
        mazoApi.intentarAnadirCarta(lote[0].id);
        const nodosVolandoRed = document.querySelectorAll('.mazo-carta-volando').length;

        if (
          trasQuitar !== maxMazo - 1 ||
          trasRest !== maxMazo ||
          trasLimpiar !== 0 ||
          trasRest2 !== maxMazo ||
          Juego.estado.mazo.length !== 1 ||
          nodosVolandoRed !== 0
        ) {
          regErr(
            sec,
            'Fallo en quitar/limpiar/restaurar o reducirEfectos (quitar=' +
              trasQuitar +
              ', lim=' +
              trasLimpiar +
              ', rest2=' +
              trasRest2 +
              ', volando=' +
              nodosVolandoRed +
              ').'
          );
        } else {
          regOk(sec, 'Quitar desde mazo activo, limpiar con confirmación, restaurar último válido y reducirEfectos OK.');
        }

        apiSec.cerrar();
      } finally {
        if (apiSec.estaAbierta && apiSec.estaAbierta()) apiSec.cerrar();
        if (sb.parentNode) sb.parentNode.removeChild(sb);
        Juego.estado.cartasObtenidas = bkCartas;
        Juego.estado.mazo = bkMazo;
        Juego.estado.reducirEfectos = bkRed;
        if (typeof Juego.nucleo.aplicarModoReducirEfectos === 'function') {
          Juego.nucleo.aplicarModoReducirEfectos();
        }
        if (saveBackup === null) localStorage.removeItem(Juego.config.STORAGE_KEY);
        else localStorage.setItem(Juego.config.STORAGE_KEY, saveBackup);
        if (typeof Juego.ui.secciones.refrescarBarra === 'function') {
          Juego.ui.secciones.refrescarBarra();
        }
      }
    } catch (e) {
      regErr(sec, 'Excepción en verificarMazo: ' + (e && e.message ? e.message : String(e)));
    }

    secciones.push(sec);
  }

  window.Juego = window.Juego || {};
  window.Juego.verificarMazo = verificarMazo;
})();

// === COMPONENTE REUTILIZABLE DE INTERFAZ: "semilla" (FASE 5) ===
(function () {
  'use strict';
  const Juego = window.Juego;

  function copiarTextoSeguro(texto, callbackOk) {
    if (!texto) return;
    if (typeof navigator !== 'undefined' && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(texto).then(() => {
        if (callbackOk) callbackOk();
      }).catch(() => {});
      return;
    }
    try {
      const ta = document.createElement('textarea');
      ta.value = texto;
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      if (callbackOk) callbackOk();
    } catch (_err) {}
  }

  function montarComponenteSemilla(contenedor, props) {
    if (!contenedor) return;
    contenedor.replaceChildren();
    const modo = (props && props.modo) || 'completo';
    const S = Juego.semilla;
    const codigo =
      S && typeof S.codigoCompartible === 'function'
        ? S.codigoCompartible()
        : (S && typeof S.actual === 'function' ? S.actual() : '---');
    const esClasico = Boolean(Juego.estado && Juego.estado.mundoGenerado && Juego.estado.mundoGenerado.esMundoClasico);
    const infoM = Juego.mundo && typeof Juego.mundo.obtenerEstadoMundo === 'function' ? Juego.mundo.obtenerEstadoMundo() : null;

    const caja = document.createElement('div');
    caja.className = 'ajuste-tarjeta marco-pixel';

    const filaActual = document.createElement('div');
    filaActual.className = 'semilla-barra';
    const lbl = document.createElement('span');
    lbl.className = 'ico-pixel-wrap';
    if (Juego.ui && Juego.ui.iconos && typeof Juego.ui.iconos.obtener === 'function') {
      const icoSem = Juego.ui.iconos.obtener('semilla', { tamano: 14 });
      if (icoSem && typeof icoSem === 'object') lbl.appendChild(icoSem);
    }
    const lblTxt = document.createElement('span');
    lblTxt.textContent = 'Código compartible: ';
    lbl.appendChild(lblTxt);
    const val = document.createElement('strong');
    val.id = modo === 'nueva_partida' ? 'semilla-np-valor' : 'semilla-actual-valor';
    val.textContent = codigo;

    const btnCopiar = document.createElement('button');
    btnCopiar.type = 'button';
    btnCopiar.className = 'btn-secundario ico-pixel-wrap';
    if (Juego.ui && Juego.ui.iconos && typeof Juego.ui.iconos.obtener === 'function') {
      const icoCop = Juego.ui.iconos.obtener('copiar', { tamano: 13 });
      if (icoCop && typeof icoCop === 'object') btnCopiar.appendChild(icoCop);
    }
    const spCop = document.createElement('span');
    spCop.textContent = 'Copiar';
    btnCopiar.appendChild(spCop);
    btnCopiar.addEventListener('click', () => {
      copiarTextoSeguro(codigo, () => {
        if (Juego.ui && typeof Juego.ui.mostrarMensajeNotificacion === 'function') {
          Juego.ui.mostrarMensajeNotificacion('Código copiado', codigo);
        }
      });
    });

    filaActual.appendChild(lbl);
    filaActual.appendChild(val);
    filaActual.appendChild(btnCopiar);
    if (esClasico) {
      const bClas = document.createElement('span');
      bClas.className = 'etiqueta-rareza';
      bClas.textContent = 'Mundo clásico';
      filaActual.appendChild(bClas);
    } else if (infoM && typeof infoM.tiempoMs === 'number') {
      const bT = document.createElement('span');
      bT.className = 'tarjeta-meta';
      bT.textContent = '(' + infoM.tiempoMs + ' ms)';
      filaActual.appendChild(bT);
    }
    caja.appendChild(filaActual);

    if (Juego.estado && Juego.estado.avisoVersionSemilla) {
      const avAct = document.createElement('div');
      avAct.className = 'tarjeta-meta';
      avAct.style.color = '#fbbf24';
      avAct.textContent = Juego.estado.avisoVersionSemilla;
      caja.appendChild(avAct);
    }

    if (modo === 'nueva_partida' || modo === 'completo') {
      const filaNueva = document.createElement('div');
      filaNueva.className = 'semilla-barra';
      filaNueva.style.marginTop = '8px';

      const inp = document.createElement('input');
      inp.type = 'text';
      inp.maxLength = 128;
      inp.className = 'campo-semilla-ui';
      if (modo !== 'nueva_partida') inp.id = 'input-semilla-nueva';
      inp.placeholder = 'Semilla o código V' + (S && S.versionActual ? S.versionActual() : 2) + ':...';
      inp.setAttribute('aria-label', 'Semilla o código compartible para nueva partida');

      const avisoDin = document.createElement('div');
      avisoDin.className = 'tarjeta-meta';
      avisoDin.style.color = '#fbbf24';
      avisoDin.style.marginTop = '4px';

      inp.addEventListener('input', () => {
        if (!S || typeof S.parsearCodigo !== 'function') return;
        const info = S.parsearCodigo(inp.value);
        avisoDin.textContent = info.otraVersion ? info.aviso : '';
      });

      const btnNueva = document.createElement('button');
      btnNueva.type = 'button';
      btnNueva.className = 'btn-primario';
      btnNueva.textContent = 'Nueva partida';
      btnNueva.addEventListener('click', () => {
        const entrada = inp.value;
        inp.value = '';
        btnNueva.disabled = true;
        btnNueva.textContent = 'Generando mundo...';
        try {
          if (Juego.ui && Juego.ui.secciones) Juego.ui.secciones.cerrar();
          Juego.nucleo.reiniciarProgreso(entrada);
        } finally {
          btnNueva.disabled = false;
          btnNueva.textContent = 'Nueva partida';
        }
      });

      filaNueva.appendChild(inp);
      filaNueva.appendChild(btnNueva);
      caja.appendChild(filaNueva);
      caja.appendChild(avisoDin);
    }

    contenedor.appendChild(caja);
  }

  if (Juego.ui && Juego.ui.componentes && typeof Juego.ui.componentes.registrar === 'function') {
    Juego.ui.componentes.registrar('semilla', montarComponenteSemilla);
  }

  Object.assign(Juego.ui, {
    montarComponenteSemilla: montarComponenteSemilla
  });
})();

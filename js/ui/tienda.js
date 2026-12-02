// === INTERFAZ DEL NPC MERCADER Y COMPRA/VENTA DE DUPLICADOS (FASE 4) ===
(function () {
  'use strict';
  const Juego = window.Juego;

  let npcTiendaActivo = null;

  function cerrarModalTienda() {
    npcTiendaActivo = null;
    const modal = document.getElementById('modal-tienda');
    if (modal) {
      modal.classList.add('oculto');
      modal.replaceChildren();
    }
  }

  function renderizarModalTienda() {
    const modal = document.getElementById('modal-tienda');
    if (!modal || !npcTiendaActivo) return;
    if (Juego.economia) Juego.economia.asegurarEstadoEconomia();

    modal.classList.remove('oculto');
    modal.replaceChildren();
    if (!modal._clicFondoVinculado) {
      modal.addEventListener('click', cerrarModalTienda);
      modal._clicFondoVinculado = true;
    }

    const caja = document.createElement('div');
    caja.className = 'modal-dialogo-caja modal-estratega-caja';
    caja.addEventListener('click', (e) => e.stopPropagation());

    const cab = document.createElement('div');
    cab.className = 'modal-dialogo-cabecera';
    const tit = document.createElement('div');
    tit.className = 'modal-dialogo-nombre';
    tit.textContent = npcTiendaActivo.nombre || 'Mercader';
    const recursos = document.createElement('span');
    recursos.className = 'modal-dialogo-rol';
    recursos.textContent =
      Juego.economia.obtenerMonedas() + ' monedas · ' + Juego.economia.obtenerEsencia() + ' esencia';
    cab.appendChild(tit);
    cab.appendChild(recursos);
    caja.appendChild(cab);

    const feedback = document.createElement('div');
    feedback.className = 'estratega-feedback';

    // Evaluar mini-misiones al hablar con el mercader
    const misiones = Juego.economia.evaluarYReclamarMisiones(npcTiendaActivo.id);
    if (misiones.length > 0) {
      feedback.textContent = misiones
        .map((m) => '¡Encargo cumplido "' + m.mision.titulo + '"! ' + (m.resultado ? m.resultado.mensaje : ''))
        .join(' ');
    }

    caja.appendChild(feedback);

    const intro = document.createElement('p');
    intro.className = 'modal-dialogo-texto';
    const tiendaId = npcTiendaActivo.inventarioId || 'tienda_encrucijada';
    const tiendaDef = Juego.datos.TIENDAS && Juego.datos.TIENDAS[tiendaId];
    intro.textContent =
      (tiendaDef && tiendaDef.descripcion) ||
      'Mi inventario se amplía a medida que obtienes cartas y derrotas jefes.';
    caja.appendChild(intro);

    // Sección 1: Artículos del mercader
    const secArt = document.createElement('div');
    secArt.className = 'tienda-seccion';
    const hArt = document.createElement('div');
    hArt.className = 'tarjeta-nombre';
    hArt.textContent = 'Mercancía disponible';
    secArt.appendChild(hArt);

    const inventario = Juego.economia.obtenerInventarioTienda(tiendaId);
    for (const art of inventario) {
      const fila = document.createElement('div');
      fila.className = 'tienda-fila';

      const info = document.createElement('div');
      const nom = document.createElement('strong');
      nom.textContent = art.nombre + (art.rareza ? ' [' + art.rareza + ']' : '');
      const desc = document.createElement('div');
      desc.className = 'tarjeta-meta';
      desc.textContent = art.descripcion || '';
      info.appendChild(nom);
      info.appendChild(desc);

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = art.yaPoseido && !art.repetible ? 'btn-secundario' : 'btn-primario';
      btn.disabled = art.yaPoseido && !art.repetible;
      btn.textContent =
        art.yaPoseido && !art.repetible
          ? 'Poseída'
          : 'Comprar (' +
            art.precioMonedas +
            ' mon' +
            (art.precioEsencia ? ' + ' + art.precioEsencia + ' es' : '') +
            ')';
      btn.addEventListener('click', () => {
        const res = Juego.economia.comprarArticuloTienda(tiendaId, art.id);
        if (!res.ok) {
          feedback.textContent = res.error;
          return;
        }
        renderizarModalTienda();
        const fb = modal.querySelector('.estratega-feedback');
        if (fb) fb.textContent = 'Comprado: ' + art.nombre + '.';
        if (typeof Juego.ui.actualizarReliquiasUI === 'function') Juego.ui.actualizarReliquiasUI();
      });

      fila.appendChild(info);
      fila.appendChild(btn);
      secArt.appendChild(fila);
    }
    caja.appendChild(secArt);

    // Sección 2: Venta de cartas duplicadas
    const secDup = document.createElement('div');
    secDup.className = 'tienda-seccion';
    const hDup = document.createElement('div');
    hDup.className = 'tarjeta-nombre';
    hDup.textContent = 'Vender cartas duplicadas';
    secDup.appendChild(hDup);

    const dups = Object.entries(Juego.estado.duplicados || {}).filter(([, c]) => c > 0);
    if (dups.length === 0) {
      const pV = document.createElement('p');
      pV.className = 'tarjeta-meta';
      pV.textContent = 'No tienes copias duplicadas acumuladas en este momento.';
      secDup.appendChild(pV);
    } else {
      const btnTodo = document.createElement('button');
      btnTodo.type = 'button';
      btnTodo.className = 'btn-secundario';
      btnTodo.textContent = 'Vender todos los duplicados';
      btnTodo.addEventListener('click', () => {
        const res = Juego.economia.venderTodosDuplicados();
        renderizarModalTienda();
        const fb = modal.querySelector('.estratega-feedback');
        if (fb) fb.textContent = 'Vendidos ' + res.vendidos + ' duplicado(s) por +' + res.monedas + ' mon y +' + res.esencia + ' es.';
      });
      secDup.appendChild(btnTodo);

      for (const [cId, cant] of dups) {
        const c = Juego.mapa.obtenerCartaPorId(cId);
        if (!c) continue;
        const fila = document.createElement('div');
        fila.className = 'tienda-fila';
        const val = Juego.economia.valorVentaDuplicado(c);
        const span = document.createElement('span');
        span.textContent = c.nombre + ' x' + cant + ' (' + c.rareza + ')';
        const btnV = document.createElement('button');
        btnV.type = 'button';
        btnV.className = 'btn-secundario';
        btnV.textContent = 'Vender 1 (+' + val + ' mon)';
        btnV.addEventListener('click', () => {
          Juego.economia.venderDuplicado(cId);
          renderizarModalTienda();
        });
        fila.appendChild(span);
        fila.appendChild(btnV);
        secDup.appendChild(fila);
      }
    }
    caja.appendChild(secDup);

    const pie = document.createElement('div');
    pie.className = 'modal-dialogo-pie';
    const btnCerrar = document.createElement('button');
    btnCerrar.type = 'button';
    btnCerrar.className = 'btn-secundario';
    btnCerrar.textContent = 'Cerrar (Esc)';
    btnCerrar.addEventListener('click', cerrarModalTienda);
    pie.appendChild(btnCerrar);
    caja.appendChild(pie);

    modal.appendChild(caja);
  }

  function abrirModalTienda(npc) {
    npcTiendaActivo = npc;
    renderizarModalTienda();
  }

  Object.assign(Juego.ui, {
    abrirModalTienda: abrirModalTienda,
    cerrarModalTienda: cerrarModalTienda
  });
})();

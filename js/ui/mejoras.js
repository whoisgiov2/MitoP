// === INTERFAZ DE MEJORAS DE CARTAS Y MEJORAS PERMANENTES DEL VIAJERO (FASE 4) ===
(function () {
  'use strict';
  const Juego = window.Juego;

  function renderizarMejorasCartasPanel(contenedor) {
    if (!contenedor) return;
    contenedor.replaceChildren();
    if (Juego.economia) Juego.economia.asegurarEstadoEconomia();

    const intro = document.createElement('p');
    intro.className = 'tarjeta-meta';
    intro.textContent =
      'Mejora tus cartas con monedas y esencia astral. El tope de mejora crece al subir el nivel de cada carta.';
    contenedor.appendChild(intro);

    const msg = document.createElement('div');
    msg.className = 'estratega-feedback';
    contenedor.appendChild(msg);

    const obtenidas = (Juego.estado.cartasObtenidas || [])
      .map(Juego.mapa.obtenerCartaConNivel)
      .filter(Boolean);
    if (obtenidas.length === 0) {
      const p = document.createElement('p');
      p.className = 'inventario-vacio';
      p.textContent = 'Aún no tienes cartas para mejorar.';
      contenedor.appendChild(p);
      return;
    }

    const lista = document.createElement('div');
    lista.className = 'mejoras-lista';

    for (const carta of obtenidas) {
      const actualMej = (Juego.estado.mejorasCartas && Juego.estado.mejorasCartas[carta.id]) || 0;
      const tope = Juego.economia.obtenerTopeMejoraCarta(carta.id);
      const costo = Juego.economia.obtenerCostoMejoraCarta(carta.id);

      const antes = Juego.duelo.calcularStatsCarta(carta, Juego.balance);

      // Calcular vista previa simulando +1 de mejora temporalmente
      Juego.estado.mejorasCartas[carta.id] = actualMej + 1;
      const despues = Juego.duelo.calcularStatsCarta(carta, Juego.balance);
      if (actualMej === 0) delete Juego.estado.mejorasCartas[carta.id];
      else Juego.estado.mejorasCartas[carta.id] = actualMej;

      const card = document.createElement('div');
      card.className = 'reliquia-item';

      const tit = document.createElement('div');
      tit.className = 'tarjeta-nombre';
      tit.textContent =
        carta.nombre + ' (Nv.' + carta.nivel + ' · Mejora +' + actualMej + '/' + tope + ')';

      const comp = document.createElement('div');
      comp.className = 'mejora-comparacion';
      comp.textContent =
        'Antes -> Después: ' +
        'ATQ ' +
        antes.ataque +
        ' -> ' +
        despues.ataque +
        ' · DEF ' +
        antes.defensa +
        ' -> ' +
        despues.defensa +
        ' · VIDA ' +
        antes.vida +
        ' -> ' +
        despues.vida +
        ' · Hab +' +
        antes.habilidad.valor +
        ' -> +' +
        despues.habilidad.valor;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn-primario';
      if (actualMej >= tope) {
        btn.textContent = 'Tope de nivel alcanzado (sube Nv. de carta)';
        btn.disabled = true;
      } else {
        btn.textContent =
          'Mejorar (' + costo.monedas + ' monedas + ' + costo.esencia + ' esencia)';
        const alcanza =
          Juego.economia.obtenerMonedas() >= costo.monedas &&
          Juego.economia.obtenerEsencia() >= costo.esencia;
        btn.disabled = !alcanza;
      }
      btn.addEventListener('click', () => {
        const res = Juego.economia.mejorarCarta(carta.id);
        if (!res.ok) {
          msg.textContent = res.error || 'No se pudo mejorar.';
          return;
        }
        renderizarMejorasCartasPanel(contenedor);
        if (typeof Juego.ui.actualizarInventarioUI === 'function') Juego.ui.actualizarInventarioUI();
      });

      card.appendChild(tit);
      card.appendChild(comp);
      card.appendChild(btn);
      lista.appendChild(card);
    }

    contenedor.appendChild(lista);
  }

  function renderizarMejorasViajeroPanel(contenedor) {
    if (!contenedor) return;
    contenedor.replaceChildren();
    if (Juego.economia) Juego.economia.asegurarEstadoEconomia();

    const intro = document.createElement('p');
    intro.className = 'tarjeta-meta';
    intro.textContent =
      'Mejoras permanentes de combate y exploración (separadas de los cosméticos de Vestuario).';
    contenedor.appendChild(intro);

    const msg = document.createElement('div');
    msg.className = 'estratega-feedback';
    contenedor.appendChild(msg);

    const seccionCombate = document.createElement('div');
    seccionCombate.className = 'tarjeta-nombre';
    seccionCombate.textContent = 'Entrenamiento del Viajero (bonos globales de mazo)';
    contenedor.appendChild(seccionCombate);

    for (const def of Object.values(Juego.datos.MEJORAS_PERSONAJE || {})) {
      const ya = Juego.estado.mejorasPersonaje.includes(def.id);
      const item = document.createElement('div');
      item.className = 'reliquia-item';

      const tit = document.createElement('div');
      tit.className = 'tarjeta-nombre';
      tit.textContent = def.nombre + (ya ? ' (Adquirida)' : '');

      const desc = document.createElement('p');
      desc.className = 'tarjeta-descripcion';
      desc.textContent = def.descripcion;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = ya ? 'btn-secundario' : 'btn-primario';
      btn.disabled = ya;
      btn.textContent = ya
        ? 'Activa permanentemente'
        : 'Adquirir (' + def.costoMonedas + ' mon' + (def.costoEsencia ? ' + ' + def.costoEsencia + ' es' : '') + ')';
      btn.addEventListener('click', () => {
        const res = Juego.economia.comprarMejoraPersonaje(def.id);
        if (!res.ok) msg.textContent = res.error;
        else renderizarMejorasViajeroPanel(contenedor);
      });

      item.appendChild(tit);
      item.appendChild(desc);
      item.appendChild(btn);
      contenedor.appendChild(item);
    }

    const seccionExp = document.createElement('div');
    seccionExp.className = 'tarjeta-nombre';
    seccionExp.style.marginTop = '10px';
    seccionExp.textContent = 'Herramientas de Exploración y Economía';
    contenedor.appendChild(seccionExp);

    for (const def of Object.values(Juego.datos.MEJORAS_EXPLORACION_ECONOMIA || {})) {
      const ya = Juego.estado.mejorasExploracion.includes(def.id);
      const item = document.createElement('div');
      item.className = 'reliquia-item';

      const tit = document.createElement('div');
      tit.className = 'tarjeta-nombre';
      tit.textContent = def.nombre + (ya ? ' (Activa)' : '');

      const desc = document.createElement('p');
      desc.className = 'tarjeta-descripcion';
      desc.textContent = def.descripcion;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = ya ? 'btn-secundario' : 'btn-primario';
      btn.disabled = ya;
      btn.textContent = ya
        ? 'Activa'
        : 'Adquirir (' + def.costoMonedas + ' mon' + (def.costoEsencia ? ' + ' + def.costoEsencia + ' es' : '') + ')';
      btn.addEventListener('click', () => {
        const res = Juego.economia.comprarMejoraExploracion(def.id);
        if (!res.ok) msg.textContent = res.error;
        else renderizarMejorasViajeroPanel(contenedor);
      });

      item.appendChild(tit);
      item.appendChild(desc);
      item.appendChild(btn);
      contenedor.appendChild(item);
    }

    const seccionAtajos = document.createElement('div');
    seccionAtajos.className = 'tarjeta-nombre';
    seccionAtajos.style.marginTop = '10px';
    seccionAtajos.textContent = 'Atajos y Salvoconductos Pagados';
    contenedor.appendChild(seccionAtajos);

    for (const atajo of Juego.datos.ATAJOS_PAGABLES || []) {
      const ya = (Juego.estado.atajosPagados || []).includes(atajo.id);
      const item = document.createElement('div');
      item.className = 'reliquia-item';

      const tit = document.createElement('div');
      tit.className = 'tarjeta-nombre';
      tit.textContent = atajo.nombre + (ya ? ' (Desbloqueado)' : '');

      const desc = document.createElement('p');
      desc.className = 'tarjeta-descripcion';
      desc.textContent = atajo.descripcion;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = ya ? 'btn-secundario' : 'btn-primario';
      btn.textContent = ya
        ? 'Viajar ahora a ' + atajo.mapaDestino
        : 'Comprar pasaje (' + atajo.costoMonedas + ' mon)';
      btn.addEventListener('click', () => {
        if (ya) {
          Juego.mapa.transicionarMapa(atajo.mapaDestino, atajo.posicionDestino);
          return;
        }
        const res = Juego.economia.comprarAtajoPagable(atajo.id);
        if (!res.ok) msg.textContent = res.error;
        else renderizarMejorasViajeroPanel(contenedor);
      });

      item.appendChild(tit);
      item.appendChild(desc);
      item.appendChild(btn);
      contenedor.appendChild(item);
    }
  }

  Object.assign(Juego.ui, {
    renderizarMejorasCartasPanel: renderizarMejorasCartasPanel,
    renderizarMejorasViajeroPanel: renderizarMejorasViajeroPanel
  });
})();

// === INTERFAZ DE RELIQUIAS Y RANURAS POR CARTA (FASE 4) ===
(function () {
  'use strict';
  const Juego = window.Juego;

  let cartaSeleccionadaReliquiaId = null;

  function obtenerCompatTexto(rel) {
    if (!rel || !rel.compatibilidad) return 'Universal';
    const c = rel.compatibilidad;
    if (c.tipo === 'universal') return 'Universal';
    if (c.tipo === 'cultura') return 'Cultura: ' + c.cultura;
    if (c.tipo === 'elemento') {
      const def = Juego.datos.ELEMENTOS_POR_ID && Juego.datos.ELEMENTOS_POR_ID[c.elemento];
      return 'Elemento: ' + (def ? def.nombre : c.elemento);
    }
    return 'Universal';
  }

  function renderizarPanelReliquias(contenedor) {
    if (!contenedor) return;
    contenedor.replaceChildren();
    if (Juego.economia) Juego.economia.asegurarEstadoEconomia();

    const obtenidas = (Juego.estado.cartasObtenidas || [])
      .map(Juego.mapa.obtenerCartaConNivel)
      .filter(Boolean);

    if (obtenidas.length === 0) {
      const p = document.createElement('p');
      p.className = 'inventario-vacio';
      p.textContent = 'Recoge cartas en el mapa para equipar reliquias en sus ranuras.';
      contenedor.appendChild(p);
      return;
    }

    if (!cartaSeleccionadaReliquiaId || !Juego.estado.cartasObtenidas.includes(cartaSeleccionadaReliquiaId)) {
      cartaSeleccionadaReliquiaId = Juego.estado.mazo[0] || obtenidas[0].id;
    }

    const selRow = document.createElement('div');
    selRow.className = 'reliquias-selector';
    const lbl = document.createElement('label');
    lbl.textContent = 'Carta a equipar: ';
    const sel = document.createElement('select');
    sel.className = 'coleccion-select';
    for (const c of obtenidas) {
      const opt = document.createElement('option');
      opt.value = c.id;
      const eq = (Juego.estado.reliquiasEquipadas[c.id] || []).length;
      const maxR = Juego.economia ? Juego.economia.obtenerRanurasCarta(c) : 1;
      opt.textContent = c.nombre + ' (' + c.rareza + ' · ' + eq + '/' + maxR + ' ranuras)';
      if (c.id === cartaSeleccionadaReliquiaId) opt.selected = true;
      sel.appendChild(opt);
    }
    sel.addEventListener('change', () => {
      cartaSeleccionadaReliquiaId = sel.value;
      renderizarPanelReliquias(contenedor);
    });
    selRow.appendChild(lbl);
    selRow.appendChild(sel);
    contenedor.appendChild(selRow);

    const carta = Juego.mapa.obtenerCartaConNivel(cartaSeleccionadaReliquiaId);
    const maxRanuras = Juego.economia.obtenerRanurasCarta(carta);
    const equipadas = [...(Juego.estado.reliquiasEquipadas[carta.id] || [])];
    const stats = Juego.duelo.calcularStatsCarta(carta, Juego.balance);

    // Ranuras actuales de la carta
    const boxCarta = document.createElement('div');
    boxCarta.className = 'reliquias-carta-box';
    const head = document.createElement('div');
    head.className = 'tarjeta-nombre';
    head.textContent =
      carta.nombre +
      ' · Nv.' +
      stats.nivel +
      ' (ATQ ' +
      stats.ataque +
      ' · DEF ' +
      stats.defensa +
      ' · VIDA ' +
      stats.vida +
      ')';
    boxCarta.appendChild(head);

    const sub = document.createElement('div');
    sub.className = 'tarjeta-meta';
    sub.textContent =
      'Ranuras de reliquia (' +
      carta.rareza +
      '): ' +
      equipadas.length +
      ' / ' +
      maxRanuras +
      ' · Desequipar conserva la reliquia en tu bolsa.';
    boxCarta.appendChild(sub);

    const slotsWrap = document.createElement('div');
    slotsWrap.className = 'reliquias-slots';
    for (let i = 0; i < maxRanuras; i++) {
      const rId = equipadas[i];
      const rel = rId ? Juego.economia.obtenerReliquiaPorId(rId) : null;
      const slot = document.createElement('div');
      slot.className = 'reliquia-slot' + (rel ? ' ocupada' : '');
      if (rel) {
        const t = document.createElement('strong');
        t.textContent = rel.nombre + ' (' + rel.rareza + ')';
        const d = document.createElement('span');
        d.className = 'tarjeta-meta';
        d.textContent = rel.descripcion;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn-secundario';
        btn.textContent = 'Desequipar';
        btn.addEventListener('click', () => {
          Juego.economia.desequiparReliquia(carta.id, rel.id);
          renderizarPanelReliquias(contenedor);
          if (typeof Juego.ui.actualizarInventarioUI === 'function') Juego.ui.actualizarInventarioUI();
        });
        slot.appendChild(t);
        slot.appendChild(d);
        slot.appendChild(btn);
      } else {
        slot.textContent = 'Ranura ' + (i + 1) + ' vacía';
      }
      slotsWrap.appendChild(slot);
    }
    boxCarta.appendChild(slotsWrap);
    contenedor.appendChild(boxCarta);

    // Bolsa de reliquias poseídas
    const msg = document.createElement('div');
    msg.className = 'estratega-feedback';
    contenedor.appendChild(msg);

    const bolsaTitulo = document.createElement('div');
    bolsaTitulo.className = 'tarjeta-nombre';
    bolsaTitulo.textContent =
      'Reliquias en tu bolsa (' + (Juego.estado.reliquiasPoseidas || []).length + ')';
    contenedor.appendChild(bolsaTitulo);

    if (!Juego.estado.reliquiasPoseidas || Juego.estado.reliquiasPoseidas.length === 0) {
      const pV = document.createElement('p');
      pV.className = 'inventario-vacio';
      pV.textContent = 'Aún no tienes reliquias. Cómpralas al Mercader o encuéntralas en tesoros y jefes.';
      contenedor.appendChild(pV);
      return;
    }

    const lista = document.createElement('div');
    lista.className = 'reliquias-bolsa';
    for (const relId of Juego.estado.reliquiasPoseidas) {
      const rel = Juego.economia.obtenerReliquiaPorId(relId);
      if (!rel) continue;
      const eqAqui = equipadas.includes(relId);
      const otraCartaId = Juego.economia.estaReliquiaEquipadaEnOtraCarta(relId, carta.id);
      const compatible = Juego.economia.esReliquiaCompatible(rel, carta);

      const item = document.createElement('div');
      item.className = 'reliquia-item rareza-borde-' + rel.rareza;

      const tit = document.createElement('div');
      tit.className = 'tarjeta-nombre';
      tit.textContent = rel.nombre + ' [' + rel.rareza + ']';

      const comp = document.createElement('div');
      comp.className = 'tarjeta-meta';
      comp.textContent = obtenerCompatTexto(rel) + (otraCartaId ? ' · Equipada en otra carta' : '');

      const desc = document.createElement('p');
      desc.className = 'tarjeta-descripcion';
      desc.textContent = rel.descripcion;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = eqAqui ? 'btn-secundario' : 'btn-primario';
      btn.textContent = eqAqui ? 'Ya equipada' : compatible ? 'Equipar en ' + carta.nombre : 'Incompatible';
      btn.disabled = eqAqui || !compatible;
      btn.addEventListener('click', () => {
        const res = Juego.economia.equiparReliquia(carta.id, relId);
        if (!res.ok) {
          msg.textContent = res.error || 'No se pudo equipar.';
          return;
        }
        renderizarPanelReliquias(contenedor);
        if (typeof Juego.ui.actualizarInventarioUI === 'function') Juego.ui.actualizarInventarioUI();
      });

      item.appendChild(tit);
      item.appendChild(comp);
      item.appendChild(desc);
      item.appendChild(btn);
      lista.appendChild(item);
    }
    contenedor.appendChild(lista);
  }

  let subPestanaReliquias = 'reliquias';

  function actualizarReliquiasUI() {
    const vista = document.getElementById('vista-reliquias');
    if (!vista) return;
    vista.replaceChildren();

    const bar = document.createElement('div');
    bar.className = 'diario-filtros';
    const tabs = [
      ['reliquias', 'Reliquias'],
      ['cartas', 'Mejorar Cartas'],
      ['viajero', 'Mejoras Viajero']
    ];
    for (const [k, label] of tabs) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn-secundario' + (subPestanaReliquias === k ? ' activa-filtro' : '');
      btn.textContent = label;
      btn.addEventListener('click', () => {
        subPestanaReliquias = k;
        actualizarReliquiasUI();
      });
      bar.appendChild(btn);
    }
    vista.appendChild(bar);

    const cuerpo = document.createElement('div');
    cuerpo.className = 'reliquias-cuerpo';
    vista.appendChild(cuerpo);

    if (subPestanaReliquias === 'reliquias') {
      renderizarPanelReliquias(cuerpo);
    } else if (subPestanaReliquias === 'cartas' && typeof Juego.ui.renderizarMejorasCartasPanel === 'function') {
      Juego.ui.renderizarMejorasCartasPanel(cuerpo);
    } else if (subPestanaReliquias === 'viajero' && typeof Juego.ui.renderizarMejorasViajeroPanel === 'function') {
      Juego.ui.renderizarMejorasViajeroPanel(cuerpo);
    }
  }

  Object.assign(Juego.ui, {
    renderizarPanelReliquias: renderizarPanelReliquias,
    actualizarReliquiasUI: actualizarReliquiasUI
  });
})();

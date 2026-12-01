// === BESTIARIO DE JEFES Y REVELACION GRADUAL DE RASGOS ===
(function () {
  'use strict';
  const Juego = window.Juego;

  function asegurarBestiarioJefe(jefeId) {
    if (!Juego.estado.bestiario) Juego.estado.bestiario = {};
    if (!Juego.estado.bestiario[jefeId]) {
      Juego.estado.bestiario[jefeId] = {
        derrotasSeguidas: 0,
        victorias: 0,
        rasgos: {}
      };
    }
    if (!Juego.estado.bestiario[jefeId].rasgos) {
      Juego.estado.bestiario[jefeId].rasgos = {};
    }
    return Juego.estado.bestiario[jefeId];
  }

  function revelarRasgoBestiario(jefeId, rasgoId, nivel) {
    if (!jefeId || !rasgoId) return false;
    const reg = asegurarBestiarioJefe(jefeId);
    const cur = reg.rasgos[rasgoId] || { pistaConocida: false, elementoConocido: false };
    let cambio = false;
    if (nivel === 'pista' || nivel === 'elemento') {
      if (!cur.pistaConocida) {
        cur.pistaConocida = true;
        cambio = true;
      }
    }
    if (nivel === 'elemento') {
      if (!cur.elementoConocido) {
        cur.elementoConocido = true;
        cambio = true;
      }
    }
    reg.rasgos[rasgoId] = cur;
    return cambio;
  }

  function renderizarBestiario(contenedor) {
    if (!contenedor) return;
    contenedor.replaceChildren();

    const jefes = Juego.datos.JEFES || [];
    for (const jefe of jefes) {
      const reg =
        (Juego.estado.bestiario && Juego.estado.bestiario[jefe.id]) || {
          derrotasSeguidas: 0,
          victorias: 0,
          rasgos: {}
        };
      const nivelEsc =
        typeof Juego.mapa.obtenerNivelEscaladoJefe === 'function'
          ? Juego.mapa.obtenerNivelEscaladoJefe(jefe.id)
          : jefe.nivelEscalado;

      const card = document.createElement('article');
      card.className = 'diario-entrada';

      const cab = document.createElement('div');
      cab.className = 'tarjeta-cabecera';
      const nom = document.createElement('strong');
      nom.className = 'tarjeta-nombre';
      nom.textContent = jefe.nombre + ' (' + jefe.cultura + ')';
      const tag = document.createElement('span');
      tag.className = 'etiqueta-rareza';
      tag.textContent = 'Esc. Nv.' + nivelEsc + ' · Vic: ' + (reg.victorias || 0);
      cab.appendChild(nom);
      cab.appendChild(tag);
      card.appendChild(cab);

      const meta = document.createElement('div');
      meta.className = 'tarjeta-meta';
      meta.textContent =
        'Derrotas seguidas actuales: ' +
        (reg.derrotasSeguidas || 0) +
        ' (a las ' +
        (Juego.balance.DERROTAS_PARA_REVELAR_ELEMENTO || 2) +
        ' se revela el elemento counter)';
      card.appendChild(meta);

      const listaR = document.createElement('div');
      listaR.className = 'jefe-escudos-lista';
      for (const r of jefe.rasgos || []) {
        const est = (reg.rasgos && reg.rasgos[r.id]) || {};
        const item = document.createElement('div');
        item.className = 'jefe-escudo' + (est.elementoConocido ? ' roto' : '');

        const titR = document.createElement('strong');
        titR.textContent = est.pistaConocida ? r.nombre : 'Rasgo desconocido';
        item.appendChild(titR);

        const descR = document.createElement('div');
        descR.className = 'tarjeta-meta';
        descR.textContent = est.pistaConocida
          ? r.pista
          : 'Desconocido: explora inscripciones, habla con estrategas o combate contra este jefe.';
        item.appendChild(descR);

        const elsRow = document.createElement('div');
        elsRow.className = 'escudo-reqs';
        if (est.elementoConocido && Juego.datos.ELEMENTOS_POR_ID) {
          for (const elId of r.elementosCounter || []) {
            const elInfo = Juego.datos.ELEMENTOS_POR_ID[elId];
            const chip = document.createElement('span');
            chip.className = 'escudo-req-tag cumplido';
            if (elInfo && typeof elInfo.crearIconoSVG === 'function') {
              chip.appendChild(elInfo.crearIconoSVG(11));
            }
            const sp = document.createElement('span');
            sp.textContent = ' ' + (elInfo ? elInfo.nombre : elId);
            chip.appendChild(sp);
            elsRow.appendChild(chip);
          }
        } else {
          const chip = document.createElement('span');
          chip.className = 'escudo-req-tag';
          chip.textContent = 'Counter: desconocido';
          elsRow.appendChild(chip);
        }
        item.appendChild(elsRow);
        listaR.appendChild(item);
      }
      card.appendChild(listaR);
      contenedor.appendChild(card);
    }
  }

  Object.assign(Juego.nucleo, {
    asegurarBestiarioJefe: asegurarBestiarioJefe,
    revelarRasgoBestiario: revelarRasgoBestiario
  });
  Object.assign(Juego.ui, {
    renderizarBestiario: renderizarBestiario
  });
})();

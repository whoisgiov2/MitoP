// === INTERFAZ DE VESTUARIO Y PREVISUALIZACION ===
(function () {
  'use strict';
  const Juego = window.Juego;

  let orientacionPreview = 'frente';
  let mostrarRejillaPreview = false;
  let itemHoverPreviewId = null;

  function renderizarControlesVestuario() {
    const cont = document.getElementById('vestuario-controles');
    if (!cont) return;
    cont.replaceChildren();

    const orients = [
      ['frente', 'Frente'],
      ['perfil', 'Perfil'],
      ['espalda', 'Espalda']
    ];
    for (const [clave, label] of orients) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'btn-secundario' + (orientacionPreview === clave ? ' activa-filtro' : '');
      b.textContent = label;
      b.addEventListener('click', () => {
        orientacionPreview = clave;
        renderizarControlesVestuario();
        renderizarPreviewVestuario();
      });
      cont.appendChild(b);
    }

    const lblRej = document.createElement('label');
    lblRej.className = 'tarjeta-meta';
    lblRej.style.display = 'inline-flex';
    lblRej.style.alignItems = 'center';
    lblRej.style.gap = '4px';
    lblRej.style.cursor = 'pointer';
    const chk = document.createElement('input');
    chk.type = 'checkbox';
    chk.checked = mostrarRejillaPreview;
    chk.addEventListener('change', () => {
      mostrarRejillaPreview = Boolean(chk.checked);
      renderizarPreviewVestuario();
    });
    const sp = document.createElement('span');
    sp.textContent = 'Rejilla de encaje';
    lblRej.appendChild(chk);
    lblRej.appendChild(sp);
    cont.appendChild(lblRej);
  }

  function renderizarPreviewVestuario() {
    const canvas = document.getElementById('vestuario-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const previewId = itemHoverPreviewId || Juego.estado.itemVestuarioSeleccionado;
    const itemPrev = previewId ? Juego.mapa.obtenerItemPorId(previewId) : null;
    const override = {};
    let textoEstado = 'Equipo actual (' + orientacionPreview + ')';
    if (itemPrev) {
      const estaEquipado = Juego.estado.equipo[itemPrev.categoria] === itemPrev.id;
      const desbl = Juego.mapa.estaItemDesbloqueado(itemPrev.id);
      if (!estaEquipado) {
        override[itemPrev.categoria] = itemPrev.id;
        textoEstado = desbl
          ? 'Previsualizando: ' + itemPrev.nombre + ' (sin equipar — pulsa Equipar)'
          : 'Previsualizando (bloqueado): ' + itemPrev.nombre + ' · Consigue: ' + (itemPrev.cartaNombre || 'exploración');
      } else {
        textoEstado = 'Equipado: ' + itemPrev.nombre + ' (' + orientacionPreview + ')';
      }
    }

    const estadoEl = document.getElementById('vestuario-preview-estado');
    if (estadoEl) estadoEl.textContent = textoEstado;

    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = '#1a202c';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const escala = Math.max(6, Math.floor(Math.min(canvas.width / 48, canvas.height / 64)));
    const drawX = Math.floor((canvas.width - 48 * escala) / 2);
    const drawY = Math.floor((canvas.height - 64 * escala) / 2);

    if (typeof Juego.mapa.dibujarPersonajeDetalle === 'function') {
      Juego.mapa.dibujarPersonajeDetalle(ctx, drawX, drawY, escala, {
        orientacion: orientacionPreview,
        equipoOverride: override,
        mostrarRejilla: mostrarRejillaPreview,
        tiempo: Juego.nucleo && Juego.nucleo.ANIM ? Juego.nucleo.ANIM.reloj.tiempo : 0,
        reducido: typeof Juego.nucleo.estaEfectosReducidos === 'function' ? Juego.nucleo.estaEfectosReducidos() : false
      });
    } else {
      Juego.mapa.dibujarPersonaje(ctx, drawX, drawY, escala * 3);
    }
  }

  function renderizarStatsTotalesVestuario() {
    const cont = document.getElementById('vestuario-total-stats');
    if (!cont) return;
    cont.replaceChildren();

    const totales = Juego.mapa.calcularStatsTotalesPersonaje();
    const pares = [
      ['atq', 'ATQ +' + totales.ataque],
      ['def', 'DEF +' + totales.defensa],
      ['vida', 'VIDA +' + totales.vida]
    ];
    for (const [ico, txt] of pares) {
      const chip = document.createElement('span');
      chip.className = 'stat-chip';
      chip.appendChild(Juego.duelo.crearIconoStat(ico));
      const sp = document.createElement('span');
      sp.textContent = txt;
      chip.appendChild(sp);
      cont.appendChild(chip);
    }
  }

  function crearBadgeHabilidadVestuario(habilidad) {
    const box = document.createElement('div');
    box.className = 'vestuario-habilidad-caja';

    if (!habilidad) {
      const sin = document.createElement('span');
      sin.className = 'tarjeta-meta';
      sin.textContent = 'Sin habilidad especial.';
      box.appendChild(sin);
      return box;
    }

    const cab = document.createElement('div');
    cab.className = 'tarjeta-cabecera';

    const izq = document.createElement('span');
    izq.className = 'stat-chip';
    izq.appendChild(Juego.duelo.crearIconoEfecto(habilidad.efecto));
    const nom = document.createElement('strong');
    nom.textContent = habilidad.nombre;
    izq.appendChild(nom);

    const tipoTag = document.createElement('span');
    tipoTag.className =
      'etiqueta-tipo-hab ' + (habilidad.tipo === 'activa' ? 'activa' : 'pasiva');
    tipoTag.textContent = habilidad.tipo === 'activa' ? 'Activa' : 'Pasiva';

    cab.appendChild(izq);
    cab.appendChild(tipoTag);
    box.appendChild(cab);

    const desc = document.createElement('div');
    desc.textContent = habilidad.descripcion;
    box.appendChild(desc);

    const meta = document.createElement('div');
    meta.className = 'tarjeta-meta';
    if (habilidad.tipo === 'activa') {
      meta.textContent =
        'Costo: ' +
        (habilidad.costoEnergia || 0) +
        ' energía · Enfriamiento: ' +
        (habilidad.enfriamiento || 0) +
        't · Duración: ' +
        (habilidad.duracion || 1) +
        't';
    } else {
      meta.textContent =
        'Se activa al iniciar el duelo · Duración: ' +
        (habilidad.duracion || 1) +
        't';
    }
    box.appendChild(meta);
    return box;
  }

  function renderizarDetalleVestuario(itemsCategoria) {
    const cont = document.getElementById('vestuario-detalle');
    if (!cont) return;
    cont.replaceChildren();

    const item =
      (itemsCategoria || []).find((i) => i.id === Juego.estado.itemVestuarioSeleccionado) ||
      (itemsCategoria || [])[0] ||
      null;
    if (!item) return;

    const desbloqueado = Juego.mapa.estaItemDesbloqueado(item.id);
    const equipadoId = Juego.estado.equipo[item.categoria];
    const itemEquipado = Juego.mapa.obtenerItemPorId(equipadoId);
    const mismoEquipado = itemEquipado && itemEquipado.id === item.id;

    if (!desbloqueado) {
      const cabBloq = document.createElement('div');
      cabBloq.className = 'vestuario-info';

      const filaTop = document.createElement('div');
      filaTop.style.display = 'flex';
      filaTop.style.alignItems = 'center';
      filaTop.style.gap = '10px';

      const mini = document.createElement('canvas');
      mini.width = 48;
      mini.height = 48;
      mini.className = 'mini-sprite-canvas';
      const mCtx = mini.getContext('2d');
      if (mCtx) {
        mCtx.imageSmoothingEnabled = false;
        Juego.mapa.dibujarSprite(mCtx, item.sprite, 0, 0, 3, {
          silueta: true,
          colorSilueta: '#0b0d12'
        });
      }

      const txtBox = document.createElement('div');
      txtBox.className = 'vestuario-info';

      const nomBloq = document.createElement('div');
      nomBloq.className = 'vestuario-nombre ico-pixel-wrap';
      if (Juego.ui && Juego.ui.iconos && typeof Juego.ui.iconos.obtener === 'function') {
        const icoLock = Juego.ui.iconos.obtener('candado', { tamano: 14 });
        if (icoLock && typeof icoLock === 'object') nomBloq.appendChild(icoLock);
      }
      const spNomBloq = document.createElement('span');
      spNomBloq.textContent = 'Ítem bloqueado';
      nomBloq.appendChild(spNomBloq);

      const reqCarta = document.createElement('div');
      reqCarta.className = 'vestuario-subtexto';
      reqCarta.textContent = 'Carta necesaria: ' + (item.cartaNombre || 'Desconocida');

      const aviso = document.createElement('div');
      aviso.className = 'tarjeta-meta';
      aviso.textContent =
        'Consigue esta carta para revelar sus stats y habilidades.';

      txtBox.appendChild(nomBloq);
      txtBox.appendChild(reqCarta);
      txtBox.appendChild(aviso);

      filaTop.appendChild(mini);
      filaTop.appendChild(txtBox);
      cabBloq.appendChild(filaTop);
      cont.appendChild(cabBloq);
      return;
    }

    const cab = document.createElement('div');
    cab.className = 'tarjeta-cabecera';

    const titulo = document.createElement('strong');
    titulo.className = 'vestuario-nombre';
    titulo.textContent = item.nombre;

    const origen = document.createElement('span');
    origen.className = 'tarjeta-meta';
    origen.textContent =
      (Juego.config.ETIQUETAS_CATEGORIA[item.categoria] || item.categoria) +
      ' · ' +
      (item.esDefault ? 'Inicial' : item.cartaNombre);

    cab.appendChild(titulo);
    cab.appendChild(origen);
    cont.appendChild(cab);

    const stItem = item.stats || { ataque: 0, defensa: 0, vida: 0 };
    const stEq =
      itemEquipado && itemEquipado.stats
        ? itemEquipado.stats
        : { ataque: 0, defensa: 0, vida: 0 };

    const compTitulo = document.createElement('div');
    compTitulo.className = 'tarjeta-meta';
    compTitulo.textContent = mismoEquipado
      ? 'Stats del ítem equipado:'
      : 'Stats vs equipado (' + (itemEquipado ? itemEquipado.nombre : 'Ninguno') + '):';
    cont.appendChild(compTitulo);

    const definicionStats = [
      ['atq', 'Ataque', stItem.ataque || 0, stEq.ataque || 0],
      ['def', 'Defensa', stItem.defensa || 0, stEq.defensa || 0],
      ['vida', 'Vida', stItem.vida || 0, stEq.vida || 0]
    ];
    for (const [ico, label, val, valEq] of definicionStats) {
      const fila = document.createElement('div');
      fila.className = 'vestuario-comparacion-fila';

      const izq = document.createElement('span');
      izq.className = 'stat-chip';
      izq.appendChild(Juego.duelo.crearIconoStat(ico));
      const lbl = document.createElement('span');
      lbl.textContent = label + ': +' + val;
      izq.appendChild(lbl);

      const der = document.createElement('span');
      if (mismoEquipado) {
        der.className = 'delta-eq';
        der.textContent = 'Equipado';
      } else {
        const delta = val - valEq;
        if (delta > 0) {
          der.className = 'delta-pos';
          der.textContent = '+' + delta + ' vs +' + valEq;
        } else if (delta < 0) {
          der.className = 'delta-neg';
          der.textContent = delta + ' vs +' + valEq;
        } else {
          der.className = 'delta-eq';
          der.textContent = '= (+' + valEq + ')';
        }
      }

      fila.appendChild(izq);
      fila.appendChild(der);
      cont.appendChild(fila);
    }

    cont.appendChild(crearBadgeHabilidadVestuario(item.habilidad));

    if (!mismoEquipado && itemEquipado && itemEquipado.habilidad) {
      const compHab = document.createElement('div');
      compHab.className = 'tarjeta-meta';
      compHab.textContent =
        'Equipado actual: ' +
        itemEquipado.habilidad.nombre +
        ' (' +
        itemEquipado.habilidad.tipo +
        ') — ' +
        itemEquipado.habilidad.descripcion;
      cont.appendChild(compHab);
    }

    if (!mismoEquipado) {
      const btnEq = document.createElement('button');
      btnEq.type = 'button';
      btnEq.className = 'btn-equipar';
      btnEq.textContent = 'Equipar ' + item.nombre;
      btnEq.addEventListener('click', () => {
        itemHoverPreviewId = null;
        Juego.mapa.equiparItem(item.id);
      });
      cont.appendChild(btnEq);
    }
  }

  function actualizarVestuarioUI() {
    const contCategorias = document.getElementById('vestuario-categorias');
    const contItems = document.getElementById('vestuario-items');
    if (!contCategorias || !contItems) return;

    renderizarStatsTotalesVestuario();

    contCategorias.replaceChildren();
    for (const categoria of Juego.config.CATEGORIAS_VESTUARIO) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn-categoria';
      if (Juego.estado.categoriaVestuario === categoria) {
        btn.classList.add('activa');
      }
      if (Juego.ui && Juego.ui.iconos && typeof Juego.ui.iconos.obtener === 'function') {
        const icoCat = Juego.ui.iconos.obtener(categoria, { tamano: 14 });
        if (icoCat && typeof icoCat === 'object') btn.appendChild(icoCat);
      }
      const spCat = document.createElement('span');
      spCat.textContent = Juego.config.ETIQUETAS_CATEGORIA[categoria] || categoria;
      btn.appendChild(spCat);
      btn.addEventListener('click', () => {
        itemHoverPreviewId = null;
        Juego.estado.categoriaVestuario = categoria;
        Juego.estado.itemVestuarioSeleccionado = Juego.estado.equipo[categoria] || null;
        actualizarVestuarioUI();
      });
      contCategorias.appendChild(btn);
    }

    contItems.replaceChildren();
    const items = Juego.mapa.obtenerItemsPorCategoria(Juego.estado.categoriaVestuario);
    if (!items.some((i) => i.id === Juego.estado.itemVestuarioSeleccionado)) {
      Juego.estado.itemVestuarioSeleccionado =
        Juego.estado.equipo[Juego.estado.categoriaVestuario] || (items[0] ? items[0].id : null);
    }
    if (itemHoverPreviewId && !items.some((i) => i.id === itemHoverPreviewId)) {
      itemHoverPreviewId = null;
    }

    for (const item of items) {
      const desbloqueado = Juego.mapa.estaItemDesbloqueado(item.id);
      const equipado = Juego.estado.equipo[item.categoria] === item.id;
      const seleccionado = Juego.estado.itemVestuarioSeleccionado === item.id;

      const tarjeta = document.createElement('div');
      tarjeta.className = 'tarjeta-vestuario';
      if (equipado) tarjeta.classList.add('equipado');
      if (seleccionado) tarjeta.classList.add('seleccionado');
      if (!desbloqueado) tarjeta.classList.add('bloqueado');

      tarjeta.addEventListener('click', () => {
        itemHoverPreviewId = null;
        Juego.estado.itemVestuarioSeleccionado = item.id;
        actualizarVestuarioUI();
      });
      tarjeta.addEventListener('mouseenter', () => {
        itemHoverPreviewId = item.id;
        renderizarPreviewVestuario();
      });
      tarjeta.addEventListener('mouseleave', () => {
        if (itemHoverPreviewId === item.id) {
          itemHoverPreviewId = null;
          renderizarPreviewVestuario();
        }
      });

      const miniCanvas = document.createElement('canvas');
      miniCanvas.width = 48;
      miniCanvas.height = 48;
      miniCanvas.className = 'mini-sprite-canvas';
      const miniCtx = miniCanvas.getContext('2d');
      if (miniCtx) {
        miniCtx.imageSmoothingEnabled = false;
        Juego.mapa.dibujarSprite(miniCtx, item.sprite, 0, 0, 3, {
          silueta: !desbloqueado,
          colorSilueta: '#0b0d12'
        });
      }

      const info = document.createElement('div');
      info.className = 'vestuario-info';

      const nombre = document.createElement('div');
      nombre.className = 'vestuario-nombre';
      nombre.textContent = desbloqueado ? item.nombre : 'Bloqueado';

      const subtexto = document.createElement('div');
      subtexto.className = 'vestuario-subtexto';
      if (desbloqueado) {
        subtexto.textContent = item.esDefault
          ? 'Ítem inicial'
          : 'Carta: ' + item.cartaNombre;
      } else {
        subtexto.textContent = 'Carta: ' + item.cartaNombre;
      }

      info.appendChild(nombre);
      info.appendChild(subtexto);

      tarjeta.appendChild(miniCanvas);
      tarjeta.appendChild(info);

      if (desbloqueado) {
        if (equipado) {
          const badge = document.createElement('span');
          badge.className = 'etiqueta-equipado';
          badge.textContent = 'Equipado';
          tarjeta.appendChild(badge);
        } else {
          const btnEquipar = document.createElement('button');
          btnEquipar.type = 'button';
          btnEquipar.className = 'btn-equipar';
          btnEquipar.textContent = 'Equipar';
          btnEquipar.addEventListener('click', (evento) => {
            evento.stopPropagation();
            itemHoverPreviewId = null;
            Juego.estado.itemVestuarioSeleccionado = item.id;
            Juego.mapa.equiparItem(item.id);
          });
          tarjeta.appendChild(btnEquipar);
        }
      }

      contItems.appendChild(tarjeta);
    }

    renderizarControlesVestuario();
    renderizarDetalleVestuario(items);
    renderizarPreviewVestuario();
  }


  Object.assign(Juego.ui, {
    renderizarPreviewVestuario: renderizarPreviewVestuario,
    renderizarStatsTotalesVestuario: renderizarStatsTotalesVestuario,
    crearBadgeHabilidadVestuario: crearBadgeHabilidadVestuario,
    renderizarDetalleVestuario: renderizarDetalleVestuario,
    actualizarVestuarioUI: actualizarVestuarioUI
  });
})();

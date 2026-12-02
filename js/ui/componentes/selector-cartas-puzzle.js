// === COMPONENTE VISUAL DE SELECTOR DE CARTAS PARA PUZZLES (ESTILO PIXEL ART) ===
(function () {
  'use strict';
  const Juego = window.Juego;

  function normalizarTexto(txt) {
    return String(txt || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim();
  }

  function obtenerCartaCompleta(entrada) {
    if (!entrada) return null;
    if (typeof entrada === 'string') {
      const base =
        (Juego.mapa && typeof Juego.mapa.obtenerCartaPorId === 'function'
          ? Juego.mapa.obtenerCartaPorId(entrada)
          : null) ||
        ((Juego.datos && Juego.datos.CARTAS) || []).find((c) => c.id === entrada) ||
        null;
      if (!base) return null;
      return Juego.mapa && typeof Juego.mapa.obtenerCartaConNivel === 'function'
        ? Juego.mapa.obtenerCartaConNivel(base.id) || base
        : base;
    }
    if (typeof entrada === 'object' && entrada.id) {
      if (Juego.mapa && typeof Juego.mapa.obtenerCartaConNivel === 'function') {
        return Juego.mapa.obtenerCartaConNivel(entrada.id) || entrada;
      }
      return entrada;
    }
    return null;
  }

  function normalizarListaCartas(cartasDisponibles) {
    const lista = Array.isArray(cartasDisponibles) ? cartasDisponibles : [];
    const vistos = new Set();
    const out = [];
    for (const item of lista) {
      const c = obtenerCartaCompleta(item);
      if (!c || !c.id || vistos.has(c.id)) continue;
      vistos.add(c.id);
      out.push(c);
    }
    return out;
  }

  function obtenerElementosCarta(carta) {
    if (!carta) return [];
    if (Juego.datos && typeof Juego.datos.obtenerElementosCarta === 'function') {
      const els = Juego.datos.obtenerElementosCarta(carta);
      if (Array.isArray(els) && els.length > 0) return els;
    }
    const ecMap = (Juego.datos && Juego.datos.ELEMENTOS_CARTAS) || {};
    const ec = ecMap[carta.id];
    if (ec) {
      const out = [];
      if (ec.principal) out.push(ec.principal);
      if (ec.secundario && !out.includes(ec.secundario)) out.push(ec.secundario);
      if (out.length > 0) return out;
    }
    if (Array.isArray(carta.elementos) && carta.elementos.length > 0) return carta.elementos.slice();
    if (carta.elemento) return [carta.elemento];
    return [];
  }

  function cumpleTokenCarta(carta, token) {
    if (!carta || !token) return false;
    if (Juego.duelo && typeof Juego.duelo.cartaCumpleToken === 'function') {
      if (Juego.duelo.cartaCumpleToken(carta, token)) return true;
    }
    const t = normalizarTexto(token);
    if (normalizarTexto(carta.id) === t) return true;
    if (normalizarTexto(carta.cultura) === t) return true;
    if (normalizarTexto(carta.origen) === t) return true;
    if (normalizarTexto(carta.rareza) === t) return true;
    if (carta.habilidad && normalizarTexto(carta.habilidad.tipo) === t) return true;
    const elems = obtenerElementosCarta(carta);
    return elems.some((e) => normalizarTexto(e) === t);
  }

  function cumpleRequisito(carta, requisito) {
    if (!carta) return false;
    if (requisito === null || requisito === undefined || requisito === '') return true;
    if (typeof requisito === 'function') return Boolean(requisito(carta));
    if (typeof requisito === 'string') return cumpleTokenCarta(carta, requisito);
    if (typeof requisito !== 'object') return true;

    const elemsCarta = obtenerElementosCarta(carta);
    if (requisito.elemento) {
      const reqEl = normalizarTexto(requisito.elemento);
      if (!elemsCarta.some((e) => normalizarTexto(e) === reqEl)) return false;
    }
    if (Array.isArray(requisito.elementos) && requisito.elementos.length > 0) {
      const reqSet = requisito.elementos.map(normalizarTexto);
      if (!elemsCarta.some((e) => reqSet.includes(normalizarTexto(e)))) return false;
    }
    if (requisito.token && !cumpleTokenCarta(carta, requisito.token)) return false;
    if (Array.isArray(requisito.tokens) && requisito.tokens.length > 0) {
      if (!requisito.tokens.some((tok) => cumpleTokenCarta(carta, tok))) return false;
    }
    if (requisito.cultura && normalizarTexto(carta.cultura) !== normalizarTexto(requisito.cultura)) return false;
    if (requisito.rareza && normalizarTexto(carta.rareza) !== normalizarTexto(requisito.rareza)) return false;
    if (requisito.origen && normalizarTexto(carta.origen) !== normalizarTexto(requisito.origen)) return false;
    if (requisito.cartaId && carta.id !== requisito.cartaId) return false;
    if (typeof requisito.filtro === 'function' && !requisito.filtro(carta)) return false;
    return true;
  }

  function crearIconoElementoNodo(elemId, tam) {
    const elInfo = Juego.datos && Juego.datos.ELEMENTOS_POR_ID && Juego.datos.ELEMENTOS_POR_ID[elemId];
    const color = elInfo ? elInfo.color : '#cbd5e1';
    const nombre = elInfo ? elInfo.nombre : elemId;
    if (Juego.ui && Juego.ui.iconos && typeof Juego.ui.iconos.obtener === 'function') {
      return Juego.ui.iconos.obtener(elemId, { tamano: tam || 13, color: color, titulo: nombre });
    }
    if (Juego.datos && typeof Juego.datos.crearIconoElementoSVG === 'function') {
      return Juego.datos.crearIconoElementoSVG(elemId, tam || 13);
    }
    const sp = document.createElement('span');
    sp.textContent = (elInfo && elInfo.sigla) || elemId;
    sp.style.color = color;
    return sp;
  }

  function crearCanvasCartaVisual(carta) {
    if (Juego.ui && typeof Juego.ui.crearCanvasCarta === 'function') {
      return Juego.ui.crearCanvasCarta(carta, 0.56);
    }
    const cv = document.createElement('canvas');
    cv.width = 90;
    cv.height = 129;
    return cv;
  }

  function obtenerStatsCarta(carta) {
    if (Juego.duelo && typeof Juego.duelo.calcularStatsCarta === 'function') {
      return Juego.duelo.calcularStatsCarta(carta);
    }
    return {
      ataque: carta.ataque || 0,
      defensa: carta.defensa || 0,
      vida: carta.vida || 0,
      nivel: carta.nivel || 1
    };
  }

  function construirPreview(carta, opts) {
    const box = document.createElement('div');
    box.className = 'selector-carta-preview marco-pixel';
    box.setAttribute('aria-live', 'polite');

    if (!carta) {
      const vac = document.createElement('div');
      vac.className = 'selector-preview-vacio tarjeta-meta';
      vac.textContent = 'Selecciona una carta de la cuadrícula para inspeccionar su elemento y atributos.';
      box.appendChild(vac);
      return box;
    }

    const head = document.createElement('div');
    head.className = 'selector-preview-cab';
    const nom = document.createElement('strong');
    nom.className = 'selector-preview-nombre';
    nom.textContent = carta.nombre;
    head.appendChild(nom);

    const metas = document.createElement('div');
    metas.className = 'selector-preview-badges';

    const bCult = document.createElement('span');
    bCult.className = 'etiqueta-rareza';
    bCult.textContent = carta.cultura || 'Mito';
    metas.appendChild(bCult);

    const bRar = document.createElement('span');
    bRar.className = 'etiqueta-rareza rareza-' + (carta.rareza || 'comun');
    bRar.textContent = carta.rareza || 'comun';
    metas.appendChild(bRar);

    for (const elId of obtenerElementosCarta(carta)) {
      const elInfo = Juego.datos && Juego.datos.ELEMENTOS_POR_ID && Juego.datos.ELEMENTOS_POR_ID[elId];
      const chip = document.createElement('span');
      chip.className = 'etiqueta-rareza elemento-badge ico-pixel-wrap';
      if (elInfo && elInfo.color) {
        chip.style.borderColor = elInfo.color;
        chip.style.color = elInfo.color;
      }
      chip.appendChild(crearIconoElementoNodo(elId, 12));
      const txtEl = document.createElement('span');
      txtEl.textContent = elInfo ? elInfo.nombre : elId;
      chip.appendChild(txtEl);
      metas.appendChild(chip);
    }

    head.appendChild(metas);
    box.appendChild(head);

    const stats = obtenerStatsCarta(carta);
    const filaStats = document.createElement('div');
    filaStats.className = 'selector-preview-stats';
    const datosStats = [
      ['ATQ', stats.ataque],
      ['DEF', stats.defensa],
      ['VIDA', stats.vida],
      ['Coste', carta.coste !== undefined ? carta.coste : 1]
    ];
    for (const [k, v] of datosStats) {
      const pill = document.createElement('span');
      pill.className = 'selector-stat-pill';
      pill.textContent = k + ' ' + v;
      filaStats.appendChild(pill);
    }
    if (carta.habilidad && carta.habilidad.nombre) {
      const hab = document.createElement('span');
      hab.className = 'selector-preview-hab tarjeta-meta';
      hab.textContent = 'Habilidad: ' + carta.habilidad.nombre;
      filaStats.appendChild(hab);
    }
    box.appendChild(filaStats);

    const pie = document.createElement('div');
    pie.className = 'selector-preview-acciones';
    if (typeof opts.alConfirmar === 'function') {
      const btnConf = document.createElement('button');
      btnConf.type = 'button';
      btnConf.className = 'btn-primario selector-btn-confirmar ico-pixel-wrap';
      if (Juego.ui && Juego.ui.iconos && typeof Juego.ui.iconos.obtener === 'function') {
        btnConf.appendChild(Juego.ui.iconos.obtener('diana', { tamano: 13 }));
      }
      const spC = document.createElement('span');
      spC.textContent = opts.textoConfirmar || 'Confirmar carta';
      btnConf.appendChild(spC);
      btnConf.addEventListener('click', () => opts.alConfirmar(carta));
      pie.appendChild(btnConf);
    } else {
      const estadoSel = document.createElement('span');
      estadoSel.className = 'tarjeta-meta selector-lista-pill';
      estadoSel.textContent = 'Lista para comprobar en el altar';
      pie.appendChild(estadoSel);
    }

    if (typeof opts.alQuitar === 'function') {
      const btnQuitar = document.createElement('button');
      btnQuitar.type = 'button';
      btnQuitar.className = 'btn-secundario selector-btn-quitar';
      btnQuitar.textContent = 'Quitar';
      btnQuitar.addEventListener('click', opts.alQuitar);
      pie.appendChild(btnQuitar);
    }
    box.appendChild(pie);

    return box;
  }

  function montar(contenedor, props) {
    if (typeof document === 'undefined' || !contenedor) return null;
    const opts = props || {};
    const todas = normalizarListaCartas(opts.cartasDisponibles);
    const requisito = opts.requisito !== undefined ? opts.requisito : null;
    const pistaDescubierta = Boolean(opts.pistaDescubierta);
    const elegibles = pistaDescubierta ? todas.filter((c) => cumpleRequisito(c, requisito)) : todas;

    const estado = {
      soloElegibles: pistaDescubierta,
      seleccionadaId: opts.cartaSeleccionadaId || null
    };

    contenedor.replaceChildren();
    const raiz = document.createElement('div');
    raiz.className = 'selector-cartas-puzzle';
    if (opts.mostrarRechazo) {
      raiz.classList.add('selector-rechazo-anim');
      setTimeout(() => {
        raiz.classList.remove('selector-rechazo-anim');
      }, 480);
    }
    contenedor.appendChild(raiz);

    function obtenerVisibles() {
      if (pistaDescubierta && estado.soloElegibles) return elegibles;
      return todas;
    }

    function obtenerSeleccionada(visibles) {
      if (!estado.seleccionadaId) return null;
      return (
        visibles.find((c) => c.id === estado.seleccionadaId) ||
        todas.find((c) => c.id === estado.seleccionadaId) ||
        null
      );
    }

    function seleccionarPorCarta(carta, enfocarId) {
      estado.seleccionadaId = carta ? carta.id : null;
      if (typeof opts.alSeleccionar === 'function') {
        opts.alSeleccionar(carta || null);
      }
      actualizarSeleccionVisual(enfocarId);
    }

    let gridEl = null;
    let previewWrap = null;

    function actualizarSeleccionVisual(enfocarId) {
      const visibles = obtenerVisibles();
      if (gridEl) {
        const botones = gridEl.querySelectorAll('.selector-carta-item');
        botones.forEach((btn) => {
          const esSel = Boolean(estado.seleccionadaId && btn.dataset.cartaId === estado.seleccionadaId);
          btn.classList.toggle('seleccionada', esSel);
          btn.setAttribute('aria-selected', esSel ? 'true' : 'false');
          btn.tabIndex = esSel ? 0 : -1;
          if (enfocarId && btn.dataset.cartaId === enfocarId) {
            btn.tabIndex = 0;
            btn.focus();
            if (typeof btn.scrollIntoView === 'function') {
              btn.scrollIntoView({ block: 'nearest', inline: 'nearest' });
            }
          }
        });
        if (!estado.seleccionadaId && botones.length > 0) {
          botones[0].tabIndex = 0;
        }
      }
      if (previewWrap) {
        previewWrap.replaceChildren();
        const sel = obtenerSeleccionada(visibles);
        previewWrap.appendChild(
          construirPreview(sel, {
            alConfirmar: opts.alConfirmar,
            textoConfirmar: opts.textoConfirmar,
            alQuitar: sel ? () => seleccionarPorCarta(null) : null
          })
        );
      }
    }

    function moverFocoDesde(idxActual, delta, botones) {
      if (!botones || botones.length === 0) return;
      let nuevo = idxActual + delta;
      if (nuevo < 0) nuevo = botones.length - 1;
      if (nuevo >= botones.length) nuevo = 0;
      const targetBtn = botones[nuevo];
      const visibles = obtenerVisibles();
      const carta = visibles.find((c) => c.id === targetBtn.dataset.cartaId);
      if (carta) seleccionarPorCarta(carta, carta.id);
    }

    function render() {
      raiz.replaceChildren();
      const visibles = obtenerVisibles();

      if (opts.etiqueta) {
        const etq = document.createElement('div');
        etq.className = 'selector-etiqueta tarjeta-meta';
        etq.textContent = opts.etiqueta;
        raiz.appendChild(etq);
      }

      // Barra inteligente SOLO si el jugador ya descubrió la pista correspondiente (cero spoilers antes)
      if (pistaDescubierta && todas.length > 0) {
        const barra = document.createElement('div');
        barra.className = 'selector-filtro-barra';

        const badge = document.createElement('span');
        badge.className = 'selector-pista-badge ico-pixel-wrap';
        if (Juego.ui && Juego.ui.iconos && typeof Juego.ui.iconos.obtener === 'function') {
          badge.appendChild(Juego.ui.iconos.obtener('pista', { tamano: 12 }));
        }
        const spBadge = document.createElement('span');
        spBadge.textContent = estado.soloElegibles
          ? 'Filtrado según pista descubierta (' + elegibles.length + '/' + todas.length + ')'
          : 'Mostrando toda tu colección (' + todas.length + ')';
        badge.appendChild(spBadge);
        barra.appendChild(badge);

        const btnToggle = document.createElement('button');
        btnToggle.type = 'button';
        btnToggle.className = 'btn-secundario selector-filtro-toggle';
        btnToggle.textContent = estado.soloElegibles ? 'Ver toda la colección' : 'Aplicar filtro de pista';
        btnToggle.addEventListener('click', () => {
          estado.soloElegibles = !estado.soloElegibles;
          render();
        });
        barra.appendChild(btnToggle);

        raiz.appendChild(barra);
      }

      // Estado vacío: sin cartas en inventario o sin cartas que cumplan el filtro descubierto
      if (visibles.length === 0) {
        const vacio = document.createElement('div');
        vacio.className = 'selector-estado-vacio marco-pixel';
        const msg = document.createElement('div');
        msg.className = 'tarjeta-meta selector-vacio-texto';
        msg.textContent =
          todas.length === 0
            ? 'Aún no tienes cartas en tu colección para presentar aquí.'
            : 'Ninguna de tus cartas actuales coincide con la pista descubierta.';
        vacio.appendChild(msg);

        const acc = document.createElement('div');
        acc.className = 'selector-vacio-acciones';
        if (todas.length > 0 && pistaDescubierta && estado.soloElegibles) {
          const btnVerTodas = document.createElement('button');
          btnVerTodas.type = 'button';
          btnVerTodas.className = 'btn-secundario selector-btn-ver-todas';
          btnVerTodas.textContent = 'Ver toda la colección';
          btnVerTodas.addEventListener('click', () => {
            estado.soloElegibles = false;
            render();
          });
          acc.appendChild(btnVerTodas);
        }
        if (typeof opts.alAbrirDiario === 'function') {
          const btnDiario = document.createElement('button');
          btnDiario.type = 'button';
          btnDiario.className = 'btn-secundario selector-btn-diario ico-pixel-wrap';
          if (Juego.ui && Juego.ui.iconos && typeof Juego.ui.iconos.obtener === 'function') {
            btnDiario.appendChild(Juego.ui.iconos.obtener('diario', { tamano: 13 }));
          }
          const spD = document.createElement('span');
          spD.textContent = 'Abrir Diario [J]';
          btnDiario.appendChild(spD);
          btnDiario.addEventListener('click', () => opts.alAbrirDiario());
          acc.appendChild(btnDiario);
        }
        if (typeof opts.alCerrar === 'function') {
          const btnCer = document.createElement('button');
          btnCer.type = 'button';
          btnCer.className = 'btn-secundario selector-btn-cerrar';
          btnCer.textContent = 'Cerrar';
          btnCer.addEventListener('click', () => opts.alCerrar());
          acc.appendChild(btnCer);
        }
        if (acc.childNodes.length > 0) vacio.appendChild(acc);
        raiz.appendChild(vacio);
        return;
      }

      gridEl = document.createElement('div');
      gridEl.className = 'selector-cartas-grid';
      gridEl.setAttribute('role', 'listbox');
      gridEl.setAttribute('aria-label', 'Selector visual de cartas');

      visibles.forEach((carta, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.setAttribute('role', 'option');
        const esSel = estado.seleccionadaId === carta.id;
        btn.className =
          'selector-carta-item marco-pixel-tarjeta rareza-' +
          (carta.rareza || 'comun') +
          (esSel ? ' seleccionada' : '');
        btn.dataset.cartaId = carta.id;
        btn.setAttribute('aria-selected', esSel ? 'true' : 'false');
        btn.setAttribute('aria-label', carta.nombre);
        btn.tabIndex = esSel || (!estado.seleccionadaId && idx === 0) ? 0 : -1;

        const cvWrap = document.createElement('div');
        cvWrap.className = 'selector-carta-canvas-wrap';
        cvWrap.appendChild(crearCanvasCartaVisual(carta));
        btn.appendChild(cvWrap);

        const pieItem = document.createElement('div');
        pieItem.className = 'selector-carta-pie';

        const nom = document.createElement('span');
        nom.className = 'selector-carta-nombre';
        nom.textContent = carta.nombre;
        pieItem.appendChild(nom);

        const elsWrap = document.createElement('div');
        elsWrap.className = 'selector-carta-elementos';
        for (const elId of obtenerElementosCarta(carta)) {
          elsWrap.appendChild(crearIconoElementoNodo(elId, 13));
        }
        pieItem.appendChild(elsWrap);
        btn.appendChild(pieItem);

        btn.addEventListener('click', () => {
          seleccionarPorCarta(carta);
        });

        btn.addEventListener('keydown', (e) => {
          const botones = Array.from(gridEl.querySelectorAll('.selector-carta-item'));
          const iBtn = botones.indexOf(btn);
          if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
            e.preventDefault();
            moverFocoDesde(iBtn, 1, botones);
          } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
            e.preventDefault();
            moverFocoDesde(iBtn, -1, botones);
          } else if (e.key === 'Home') {
            e.preventDefault();
            if (visibles[0]) seleccionarPorCarta(visibles[0], visibles[0].id);
          } else if (e.key === 'End') {
            e.preventDefault();
            const ult = visibles[visibles.length - 1];
            if (ult) seleccionarPorCarta(ult, ult.id);
          } else if (e.key === 'Enter') {
            e.preventDefault();
            if (estado.seleccionadaId === carta.id && typeof opts.alConfirmar === 'function') {
              opts.alConfirmar(carta);
            } else {
              seleccionarPorCarta(carta, carta.id);
            }
          } else if (e.key === ' ') {
            e.preventDefault();
            seleccionarPorCarta(carta, carta.id);
          }
        });

        gridEl.appendChild(btn);
      });

      raiz.appendChild(gridEl);

      previewWrap = document.createElement('div');
      previewWrap.className = 'selector-preview-wrap';
      previewWrap.appendChild(
        construirPreview(obtenerSeleccionada(visibles), {
          alConfirmar: opts.alConfirmar,
          textoConfirmar: opts.textoConfirmar,
          alQuitar: obtenerSeleccionada(visibles) ? () => seleccionarPorCarta(null) : null
        })
      );
      raiz.appendChild(previewWrap);
    }

    render();
    return {
      raiz: raiz,
      actualizar: render,
      obtenerSeleccionada: () => obtenerSeleccionada(obtenerVisibles()),
      lanzarRechazo: () => {
        raiz.classList.remove('selector-rechazo-anim');
        void raiz.offsetWidth;
        raiz.classList.add('selector-rechazo-anim');
        setTimeout(() => raiz.classList.remove('selector-rechazo-anim'), 480);
      }
    };
  }

  if (!Juego.ui) Juego.ui = {};
  if (Juego.ui.componentes && typeof Juego.ui.componentes.registrar === 'function') {
    Juego.ui.componentes.registrar('selector-cartas-puzzle', montar);
  }
  Juego.ui.selectorCartasPuzzle = {
    montar: montar,
    cumpleRequisito: cumpleRequisito,
    obtenerElementosCarta: obtenerElementosCarta
  };
})();

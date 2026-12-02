// === CELEBRACION DE RECOMPENSAS DE ALTO IMPACTO: CARTAS Y PUZZLES COMPLETADOS (FASES 3 Y 4) ===
(function () {
  'use strict';
  const Juego = window.Juego;

  const BLOQUEO_DEFAULT_MS = 1300;
  const colaEscenas = [];
  let escenaActual = null;
  let timerBloqueo = null;
  let timerBarra = null;

  function esReducido() {
    return Boolean(Juego.nucleo && typeof Juego.nucleo.estaEfectosReducidos === 'function' && Juego.nucleo.estaEfectosReducidos());
  }

  function iconoUI(nombre, tam, color) {
    if (Juego.ui && Juego.ui.iconos && typeof Juego.ui.iconos.obtener === 'function') {
      const svg = Juego.ui.iconos.obtener(nombre, { tamano: tam || 16, color: color });
      if (svg && typeof svg === 'object') return svg;
    }
    const sp = document.createElement('span');
    sp.textContent = '*';
    return sp;
  }

  function limpiarTimers() {
    if (timerBloqueo !== null) {
      clearTimeout(timerBloqueo);
      timerBloqueo = null;
    }
    if (timerBarra !== null) {
      clearInterval(timerBarra);
      timerBarra = null;
    }
  }

  function asegurarOverlay() {
    if (typeof document === 'undefined') return null;
    let overlay = document.getElementById('overlay-recompensa-celebracion');
    if (!overlay) {
      overlay = document.createElement('section');
      overlay.id = 'overlay-recompensa-celebracion';
      overlay.className = 'oculto';
      overlay.setAttribute('aria-modal', 'true');
      overlay.setAttribute('role', 'dialog');
      document.body.appendChild(overlay);
    }
    return overlay;
  }

  function resolverCartaEntrada(cartaOrRes) {
    if (!cartaOrRes) return null;
    if (typeof cartaOrRes === 'string') {
      const base = Juego.mapa && Juego.mapa.obtenerCartaPorId ? Juego.mapa.obtenerCartaPorId(cartaOrRes) : null;
      return base ? { carta: base, nueva: true, subioNivel: false, nivel: 1 } : null;
    }
    if (cartaOrRes.carta) return cartaOrRes;
    return {
      carta: cartaOrRes,
      nueva: true,
      subioNivel: false,
      nivel: cartaOrRes.nivel || 1
    };
  }

  function resolverElementosInfo(carta) {
    const ids =
      Juego.datos && typeof Juego.datos.obtenerElementosCarta === 'function'
        ? Juego.datos.obtenerElementosCarta(carta)
        : Array.isArray(carta.elementos) && carta.elementos.length > 0
          ? carta.elementos
          : carta.elemento
            ? [carta.elemento]
            : ['luz'];
    const porId = (Juego.datos && Juego.datos.ELEMENTOS_POR_ID) || {};
    return ids.map((id) => {
      const def = porId[id];
      return {
        id: id,
        nombre: def ? def.nombre : id,
        color: def ? def.color : '#fde047',
        colorSec: def ? def.colorSec : '#fef08a'
      };
    });
  }

  function resolverRarezaNormalizada(carta, opciones) {
    if (opciones && opciones.rareza) return String(opciones.rareza).toLowerCase();
    const esJefe = Juego.ui && typeof Juego.ui.esCartaDeJefe === 'function' && Juego.ui.esCartaDeJefe(carta.id);
    if (esJefe) return 'legendaria';
    const raw = String(carta.rareza || 'comun').toLowerCase();
    if (raw === 'común') return 'comun';
    if (raw === 'épica') return 'epica';
    return raw;
  }

  function construirParticulas(colorPrim, colorSec) {
    const cont = document.createElement('div');
    cont.className = 'recompensa-particulas';
    if (esReducido()) return cont;

    const coords = [
      [10, 18, 0], [22, 76, 200], [34, 14, 420], [50, 82, 160],
      [68, 16, 360], [82, 74, 520], [88, 28, 120], [16, 48, 300]
    ];
    coords.forEach(([xPct, yPct, delay], idx) => {
      const p = document.createElement('span');
      p.className = 'recompensa-particula';
      p.style.left = xPct + '%';
      p.style.top = yPct + '%';
      p.style.setProperty('--part-color', idx % 2 === 0 ? colorPrim : colorSec);
      p.style.animationDelay = delay + 'ms';
      cont.appendChild(p);
    });
    return cont;
  }

  function iniciarBloqueoAntiClic(btnConfirmar, barraFill, duracionMs) {
    limpiarTimers();
    const dur = Math.max(0, typeof duracionMs === 'number' ? duracionMs : BLOQUEO_DEFAULT_MS);
    if (dur === 0) {
      if (escenaActual) escenaActual.bloqueadoHasta = 0;
      if (btnConfirmar) {
        btnConfirmar.disabled = false;
        btnConfirmar.dataset.bloqueo = 'listo';
      }
      if (barraFill) barraFill.style.width = '100%';
      return;
    }

    const inicio = Date.now();
    escenaActual.bloqueadoHasta = inicio + dur;
    if (btnConfirmar) {
      btnConfirmar.disabled = true;
      btnConfirmar.dataset.bloqueo = 'activo';
    }
    if (barraFill) barraFill.style.width = '0%';

    timerBarra = setInterval(() => {
      if (!escenaActual || !barraFill) return;
      const pct = Math.min(100, Math.round(((Date.now() - inicio) / dur) * 100));
      barraFill.style.width = pct + '%';
    }, 60);

    timerBloqueo = setTimeout(() => {
      limpiarTimers();
      if (!escenaActual) return;
      escenaActual.bloqueadoHasta = 0;
      if (barraFill) barraFill.style.width = '100%';
      if (btnConfirmar) {
        btnConfirmar.disabled = false;
        btnConfirmar.dataset.bloqueo = 'listo';
      }
    }, dur);
  }

  function renderizarEscenaCarta(item) {
    const overlay = asegurarOverlay();
    if (!overlay) return;
    overlay.replaceChildren();
    overlay.classList.remove('oculto');

    const res = item.datos;
    const opciones = item.opciones || {};
    const carta = res.carta;
    const cartaVista =
      (Juego.mapa && typeof Juego.mapa.obtenerCartaConNivel === 'function' && Juego.mapa.obtenerCartaConNivel(carta.id)) ||
      carta;
    const rareza = resolverRarezaNormalizada(carta, opciones);
    const elems = resolverElementosInfo(carta);
    const elemPrinc = elems[0];
    const reducido = esReducido();

    const marco = document.createElement('div');
    marco.className =
      'recompensa-escena-marco marco-pixel-oro rareza-' + rareza + ' elem-' + elemPrinc.id;
    marco.addEventListener('click', (e) => e.stopPropagation());

    marco.appendChild(construirParticulas(elemPrinc.color, elemPrinc.colorSec));

    const cab = document.createElement('header');
    cab.className = 'recompensa-cabecera';
    const tit = document.createElement('h2');
    tit.className = 'recompensa-titulo';
    tit.appendChild(iconoUI('nuevo', 18, elemPrinc.color));
    const spT = document.createElement('span');
    spT.textContent =
      !res.nueva && res.subioNivel
        ? '¡Maestría de carta: Nv.' + res.nivel + '!'
        : opciones.esSecreta
          ? '¡Carta secreta revelada!'
          : '¡Nueva carta obtenida!';
    tit.appendChild(spT);

    const badgeCult = document.createElement('span');
    badgeCult.className = 'etiqueta-rareza';
    badgeCult.textContent = carta.cultura || 'Mito';
    cab.appendChild(tit);
    cab.appendChild(badgeCult);
    marco.appendChild(cab);

    const sep1 = document.createElement('div');
    sep1.className = 'separador-pixel';
    marco.appendChild(sep1);

    const cuerpo = document.createElement('div');
    cuerpo.className = 'recompensa-cuerpo-carta';

    const escenario = document.createElement('div');
    escenario.className = 'recompensa-carta-escenario';
    escenario.style.boxShadow = 'inset 0 0 24px ' + elemPrinc.color + '44';
    const cvWrap = document.createElement('div');
    cvWrap.className = reducido ? '' : 'recompensa-carta-volt';
    if (Juego.ui && typeof Juego.ui.crearCanvasCarta === 'function') {
      cvWrap.appendChild(Juego.ui.crearCanvasCarta(cartaVista, 1.32, { reducido: reducido }));
    }
    escenario.appendChild(cvWrap);

    const ficha = document.createElement('div');
    ficha.className = 'recompensa-carta-ficha marco-pixel-tarjeta';

    const nomEl = document.createElement('h3');
    nomEl.className = 'modal-carta-titulo';
    nomEl.textContent = carta.nombre;
    ficha.appendChild(nomEl);

    const badges = document.createElement('div');
    badges.className = 'recompensa-badges';
    const bRar = document.createElement('span');
    bRar.className = 'etiqueta-rareza rareza-' + rareza;
    bRar.textContent = 'Rareza: ' + rareza.toUpperCase();
    badges.appendChild(bRar);

    for (const el of elems) {
      const bEl = document.createElement('span');
      bEl.className = 'recompensa-badge-elem';
      bEl.style.borderColor = el.color;
      bEl.style.color = el.color;
      if (Juego.datos && typeof Juego.datos.crearIconoElementoSVG === 'function') {
        bEl.appendChild(Juego.datos.crearIconoElementoSVG(el.id, 13));
      }
      const spE = document.createElement('span');
      spE.textContent = el.nombre;
      bEl.appendChild(spE);
      badges.appendChild(bEl);
    }
    ficha.appendChild(badges);

    const statsFila = document.createElement('div');
    statsFila.className = 'recompensa-stats-fila';
    const st =
      Juego.duelo && typeof Juego.duelo.calcularStatsCarta === 'function'
        ? Juego.duelo.calcularStatsCarta(cartaVista)
        : cartaVista;
    for (const [k, val] of [
      ['Coste', st.costo != null ? st.costo : carta.costo || 1],
      ['ATQ', st.ataque != null ? st.ataque : carta.ataque || 0],
      ['DEF', st.defensa != null ? st.defensa : carta.defensa || 0],
      ['VIDA', st.vida != null ? st.vida : carta.vida || 0]
    ]) {
      const chip = document.createElement('span');
      chip.className = 'stat-chip';
      chip.textContent = k + ': ' + val;
      statsFila.appendChild(chip);
    }
    ficha.appendChild(statsFila);

    const habBox = document.createElement('div');
    habBox.className = 'tarjeta-meta';
    const habTxt =
      Juego.duelo && typeof Juego.duelo.formatearHabilidad === 'function'
        ? Juego.duelo.formatearHabilidad(st.habilidad || carta.habilidad)
        : (carta.habilidad && (carta.habilidad.tipo + ' +' + (carta.habilidad.valor || 0))) || 'Sin habilidad especial';
    habBox.textContent = 'Habilidad: ' + habTxt;
    ficha.appendChild(habBox);

    if (carta.descripcion) {
      const desc = document.createElement('p');
      desc.className = 'recompensa-desc-texto';
      desc.textContent = carta.descripcion;
      ficha.appendChild(desc);
    }

    if (carta.itemDesbloqueable && carta.itemDesbloqueable.nombre) {
      const itemBox = document.createElement('div');
      itemBox.className = 'tarjeta-meta ico-pixel-wrap';
      itemBox.style.color = '#93c5fd';
      itemBox.appendChild(iconoUI('torso', 13, '#93c5fd'));
      const spI = document.createElement('span');
      spI.textContent = 'Atuendo desbloqueado: ' + carta.itemDesbloqueable.nombre;
      itemBox.appendChild(spI);
      ficha.appendChild(itemBox);
    }

    cuerpo.appendChild(escenario);
    cuerpo.appendChild(ficha);
    marco.appendChild(cuerpo);

    const pie = document.createElement('div');
    pie.className = 'recompensa-pie';
    const barra = document.createElement('div');
    barra.className = 'recompensa-barra-bloqueo';
    const fill = document.createElement('div');
    fill.className = 'recompensa-barra-bloqueo-relleno';
    barra.appendChild(fill);

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'btn-recompensa-confirmar';
    btn.className = 'btn-primario recompensa-btn-confirmar ico-pixel-wrap';
    btn.appendChild(iconoUI('coleccion', 15));
    const spBtn = document.createElement('span');
    spBtn.textContent = !res.nueva && res.subioNivel ? 'Continuar [Enter]' : 'Guardar en colección [Enter]';
    btn.appendChild(spBtn);
    btn.addEventListener('click', confirmar);

    pie.appendChild(barra);
    pie.appendChild(btn);
    marco.appendChild(pie);
    overlay.appendChild(marco);

    iniciarBloqueoAntiClic(btn, fill, opciones.bloqueoMs);
  }

  function renderizarEscenaPuzzle(item) {
    const overlay = asegurarOverlay();
    if (!overlay) return;
    overlay.replaceChildren();
    overlay.classList.remove('oculto');

    const res = item.datos || {};
    const cult = res.cultura || 'central';
    const marco = document.createElement('div');
    marco.className = 'recompensa-escena-marco marco-pixel-oro escena-puzzle-completado rareza-epica';
    marco.addEventListener('click', (e) => e.stopPropagation());
    marco.appendChild(construirParticulas('#fde047', '#38bdf8'));

    const cab = document.createElement('header');
    cab.className = 'recompensa-cabecera';
    const tit = document.createElement('h2');
    tit.className = 'recompensa-titulo';
    tit.appendChild(iconoUI('escudo', 18, '#fde047'));
    const spT = document.createElement('span');
    spT.textContent = '¡Puzzle Completado!';
    tit.appendChild(spT);
    const metaCult = document.createElement('span');
    metaCult.className = 'etiqueta-rareza';
    metaCult.textContent = cult + (res.dificultad ? ' · Dif.' + res.dificultad : '');
    cab.appendChild(tit);
    cab.appendChild(metaCult);
    marco.appendChild(cab);

    const sep = document.createElement('div');
    sep.className = 'separador-pixel';
    marco.appendChild(sep);

    const nom = document.createElement('h3');
    nom.className = 'modal-carta-titulo';
    nom.textContent = res.nombre || 'Mecanismo antiguo';
    marco.appendChild(nom);

    if (res.feedback) {
      const fb = document.createElement('p');
      fb.className = 'recompensa-desc-texto';
      fb.textContent = res.feedback;
      marco.appendChild(fb);
    }

    // Glifos ancestrales descifrados de la cultura/deidad del mecanismo
    const EA = Juego.escrituraAncestral;
    if (EA && typeof EA.crearGlifoSVG === 'function') {
      const sellos = document.createElement('div');
      sellos.className = 'recompensa-sellos-ancestrales';
      for (let i = 0; i < 5; i++) {
        sellos.appendChild(EA.crearGlifoSVG(cult, i, { deidadId: res.deidadId || null, tamano: 16 }));
      }
      const lblS = document.createElement('span');
      lblS.className = 'tarjeta-meta';
      lblS.textContent = 'Sello ancestral descifrado y mecanismo activado';
      sellos.appendChild(lblS);
      marco.appendChild(sellos);
    }

    // Desglose progresivo de recompensas obtenidas
    const listaLogros = document.createElement('div');
    listaLogros.className = 'recompensa-lista-logros';
    const premiosTxt = Array.isArray(res.premios) ? res.premios : [];
    const cartasEnc = Array.isArray(res.cartas) ? res.cartas.slice() : res.carta ? [res.carta] : [];
    let filasAgregadas = 0;

    for (let i = 0; i < premiosTxt.length; i++) {
      const pTxt = premiosTxt[i];
      const fila = document.createElement('div');
      fila.className = 'recompensa-logro-fila marco-pixel-tarjeta';
      fila.style.animationDelay = (i * 90) + 'ms';
      const icoNom = /moned/i.test(pTxt)
        ? 'monedas'
        : /esenc/i.test(pTxt)
          ? 'esencia'
          : /carta/i.test(pTxt)
            ? 'coleccion'
            : 'nuevo';
      fila.appendChild(iconoUI(icoNom, 15, '#fde047'));
      const sp = document.createElement('span');
      sp.textContent = pTxt;
      fila.appendChild(sp);
      listaLogros.appendChild(fila);
      filasAgregadas++;
    }

    if (filasAgregadas === 0) {
      const filaDef = document.createElement('div');
      filaDef.className = 'recompensa-logro-fila marco-pixel-tarjeta';
      filaDef.appendChild(iconoUI('nuevo', 15, '#38bdf8'));
      const spDef = document.createElement('span');
      spDef.textContent = 'Mecanismo de la región completado con éxito.';
      filaDef.appendChild(spDef);
      listaLogros.appendChild(filaDef);
    }
    marco.appendChild(listaLogros);

    const avArchivo = document.createElement('div');
    avArchivo.className = 'recompensa-archivo-aviso';
    avArchivo.appendChild(iconoUI('diario', 15, '#fde68a'));
    const spArch = document.createElement('span');
    spArch.textContent =
      (res.pistasArchivadas > 0
        ? res.pistasArchivadas + ' pista(s) asociada(s) archivada(s) en "Progreso completado".'
        : 'Registro sellado y archivado en "Progreso completado" del Diario.');
    avArchivo.appendChild(spArch);
    marco.appendChild(avArchivo);

    const pie = document.createElement('div');
    pie.className = 'recompensa-pie';
    const barra = document.createElement('div');
    barra.className = 'recompensa-barra-bloqueo';
    const fill = document.createElement('div');
    fill.className = 'recompensa-barra-bloqueo-relleno';
    barra.appendChild(fill);

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'btn-recompensa-confirmar';
    btn.className = 'btn-primario recompensa-btn-confirmar ico-pixel-wrap';
    btn.appendChild(iconoUI(cartasEnc.length > 0 ? 'mazo' : 'nuevo', 15));
    const spB = document.createElement('span');
    spB.textContent =
      cartasEnc.length > 0
        ? 'Revelar carta obtenida (' + cartasEnc.length + ') [Enter]'
        : 'Continuar aventura [Enter]';
    btn.appendChild(spB);
    btn.addEventListener('click', confirmar);

    pie.appendChild(barra);
    pie.appendChild(btn);
    marco.appendChild(pie);
    overlay.appendChild(marco);

    iniciarBloqueoAntiClic(btn, fill, res.bloqueoMs);
  }

  function avanzarCola() {
    limpiarTimers();
    if (colaEscenas.length === 0) {
      escenaActual = null;
      if (typeof document !== 'undefined') {
        const overlay = document.getElementById('overlay-recompensa-celebracion');
        if (overlay) {
          overlay.classList.add('oculto');
          overlay.replaceChildren();
        }
      }
      return;
    }

    escenaActual = colaEscenas.shift();
    escenaActual.bloqueadoHasta = 0;
    if (escenaActual.tipo === 'carta') {
      renderizarEscenaCarta(escenaActual);
    } else {
      renderizarEscenaPuzzle(escenaActual);
    }
  }

  // Contrato público: Juego.ui.recompensas.mostrarCarta(carta, opciones)
  function mostrarCarta(cartaOrRes, opciones) {
    const res = resolverCartaEntrada(cartaOrRes);
    if (!res || !res.carta) return false;
    const item = {
      tipo: 'carta',
      datos: res,
      opciones: opciones || {}
    };
    if (escenaActual) {
      colaEscenas.push(item);
      return true;
    }
    colaEscenas.push(item);
    avanzarCola();
    return true;
  }

  // Contrato público: Juego.ui.recompensas.mostrarPuzzleCompletado(resumen)
  function mostrarPuzzleCompletado(resumen) {
    const info = resumen && typeof resumen === 'object' ? resumen : { nombre: 'Mecanismo antiguo' };
    const cartasEnc = Array.isArray(info.cartas) ? info.cartas.slice() : info.carta ? [info.carta] : [];
    const itemPuzzle = {
      tipo: 'puzzle',
      datos: info
    };
    const itemsCartas = cartasEnc
      .map((c) => resolverCartaEntrada(c))
      .filter(Boolean)
      .map((cRes) => ({
        tipo: 'carta',
        datos: cRes,
        opciones: { esSecreta: true, origenPuzzle: info.nombre, bloqueoMs: info.bloqueoMs }
      }));

    if (escenaActual) {
      colaEscenas.push(itemPuzzle);
      for (const cIt of itemsCartas) colaEscenas.push(cIt);
      return true;
    }
    colaEscenas.push(itemPuzzle);
    for (const cIt of itemsCartas) colaEscenas.push(cIt);
    avanzarCola();
    return true;
  }

  function estaBloqueoAntiClicActivo() {
    if (!escenaActual) return false;
    return escenaActual.bloqueadoHasta > Date.now();
  }

  function confirmar() {
    if (!escenaActual) return false;
    if (estaBloqueoAntiClicActivo()) return false;
    if (typeof escenaActual.alConfirmar === 'function') {
      try {
        escenaActual.alConfirmar();
      } catch (_err) {}
    }
    avanzarCola();
    return true;
  }

  function cerrar(forzar) {
    if (!escenaActual && colaEscenas.length === 0) return false;
    if (!forzar && estaBloqueoAntiClicActivo()) return false;
    if (forzar) colaEscenas.length = 0;
    avanzarCola();
    return true;
  }

  function desbloquearInmediato() {
    limpiarTimers();
    if (!escenaActual) return false;
    escenaActual.bloqueadoHasta = 0;
    if (typeof document !== 'undefined') {
      const btn = document.getElementById('btn-recompensa-confirmar');
      if (btn) {
        btn.disabled = false;
        btn.dataset.bloqueo = 'listo';
      }
      const fill = document.querySelector('.recompensa-barra-bloqueo-relleno');
      if (fill) fill.style.width = '100%';
    }
    return true;
  }

  Juego.ui.recompensas = {
    BLOQUEO_DEFAULT_MS: BLOQUEO_DEFAULT_MS,
    mostrarCarta: mostrarCarta,
    mostrarPuzzleCompletado: mostrarPuzzleCompletado,
    estaAbierto: function () {
      return Boolean(escenaActual);
    },
    estaBloqueoAntiClicActivo: estaBloqueoAntiClicActivo,
    confirmar: confirmar,
    cerrar: cerrar,
    desbloquearInmediato: desbloquearInmediato,
    obtenerEstadoActual: function () {
      return {
        abierto: Boolean(escenaActual),
        tipo: escenaActual ? escenaActual.tipo : null,
        cola: colaEscenas.length,
        bloqueado: estaBloqueoAntiClicActivo()
      };
    }
  };
})();

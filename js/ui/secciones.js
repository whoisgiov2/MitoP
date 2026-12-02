// === CONTRATO DE SECCIONES SEPARADAS, COMPONENTES REUTILIZABLES Y AYUDA CONTEXTUAL ===
(function () {
  'use strict';
  const Juego = window.Juego;

  const registroSecciones = new Map();
  const ordenSecciones = [];
  const registroComponentes = new Map();
  let seccionActivaId = null;

  function anexarIconoUI(contenedor, iconoRef, tam) {
    if (Juego.ui && Juego.ui.iconos && typeof Juego.ui.iconos.obtener === 'function') {
      const svg = Juego.ui.iconos.obtener(iconoRef, { tamano: tam || 16 });
      if (svg && typeof svg === 'object') {
        contenedor.appendChild(svg);
        return;
      }
    }
    const fb = document.createElement('span');
    fb.textContent = iconoRef || '*';
    contenedor.appendChild(fb);
  }

  function registrarSeccion(def) {
    if (!def || !def.id || typeof def.abrir !== 'function') {
      throw new Error('Sección inválida: debe definir { id, titulo, abrir(contenedor) }.');
    }
    const norm = {
      id: def.id,
      titulo: def.titulo || def.id,
      icono: def.icono || def.id || 'nuevo',
      atajo: def.atajo || '',
      abrir: def.abrir,
      cerrar: typeof def.cerrar === 'function' ? def.cerrar : function () {},
      insignia: typeof def.insignia === 'function' ? def.insignia : function () { return false; },
      visible: typeof def.visible === 'function' ? def.visible : function () { return true; }
    };
    registroSecciones.set(norm.id, norm);
    if (!ordenSecciones.includes(norm.id)) {
      ordenSecciones.push(norm.id);
    }
    if (Juego.ui && typeof Juego.ui.actualizarBarraSeccionesHUD === 'function') {
      Juego.ui.actualizarBarraSeccionesHUD();
    }
    return norm;
  }

  function obtenerSeccion(id) {
    return registroSecciones.get(id) || null;
  }

  function listarSecciones(soloVisibles) {
    const out = [];
    for (const id of ordenSecciones) {
      const s = registroSecciones.get(id);
      if (!s) continue;
      if (soloVisibles && !s.visible()) continue;
      out.push(s);
    }
    return out;
  }

  function marcarNovedad(id, activo) {
    if (!Juego.estado) return;
    if (!Juego.estado.novedadesSecciones) Juego.estado.novedadesSecciones = {};
    if (activo) {
      Juego.estado.novedadesSecciones[id] = true;
    } else {
      delete Juego.estado.novedadesSecciones[id];
    }
    refrescarBarra();
  }

  function refrescarBarra() {
    if (Juego.ui && typeof Juego.ui.actualizarBarraSeccionesHUD === 'function') {
      Juego.ui.actualizarBarraSeccionesHUD();
    }
    renderizarNavOverlay();
  }

  function renderizarNavOverlay() {
    if (typeof document === 'undefined') return;
    const nav = document.getElementById('panel-seccion-nav');
    if (!nav) return;
    nav.replaceChildren();
    const lista = listarSecciones(true);
    for (const sec of lista) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'seccion-nav-btn' + (sec.id === seccionActivaId ? ' activa' : '');
      const spIco = document.createElement('span');
      spIco.className = 'ico-pixel-wrap';
      anexarIconoUI(spIco, sec.icono, 14);
      const spTit = document.createElement('span');
      spTit.textContent = sec.titulo;
      btn.appendChild(spIco);
      btn.appendChild(spTit);

      if (sec.atajo) {
        const spKey = document.createElement('kbd');
        spKey.className = 'seccion-atajo-kbd';
        spKey.textContent = sec.atajo;
        btn.appendChild(spKey);
      }

      const novLocal = Juego.estado && Juego.estado.novedadesSecciones && Juego.estado.novedadesSecciones[sec.id];
      const badgeVal = sec.insignia() || novLocal;
      if (badgeVal) {
        const dot = document.createElement('span');
        dot.className = 'seccion-punto-nuevo';
        dot.title = 'Novedades disponibles';
        if (typeof badgeVal === 'string') dot.textContent = badgeVal;
        btn.appendChild(dot);
      }

      btn.addEventListener('click', () => {
        abrirSeccion(sec.id);
      });
      nav.appendChild(btn);
    }
  }

  function abrirSeccion(id) {
    const target = obtenerSeccion(id);
    if (!target || !target.visible()) return false;

    if (seccionActivaId && seccionActivaId !== id) {
      const previa = obtenerSeccion(seccionActivaId);
      if (previa) {
        try {
          previa.cerrar();
        } catch (_err) {}
      }
    }

    seccionActivaId = id;
    if (Juego.estado) {
      Juego.estado.pestanaActiva = id === 'personaje' ? 'vestuario' : id;
      if (Juego.estado.novedadesSecciones && Juego.estado.novedadesSecciones[id]) {
        delete Juego.estado.novedadesSecciones[id];
      }
    }

    if (typeof document !== 'undefined') {
      const overlay = document.getElementById('panel-seccion-overlay');
      const tituloEl = document.getElementById('panel-seccion-titulo');
      const cuerpo = document.getElementById('panel-seccion-cuerpo');
      if (overlay && cuerpo) {
        overlay.classList.remove('oculto');
        if (tituloEl) {
          tituloEl.replaceChildren();
          anexarIconoUI(tituloEl, target.icono, 18);
          const titSpan = document.createElement('span');
          titSpan.textContent = target.titulo;
          tituloEl.appendChild(titSpan);
        }
        cuerpo.replaceChildren();
        target.abrir(cuerpo);
        renderizarNavOverlay();
      }
    }

    if (Juego.ui && typeof Juego.ui.actualizarBarraSeccionesHUD === 'function') {
      Juego.ui.actualizarBarraSeccionesHUD();
    }
    return true;
  }

  function cerrarSeccion() {
    if (!seccionActivaId) return false;
    const previa = obtenerSeccion(seccionActivaId);
    seccionActivaId = null;
    if (Juego.estado) {
      Juego.estado.pestanaActiva = 'mapa';
    }
    if (previa) {
      try {
        previa.cerrar();
      } catch (_err) {}
    }
    if (typeof document !== 'undefined') {
      const overlay = document.getElementById('panel-seccion-overlay');
      const cuerpo = document.getElementById('panel-seccion-cuerpo');
      if (overlay) overlay.classList.add('oculto');
      if (cuerpo) cuerpo.replaceChildren();
    }
    if (Juego.ui && typeof Juego.ui.actualizarBarraSeccionesHUD === 'function') {
      Juego.ui.actualizarBarraSeccionesHUD();
    }
    return true;
  }

  function alternarSeccion(id) {
    const objetivo = id || (ordenSecciones[0] || 'mochila');
    if (seccionActivaId === objetivo) {
      cerrarSeccion();
      return false;
    }
    return abrirSeccion(objetivo);
  }

  function activa() {
    return seccionActivaId;
  }

  function estaAbierta() {
    return Boolean(seccionActivaId);
  }

  // --- Registro de componentes reutilizables (contrato con Prompt G y módulos UI) ---
  function registrarComponente(id, montarFn) {
    if (!id || typeof montarFn !== 'function') return;
    registroComponentes.set(id, montarFn);
  }

  function montarComponente(id, contenedor, props) {
    if (!contenedor) return false;
    const fn = registroComponentes.get(id);
    if (!fn) return false;
    fn(contenedor, props || {});
    return true;
  }

  function existeComponente(id) {
    return registroComponentes.has(id);
  }

  function listarComponentes() {
    return Array.from(registroComponentes.keys());
  }

  // Adaptador por defecto para componente "semilla" (sobreescribible por Prompt G)
  registrarComponente('semilla', function (contenedor, props) {
    contenedor.replaceChildren();
    const modo = (props && props.modo) || 'completo';
    const seed = Juego.semilla && typeof Juego.semilla.actual === 'function' ? Juego.semilla.actual() : '---';

    const caja = document.createElement('div');
    caja.className = 'ajuste-tarjeta';

    const filaActual = document.createElement('div');
    filaActual.className = 'semilla-barra';
    const lbl = document.createElement('span');
    lbl.textContent = 'Semilla actual: ';
    const val = document.createElement('strong');
    val.id = modo === 'nueva_partida' ? 'semilla-np-valor' : 'semilla-actual-valor';
    val.textContent = seed;

    const btnCopiar = document.createElement('button');
    btnCopiar.type = 'button';
    btnCopiar.className = 'btn-secundario';
    btnCopiar.textContent = 'Copiar';
    btnCopiar.addEventListener('click', () => {
      if (Juego.ui && typeof Juego.ui.copiarSemillaAlPortapapeles === 'function') {
        Juego.ui.copiarSemillaAlPortapapeles();
      }
    });
    filaActual.appendChild(lbl);
    filaActual.appendChild(val);
    filaActual.appendChild(btnCopiar);
    caja.appendChild(filaActual);

    if (modo === 'nueva_partida' || modo === 'completo') {
      const filaNueva = document.createElement('div');
      filaNueva.className = 'semilla-barra';
      filaNueva.style.marginTop = '8px';
      const inp = document.createElement('input');
      inp.type = 'text';
      inp.maxLength = 48;
      inp.className = 'campo-semilla-ui';
      if (modo !== 'nueva_partida') inp.id = 'input-semilla-nueva';
      inp.placeholder = 'Semilla personalizada (opcional)...';
      inp.setAttribute('aria-label', 'Semilla para nueva partida');

      const btnNueva = document.createElement('button');
      btnNueva.type = 'button';
      btnNueva.className = 'btn-primario';
      if (modo !== 'nueva_partida') btnNueva.id = 'btn-nueva-partida-semilla';
      btnNueva.textContent = 'Nueva partida';
      btnNueva.addEventListener('click', () => {
        const s = inp.value;
        inp.value = '';
        cerrarSeccion();
        Juego.nucleo.reiniciarProgreso(s);
      });

      filaNueva.appendChild(inp);
      filaNueva.appendChild(btnNueva);
      caja.appendChild(filaNueva);
    }

    contenedor.appendChild(caja);
  });

  // --- Ayuda contextual descartable de una línea (FASE 4.7) ---
  function mostrarAyudaContextual(clave, texto) {
    if (typeof document === 'undefined' || !clave || !texto) return;
    const prefs = (Juego.estado && Juego.estado.preferenciasUI) || {};
    if (prefs.noMostrarAyudas) return;
    if (Array.isArray(prefs.ayudasDescartadas) && prefs.ayudasDescartadas.includes(clave)) return;

    const box = document.getElementById('hud-ayuda-contextual');
    if (!box) return;
    box.replaceChildren();

    const sp = document.createElement('span');
    sp.className = 'ayuda-texto-linea';
    sp.textContent = texto;

    const acc = document.createElement('div');
    acc.className = 'ayuda-acciones';

    const btnOk = document.createElement('button');
    btnOk.type = 'button';
    btnOk.className = 'btn-secundario';
    btnOk.textContent = 'Entendido';
    btnOk.addEventListener('click', () => {
      if (!Juego.estado.preferenciasUI) Juego.estado.preferenciasUI = {};
      if (!Array.isArray(Juego.estado.preferenciasUI.ayudasDescartadas)) {
        Juego.estado.preferenciasUI.ayudasDescartadas = [];
      }
      if (!Juego.estado.preferenciasUI.ayudasDescartadas.includes(clave)) {
        Juego.estado.preferenciasUI.ayudasDescartadas.push(clave);
      }
      box.classList.add('oculto');
      Juego.nucleo.guardarProgreso();
    });

    const btnNoMas = document.createElement('button');
    btnNoMas.type = 'button';
    btnNoMas.className = 'btn-secundario';
    btnNoMas.textContent = 'No mostrar más';
    btnNoMas.addEventListener('click', () => {
      if (!Juego.estado.preferenciasUI) Juego.estado.preferenciasUI = {};
      Juego.estado.preferenciasUI.noMostrarAyudas = true;
      box.classList.add('oculto');
      Juego.nucleo.guardarProgreso();
    });

    acc.appendChild(btnOk);
    acc.appendChild(btnNoMas);
    box.appendChild(sp);
    box.appendChild(acc);
    box.classList.remove('oculto');
  }

  Juego.ui.secciones = {
    registrar: registrarSeccion,
    obtener: obtenerSeccion,
    listar: listarSecciones,
    abrir: abrirSeccion,
    cerrar: cerrarSeccion,
    alternar: alternarSeccion,
    activa: activa,
    estaAbierta: estaAbierta,
    marcarNovedad: marcarNovedad,
    refrescarBarra: refrescarBarra
  };

  Juego.ui.componentes = {
    registrar: registrarComponente,
    montar: montarComponente,
    existe: existeComponente,
    listar: listarComponentes
  };

  Juego.ui.mostrarAyudaContextual = mostrarAyudaContextual;
})();

// === HUD MINIMO TRANSLUCIDO, MINIMAPA ALTERNABLE, BARRA DE SECCIONES Y DEBUG RENDER ===
(function () {
  'use strict';
  const Juego = window.Juego;

  let timerAtenuarBarra = null;
  let timerAtenuarMapa = null;
  let ultimoMapaNombreId = null;

  function obtenerCfgUI() {
    return (Juego.config && Juego.config.UI) || {
      TECLA_DEBUG: 'F3',
      TECLA_MINIMAPA: 'm',
      TECLA_MENU: 'Escape',
      TIEMPO_ATENUACION_BARRA_MS: 4500,
      TIEMPO_ATENUACION_NOMBRE_MAPA_MS: 3200,
      ANCHO_PANTALLA_PEQUENA: 760
    };
  }

  function esPantallaPequena() {
    const cfgUI = obtenerCfgUI();
    return typeof window !== 'undefined' && window.innerWidth <= (cfgUI.ANCHO_PANTALLA_PEQUENA || 760);
  }

  function esMinimapaVisible() {
    const prefs = Juego.estado && Juego.estado.preferenciasUI;
    if (prefs && typeof prefs.mostrarMinimapa === 'boolean') {
      return prefs.mostrarMinimapa;
    }
    return !esPantallaPequena();
  }

  function anexarIconoHUD(el, nombre, tam) {
    if (Juego.ui && Juego.ui.iconos && typeof Juego.ui.iconos.obtener === 'function') {
      const svg = Juego.ui.iconos.obtener(nombre, { tamano: tam || 14 });
      if (svg && typeof svg === 'object') {
        el.appendChild(svg);
        return true;
      }
    }
    return false;
  }

  function aplicarVisibilidadMinimapa() {
    if (typeof document === 'undefined') return;
    const caja = document.getElementById('hud-minimapa-caja');
    const btn = document.getElementById('btn-toggle-minimapa');
    const visible = esMinimapaVisible();
    if (caja) caja.classList.toggle('oculto', !visible);
    if (btn) {
      btn.setAttribute('aria-pressed', visible ? 'true' : 'false');
      btn.replaceChildren();
      anexarIconoHUD(btn, 'minimapa', 14);
      const sp = document.createElement('span');
      sp.textContent = 'Mapa [M]';
      btn.appendChild(sp);
      anexarIconoHUD(btn, visible ? 'plegar' : 'expandir', 12);
    }
    if (visible && Juego.nucleo && typeof Juego.nucleo.marcarMinimapaSucio === 'function') {
      Juego.nucleo.marcarMinimapaSucio();
    }
  }

  function alternarMinimapaHUD(forzarBool) {
    if (!Juego.estado) return;
    if (!Juego.estado.preferenciasUI) Juego.estado.preferenciasUI = {};
    const nuevo = typeof forzarBool === 'boolean' ? forzarBool : !esMinimapaVisible();
    Juego.estado.preferenciasUI.mostrarMinimapa = nuevo;
    aplicarVisibilidadMinimapa();
    Juego.nucleo.guardarProgreso();
  }

  function despertarBarraSeccionesHUD() {
    if (typeof document === 'undefined') return;
    const barra = document.getElementById('hud-inf-der');
    if (!barra) return;
    barra.classList.remove('atenuada');
    if (timerAtenuarBarra !== null) clearTimeout(timerAtenuarBarra);
    const prefs = Juego.estado && Juego.estado.preferenciasUI;
    const espera =
      (prefs && typeof prefs.tiempoAtenuacionBarraMs === 'number' && prefs.tiempoAtenuacionBarraMs) ||
      obtenerCfgUI().TIEMPO_ATENUACION_BARRA_MS ||
      4500;
    timerAtenuarBarra = setTimeout(() => {
      if (Juego.ui && Juego.ui.secciones && Juego.ui.secciones.estaAbierta()) return;
      barra.classList.add('atenuada');
    }, Math.max(1500, espera));
  }

  function destacarNombreMapaHUD(mapaId) {
    if (typeof document === 'undefined') return;
    const chip = document.getElementById('hud-mapa-nombre-chip');
    if (!chip) return;
    if (mapaId && mapaId !== ultimoMapaNombreId) {
      ultimoMapaNombreId = mapaId;
    }
    chip.classList.remove('atenuada');
    if (timerAtenuarMapa !== null) clearTimeout(timerAtenuarMapa);
    const espera = obtenerCfgUI().TIEMPO_ATENUACION_NOMBRE_MAPA_MS || 3200;
    timerAtenuarMapa = setTimeout(() => {
      chip.classList.add('atenuada');
    }, espera);
  }

  function actualizarBarraSeccionesHUD() {
    if (typeof document === 'undefined' || !Juego.ui || !Juego.ui.secciones) return;
    const cont = document.getElementById('barra-secciones-botones');
    if (!cont) return;
    cont.replaceChildren();

    const lista = Juego.ui.secciones.listar(true);
    const activa = Juego.ui.secciones.activa();
    for (const sec of lista) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'hud-sec-btn' + (sec.id === activa ? ' activa' : '');
      btn.title = sec.titulo + (sec.atajo ? ' (' + sec.atajo + ')' : '');
      btn.setAttribute('aria-label', sec.titulo);

      const ico = document.createElement('span');
      ico.className = 'ico-pixel-wrap';
      if (!anexarIconoHUD(ico, sec.icono, 15)) {
        ico.textContent = sec.icono;
      }
      const lbl = document.createElement('span');
      lbl.className = 'hud-sec-txt';
      lbl.textContent = sec.titulo;
      btn.appendChild(ico);
      btn.appendChild(lbl);

      const novLocal = Juego.estado && Juego.estado.novedadesSecciones && Juego.estado.novedadesSecciones[sec.id];
      const badge = sec.insignia() || novLocal;
      if (badge) {
        const dot = document.createElement('span');
        dot.className = 'seccion-punto-nuevo';
        btn.appendChild(dot);
      }

      btn.addEventListener('click', () => {
        despertarBarraSeccionesHUD();
        Juego.ui.secciones.alternar(sec.id);
      });
      cont.appendChild(btn);
    }
  }

  function actualizarDebugRenderPanel(soloSiVisible) {
    if (typeof document === 'undefined') return;
    const panel = document.getElementById('panel-debug-render');
    if (!panel || !Juego.mapa || typeof Juego.mapa.obtenerDiagnosticoRender !== 'function') return;
    const diag = Juego.mapa.obtenerDiagnosticoRender();
    panel.classList.toggle('oculto', !diag.debugActivo);
    if (!diag.debugActivo && soloSiVisible) return;
    if (!diag.debugActivo) return;

    const atm = diag.atmosfera;
    const atmLinea = atm
      ? '\nAtmósfera: nubes=' + (atm.nubesActivo ? 'ON' : 'OFF') +
        ' | niebla=' + (atm.nieblaActivo ? atm.nieblaTipo : 'OFF') +
        ' | viento=(' + atm.viento.x + ',' + atm.viento.y + ')' +
        ' | estado=' + (atm.efectosReducidos ? 'reducido' : atm.pausado ? 'pausa' : 'activa') +
        ' (' + atm.offsetNubesX + ',' + atm.offsetNieblaX + ')'
      : '';

    panel.textContent =
      'FPS: ' + diag.fps +
      ' | Escala: ' + diag.escala + 'x (' + diag.canvasAncho + 'x' + diag.canvasAlto + ')' +
      ' | Vista: ' + diag.anchoLogico + 'x' + diag.altoLogico + '\n' +
      'Caché estático: ' + (diag.cacheMapaId || '-') + ' v' + diag.cacheVersion +
      ' | Tiles: ' + diag.tilesVisibles + '/' + diag.tilesTotales +
      ' | Dec. est/anim: ' + diag.decEstaticasTotal + '/' + diag.decAnimadasVisibles + '\n' +
      'Partículas: ' + diag.particulasActivas +
      ' | Smooth: ' + diag.imageSmoothingEnabled +
      ' | Alpha: ' + diag.globalAlpha +
      ' | Op: ' + diag.globalCompositeOperation +
      atmLinea + '\n' +
      'Capas: ' + (diag.capasDibujadas || []).join(' -> ');
  }

  function inicializarControlesTactiles() {
    if (typeof document === 'undefined') return;
    const pad = document.getElementById('hud-tactil');
    if (!pad) return;

    const esTactil =
      (typeof window !== 'undefined' && ('ontouchstart' in window || navigator.maxTouchPoints > 0)) ||
      esPantallaPequena();
    pad.classList.toggle('oculto', !esTactil);

    const dirs = [
      ['btn-tactil-up', 0, -1],
      ['btn-tactil-down', 0, 1],
      ['btn-tactil-left', -1, 0],
      ['btn-tactil-right', 1, 0]
    ];
    for (const [id, dx, dy] of dirs) {
      const btn = document.getElementById(id);
      if (!btn || btn._vinculadoTactil) continue;
      btn._vinculadoTactil = true;
      btn.addEventListener('click', () => {
        despertarBarraSeccionesHUD();
        if (Juego.ui && Juego.ui.secciones && Juego.ui.secciones.estaAbierta()) return;
        if (Juego.mapa && Juego.mapa.moverPersonaje(dx, dy)) {
          Juego.mapa.renderizar();
        }
      });
    }
    const btnAcc = document.getElementById('btn-tactil-accion');
    if (btnAcc && !btnAcc._vinculadoTactil) {
      btnAcc._vinculadoTactil = true;
      btnAcc.addEventListener('click', () => {
        despertarBarraSeccionesHUD();
        if (Juego.mapa && typeof Juego.mapa.interactuarEnMapa === 'function') {
          Juego.mapa.interactuarEnMapa();
        }
      });
    }
  }

  function alRedimensionarHUD() {
    aplicarVisibilidadMinimapa();
    inicializarControlesTactiles();
  }

  function inicializarHUD() {
    if (typeof document === 'undefined') return;
    const btnMini = document.getElementById('btn-toggle-minimapa');
    if (btnMini && !btnMini._vinculadoHud) {
      btnMini._vinculadoHud = true;
      btnMini.addEventListener('click', () => alternarMinimapaHUD());
    }

    const btnMenu = document.getElementById('btn-abrir-menu-principal');
    if (btnMenu && !btnMenu._vinculadoHud) {
      btnMenu._vinculadoHud = true;
      btnMenu.replaceChildren();
      anexarIconoHUD(btnMenu, 'menu', 14);
      const spMenu = document.createElement('span');
      spMenu.textContent = 'Menú (Esc)';
      btnMenu.appendChild(spMenu);
      btnMenu.addEventListener('click', () => {
        despertarBarraSeccionesHUD();
        if (Juego.ui && Juego.ui.secciones) {
          Juego.ui.secciones.alternar('mochila');
        }
      });
    }

    const btnCerrarSec = document.getElementById('btn-cerrar-seccion');
    if (btnCerrarSec && !btnCerrarSec._vinculadoHud) {
      btnCerrarSec._vinculadoHud = true;
      btnCerrarSec.replaceChildren();
      anexarIconoHUD(btnCerrarSec, 'cerrar', 14);
      const spCer = document.createElement('span');
      spCer.textContent = 'Cerrar (Esc)';
      btnCerrarSec.appendChild(spCer);
      btnCerrarSec.addEventListener('click', () => {
        if (Juego.ui && Juego.ui.secciones) Juego.ui.secciones.cerrar();
      });
    }

    const ecoItems = document.querySelectorAll('#barra-economia .eco-item');
    if (ecoItems && ecoItems.length >= 2) {
      if (!ecoItems[0].querySelector('.ico-pixel')) {
        const icoMon = Juego.ui && Juego.ui.iconos ? Juego.ui.iconos.obtener('monedas', { tamano: 14, color: '#facc15' }) : null;
        if (icoMon && typeof icoMon === 'object') ecoItems[0].insertBefore(icoMon, ecoItems[0].firstChild);
      }
      if (!ecoItems[1].querySelector('.ico-pixel')) {
        const icoEs = Juego.ui && Juego.ui.iconos ? Juego.ui.iconos.obtener('esencia', { tamano: 14, color: '#38bdf8' }) : null;
        if (icoEs && typeof icoEs === 'object') ecoItems[1].insertBefore(icoEs, ecoItems[1].firstChild);
      }
    }

    const overlaySec = document.getElementById('panel-seccion-overlay');
    if (overlaySec && !overlaySec._vinculadoHud) {
      overlaySec._vinculadoHud = true;
      overlaySec.addEventListener('click', (e) => {
        if (e.target === overlaySec && Juego.ui && Juego.ui.secciones) {
          Juego.ui.secciones.cerrar();
        }
      });
    }

    const barraInf = document.getElementById('hud-inf-der');
    if (barraInf && !barraInf._vinculadoHud) {
      barraInf._vinculadoHud = true;
      barraInf.addEventListener('mouseenter', despertarBarraSeccionesHUD);
      barraInf.addEventListener('touchstart', despertarBarraSeccionesHUD, { passive: true });
    }

    aplicarVisibilidadMinimapa();
    actualizarBarraSeccionesHUD();
    inicializarControlesTactiles();
    despertarBarraSeccionesHUD();
    destacarNombreMapaHUD(Juego.estado && Juego.estado.mapaActual);
  }

  Object.assign(Juego.ui, {
    esMinimapaVisible: esMinimapaVisible,
    aplicarVisibilidadMinimapa: aplicarVisibilidadMinimapa,
    alternarMinimapaHUD: alternarMinimapaHUD,
    despertarBarraSeccionesHUD: despertarBarraSeccionesHUD,
    destacarNombreMapaHUD: destacarNombreMapaHUD,
    actualizarBarraSeccionesHUD: actualizarBarraSeccionesHUD,
    actualizarDebugRenderPanel: actualizarDebugRenderPanel,
    alRedimensionarHUD: alRedimensionarHUD,
    inicializarHUD: inicializarHUD
  });
})();

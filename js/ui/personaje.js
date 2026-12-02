// === SECCION "PERSONAJE" CON 3 PESTANAS (BASE, VESTUARIO, ESTADISTICAS Y HABILIDADES) (FASE 5) ===
(function () {
  'use strict';
  const Juego = window.Juego;

  let pestanaActivaPj = 'base';
  let orientacionBase = 'frente';
  let caminarBase = true;
  let contenedorSeccionActual = null;

  function crearWrapConIcono(nombreIcono, texto, tam) {
    const sp = document.createElement('span');
    sp.className = 'ico-pixel-wrap';
    if (Juego.ui && Juego.ui.iconos && typeof Juego.ui.iconos.obtener === 'function') {
      const svg = Juego.ui.iconos.obtener(nombreIcono, { tamano: tam || 14 });
      if (svg && typeof svg === 'object') sp.appendChild(svg);
    }
    if (texto) {
      const t = document.createElement('span');
      t.textContent = texto;
      sp.appendChild(t);
    }
    return sp;
  }

  function devolverVestuarioAPool() {
    const vistaVest = document.getElementById('vista-vestuario');
    const pool = document.getElementById('vistas-legacy-pool');
    if (vistaVest && pool && vistaVest.parentNode !== pool) {
      vistaVest.classList.add('oculto');
      pool.appendChild(vistaVest);
    }
  }

  function renderizarPreviewPersonajeActivo() {
    const cv = document.getElementById('pj-base-preview-canvas');
    if (!cv) return;
    const ctx = cv.getContext('2d');
    if (!ctx) return;
    const pj =
      Juego.pasivas && typeof Juego.pasivas.obtenerPersonajeActivo === 'function'
        ? Juego.pasivas.obtenerPersonajeActivo()
        : Juego.datos.PERSONAJE_GENERICO;

    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, cv.width, cv.height);

    const escala = Math.max(4, Math.floor(Math.min(cv.width / 48, cv.height / 64)));
    const drawX = Math.floor((cv.width - 48 * escala) / 2);
    const drawY = Math.floor((cv.height - 64 * escala) / 2);

    if (Juego.mapa && typeof Juego.mapa.dibujarPersonajeDetalle === 'function') {
      Juego.mapa.dibujarPersonajeDetalle(ctx, drawX, drawY, escala, {
        cuerpoId: (Juego.estado && Juego.estado.cuerpo) || (pj && pj.cuerpo) || 'generico',
        orientacion: orientacionBase,
        caminar: caminarBase,
        tiempo: Juego.nucleo && Juego.nucleo.ANIM ? Juego.nucleo.ANIM.reloj.tiempo : 0,
        reducido:
          Juego.nucleo && typeof Juego.nucleo.estaEfectosReducidos === 'function'
            ? Juego.nucleo.estaEfectosReducidos()
            : false
      });
    }
  }

  function renderizarPestanaBase(cuerpo) {
    const pj =
      Juego.pasivas && typeof Juego.pasivas.obtenerPersonajeActivo === 'function'
        ? Juego.pasivas.obtenerPersonajeActivo()
        : Juego.datos.PERSONAJE_GENERICO;
    const pas =
      Juego.pasivas && typeof Juego.pasivas.obtenerResumenPasivaUI === 'function'
        ? Juego.pasivas.obtenerResumenPasivaUI()
        : null;

    const grid = document.createElement('div');
    grid.className = 'pj-base-grid';

    // Columna modelo animado grande
    const colMod = document.createElement('div');
    colMod.className = 'sel-pj-preview-panel';

    const ctrls = document.createElement('div');
    ctrls.className = 'diario-filtros';
    for (const [oId, oNom] of [
      ['frente', 'Frente'],
      ['perfil', 'Perfil'],
      ['espalda', 'Espalda']
    ]) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'btn-secundario' + (orientacionBase === oId ? ' activa-filtro' : '');
      b.textContent = oNom;
      b.addEventListener('click', () => {
        orientacionBase = oId;
        renderizarSeccionPersonaje(contenedorSeccionActual);
      });
      ctrls.appendChild(b);
    }
    const bCam = document.createElement('button');
    bCam.type = 'button';
    bCam.className = 'btn-secundario' + (caminarBase ? ' activa-filtro' : '');
    bCam.textContent = caminarBase ? 'Paso: Sí' : 'Paso: No';
    bCam.addEventListener('click', () => {
      caminarBase = !caminarBase;
      renderizarSeccionPersonaje(contenedorSeccionActual);
    });
    ctrls.appendChild(bCam);

    const cv = document.createElement('canvas');
    cv.id = 'pj-base-preview-canvas';
    cv.width = 240;
    cv.height = 320;
    cv.className = 'sel-pj-canvas-grande';

    colMod.appendChild(ctrls);
    colMod.appendChild(cv);

    // Columna tarjeta no editable del personaje + pasiva
    const colInfo = document.createElement('div');
    colInfo.className = 'pj-base-ficha marco-pixel';

    const tit = document.createElement('h3');
    tit.className = 'modal-carta-titulo ico-pixel-wrap';
    if (pj && (pj.genero === 'f' || pj.genero === 'm') && Juego.ui && Juego.ui.iconos) {
      const icoGen = Juego.ui.iconos.obtener(pj.genero === 'f' ? 'genero_f' : 'genero_m', { tamano: 15 });
      if (icoGen && typeof icoGen === 'object') tit.appendChild(icoGen);
    }
    const titSpan = document.createElement('span');
    titSpan.textContent = (pj ? pj.nombre : 'Viajero') + ' · ' + (pj ? pj.oficioNombre : 'Viajero');
    tit.appendChild(titSpan);

    const meta = document.createElement('div');
    meta.className = 'tarjeta-meta';
    meta.textContent =
      'Complexión: ' +
      ((pj && pj.complexion) || 'media') +
      (pj && pj.peinadoBase ? ' · Peinado: ' + pj.peinadoBase.replace(/_/g, ' ') : '') +
      (pj && pj.edadAparente ? ' · Edad aparente: ' + pj.edadAparente : '');

    const desc = document.createElement('p');
    desc.className = 'tarjeta-descripcion texto-legible';
    desc.textContent = (pj && pj.descripcion) || '';

    const tarjetaPas = document.createElement('div');
    tarjetaPas.className = 'pasiva-inmutable-caja';
    if (pas) {
      const pTit = document.createElement('strong');
      pTit.appendChild(
        crearWrapConIcono(pas.id || pas.icono || 'pasiva', pas.nombre + ' (Pasiva inmutable · ' + pas.ambito + ')', 15)
      );
      const pRes = document.createElement('p');
      pRes.className = 'tarjeta-descripcion texto-legible';
      pRes.textContent = pas.resumenCorto;
      const pDet = document.createElement('div');
      pDet.className = 'tarjeta-meta texto-legible';
      pDet.textContent = pas.descripcion + ' ' + pas.tope;
      tarjetaPas.appendChild(pTit);
      tarjetaPas.appendChild(pRes);
      tarjetaPas.appendChild(pDet);
    }

    colInfo.appendChild(tit);
    colInfo.appendChild(meta);
    colInfo.appendChild(desc);
    colInfo.appendChild(tarjetaPas);

    const puedeCambiar =
      Boolean(Juego.config && Juego.config.permitirCambiarPersonajeBase) ||
      Boolean(pj && pj.esGenerico);
    if (puedeCambiar && typeof Juego.ui.abrirSeleccionPersonaje === 'function') {
      const btnCambiar = document.createElement('button');
      btnCambiar.type = 'button';
      btnCambiar.className = 'btn-primario';
      btnCambiar.textContent = pj && pj.esGenerico ? 'Elegir personaje base' : 'Cambiar personaje base';
      btnCambiar.addEventListener('click', () => {
        if (Juego.ui.secciones) Juego.ui.secciones.cerrar();
        Juego.ui.abrirSeleccionPersonaje({ permitirCancelar: true });
      });
      colInfo.appendChild(btnCambiar);
    } else {
      const notaFija = document.createElement('div');
      notaFija.className = 'tarjeta-meta';
      notaFija.textContent = 'Identidad fija durante esta partida.';
      colInfo.appendChild(notaFija);
    }

    grid.appendChild(colMod);
    grid.appendChild(colInfo);
    cuerpo.appendChild(grid);
    renderizarPreviewPersonajeActivo();
  }

  function renderizarPestanaStatsYHabilidades(cuerpo) {
    const pas =
      Juego.pasivas && typeof Juego.pasivas.obtenerResumenPasivaUI === 'function'
        ? Juego.pasivas.obtenerResumenPasivaUI()
        : null;

    if (pas) {
      const bloquePas = document.createElement('div');
      bloquePas.className = 'pasiva-inmutable-caja';
      const tit = document.createElement('strong');
      tit.appendChild(
        crearWrapConIcono(pas.id || pas.icono || 'pasiva', 'Pasiva base activa: ' + pas.nombre + ' [' + pas.ambito + ']', 15)
      );
      const txt = document.createElement('p');
      txt.className = 'tarjeta-descripcion texto-legible';
      txt.textContent = pas.resumenCorto + ' ' + pas.tope;
      bloquePas.appendChild(tit);
      bloquePas.appendChild(txt);
      cuerpo.appendChild(bloquePas);
    }

    const resumen =
      Juego.mapa && typeof Juego.mapa.obtenerResumenEquipoCombate === 'function'
        ? Juego.mapa.obtenerResumenEquipoCombate()
        : { statsTotales: { ataque: 0, defensa: 0, vida: 0 }, habilidadesActivas: [], habilidadesPasivas: [] };

    const stTit = document.createElement('div');
    stTit.className = 'tarjeta-nombre';
    stTit.textContent = 'Bonificaciones de equipo equipado';
    cuerpo.appendChild(stTit);

    const gridSt = document.createElement('div');
    gridSt.className = 'carta-stats-grid';
    const st = resumen.statsTotales || {};
    for (const [ico, lbl] of [
      ['atq', 'ATQ +' + (st.ataque || 0)],
      ['def', 'DEF +' + (st.defensa || 0)],
      ['vida', 'VIDA +' + (st.vida || 0)]
    ]) {
      const chip = document.createElement('span');
      chip.className = 'stat-chip';
      if (Juego.duelo && typeof Juego.duelo.crearIconoStat === 'function') {
        chip.appendChild(Juego.duelo.crearIconoStat(ico));
      }
      const sp = document.createElement('span');
      sp.textContent = lbl;
      chip.appendChild(sp);
      gridSt.appendChild(chip);
    }
    cuerpo.appendChild(gridSt);

    const hAct = document.createElement('div');
    hAct.className = 'tarjeta-nombre';
    hAct.textContent = 'Habilidades activas en duelo (' + resumen.habilidadesActivas.length + ')';
    cuerpo.appendChild(hAct);
    if (resumen.habilidadesActivas.length === 0) {
      const vac = document.createElement('p');
      vac.className = 'inventario-vacio';
      vac.textContent = 'Equipa ítems con habilidad activa en Vestuario.';
      cuerpo.appendChild(vac);
    } else {
      for (const h of resumen.habilidadesActivas) {
        const card = document.createElement('div');
        card.className = 'reliquia-item';
        const n = document.createElement('strong');
        n.textContent = h.nombre + ' (' + (h.itemNombre || h.categoria) + ')';
        const d = document.createElement('div');
        d.className = 'tarjeta-meta';
        d.textContent = (h.descripcion || h.efecto) + (h.enfriamiento ? ' · Enfriamiento: ' + h.enfriamiento + 't' : '');
        card.appendChild(n);
        card.appendChild(d);
        cuerpo.appendChild(card);
      }
    }

    const hPas = document.createElement('div');
    hPas.className = 'tarjeta-nombre';
    hPas.textContent = 'Habilidades pasivas combinadas en duelo (' + resumen.habilidadesPasivas.length + ')';
    cuerpo.appendChild(hPas);
    if (resumen.habilidadesPasivas.length === 0) {
      const vacP = document.createElement('p');
      vacP.className = 'inventario-vacio';
      vacP.textContent = 'Ninguna pasiva de combate activa actualmente.';
      cuerpo.appendChild(vacP);
    } else {
      for (const hp of resumen.habilidadesPasivas) {
        const card = document.createElement('div');
        card.className = 'reliquia-item';
        const n = document.createElement('strong');
        n.textContent =
          hp.nombre +
          (hp.inmutable ? ' [Inmutable]' : '') +
          ' · +' +
          (hp.valor || 0) +
          ' (' +
          (hp.itemNombre || 'Equipo') +
          ')';
        card.appendChild(n);
        cuerpo.appendChild(card);
      }
    }
  }

  function renderizarSeccionPersonaje(contenedor) {
    if (!contenedor) return;
    contenedorSeccionActual = contenedor;
    devolverVestuarioAPool();
    contenedor.replaceChildren();

    const subBar = document.createElement('div');
    subBar.className = 'seccion-subtabs';
    const tabs = [
      ['base', 'Personaje base', 'personaje'],
      ['vestuario', 'Vestuario', 'torso'],
      ['stats', 'Estadísticas y habilidades', 'estadisticas']
    ];
    for (const [idT, lbl, icoT] of tabs) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'btn-secundario' + (pestanaActivaPj === idT ? ' activa-filtro' : '');
      b.appendChild(crearWrapConIcono(icoT, lbl, 14));
      b.addEventListener('click', () => {
        pestanaActivaPj = idT;
        renderizarSeccionPersonaje(contenedor);
      });
      subBar.appendChild(b);
    }
    contenedor.appendChild(subBar);

    const cuerpo = document.createElement('div');
    cuerpo.className = 'seccion-subcuerpo';
    contenedor.appendChild(cuerpo);

    if (pestanaActivaPj === 'vestuario') {
      const vistaVest = document.getElementById('vista-vestuario');
      if (vistaVest) {
        vistaVest.classList.remove('oculto');
        cuerpo.appendChild(vistaVest);
        Juego.estado.pestanaActiva = 'vestuario';
        if (typeof Juego.ui.actualizarVestuarioUI === 'function') {
          Juego.ui.actualizarVestuarioUI();
        }
        if (typeof Juego.ui.renderizarPreviewVestuario === 'function') {
          Juego.ui.renderizarPreviewVestuario();
        }
      }
      return;
    }

    Juego.estado.pestanaActiva = 'personaje';
    if (pestanaActivaPj === 'stats') {
      renderizarPestanaStatsYHabilidades(cuerpo);
    } else {
      renderizarPestanaBase(cuerpo);
    }
  }

  function registrarSeccionPersonaje() {
    if (!Juego.ui || !Juego.ui.secciones || typeof Juego.ui.secciones.registrar !== 'function') {
      return false;
    }
    Juego.ui.secciones.registrar({
      id: 'personaje',
      titulo: 'Personaje',
      icono: 'personaje',
      atajo: 'P',
      insignia: () =>
        Boolean(
          (Juego.estado && Juego.estado.novedadesSecciones && Juego.estado.novedadesSecciones.personaje) ||
            (Juego.estado && Juego.estado.personajeBaseId === 'generico')
        ),
      abrir: function (contenedor) {
        if (Juego.ui.mostrarAyudaContextual) {
          Juego.ui.mostrarAyudaContextual(
            'personaje',
            'Personaje: revisa tu pasiva inmutable, cambia el vestuario y consulta tus estadísticas.'
          );
        }
        renderizarSeccionPersonaje(contenedor);
      },
      cerrar: function () {
        contenedorSeccionActual = null;
        devolverVestuarioAPool();
      }
    });
    return true;
  }

  Object.assign(Juego.ui, {
    registrarSeccionPersonaje: registrarSeccionPersonaje,
    renderizarSeccionPersonaje: renderizarSeccionPersonaje,
    renderizarPreviewPersonajeActivo: renderizarPreviewPersonajeActivo
  });
})();

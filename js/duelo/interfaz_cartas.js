// === COMPONENTES DOM DE CARTAS, BARRAS Y HABILIDADES DE DUELO ===
(function () {
  'use strict';
  const Juego = window.Juego;

  function actualizarDetalleCartaDuelo(carta) {
    const panel = document.getElementById('duelo-carta-detalle');
    if (!panel) return;
    panel.replaceChildren();

    if (!carta) {
      const msg = document.createElement('div');
      msg.className = 'tarjeta-meta';
      msg.textContent = 'Pasa el cursor o usa flechas / 1-3 para inspeccionar una carta.';
      panel.appendChild(msg);
      return;
    }

    const base = Juego.mapa.obtenerCartaPorId(carta.id) || carta;
    const stats = Juego.duelo.calcularStatsCarta(carta);

    const previewWrap = document.createElement('div');
    previewWrap.className = 'tarjeta-carta-canvas-wrap';
    previewWrap.appendChild(
      Juego.ui.crearCanvasCarta(base, 0.92, { statsOverride: stats })
    );
    panel.appendChild(previewWrap);

    if (stats.elementos && stats.elementos.length > 0 && Juego.datos.ELEMENTOS_POR_ID) {
      const elsRow = document.createElement('div');
      elsRow.className = 'escudo-reqs';
      for (const elId of stats.elementos) {
        const elInfo = Juego.datos.ELEMENTOS_POR_ID[elId];
        const tag = document.createElement('span');
        tag.className = 'escudo-req-tag cumplido';
        if (elInfo && typeof elInfo.crearIconoSVG === 'function') {
          tag.appendChild(elInfo.crearIconoSVG(12));
        }
        const sp = document.createElement('span');
        sp.textContent = ' ' + (elInfo ? elInfo.nombre : elId);
        tag.appendChild(sp);
        elsRow.appendChild(tag);
      }
      panel.appendChild(elsRow);
    }

    const desc = document.createElement('div');
    desc.className = 'tarjeta-descripcion';
    desc.textContent = base.descripcion || '';

    if (desc.textContent) panel.appendChild(desc);

    if (base.fuente) {
      const fnt = document.createElement('div');
      fnt.className = 'tarjeta-meta';
      fnt.textContent = 'Fuente: ' + base.fuente;
      panel.appendChild(fnt);
    }
    if (base.nota) {
      const nota = document.createElement('div');
      nota.className = 'tarjeta-meta';
      nota.textContent = 'Nota: ' + base.nota;
      panel.appendChild(nota);
    }

    const ayuda = document.createElement('div');
    ayuda.className = 'duelo-atributos-ayuda';
    ayuda.textContent =
      'Teclado: ←/→ mover foco · 1-3 o Espacio elegir · Enter confirmar · R recargar · L registro · Esc salir';
    panel.appendChild(ayuda);
  }


  function obtenerIdsCartasCompletanEscudo(mazo, seleccionadas, escudos) {
    const iluminadas = new Set();
    const selSet = new Set(seleccionadas || []);
    const elemCounterActivos = new Set();
    for (const esc of escudos || []) {
      if (!esc.activo) continue;
      for (const el of esc.elementosCounter || []) elemCounterActivos.add(el);
    }
    if (elemCounterActivos.size === 0) return iluminadas;

    for (const carta of mazo || []) {
      if (selSet.has(carta.id)) continue;
      const els =
        carta.elementos && carta.elementos.length > 0
          ? carta.elementos
          : Juego.datos && typeof Juego.datos.obtenerElementosCarta === 'function'
            ? Juego.datos.obtenerElementosCarta(carta)
            : [];
      if (els.some((e) => elemCounterActivos.has(e))) {
        iluminadas.add(carta.id);
      }
    }
    return iluminadas;
  }

  function resaltarCartasPorRasgo(elementosRasgo, activar) {
    const tarjetas = document.querySelectorAll('.carta-duelo[data-elementos]');
    const buscados = new Set(elementosRasgo || []);
    tarjetas.forEach((elDom) => {
      if (!activar || buscados.size === 0) {
        elDom.classList.remove('carta-rasgo-hover');
        return;
      }
      const propios = (elDom.dataset.elementos || '').split(',').filter(Boolean);
      elDom.classList.toggle(
        'carta-rasgo-hover',
        propios.some((e) => buscados.has(e))
      );
    });
  }

  function crearTarjetaCartaDuelo(carta, opciones = {}) {
    const stats = Juego.duelo.calcularStatsCarta(carta);
    const tarjeta = document.createElement('div');
    tarjeta.className = 'carta-duelo rareza-borde-' + carta.rareza;
    tarjeta.dataset.elementos = (stats.elementos || []).join(',');
    if (opciones.interactiva) tarjeta.classList.add('interactiva');
    if (opciones.seleccionada) tarjeta.classList.add('seleccionada');
    if (opciones.pendiente) tarjeta.classList.add('pendiente');
    if (opciones.enfocada) tarjeta.classList.add('enfocada');
    if (opciones.atacando) tarjeta.classList.add('carta-embestida');
    if (opciones.impacto) tarjeta.classList.add('carta-impacto');
    if (opciones.iluminada) tarjeta.classList.add('carta-requisito-iluminada');

    const inspeccionar = () => {
      Juego.duelo.UI.cartaInspeccionId = carta.id;
      actualizarDetalleCartaDuelo(carta);
      if (Juego.duelo.estadoDuelo && Juego.duelo.estadoDuelo.modo === 'jefe') {
        resaltarCartasPorRasgo(stats.elementos || [], true);
      }
    };
    tarjeta.addEventListener('mouseenter', inspeccionar);
    tarjeta.addEventListener('mouseleave', () => {
      resaltarCartasPorRasgo([], false);
    });

    const canvasWrap = document.createElement('div');
    canvasWrap.className = 'tarjeta-carta-canvas-wrap';
    canvasWrap.appendChild(
      Juego.ui.crearCanvasCarta(carta, 0.84, { statsOverride: stats })
    );
    tarjeta.appendChild(canvasWrap);

    if (opciones.interactiva) {
      const btnJugar = document.createElement('button');
      btnJugar.type = 'button';
      btnJugar.className =
        opciones.seleccionada || opciones.pendiente ? 'btn-secundario' : 'btn-primario';
      if (opciones.modoSeleccion) {
        btnJugar.textContent = opciones.seleccionada
          ? 'Quitar (' + (opciones.indice + 1) + ')'
          : 'Elegir (' + (opciones.indice + 1) + ')';
        btnJugar.disabled = Boolean(opciones.deshabilitada);
        btnJugar.addEventListener('click', () => {
          Juego.duelo.UI.indiceFoco = opciones.indice || 0;
          Juego.duelo.alternarSeleccionCartaJefe(carta.id);
        });
      } else {
        btnJugar.textContent = opciones.pendiente
          ? 'Seleccionada (' + (opciones.indice + 1) + ')'
          : 'Elegir (' + (opciones.indice + 1) + ')';
        btnJugar.disabled = Boolean(opciones.deshabilitada);
        btnJugar.addEventListener('click', () => {
          Juego.duelo.UI.indiceFoco = opciones.indice || 0;
          Juego.duelo.seleccionarCartaConfirmacionDuelo(carta.id);
        });
      }
      btnJugar.addEventListener('focus', inspeccionar);
      tarjeta.appendChild(btnJugar);
    }

    return tarjeta;
  }

  function crearBarraVidaDuelo(vida, vidaMax, prevPct, esEnemigo) {
    const marco = document.createElement('div');
    marco.className = 'barra-vida-marco';

    const porcentaje =
      vidaMax > 0 ? Math.max(0, Math.min(100, (vida / vidaMax) * 100)) : 0;

    const retraso = document.createElement('div');
    retraso.className = 'barra-vida-retraso';
    retraso.style.width = Math.max(porcentaje, prevPct) + '%';

    const relleno = document.createElement('div');
    relleno.className = 'barra-vida-relleno' + (esEnemigo ? ' enemigo' : '');
    relleno.style.width = porcentaje + '%';

    const texto = document.createElement('div');
    texto.className = 'barra-vida-texto';
    texto.textContent = vida + ' / ' + vidaMax + ' HP';

    marco.appendChild(retraso);
    marco.appendChild(relleno);
    marco.appendChild(texto);

    requestAnimationFrame(() => {
      retraso.style.width = porcentaje + '%';
    });

    return marco;
  }

  function crearCapaFlotantes(lista) {
    if (!Array.isArray(lista) || lista.length === 0) return null;
    const cont = document.createElement('div');
    cont.className = 'duelo-flotantes';
    for (const fl of lista) {
      const span = document.createElement('span');
      span.className = 'numero-flotante ' + (fl.clase || 'dano');
      span.textContent = fl.texto;
      cont.appendChild(span);
    }
    return cont;
  }

  function crearPanelHabilidadesActivas(participante) {
    const panel = document.createElement('div');
    panel.className = 'duelo-habilidades-panel';

    const titulo = document.createElement('div');
    titulo.className = 'duelo-habilidades-titulo';
    titulo.textContent = 'Habilidades activas';
    panel.appendChild(titulo);

    const activas = Array.isArray(participante.habilidadesActivas)
      ? participante.habilidadesActivas
      : [];
    if (activas.length === 0) {
      const vacio = document.createElement('div');
      vacio.className = 'tarjeta-meta';
      vacio.textContent = 'Sin habilidades activas equipadas.';
      panel.appendChild(vacio);
      return panel;
    }

    for (const hab of activas) {
      const cd =
        (participante.enfriamientos && participante.enfriamientos[hab.id]) || 0;
      const costo = hab.costoEnergia || 0;
      const deshabilitada =
        Juego.duelo.estadoDuelo.terminado ||
        Juego.duelo.UI.animando ||
        cd > 0 ||
        participante.energia < costo;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn-habilidad-activa';
      if (Juego.duelo.UI.habilidadPendienteId === hab.id) {
        btn.classList.add('pendiente');
      }
      btn.disabled = deshabilitada;
      btn.title = hab.descripcion;

      const cab = document.createElement('div');
      cab.className = 'btn-hab-cabecera';
      const izq = document.createElement('span');
      izq.className = 'stat-chip';
      izq.appendChild(Juego.duelo.crearIconoEfecto(hab.efecto));
      const nom = document.createElement('span');
      nom.textContent = hab.nombre;
      izq.appendChild(nom);

      const estadoTag = document.createElement('span');
      estadoTag.textContent = cd > 0 ? 'CD ' + cd + 't' : 'E:' + costo;

      cab.appendChild(izq);
      cab.appendChild(estadoTag);

      const meta = document.createElement('div');
      meta.className = 'btn-hab-meta';
      const infoEf = Juego.duelo.obtenerInfoEfecto(hab.efecto);
      const signo = hab.efecto === 'debilitar' ? '-' : '+';
      meta.textContent =
        infoEf.sigla +
        ' ' +
        signo +
        hab.valor +
        ' (' +
        hab.duracion +
        't) · ' +
        (hab.objetivo === 'rival' ? 'Rival' : 'Propio');

      btn.appendChild(cab);
      btn.appendChild(meta);
      btn.addEventListener('click', () => {
        Juego.duelo.seleccionarHabilidadConfirmacionDuelo(hab.id);
      });
      panel.appendChild(btn);
    }

    return panel;
  }


  Object.assign(Juego.duelo, {
    actualizarDetalleCartaDuelo: actualizarDetalleCartaDuelo,
    obtenerIdsCartasCompletanEscudo: obtenerIdsCartasCompletanEscudo,
    resaltarCartasPorRasgo: resaltarCartasPorRasgo,
    crearTarjetaCartaDuelo: crearTarjetaCartaDuelo,
    crearBarraVidaDuelo: crearBarraVidaDuelo,
    crearCapaFlotantes: crearCapaFlotantes,
    crearPanelHabilidadesActivas: crearPanelHabilidadesActivas
  });
})();

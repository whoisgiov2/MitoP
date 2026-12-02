// === REGISTRO DE TODAS LAS SECCIONES DE INTERFAZ Y PARIDAD FUNCIONAL ===
(function () {
  'use strict';
  const Juego = window.Juego;

  let mochilaSubTab = 'cartas';
  let tiendaMercaderIdx = 0;

  function agregarConIcono(el, nombreIcono, texto, tam) {
    if (Juego.ui && Juego.ui.iconos && typeof Juego.ui.iconos.obtener === 'function') {
      const svg = Juego.ui.iconos.obtener(nombreIcono, { tamano: tam || 14 });
      if (svg && typeof svg === 'object') el.appendChild(svg);
    }
    if (texto) {
      const sp = document.createElement('span');
      sp.textContent = texto;
      el.appendChild(sp);
    }
  }

  function registrarTodasLasSecciones() {
    if (!Juego.ui || !Juego.ui.secciones) return;
    const reg = Juego.ui.secciones.registrar;

    // 1. Mochila: cartas, reliquias y objetos en pestañas separadas
    reg({
      id: 'mochila',
      titulo: 'Mochila',
      icono: 'mochila',
      atajo: 'I',
      insignia: () => Boolean(Juego.estado && Juego.estado.novedadesSecciones && Juego.estado.novedadesSecciones.mochila),
      abrir: function (contenedor) {
        if (Juego.ui.mostrarAyudaContextual) {
          Juego.ui.mostrarAyudaContextual('mochila', 'Mochila: revisa tus cartas, reliquias equipables y mejoras de exploración.');
        }
        const subBar = document.createElement('div');
        subBar.className = 'seccion-subtabs';
        const subs = [
          ['cartas', 'Cartas'],
          ['reliquias', 'Reliquias'],
          ['objetos', 'Objetos y Mejoras']
        ];
        const cuerpo = document.createElement('div');
        cuerpo.id = 'mochila-subcuerpo';
        cuerpo.className = 'seccion-subcuerpo';

        const pintarSub = () => {
          cuerpo.dataset.sub = mochilaSubTab;
          subBar.replaceChildren();
          for (const [clv, lbl] of subs) {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = 'btn-secundario' + (mochilaSubTab === clv ? ' activa-filtro' : '');
            b.textContent = lbl;
            b.addEventListener('click', () => {
              mochilaSubTab = clv;
              pintarSub();
            });
            subBar.appendChild(b);
          }

          cuerpo.replaceChildren();
          if (mochilaSubTab === 'cartas') {
            const lista = document.createElement('div');
            lista.className = 'seccion-bloque-scroll marco-pixel';
            cuerpo.appendChild(lista);
            if (typeof Juego.ui.renderizarInventarioEn === 'function') {
              Juego.ui.renderizarInventarioEn(lista);
            } else {
              Juego.ui.actualizarInventarioUI();
            }
          } else if (mochilaSubTab === 'reliquias') {
            if (typeof Juego.ui.renderizarPanelReliquias === 'function') {
              Juego.ui.renderizarPanelReliquias(cuerpo);
            }
          } else {
            renderizarObjetosYMejoras(cuerpo);
          }
        };

        contenedor.appendChild(subBar);
        contenedor.appendChild(cuerpo);
        pintarSub();
      },
      cerrar: function () {}
    });

    // 2. Personaje (adaptador que monta el vestuario actual; Prompt F lo reemplazará)
    reg({
      id: 'personaje',
      titulo: 'Personaje',
      icono: 'personaje',
      atajo: 'P',
      insignia: () => Boolean(Juego.estado && Juego.estado.novedadesSecciones && Juego.estado.novedadesSecciones.personaje),
      abrir: function (contenedor) {
        const vistaVest = document.getElementById('vista-vestuario');
        if (!vistaVest) return;
        vistaVest.classList.remove('oculto');
        contenedor.appendChild(vistaVest);
        Juego.estado.pestanaActiva = 'vestuario';
        if (typeof Juego.ui.actualizarVestuarioUI === 'function') {
          Juego.ui.actualizarVestuarioUI();
        }
        if (typeof Juego.ui.renderizarPreviewVestuario === 'function') {
          Juego.ui.renderizarPreviewVestuario();
        }
      },
      cerrar: function () {
        const vistaVest = document.getElementById('vista-vestuario');
        const pool = document.getElementById('vistas-legacy-pool');
        if (vistaVest && pool) {
          vistaVest.classList.add('oculto');
          pool.appendChild(vistaVest);
        }
      }
    });

    // 3. Mazo
    reg({
      id: 'mazo',
      titulo: 'Mazo',
      icono: 'mazo',
      atajo: 'K',
      insignia: () => {
        const tam = Juego.config.DUELO_CONFIG.TAMANO_MAZO;
        return Juego.estado && Juego.estado.cartasObtenidas.length >= tam && Juego.estado.mazo.length < tam;
      },
      abrir: function (contenedor) {
        if (Juego.ui.mostrarAyudaContextual) {
          Juego.ui.mostrarAyudaContextual('mazo', 'Mazo: arma tu trío de 3 cartas para los duelos y jefes.');
        }
        const caja = document.createElement('div');
        caja.className = 'seccion-bloque-scroll';
        contenedor.appendChild(caja);
        if (typeof Juego.ui.renderizarArmadoMazoEn === 'function') {
          Juego.ui.renderizarArmadoMazoEn(caja);
        }
      },
      cerrar: function () {}
    });

    // 4. Colección
    reg({
      id: 'coleccion',
      titulo: 'Colección',
      icono: 'coleccion',
      atajo: 'C',
      insignia: () => Boolean(Juego.estado && Juego.estado.novedadesSecciones && Juego.estado.novedadesSecciones.coleccion),
      abrir: function (contenedor) {
        if (typeof Juego.ui.renderizarColeccionEn === 'function') {
          Juego.ui.renderizarColeccionEn(contenedor);
        }
      },
      cerrar: function () {}
    });

    // 5. Diario (pistas, bestiario, notas, sitios descubiertos e historial de diálogos)
    reg({
      id: 'diario',
      titulo: 'Diario',
      icono: 'diario',
      atajo: 'J',
      insignia: () => {
        const entradas = (Juego.estado && Juego.estado.diario) || [];
        const vistas = new Set((Juego.estado && Juego.estado.pistasVistas) || []);
        const usadas = new Set((Juego.estado && Juego.estado.entradasDiarioUsadas) || []);
        return entradas.some((e) => !vistas.has(e.id) && !usadas.has(e.id));
      },
      abrir: function (contenedor) {
        if (Juego.ui.mostrarAyudaContextual) {
          Juego.ui.mostrarAyudaContextual('diario', 'Diario: filtra pistas por mapa o puzzle, consulta tu historial de diálogos y anota tus deducciones.');
        }
        if (typeof Juego.ui.renderizarDiarioEn === 'function') {
          Juego.ui.renderizarDiarioEn(contenedor);
        }
      },
      cerrar: function () {}
    });

    // 6. Mundo (mapa del mundo y minimapa ampliado con zonas visitadas)
    reg({
      id: 'mundo',
      titulo: 'Mundo',
      icono: 'mundo',
      atajo: 'U',
      insignia: () => false,
      abrir: function (contenedor) {
        if (Juego.ui.mostrarAyudaContextual) {
          Juego.ui.mostrarAyudaContextual('mundo', 'Mundo: consulta cartas restantes por zona, secretos descubiertos y el mapa ampliado.');
        }
        renderizarSeccionMundo(contenedor);
      },
      cerrar: function () {}
    });

    // 7. Tienda (visible cuando se ha conocido al menos a un mercader)
    reg({
      id: 'tienda',
      titulo: 'Tienda',
      icono: 'tienda',
      atajo: 'T',
      visible: () => Boolean(Juego.estado && Array.isArray(Juego.estado.mercaderesConocidos) && Juego.estado.mercaderesConocidos.length > 0),
      insignia: () => Boolean(Juego.estado && Juego.estado.novedadesSecciones && Juego.estado.novedadesSecciones.tienda),
      abrir: function (contenedor) {
        renderizarSeccionTienda(contenedor);
      },
      cerrar: function () {}
    });

    // 8. Ajustes (semilla, nueva partida, reducir efectos, debug, atajos y reinicio)
    reg({
      id: 'ajustes',
      titulo: 'Ajustes',
      icono: 'ajustes',
      atajo: 'O',
      insignia: () => false,
      abrir: function (contenedor) {
        renderizarSeccionAjustes(contenedor);
      },
      cerrar: function () {}
    });

    if (typeof Juego.ui.registrarSeccionPersonaje === 'function') {
      Juego.ui.registrarSeccionPersonaje();
    }
    if (typeof Juego.ui.registrarSeccionMazo === 'function') {
      Juego.ui.registrarSeccionMazo();
    }
  }

  function renderizarObjetosYMejoras(contenedor) {
    const subTabs = document.createElement('div');
    subTabs.className = 'diario-filtros';
    const titItems = document.createElement('div');
    titItems.className = 'tarjeta-nombre';
    const desb = (Juego.estado && Juego.estado.itemsDesbloqueados) || [];
    titItems.textContent = 'Objetos y atuendos desbloqueados (' + desb.length + ')';
    contenedor.appendChild(titItems);

    const gridItems = document.createElement('div');
    gridItems.className = 'coleccion-grid';
    const cat = typeof Juego.mapa.obtenerCatalogoItems === 'function' ? Juego.mapa.obtenerCatalogoItems() : [];
    for (const it of cat) {
      if (!desb.includes(it.id)) continue;
      const chip = document.createElement('div');
      chip.className = 'reliquia-item';
      const nom = document.createElement('strong');
      nom.textContent = it.nombre;
      const meta = document.createElement('div');
      meta.className = 'tarjeta-meta';
      meta.textContent = (Juego.config.ETIQUETAS_CATEGORIA[it.categoria] || it.categoria) + (it.habilidad ? ' · ' + it.habilidad.nombre : '');
      chip.appendChild(nom);
      chip.appendChild(meta);
      gridItems.appendChild(chip);
    }
    contenedor.appendChild(gridItems);

    if (typeof Juego.ui.renderizarMejorasCartasPanel === 'function') {
      const hMej = document.createElement('div');
      hMej.className = 'tarjeta-nombre';
      hMej.style.marginTop = '12px';
      hMej.textContent = 'Mejoras de Cartas';
      contenedor.appendChild(hMej);
      const boxMC = document.createElement('div');
      Juego.ui.renderizarMejorasCartasPanel(boxMC);
      contenedor.appendChild(boxMC);
    }

    if (typeof Juego.ui.renderizarMejorasPersonajePanel === 'function') {
      const hMejP = document.createElement('div');
      hMejP.className = 'tarjeta-nombre';
      hMejP.style.marginTop = '12px';
      hMejP.textContent = 'Mejoras Permanentes del Viajero';
      contenedor.appendChild(hMejP);
      const boxMP = document.createElement('div');
      Juego.ui.renderizarMejorasPersonajePanel(boxMP);
      contenedor.appendChild(boxMP);
    }
  }

  function renderizarSeccionMundo(contenedor) {
    const mapa = Juego.mapa.obtenerMapaActual();
    const layout = document.createElement('div');
    layout.className = 'mundo-seccion-grid';

    const colMini = document.createElement('div');
    colMini.className = 'mundo-ampliado-caja marco-pixel';
    const titMini = document.createElement('div');
    titMini.className = 'tarjeta-nombre';
    titMini.textContent = mapa ? mapa.nombre + ' (Mapa ampliado)' : 'Mapa ampliado';
    colMini.appendChild(titMini);

    const canvasAmp = document.createElement('canvas');
    canvasAmp.width = 360;
    canvasAmp.height = 240;
    canvasAmp.className = 'mundo-minimapa-ampliado';
    colMini.appendChild(canvasAmp);
    if (mapa && typeof Juego.mapa.renderizarMinimapa === 'function') {
      Juego.mapa.renderizarMinimapa(mapa, canvasAmp);
    }

    const colDatos = document.createElement('div');
    colDatos.className = 'seccion-bloque-scroll';
    if (typeof Juego.ui.renderizarMapaEn === 'function') {
      Juego.ui.renderizarMapaEn(colDatos);
    }

    layout.appendChild(colMini);
    layout.appendChild(colDatos);
    contenedor.appendChild(layout);
  }

  function renderizarSeccionTienda(contenedor) {
    const conocidos = (Juego.estado && Juego.estado.mercaderesConocidos) || [];
    const npcsMerc = conocidos
      .map((id) => (Juego.datos.NPCS || []).find((n) => n.id === id))
      .filter(Boolean);

    if (npcsMerc.length === 0) {
      const p = document.createElement('p');
      p.className = 'inventario-vacio';
      p.textContent = 'Conversa primero con algún mercader en el mundo para acceder a su tienda.';
      contenedor.appendChild(p);
      return;
    }

    if (tiendaMercaderIdx >= npcsMerc.length) tiendaMercaderIdx = 0;

    if (npcsMerc.length > 1) {
      const selBar = document.createElement('div');
      selBar.className = 'diario-filtros';
      npcsMerc.forEach((m, idx) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'btn-secundario' + (idx === tiendaMercaderIdx ? ' activa-filtro' : '');
        b.textContent = m.nombre;
        b.addEventListener('click', () => {
          tiendaMercaderIdx = idx;
          contenedor.replaceChildren();
          renderizarSeccionTienda(contenedor);
        });
        selBar.appendChild(b);
      });
      contenedor.appendChild(selBar);
    }

    const npc = npcsMerc[tiendaMercaderIdx];
    const tiendaId = npc.inventarioId || 'tienda_encrucijada';
    const subBox = document.createElement('div');
    subBox.className = 'seccion-bloque-scroll marco-pixel';
    contenedor.appendChild(subBox);

    if (Juego.economia && typeof Juego.economia.asegurarEstadoEconomia === 'function') {
      Juego.economia.asegurarEstadoEconomia();
    }

    const header = document.createElement('div');
    header.className = 'ajuste-tarjeta ico-pixel-wrap';
    const spNpc = document.createElement('span');
    spNpc.textContent = npc.nombre + ' · ';
    header.appendChild(spNpc);
    agregarConIcono(header, 'monedas', String(Juego.economia ? Juego.economia.obtenerMonedas() : 0), 14);
    const spSep = document.createElement('span');
    spSep.textContent = ' · ';
    header.appendChild(spSep);
    agregarConIcono(header, 'esencia', String(Juego.economia ? Juego.economia.obtenerEsencia() : 0), 14);
    subBox.appendChild(header);

    const feedback = document.createElement('div');
    feedback.className = 'estratega-feedback';
    subBox.appendChild(feedback);

    const inv = Juego.economia ? Juego.economia.obtenerInventarioTienda(tiendaId) : [];
    for (const art of inv) {
      const fila = document.createElement('div');
      fila.className = 'tienda-fila';
      const info = document.createElement('div');
      const nom = document.createElement('strong');
      nom.textContent = art.nombre + (art.rareza ? ' [' + art.rareza + ']' : '');
      const d = document.createElement('div');
      d.className = 'tarjeta-meta';
      d.textContent = art.descripcion || '';
      info.appendChild(nom);
      info.appendChild(d);

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn-primario';
      if (art.yaPoseido) {
        btn.textContent = 'En colección';
        btn.disabled = true;
      } else {
        const cTxt = [];
        if (art.precioMonedas) cTxt.push(art.precioMonedas + ' mon');
        if (art.precioEsencia) cTxt.push(art.precioEsencia + ' es');
        btn.textContent = 'Comprar (' + (cTxt.join(' + ') || 'Gratis') + ')';
        const monOk = !art.precioMonedas || Juego.economia.obtenerMonedas() >= art.precioMonedas;
        const esOk = !art.precioEsencia || Juego.economia.obtenerEsencia() >= art.precioEsencia;
        btn.disabled = !monOk || !esOk;
        btn.addEventListener('click', () => {
          const r = Juego.economia.comprarEnTienda(tiendaId, art.id);
          contenedor.replaceChildren();
          renderizarSeccionTienda(contenedor);
          if (Juego.ui.mostrarMensajeNotificacion) {
            Juego.ui.mostrarMensajeNotificacion(r.ok ? 'Compra realizada' : 'Tienda', r.mensaje);
          }
        });
      }
      fila.appendChild(info);
      fila.appendChild(btn);
      subBox.appendChild(fila);
    }

    const dups = (Juego.estado && Juego.estado.duplicados) || {};
    const clavesD = Object.keys(dups).filter((k) => dups[k] > 0);
    if (clavesD.length > 0 && Juego.economia) {
      const hDup = document.createElement('div');
      hDup.className = 'tarjeta-nombre';
      hDup.style.marginTop = '10px';
      hDup.textContent = 'Vender duplicados';
      subBox.appendChild(hDup);
      for (const cId of clavesD) {
        const card = Juego.mapa.obtenerCartaPorId(cId);
        if (!card) continue;
        const fila = document.createElement('div');
        fila.className = 'tienda-fila';
        const span = document.createElement('span');
        span.textContent = card.nombre + ' x' + dups[cId];
        const btnV = document.createElement('button');
        btnV.type = 'button';
        btnV.className = 'btn-secundario';
        btnV.textContent = 'Vender 1';
        btnV.addEventListener('click', () => {
          Juego.economia.venderDuplicado(cId);
          contenedor.replaceChildren();
          renderizarSeccionTienda(contenedor);
        });
        fila.appendChild(span);
        fila.appendChild(btnV);
        subBox.appendChild(fila);
      }
    }
  }

  function renderizarSeccionAjustes(contenedor) {
    const grid = document.createElement('div');
    grid.className = 'ajustes-grid';

    // Bloque 1: Semilla (componente "semilla" montado en Ajustes)
    const boxSem = document.createElement('div');
    const titSem = document.createElement('div');
    titSem.className = 'tarjeta-nombre';
    titSem.textContent = 'Semilla de la partida';
    const slotSem = document.createElement('div');
    boxSem.appendChild(titSem);
    boxSem.appendChild(slotSem);
    Juego.ui.componentes.montar('semilla', slotSem, { modo: 'completo' });
    grid.appendChild(boxSem);

    // Bloque 2: Nueva partida (monta también componente "semilla")
    const boxNP = document.createElement('div');
    const titNP = document.createElement('div');
    titNP.className = 'tarjeta-nombre';
    titNP.textContent = 'Nueva partida con semilla';
    const slotNP = document.createElement('div');
    boxNP.appendChild(titNP);
    boxNP.appendChild(slotNP);
    Juego.ui.componentes.montar('semilla', slotNP, { modo: 'nueva_partida' });
    grid.appendChild(boxNP);

    // Bloque 3: Preferencias visuales, accesibilidad y depuración
    const boxOpt = document.createElement('div');
    boxOpt.className = 'ajuste-tarjeta marco-pixel';
    const titOpt = document.createElement('div');
    titOpt.className = 'tarjeta-nombre';
    titOpt.textContent = 'Opciones y accesibilidad';
    boxOpt.appendChild(titOpt);

    const filaBtns = document.createElement('div');
    filaBtns.className = 'diario-filtros';
    filaBtns.style.marginTop = '8px';

    const btnRed = document.createElement('button');
    btnRed.type = 'button';
    btnRed.className = 'btn-secundario';
    const pintarBtnRed = () => {
      btnRed.replaceChildren();
      agregarConIcono(btnRed, 'efecto', Juego.nucleo.estaEfectosReducidos() ? 'Efectos: Reducidos' : 'Efectos: Activos', 14);
    };
    pintarBtnRed();
    btnRed.addEventListener('click', () => {
      Juego.nucleo.alternarReducirEfectos();
      pintarBtnRed();
    });

    const btnMini = document.createElement('button');
    btnMini.type = 'button';
    btnMini.className = 'btn-secundario';
    const pintarBtnMini = () => {
      btnMini.replaceChildren();
      agregarConIcono(
        btnMini,
        'minimapa',
        Juego.ui.esMinimapaVisible && Juego.ui.esMinimapaVisible() ? 'Minimapa HUD: Visible' : 'Minimapa HUD: Oculto',
        14
      );
    };
    pintarBtnMini();
    btnMini.addEventListener('click', () => {
      if (Juego.ui.alternarMinimapaHUD) Juego.ui.alternarMinimapaHUD();
      pintarBtnMini();
    });

    const btnDbg = document.createElement('button');
    btnDbg.type = 'button';
    btnDbg.className = 'btn-secundario';
    agregarConIcono(btnDbg, 'depuracion', 'Depuración render [F3]', 14);
    btnDbg.addEventListener('click', () => {
      if (Juego.mapa && typeof Juego.mapa.alternarDebugRender === 'function') {
        Juego.mapa.alternarDebugRender();
      }
    });

    const btnAyuda = document.createElement('button');
    btnAyuda.type = 'button';
    btnAyuda.className = 'btn-secundario';
    agregarConIcono(btnAyuda, 'pista', 'Reactivar avisos de ayuda', 14);
    btnAyuda.addEventListener('click', () => {
      if (!Juego.estado.preferenciasUI) Juego.estado.preferenciasUI = {};
      Juego.estado.preferenciasUI.ayudasDescartadas = [];
      Juego.estado.preferenciasUI.noMostrarAyudas = false;
      Juego.nucleo.guardarProgreso();
      if (Juego.ui.mostrarMensajeNotificacion) {
        Juego.ui.mostrarMensajeNotificacion('Ajustes', 'Ayudas contextuales reactivadas.');
      }
    });

    const btnDueloP = document.createElement('button');
    btnDueloP.type = 'button';
    btnDueloP.className = 'btn-secundario';
    agregarConIcono(btnDueloP, 'espadas', 'Duelo de prueba', 14);
    btnDueloP.addEventListener('click', () => {
      Juego.ui.secciones.cerrar();
      Juego.duelo.iniciarDuelo(Juego.datos.ENEMIGO_PRUEBA);
    });

    const btnRein = document.createElement('button');
    btnRein.type = 'button';
    btnRein.id = 'btn-reiniciar';
    agregarConIcono(btnRein, 'reiniciar', 'Reiniciar progreso', 14);
    btnRein.addEventListener('click', () => {
      Juego.ui.secciones.cerrar();
      Juego.nucleo.reiniciarProgreso();
    });

    filaBtns.appendChild(btnRed);
    filaBtns.appendChild(btnMini);
    filaBtns.appendChild(btnDbg);
    filaBtns.appendChild(btnAyuda);
    filaBtns.appendChild(btnDueloP);
    filaBtns.appendChild(btnRein);
    boxOpt.appendChild(filaBtns);

    // Control de atenuación de barra HUD
    const rowFade = document.createElement('div');
    rowFade.className = 'tarjeta-meta';
    rowFade.style.marginTop = '8px';
    const prefs = Juego.estado.preferenciasUI || {};
    rowFade.textContent =
      'Atenuación automática de barra HUD: ' + ((prefs.tiempoAtenuacionBarraMs || 4500) / 1000).toFixed(1) + 's · Atajos: ';
    boxOpt.appendChild(rowFade);

    const listaAtajos = document.createElement('div');
    listaAtajos.className = 'tarjeta-meta';
    listaAtajos.style.marginTop = '6px';
    listaAtajos.textContent =
      'Flechas / WASD: mover · E / Espacio: interactuar · M: minimapa · F3: depuración · Esc: menú / cerrar · I: Mochila · P: Personaje · K: Mazo · C: Colección · J: Diario · U: Mundo · O: Ajustes.';
    boxOpt.appendChild(listaAtajos);

    grid.appendChild(boxOpt);
    contenedor.appendChild(grid);
  }

  Juego.ui.registrarTodasLasSecciones = registrarTodasLasSecciones;
})();

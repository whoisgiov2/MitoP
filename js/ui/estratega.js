// === INTERFAZ Y LOGICA DE NPCS ESTRATEGAS (CONSEJOS DE 3 NIVELES) ===
(function () {
  'use strict';
  const Juego = window.Juego;

  function calcularTrioSugeridoParaJefe(jefe) {
    const obtenidas = (Juego.estado.cartasObtenidas || [])
      .map(Juego.mapa.obtenerCartaConNivel)
      .filter(Boolean);
    if (obtenidas.length === 0 || !jefe) {
      return { trio: [], cubiertos: [], faltantes: [], todosRasgos: [] };
    }

    const rasgos = jefe.rasgos || [];
    // Búsqueda de la combinación de hasta 3 cartas que cubra el máximo de rasgos del jefe
    let mejorTrio = [];
    let mejorCubiertos = [];

    const evaluar = (combo) => {
      const els = new Set();
      combo.forEach((c) => {
        const list =
          typeof Juego.datos.obtenerElementosCarta === 'function'
            ? Juego.datos.obtenerElementosCarta(c)
            : c.elementos || [];
        list.forEach((e) => els.add(e));
      });
      const cub = rasgos.filter((r) => (r.elementosCounter || []).some((e) => els.has(e)));
      const score = cub.length * 100 + combo.reduce((s, c) => s + (c.ataque || 0) + (c.vida || 0), 0);
      return { cub, score };
    };

    let mejorScore = -1;
    const n = obtenidas.length;
    if (n <= 3) {
      const res = evaluar(obtenidas);
      mejorTrio = obtenidas;
      mejorCubiertos = res.cub;
    } else {
      for (let i = 0; i < n; i++) {
        for (let j = i + 1; j < n; j++) {
          for (let k = j + 1; k < n; k++) {
            const combo = [obtenidas[i], obtenidas[j], obtenidas[k]];
            const res = evaluar(combo);
            if (res.score > mejorScore) {
              mejorScore = res.score;
              mejorTrio = combo;
              mejorCubiertos = res.cub;
            }
          }
        }
      }
    }

    const cubIds = new Set(mejorCubiertos.map((r) => r.id));
    const faltantes = rasgos.filter((r) => !cubIds.has(r.id));
    return {
      trio: mejorTrio,
      cubiertos: mejorCubiertos,
      faltantes: faltantes,
      todosRasgos: rasgos
    };
  }

  function buscarUbicacionDescubiertaParaElemento(elementosBuscados) {
    const buscados = new Set(elementosBuscados || []);
    const visitadas = new Set(Juego.estado.zonasVisitadas || []);
    const obtenidas = new Set(Juego.estado.cartasObtenidas || []);

    for (const mapa of Juego.datos.MAPAS || []) {
      if (!visitadas.has(mapa.id)) continue;
      for (const obj of mapa.objetos || []) {
        if (obj.tipo !== 'carta' || obtenidas.has(obj.cartaId)) continue;
        const carta = Juego.mapa.obtenerCartaPorId(obj.cartaId);
        if (!carta) continue;
        const els =
          typeof Juego.datos.obtenerElementosCarta === 'function'
            ? Juego.datos.obtenerElementosCarta(carta)
            : carta.elementos || [];
        if (els.some((e) => buscados.has(e))) {
          return {
            mapa: mapa.id,
            mapaNombre: mapa.nombre,
            x: obj.x,
            y: obj.y,
            carta: carta
          };
        }
      }
    }
    return null;
  }

  function abrirModalEstratega(npc) {
    const modal = document.getElementById('modal-dialogo');
    if (!modal || !npc) return false;

    const jefesIds = Array.isArray(npc.jefesQueAconseja) ? npc.jefesQueAconseja : [];
    const todosJefes = Juego.datos.JEFES || [];
    const jefesLocales = todosJefes.filter((j) => jefesIds.includes(j.id));
    const jefesLejanos = todosJefes.filter(
      (j) => !jefesIds.includes(j.id) && npc.cultura && j.cultura !== npc.cultura
    );
    let jefeSelId = jefesLocales[0] ? jefesLocales[0].id : null;
    let resultadoMsg = '';
    let ultimoSugerido = null;

    const render = () => {
      modal.classList.remove('oculto');
      modal.replaceChildren();

      const caja = document.createElement('div');
      caja.className = 'modal-exploracion-caja dialogo-caja';
      caja.addEventListener('click', (e) => e.stopPropagation());

      const cab = document.createElement('div');
      cab.className = 'dialogo-cabecera';
      const idWrap = document.createElement('div');
      idWrap.className = 'dialogo-identidad';
      const nom = document.createElement('strong');
      nom.textContent = npc.nombre;
      const rol = document.createElement('span');
      rol.className = 'etiqueta-rareza';
      rol.textContent = 'Estratega · ' + (npc.cultura || 'General');
      idWrap.appendChild(nom);
      idWrap.appendChild(rol);
      cab.appendChild(idWrap);
      caja.appendChild(cab);

      // Misión pequeña del estratega si aplica
      const mision = (Juego.datos.MISIONES_NPC || []).find((m) => m.npcId === npc.id);
      if (mision && Juego.economia) {
        const comp = (Juego.estado.misionesCompletadas || []).includes(mision.id);
        if (!comp && Juego.mapa.evaluarCondicionGenerica(mision.condicion, { npcId: npc.id })) {
          Juego.estado.misionesCompletadas.push(mision.id);
          const msgM = Juego.economia.cobrarTesoro(mision.recompensa, 'mision_' + mision.id);
          resultadoMsg =
            '¡Encargo completado (' +
            mision.titulo +
            ')! ' +
            (msgM && msgM.mensaje ? msgM.mensaje : '');
          Juego.nucleo.guardarProgreso();
        }
      }

      if (jefesLocales.length > 0) {
        const selRow = document.createElement('div');
        selRow.className = 'diario-filtros';
        for (const j of jefesLocales) {
          const b = document.createElement('button');
          b.type = 'button';
          b.className = 'btn-secundario' + (j.id === jefeSelId ? ' activa-filtro' : '');
          b.textContent = j.nombre;
          b.addEventListener('click', () => {
            jefeSelId = j.id;
            resultadoMsg = '';
            ultimoSugerido = null;
            render();
          });
          selRow.appendChild(b);
        }
        caja.appendChild(selRow);

        const jefe = jefesLocales.find((j) => j.id === jefeSelId) || jefesLocales[0];
        const infoCon = (Juego.datos.CONSEJOS_JEFES && Juego.datos.CONSEJOS_JEFES[jefe.id]) || {};
        const progJ = (Juego.estado.progresoJefes && Juego.estado.progresoJefes[jefe.id]) || {};
        const yaDerrotado = Boolean(progJ.derrotado);
        const costoNv3 = yaDerrotado ? 0 : (Juego.balance.ECONOMIA && Juego.balance.ECONOMIA.COSTO_CONSEJO_NIVEL_3) || 20;

        const bloqueConsejos = document.createElement('div');
        bloqueConsejos.className = 'jefe-escudos-lista';

        const diarioArr = Array.isArray(Juego.estado.diario) ? Juego.estado.diario : [];
        let nivelDisponible = 1;
        if (diarioArr.some((e) => e && e.id === 'consejo_nv1_' + jefe.id)) {
          nivelDisponible = 2;
        }
        if (diarioArr.some((e) => e && e.id === 'consejo_nv2_' + jefe.id)) {
          nivelDisponible = 3;
        }

        const estadoPaso = document.createElement('div');
        estadoPaso.className = 'tarjeta-meta';
        estadoPaso.textContent = 'Asesoría progresiva · Nivel ' + nivelDisponible + ' de 3 disponible';
        bloqueConsejos.appendChild(estadoPaso);

        // Nivel 1: pista narrativa (gratis)
        const btnNv1 = document.createElement('button');
        btnNv1.type = 'button';
        btnNv1.className = 'btn-secundario dialogo-opc-btn';
        btnNv1.textContent = 'Nivel 1 (Gratis): Pistas narrativas de los rasgos de ' + jefe.nombre;
        btnNv1.addEventListener('click', () => {
          const lineas = [];
          for (const r of jefe.rasgos || []) {
            if (typeof Juego.nucleo.revelarRasgoBestiario === 'function') {
              Juego.nucleo.revelarRasgoBestiario(jefe.id, r.id, 'pista');
            }
            const cTxt = infoCon.nivelesPorRasgo && infoCon.nivelesPorRasgo[r.id];
            lineas.push(r.nombre + ': ' + (cTxt ? cTxt.nivel1 : r.pista));
          }
          Juego.mapa.registrarEntradaDiario({
            id: 'consejo_nv1_' + jefe.id,
            tipo: 'pista',
            mapa: npc.mapa || Juego.estado.mapaActual,
            titulo: 'Consejo Nv.1: ' + jefe.nombre,
            texto: lineas.join(' | ')
          });
          Juego.nucleo.guardarProgreso();
          resultadoMsg = lineas.join('\n');
          render();
        });
        bloqueConsejos.appendChild(btnNv1);

        // Nivel 2: elementos counter (se revela tras Nivel 1)
        if (nivelDisponible >= 2) {
          const btnNv2 = document.createElement('button');
          btnNv2.type = 'button';
          btnNv2.className = 'btn-secundario dialogo-opc-btn';
          btnNv2.textContent = 'Nivel 2 (Gratis): Elementos que contrarrestan a ' + jefe.nombre;
          btnNv2.addEventListener('click', () => {
            const lineas = [];
            for (const r of jefe.rasgos || []) {
              if (typeof Juego.nucleo.revelarRasgoBestiario === 'function') {
                Juego.nucleo.revelarRasgoBestiario(jefe.id, r.id, 'elemento');
              }
              const cTxt = infoCon.nivelesPorRasgo && infoCon.nivelesPorRasgo[r.id];
              const noms = (r.elementosCounter || []).map((id) =>
                Juego.datos.ELEMENTOS_POR_ID && Juego.datos.ELEMENTOS_POR_ID[id]
                  ? Juego.datos.ELEMENTOS_POR_ID[id].nombre
                  : id
              );
              lineas.push(r.nombre + ' -> ' + (cTxt ? cTxt.nivel2 : noms.join(' o ')));
            }
            Juego.mapa.registrarEntradaDiario({
              id: 'consejo_nv2_' + jefe.id,
              tipo: 'pista',
              mapa: npc.mapa || Juego.estado.mapaActual,
              titulo: 'Counters elementales: ' + jefe.nombre,
              texto: lineas.join(' | ')
            });
            Juego.nucleo.guardarProgreso();
            resultadoMsg = lineas.join('\n');
            render();
          });
          bloqueConsejos.appendChild(btnNv2);
        }

        // Nivel 3: trío concreto (se revela tras Nivel 2)
        if (nivelDisponible >= 3) {
          const btnNv3 = document.createElement('button');
          btnNv3.type = 'button';
          btnNv3.className = 'btn-primario dialogo-opc-btn';
          btnNv3.textContent =
            'Nivel 3 (' + (costoNv3 > 0 ? costoNv3 + ' monedas' : 'Gratis') + '): Recomendar trío y rutas descubiertas';
          btnNv3.addEventListener('click', () => {
            if (costoNv3 > 0 && Juego.economia && !Juego.economia.gastarMonedas(costoNv3)) {
              resultadoMsg = 'No tienes suficientes monedas (' + costoNv3 + ' requeridas).';
              render();
              return;
            }
            const sug = calcularTrioSugeridoParaJefe(jefe);
            ultimoSugerido = sug;
            const partes = [];
            if (sug.trio.length > 0) {
              partes.push(
                'Trío sugerido (' +
                  sug.cubiertos.length +
                  '/' +
                  sug.todosRasgos.length +
                  ' rasgos): ' +
                  sug.trio.map((c) => c.nombre).join(', ') +
                  '.'
              );
            } else {
              partes.push('Aún no tienes cartas en tu inventario.');
            }
            for (const fal of sug.faltantes) {
              const bus = buscarUbicacionDescubiertaParaElemento(fal.elementosCounter);
              if (bus) {
                partes.push(
                  'Falta counter para "' +
                    fal.nombre +
                    '": busca a ' +
                    bus.carta.nombre +
                    ' en ' +
                    bus.mapaNombre +
                    ' (' +
                    bus.x +
                    ', ' +
                    bus.y +
                    ').'
                );
                Juego.mapa.agregarMarcadorMinimapa({
                  id: 'mk_est_' + bus.carta.id,
                  mapa: bus.mapa,
                  x: bus.x,
                  y: bus.y,
                  etiqueta: bus.carta.nombre + ' (' + fal.nombre + ')',
                  color: '#facc15'
                });
                Juego.mapa.registrarEntradaDiario({
                  id: 'pista_est_' + bus.carta.id,
                  tipo: 'pista',
                  mapa: bus.mapa,
                  titulo: 'Ubicación recomendada: ' + bus.carta.nombre,
                  texto: 'Útil para contrarrestar "' + fal.nombre + '" de ' + jefe.nombre + ' en ' + bus.mapaNombre + '.'
                });
              } else {
                partes.push(
                  'Para "' +
                    fal.nombre +
                    '" aún no has descubierto un mapa con cartas pendientes de ese elemento.'
                );
              }
            }
            Juego.nucleo.guardarProgreso();
            Juego.mapa.renderizar();
            resultadoMsg = partes.join('\n');
            render();
          });
          bloqueConsejos.appendChild(btnNv3);
        }
        caja.appendChild(bloqueConsejos);
      }

      if (jefesLejanos.length > 0) {
        const lej = document.createElement('div');
        lej.className = 'tarjeta-meta';
        const hints = jefesLejanos.map((jl) => {
          const inf = Juego.datos.CONSEJOS_JEFES && Juego.datos.CONSEJOS_JEFES[jl.id];
          return jl.nombre + ': ' + ((inf && inf.pistaLejana) || 'Habita tierras lejanas.');
        });
        lej.textContent = 'Rumores de tierras lejanas — ' + hints.join(' · ');
        caja.appendChild(lej);
      }

      if (resultadoMsg) {
        const resBox = document.createElement('p');
        resBox.className = 'dialogo-texto';
        resBox.style.whiteSpace = 'pre-line';
        resBox.textContent = resultadoMsg;
        caja.appendChild(resBox);
      }

      const pie = document.createElement('div');
      pie.className = 'dialogo-pie';

      if (ultimoSugerido && ultimoSugerido.trio.length > 0) {
        const btnArmar = document.createElement('button');
        btnArmar.type = 'button';
        btnArmar.className = 'btn-primario';
        btnArmar.textContent = 'Armar trío sugerido';
        btnArmar.addEventListener('click', () => {
          Juego.estado.mazo = ultimoSugerido.trio.slice(0, Juego.config.DUELO_CONFIG.TAMANO_MAZO).map((c) => c.id);
          Juego.nucleo.guardarProgreso();
          if (typeof Juego.ui.actualizarInventarioUI === 'function') Juego.ui.actualizarInventarioUI();
          Juego.ui.mostrarMensajeNotificacion('Trío armado', 'Puedes editarlo en Inventario > Armar mazo.');
        });
        pie.appendChild(btnArmar);
      }

      const btnCerrar = document.createElement('button');
      btnCerrar.type = 'button';
      btnCerrar.className = 'btn-secundario';
      btnCerrar.textContent = 'Cerrar (Esc)';
      btnCerrar.addEventListener('click', () => {
        Juego.mapa.cerrarDialogoNpc();
      });
      pie.appendChild(btnCerrar);
      caja.appendChild(pie);
      modal.appendChild(caja);
    };

    render();
    return true;
  }

  Object.assign(Juego.ui, {
    abrirModalEstratega: abrirModalEstratega,
    calcularTrioSugeridoParaJefe: calcularTrioSugeridoParaJefe
  });
})();

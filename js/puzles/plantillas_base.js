// === MIGRACION DE LAS CUATRO PLANTILLAS CLASICAS AL MARCO GENERATIVO ===
(function () {
  'use strict';
  const Juego = window.Juego;

  function registrarBase() {
    const reg = Juego.puzles.registrarPlantilla;
    const S = Juego.semilla;

    // 1. Secuencia clásica migrada
    reg({
      id: 'secuencia_clasica',
      nombre: 'Secuencia de Altares',
      dificultad: 1,
      prometeSolucionUnica: true,
      esMigrada: true,
      parametrosVariables: ['longitud', 'glifos', 'ordenObjetivo', 'marcosNarrativos'],
      generar: function (rng, contexto) {
        const piel = contexto.piel || Juego.puzles.obtenerPielCultural(contexto.cultura);
        const longitud = S.entero(rng, 3, 4);
        const glifos = S.barajar(rng, piel.glifosPreferidos).slice(0, longitud + 1);
        const objetivos = glifos.slice(0, longitud);
        const glifosInfo = S.barajar(rng, glifos).map((gId) => {
          const g = Juego.datos.GLIFOS_POR_ID[gId];
          return { id: gId, etiqueta: g.nombre, glifoId: gId };
        });
        const nombresSeq = objetivos.map((id) => Juego.datos.GLIFOS_POR_ID[id].nombre);
        const marcos = [
          'Activa los glifos de ' + piel.material + ' en el orden grabado en la entrada.',
          'Pulsa los sellos sobre el ' + piel.soporte + ' siguiendo su secuencia exacta.',
          'Reproduce el trazo ceremonial en el ' + piel.recipiente + ' sin omitir signos.'
        ];
        const instancia = {
          modo: 'secuencia',
          cultura: piel.cultura,
          colorAcento: piel.colorAcento,
          longitud: longitud,
          opciones: glifosInfo,
          objetivoIds: objetivos,
          reglaTexto: 'Orden exacto: ' + nombresSeq.join(' -> '),
          fragmentos: [
            {
              titulo: 'Trazo inicial (' + piel.cultura + ')',
              texto: 'El primer signo del mecanismo es "' + nombresSeq[0] + '".',
              dibujo: Juego.datos.serializarDibujoGlifos([objetivos[0]], 'Inicio', piel.colorAcento)
            },
            {
              titulo: 'Continuación de secuencia',
              texto: 'Tras el inicio siguen: ' + nombresSeq.slice(1).join(' -> ') + '.',
              dibujo: Juego.datos.serializarDibujoGlifos(objetivos.slice(1), 'Cierre', piel.colorAcento)
            }
          ]
        };
        return {
          instancia: instancia,
          solucion: objetivos.slice(),
          pistas: [
            'Observa el ' + piel.soporte + ': requiere ' + longitud + ' símbolos en orden.',
            instancia.reglaTexto,
            'El primer paso es ' + nombresSeq[0] + ' y el último es ' + nombresSeq[nombresSeq.length - 1] + '.'
          ],
          reglasUI: {
            modo: 'secuencia',
            titulo: 'Secuencia de ' + piel.cultura,
            instrucciones: S.elegir(rng, marcos)
          }
        };
      },
      resolver: function (instancia) {
        return instancia.objetivoIds.slice();
      },
      validar: function (instancia, entrada) {
        const seq = Array.isArray(entrada) ? entrada : [];
        let exactas = 0;
        for (let i = 0; i < instancia.objetivoIds.length; i++) {
          if (seq[i] === instancia.objetivoIds[i]) exactas++;
        }
        if (seq.length === instancia.objetivoIds.length && exactas === instancia.objetivoIds.length) {
          return { correcto: true, retroalimentacion: 'Secuencia completa en orden exacto.' };
        }
        return {
          correcto: false,
          retroalimentacion:
            exactas + ' de ' + instancia.objetivoIds.length + ' signos están en su lugar.'
        };
      },
      pistasSuficientes: function (instancia) {
        return Array.isArray(instancia.objetivoIds) && instancia.objetivoIds.length >= 3;
      }
    });

    // 2. Alineación clásica migrada
    reg({
      id: 'alineacion_clasica',
      nombre: 'Alineación Cardinal',
      dificultad: 2,
      prometeSolucionUnica: true,
      esMigrada: true,
      parametrosVariables: ['cantidadLosas', 'rumbos', 'orientacionesObjetivo', 'glifoPorLosa'],
      generar: function (rng, contexto) {
        const piel = contexto.piel || Juego.puzles.obtenerPielCultural(contexto.cultura);
        const rumbos = ['Norte', 'Sur', 'Este', 'Oeste'];
        const cantidad = S.entero(rng, 3, 4);
        const glifos = S.barajar(rng, piel.glifosPreferidos).slice(0, cantidad);
        const objetivo = [];
        const iniciales = [];
        for (let i = 0; i < cantidad; i++) {
          const rObj = S.elegir(rng, rumbos);
          objetivo.push(rObj);
          const otros = rumbos.filter((r) => r !== rObj);
          iniciales.push(S.elegir(rng, otros));
        }
        const losas = glifos.map((gId, i) => ({
          id: 'losa_' + i,
          glifoId: gId,
          etiqueta: Juego.datos.GLIFOS_POR_ID[gId].nombre,
          estados: rumbos.slice(),
          inicial: iniciales[i]
        }));
        const desc = losas.map((l, i) => l.etiqueta + ' -> ' + objetivo[i]);
        const mitad = Math.ceil(desc.length / 2);
        const instancia = {
          modo: 'alineacion',
          cultura: piel.cultura,
          colorAcento: piel.colorAcento,
          losas: losas,
          objetivo: objetivo,
          fragmentos: [
            {
              titulo: 'Rumbos I (' + piel.cultura + ')',
              texto: desc.slice(0, mitad).join(' · '),
              dibujo: Juego.datos.serializarDibujoGlifos(glifos.slice(0, mitad), 'Primera mitad', piel.colorAcento)
            },
            {
              titulo: 'Rumbos II (' + piel.cultura + ')',
              texto: desc.slice(mitad).join(' · '),
              dibujo: Juego.datos.serializarDibujoGlifos(glifos.slice(mitad), 'Segunda mitad', piel.colorAcento)
            }
          ]
        };
        return {
          instancia: instancia,
          solucion: objetivo.slice(),
          pistas: [
            'Las losas de ' + piel.material + ' deben mirar hacia el rumbo marcado.',
            'Correspondencia: ' + desc.join(', ') + '.',
            'Coloca la primera losa hacia ' + objetivo[0] + ' y la última hacia ' + objetivo[objetivo.length - 1] + '.'
          ],
          reglasUI: {
            modo: 'alineacion',
            titulo: 'Losas de ' + piel.cultura,
            instrucciones: 'Gira cada losa cardinal hasta que todas coincidan con la inscripción.'
          }
        };
      },
      resolver: function (instancia) {
        return instancia.objetivo.slice();
      },
      validar: function (instancia, entrada) {
        const arr = Array.isArray(entrada) ? entrada : [];
        let bien = 0;
        for (let i = 0; i < instancia.objetivo.length; i++) {
          if (arr[i] === instancia.objetivo[i]) bien++;
        }
        if (bien === instancia.objetivo.length) {
          return { correcto: true, retroalimentacion: 'Todas las losas están alineadas.' };
        }
        return {
          correcto: false,
          retroalimentacion: bien + ' de ' + instancia.objetivo.length + ' losas orientadas correctamente.'
        };
      },
      pistasSuficientes: function (instancia) {
        return Array.isArray(instancia.losas) && instancia.losas.length >= 3;
      }
    });

    // 3. Inscripción clásica migrada
    reg({
      id: 'inscripcion_clasica',
      nombre: 'Selección de Inscripción',
      dificultad: 1,
      prometeSolucionUnica: true,
      esMigrada: true,
      parametrosVariables: ['cantidadPares', 'objetivoCount', 'glifos', 'objetosCultura'],
      generar: function (rng, contexto) {
        const piel = contexto.piel || Juego.puzles.obtenerPielCultural(contexto.cultura);
        const total = S.entero(rng, 4, 5);
        const objCount = S.entero(rng, 1, 2);
        const glifos = S.barajar(rng, piel.glifosPreferidos).slice(0, total);
        const objetos = S.barajar(rng, piel.nombresObjetos).slice(0, total);
        const opciones = glifos.map((gId, i) => ({
          id: 'ins_' + i,
          glifoId: gId,
          etiqueta: Juego.datos.GLIFOS_POR_ID[gId].nombre + ' · ' + objetos[i]
        }));
        const elegidas = S.barajar(rng, opciones).slice(0, objCount).map((o) => o.id);
        const nombresEl = elegidas.map((id) => opciones.find((o) => o.id === id).etiqueta);
        const glifosEl = elegidas.map((id) => opciones.find((o) => o.id === id).glifoId);
        const instancia = {
          modo: 'inscripcion',
          cultura: piel.cultura,
          colorAcento: piel.colorAcento,
          opciones: opciones,
          objetivo: elegidas,
          fragmentos: [
            {
              titulo: 'Sello grabado (' + piel.cultura + ')',
              texto: 'El mecanismo responde al signo: ' + nombresEl[0] + '.',
              dibujo: Juego.datos.serializarDibujoGlifos([glifosEl[0]], 'Inscripción', piel.colorAcento)
            },
            {
              titulo: 'Nota de descarte',
              texto:
                elegidas.length > 1
                  ? 'También requiere: ' + nombresEl[1] + '.'
                  : 'Ninguna otra pieza de ' + piel.material + ' acompaña al sello.',
              dibujo: Juego.datos.serializarDibujoGlifos(
                [elegidas.length > 1 ? glifosEl[1] : glifos[total - 1]],
                elegidas.length > 1 ? 'Segundo sello' : 'Descarte',
                piel.colorAcento
              )
            }
          ]
        };
        return {
          instancia: instancia,
          solucion: elegidas.slice(),
          pistas: [
            'Examina las marcas en el ' + piel.soporte + '.',
            'Necesitas seleccionar ' + objCount + ' fragmento(s): ' + nombresEl.join(' + ') + '.',
            'Pulsa ' + nombresEl[0] + '.'
          ],
          reglasUI: {
            modo: 'inscripcion',
            titulo: 'Inscripción de ' + piel.cultura,
            instrucciones: 'Elige exactamente ' + objCount + ' sello(s) que correspondan al registro.'
          }
        };
      },
      resolver: function (instancia) {
        return instancia.objetivo.slice();
      },
      validar: function (instancia, entrada) {
        const arr = Array.isArray(entrada) ? entrada : [];
        const setObj = new Set(instancia.objetivo);
        let aciertos = 0;
        for (const id of arr) if (setObj.has(id)) aciertos++;
        if (arr.length === instancia.objetivo.length && aciertos === instancia.objetivo.length) {
          return { correcto: true, retroalimentacion: 'Inscripción aceptada.' };
        }
        return {
          correcto: false,
          retroalimentacion:
            aciertos + ' de ' + instancia.objetivo.length + ' fragmentos seleccionados coinciden.'
        };
      },
      pistasSuficientes: function (instancia) {
        return Array.isArray(instancia.objetivo) && instancia.objetivo.length >= 1;
      }
    });

    // 4. Ofrenda clásica migrada (SOLO muestra la carta sin consumirla)
    reg({
      id: 'ofrenda_clasica',
      nombre: 'Altar de Afinidad',
      dificultad: 1,
      prometeSolucionUnica: false,
      esMigrada: true,
      parametrosVariables: ['elementoRequerido', 'glifoAltar', 'objetoCeremonial', 'estiloAltar'],
      generar: function (rng, contexto) {
        const piel = contexto.piel || Juego.puzles.obtenerPielCultural(contexto.cultura);
        const elemLista = (Juego.datos.ELEMENTOS || []).map((e) => e.id);
        const elemId = S.elegir(rng, elemLista.length > 0 ? elemLista : ['fuego', 'agua', 'tierra', 'aire']);
        const elemInfo = (Juego.datos.ELEMENTOS_POR_ID && Juego.datos.ELEMENTOS_POR_ID[elemId]) || {
          id: elemId,
          nombre: elemId,
          color: piel.colorAcento
        };
        const glifoId = S.elegir(rng, piel.glifosPreferidos);
        const recipiente = S.elegir(rng, piel.nombresObjetos);
        const instancia = {
          modo: 'elementos_cartas',
          cultura: piel.cultura,
          colorAcento: piel.colorAcento,
          requisitos: [{ elemento: elemId, glifoId: glifoId, recipiente: recipiente }],
          fragmentos: [
            {
              titulo: 'Afinidad del altar (' + piel.cultura + ')',
              texto: 'Muestra ante el ' + piel.recipiente + ' una carta de elemento ' + elemInfo.nombre + ' (no se consume).',
              dibujo: Juego.datos.serializarDibujoGlifos([glifoId], elemInfo.nombre, elemInfo.color)
            },
            {
              titulo: 'Garantía del santuario',
              texto: 'Solo debes presentar una carta ya obtenida que posea ese elemento.',
              dibujo: Juego.datos.serializarDibujoGlifos([piel.glifosPreferidos[1]], 'Conservas tu carta', piel.colorAcento)
            }
          ]
        };
        return {
          instancia: instancia,
          solucion: [{ elemento: elemId }],
          pistas: [
            'El altar pide reconocer una fuerza elemental sin entregar tus cartas.',
            'Presenta ante el ' + recipiente + ' cualquier carta de elemento ' + elemInfo.nombre + '.',
            'Usa el selector para mostrar una carta de ' + elemInfo.nombre + ' que ya tengas.'
          ],
          reglasUI: {
            modo: 'elementos_cartas',
            titulo: 'Altar de ' + elemInfo.nombre,
            instrucciones: 'Muestra una carta de tu colección con el elemento pedido. Tus cartas NO se consumen.'
          }
        };
      },
      resolver: function (instancia) {
        return instancia.requisitos.map((r) => ({ elemento: r.elemento }));
      },
      validar: function (instancia, entrada) {
        const arr = Array.isArray(entrada) ? entrada : [];
        const req = instancia.requisitos[0];
        const item = arr[0];
        if (!item) {
          return { correcto: false, retroalimentacion: 'Selecciona una carta de tu inventario para mostrarla.' };
        }
        const elemEntrada = item.elemento || (item.cartaId && obtenerElementoPrincipal(item.cartaId));
        if (elemEntrada === req.elemento || (item.elementos && item.elementos.includes(req.elemento))) {
          return { correcto: true, retroalimentacion: 'El altar resuena con el elemento mostrado. Conservas tu carta.' };
        }
        return {
          correcto: false,
          retroalimentacion: '0 de 1 altares activados: el elemento mostrado no coincide con ' + req.elemento + '.'
        };
      },
      pistasSuficientes: function (instancia) {
        return Array.isArray(instancia.requisitos) && instancia.requisitos.length === 1;
      }
    });
  }

  function obtenerElementoPrincipal(cartaId) {
    const ec = Juego.datos.ELEMENTOS_CARTAS && Juego.datos.ELEMENTOS_CARTAS[cartaId];
    if (ec && ec.principal) return ec.principal;
    return null;
  }

  registrarBase();
})();

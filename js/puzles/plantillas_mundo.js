// === CATALOGO DE PLANTILLAS GENERATIVAS (PARTE 2: PALANCAS, ALTARES, MOSAICO, LABERINTO, FAVORES Y CICLO) ===
(function () {
  'use strict';
  const Juego = window.Juego;

  function registrarMundo() {
    const reg = Juego.puzles.registrarPlantilla;
    const S = Juego.semilla;

    // 8. Palancas encadenadas (tipo apaga las luces, BFS en espacio de estados)
    reg({
      id: 'palancas_encadenadas',
      nombre: 'Mecanismo de Palancas Enlazadas',
      dificultad: 2,
      prometeSolucionUnica: false,
      esMigrada: false,
      parametrosVariables: ['cantidadPalancas', 'matrizAcoplamiento', 'pasosMezcla', 'glifoPalanca'],
      generar: function (rng, contexto) {
        const piel = contexto.piel || Juego.puzles.obtenerPielCultural(contexto.cultura);
        const n = S.entero(rng, 4, 5);
        const glifos = S.barajar(rng, piel.glifosPreferidos).slice(0, n);
        // Cada palanca i cambia su propia luz y 1 o 2 vecinas en matriz de adyacencia (en máscara de bits)
        const tipoRed = S.elegir(rng, ['cadena', 'anillo', 'salto']);
        const mascaras = [];
        for (let i = 0; i < n; i++) {
          let m = 1 << i;
          if (tipoRed === 'cadena') {
            if (i > 0) m |= 1 << (i - 1);
            if (i + 1 < n) m |= 1 << (i + 1);
          } else if (tipoRed === 'anillo') {
            m |= 1 << ((i + 1) % n);
          } else {
            m |= 1 << ((i + 2) % n);
          }
          mascaras.push(m);
        }

        // Empezar desde todas alineadas/apagadas (mask 0) y aplicar 2..3 pulsaciones distintas para garantizar solución
        const pulsaciones = S.barajar(rng, Array.from({ length: n }, (_, i) => i)).slice(0, S.entero(rng, 2, 3));
        let estadoInicial = 0;
        for (const idx of pulsaciones) {
          estadoInicial ^= mascaras[idx];
        }
        if (estadoInicial === 0) {
          estadoInicial ^= mascaras[0];
        }

        const instancia = {
          modo: 'palancas_encadenadas',
          cultura: piel.cultura,
          colorAcento: piel.colorAcento,
          cantidad: n,
          tipoRed: tipoRed,
          mascaras: mascaras,
          estadoInicial: estadoInicial,
          palancas: glifos.map((gId, i) => ({
            id: i,
            glifoId: gId,
            etiqueta: 'Palanca ' + (i + 1) + ' (' + Juego.datos.GLIFOS_POR_ID[gId].nombre + ')'
          })),
          fragmentos: [
            {
              titulo: 'Esquema de engranajes (' + piel.cultura + ')',
              texto:
                tipoRed === 'cadena'
                  ? 'Cada palanca alterna su propio sello y sus vecinas inmediatas.'
                  : tipoRed === 'anillo'
                    ? 'Cada palanca alterna su sello y el de la siguiente en círculo.'
                    : 'Cada palanca alterna su sello y el ubicado dos puestos más adelante.',
              dibujo: Juego.datos.serializarDibujoGlifos(glifos.slice(0, 2), 'Enlace: ' + tipoRed, piel.colorAcento)
            },
            {
              titulo: 'Estado objetivo',
              texto: 'Lleva todas las palancas de ' + piel.material + ' al estado apagado (reposo).',
              dibujo: Juego.datos.serializarDibujoGlifos([glifos[n - 1]], 'Meta: todas en reposo', piel.colorAcento)
            }
          ]
        };

        const solMin = this.resolver(instancia);
        return {
          instancia: instancia,
          solucion: solMin,
          pistas: [
            'Accionar dos veces la misma palanca anula su efecto; busca la combinación mínima.',
            instancia.fragmentos[0].texto,
            'Pulsa la palanca ' + (solMin[0] + 1) + ' entre los pasos (' + solMin.map((x) => x + 1).join(', ') + ').'
          ],
          reglasUI: {
            modo: 'palancas_encadenadas',
            titulo: 'Palancas de ' + piel.cultura,
            instrucciones: 'Apaga todos los sellos encendidos accionando las palancas acopladas.'
          }
        };
      },
      resolver: function (instancia) {
        const n = instancia.cantidad;
        const mascaras = instancia.mascaras;
        const inicio = instancia.estadoInicial;
        if (inicio === 0) return [];
        const total = 1 << n;
        const visit = new Uint8Array(total);
        const parent = new Int32Array(total).fill(-1);
        const move = new Int8Array(total).fill(-1);
        const q = [inicio];
        visit[inicio] = 1;
        let qh = 0;

        while (qh < q.length) {
          const cur = q[qh++];
          for (let i = 0; i < n; i++) {
            const nxt = cur ^ mascaras[i];
            if (visit[nxt]) continue;
            visit[nxt] = 1;
            parent[nxt] = cur;
            move[nxt] = i;
            if (nxt === 0) {
              const ruta = [];
              let p = 0;
              while (p !== inicio) {
                ruta.push(move[p]);
                p = parent[p];
              }
              return ruta.reverse();
            }
            q.push(nxt);
          }
        }
        return [];
      },
      validar: function (instancia, entrada) {
        // Entrada puede ser la máscara actual final O la lista de índices pulsados
        let estadoFinal = instancia.estadoInicial;
        if (typeof entrada === 'number') {
          estadoFinal = entrada;
        } else if (Array.isArray(entrada)) {
          for (const idx of entrada) {
            if (Number.isInteger(idx) && idx >= 0 && idx < instancia.mascaras.length) {
              estadoFinal ^= instancia.mascaras[idx];
            }
          }
        }
        if (estadoFinal === 0) {
          return { correcto: true, retroalimentacion: 'Todas las palancas quedaron en reposo.' };
        }
        let encendidas = 0;
        for (let i = 0; i < instancia.cantidad; i++) {
          if (estadoFinal & (1 << i)) encendidas++;
        }
        return {
          correcto: false,
          retroalimentacion: 'Quedan ' + encendidas + ' sello(s) encendido(s) aún.'
        };
      },
      pistasSuficientes: function (instancia) {
        return Array.isArray(instancia.mascaras) && instancia.estadoInicial !== 0;
      }
    });

    // 9. Elementos y cartas (muestra cartas poseídas sin consumirlas; elementos verificados obtenibles)
    reg({
      id: 'elementos_cartas',
      nombre: 'Altares de Resonancia Elemental',
      dificultad: 1,
      prometeSolucionUnica: false,
      esMigrada: false,
      parametrosVariables: ['cantidadAltares', 'elementosPedidos', 'glifosAltar', 'ordenAltares'],
      generar: function (rng, contexto) {
        const piel = contexto.piel || Juego.puzles.obtenerPielCultural(contexto.cultura);
        // Solo elegir elementos que posean al menos 2 cartas colocables (no recompensa de jefe) obtenibles en el mundo
        const jefesRec = new Set((Juego.datos.JEFES || []).map((j) => j.recompensa));
        const ecMap = Juego.datos.ELEMENTOS_CARTAS || {};
        const conteoElem = new Map();
        for (const c of Juego.datos.CARTAS || []) {
          if (jefesRec.has(c.id)) continue;
          const regE = ecMap[c.id];
          if (!regE) continue;
          if (regE.principal) conteoElem.set(regE.principal, (conteoElem.get(regE.principal) || 0) + 1);
          if (regE.secundario) conteoElem.set(regE.secundario, (conteoElem.get(regE.secundario) || 0) + 1);
        }
        let elemsValidos = Array.from(conteoElem.entries())
          .filter(([, cnt]) => cnt >= 2)
          .map(([e]) => e);
        if (elemsValidos.length < 3) {
          elemsValidos = (Juego.datos.ELEMENTOS || []).map((e) => e.id);
        }

        const cant = S.entero(rng, 2, 3);
        const elegidos = S.barajar(rng, elemsValidos).slice(0, cant);
        const glifos = S.barajar(rng, piel.glifosPreferidos).slice(0, cant);
        const nombresObjs = S.barajar(rng, piel.nombresObjetos).slice(0, cant);

        const requisitos = elegidos.map((elId, i) => {
          const elInfo = (Juego.datos.ELEMENTOS_POR_ID && Juego.datos.ELEMENTOS_POR_ID[elId]) || {
            id: elId,
            nombre: elId,
            color: piel.colorAcento
          };
          return {
            elemento: elId,
            elementoNombre: elInfo.nombre,
            color: elInfo.color,
            glifoId: glifos[i],
            recipiente: nombresObjs[i]
          };
        });

        const instancia = {
          modo: 'elementos_cartas',
          cultura: piel.cultura,
          colorAcento: piel.colorAcento,
          requisitos: requisitos,
          fragmentos: [
            {
              titulo: 'Resonancia elemental (' + piel.cultura + ')',
              texto: 'Los altares responden a: ' + requisitos.map((r) => r.elementoNombre).join(' y ') + '. Las cartas solo se muestran, nunca se pierden.',
              dibujo: Juego.datos.serializarDibujoGlifos(glifos, requisitos.map((r) => r.elementoNombre).join(' · '), piel.colorAcento)
            },
            {
              titulo: 'Primer altar',
              texto: 'Acerca al "' + requisitos[0].recipiente + '" cualquier carta de elemento ' + requisitos[0].elementoNombre + '.',
              dibujo: Juego.datos.serializarDibujoGlifos([glifos[0]], requisitos[0].elementoNombre, requisitos[0].color)
            }
          ]
        };

        return {
          instancia: instancia,
          solucion: requisitos.map((r) => ({ elemento: r.elemento })),
          pistas: [
            'Necesitas mostrar cartas de ' + requisitos.map((r) => r.elementoNombre).join(', ') + ' (no se consumen).',
            'Cualquier carta cuya afinidad principal o secundaria coincida activa el altar correspondiente.',
            'Presenta cartas con: ' + requisitos.map((r, i) => 'Altar ' + (i + 1) + '=' + r.elementoNombre).join(' | ')
          ],
          reglasUI: {
            modo: 'elementos_cartas',
            titulo: 'Altares Elementales (' + piel.cultura + ')',
            instrucciones: 'Muestra una carta de tu inventario por cada elemento pedido. Tus cartas permanecen intactas.'
          }
        };
      },
      resolver: function (instancia) {
        return instancia.requisitos.map((r) => ({ elemento: r.elemento }));
      },
      validar: function (instancia, entrada) {
        const arr = Array.isArray(entrada) ? entrada : [];
        const ecMap = Juego.datos.ELEMENTOS_CARTAS || {};
        let cumplidos = 0;
        for (let i = 0; i < instancia.requisitos.length; i++) {
          const req = instancia.requisitos[i];
          const it = arr[i];
          if (!it) continue;
          const elem = it.elemento || (it.cartaId && ecMap[it.cartaId] && ecMap[it.cartaId].principal);
          const sec = it.cartaId && ecMap[it.cartaId] && ecMap[it.cartaId].secundario;
          if (elem === req.elemento || sec === req.elemento) {
            cumplidos++;
          }
        }
        if (cumplidos === instancia.requisitos.length) {
          return { correcto: true, retroalimentacion: 'Todos los altares resuenan. Conservas tus cartas.' };
        }
        return {
          correcto: false,
          retroalimentacion: cumplidos + ' de ' + instancia.requisitos.length + ' altares activados.'
        };
      },
      pistasSuficientes: function (instancia) {
        return Array.isArray(instancia.requisitos) && instancia.requisitos.length >= 2;
      }
    });

    // 10. Mosaico decorativo (piezas geométricas en cuadrícula 2x2, jamás episodios míticos)
    reg({
      id: 'mosaico',
      nombre: 'Mosaico Geométrico de Piedra',
      dificultad: 2,
      prometeSolucionUnica: true,
      esMigrada: false,
      parametrosVariables: ['motivos', 'glifos', 'reglaEsquina', 'reglaAdyacencia'],
      generar: function (rng, contexto) {
        const piel = contexto.piel || Juego.puzles.obtenerPielCultural(contexto.cultura);
        const motivos = S.barajar(rng, piel.motivosMosaico).slice(0, 4);
        const glifos = S.barajar(rng, piel.glifosPreferidos).slice(0, 4);
        const piezas = motivos.map((mot, i) => ({
          id: 'pz_' + i,
          nombre: mot,
          glifoId: glifos[i]
        }));

        // Posiciones en cuadrícula 2x2: [0: Arriba-Izq, 1: Arriba-Der, 2: Abajo-Izq, 3: Abajo-Der]
        const permObj = S.barajar(rng, [0, 1, 2, 3]);
        // Construir 3 reglas deducibles que garantizan solución única entre las 24 permutaciones:
        // Regla A: pieza permObj[0] va en posición fija (0..3 -> esquina exacta)
        // Regla B: pieza permObj[1] va en la misma fila que permObj[0] (define posición 1!)
        // Regla C: pieza permObj[2] va justo debajo de permObj[0] (o en la columna de permObj[0]) -> deja 1 sola permutación!
        const p0 = permObj[0]; // arriba-izq (pos 0)
        const p1 = permObj[1]; // arriba-der (pos 1)
        const p2 = permObj[2]; // abajo-izq (pos 2)
        const p3 = permObj[3]; // abajo-der (pos 3)

        const varianteRegla = S.entero(rng, 0, 2);
        let reglas;
        if (varianteRegla === 0) {
          reglas = [
            { tipo: 'pos', pieza: p0, pos: 0, texto: '"' + piezas[p0].nombre + '" ocupa la esquina superior izquierda.' },
            { tipo: 'fila', piezaA: p1, fila: 0, texto: '"' + piezas[p1].nombre + '" está en la fila superior.' },
            { tipo: 'col', piezaA: p2, col: 0, texto: '"' + piezas[p2].nombre + '" está en la columna izquierda.' }
          ];
        } else if (varianteRegla === 1) {
          reglas = [
            { tipo: 'pos', pieza: p3, pos: 3, texto: '"' + piezas[p3].nombre + '" ocupa la esquina inferior derecha.' },
            { tipo: 'fila', piezaA: p2, fila: 1, texto: '"' + piezas[p2].nombre + '" está en la fila inferior.' },
            { tipo: 'col', piezaA: p1, col: 1, texto: '"' + piezas[p1].nombre + '" está en la columna derecha.' }
          ];
        } else {
          reglas = [
            { tipo: 'pos', pieza: p1, pos: 1, texto: '"' + piezas[p1].nombre + '" ocupa la esquina superior derecha.' },
            { tipo: 'col', piezaA: p3, col: 1, texto: '"' + piezas[p3].nombre + '" está en la columna derecha.' },
            { tipo: 'fila', piezaA: p0, fila: 0, texto: '"' + piezas[p0].nombre + '" está en la fila superior.' }
          ];
        }

        const inicialDesordenado = [p2, p3, p1, p0];
        const instancia = {
          modo: 'mosaico',
          cultura: piel.cultura,
          colorAcento: piel.colorAcento,
          piezas: piezas,
          reglas: reglas,
          inicialIds: inicialDesordenado.map((i) => piezas[i].id),
          fragmentos: [
            {
              titulo: 'Trazo del mosaico I (' + piel.cultura + ')',
              texto: reglas[0].texto + ' ' + reglas[1].texto,
              dibujo: Juego.datos.serializarDibujoGlifos([piezas[p0].glifoId, piezas[p1].glifoId], 'Fila / Esquina', piel.colorAcento)
            },
            {
              titulo: 'Trazo del mosaico II',
              texto: reglas[2].texto,
              dibujo: Juego.datos.serializarDibujoGlifos([piezas[p2].glifoId], 'Columna / Adyacencia', piel.colorAcento)
            }
          ]
        };

        return {
          instancia: instancia,
          solucion: permObj.map((i) => piezas[i].id),
          pistas: [
            'Las cuatro piezas forman un tablero de 2x2 de ' + piel.material + '.',
            reglas.map((r) => r.texto).join(' '),
            'La esquina inferior derecha lleva "' + piezas[p3].nombre + '".'
          ],
          reglasUI: {
            modo: 'mosaico',
            titulo: 'Mosaico de ' + piel.cultura,
            instrucciones: 'Ordena los 4 fragmentos geométricos (Arriba-Izq, Arriba-Der, Abajo-Izq, Abajo-Der) según las reglas.'
          }
        };
      },
      resolver: function (instancia) {
        const n = 4;
        const cumple = (perm) => {
          for (const r of instancia.reglas) {
            if (r.tipo === 'pos' && perm[r.pos] !== r.pieza) return false;
            if (r.tipo === 'fila') {
              const p = perm.indexOf(r.piezaA);
              if (Math.floor(p / 2) !== r.fila) return false;
            }
            if (r.tipo === 'col') {
              const p = perm.indexOf(r.piezaA);
              if (p % 2 !== r.col) return false;
            }
          }
          return true;
        };
        const perms = [];
        const bt = (cur) => {
          if (cur.length === n) {
            if (cumple(cur)) perms.push(cur.slice());
            return;
          }
          for (let i = 0; i < n; i++) {
            if (!cur.includes(i)) {
              cur.push(i);
              bt(cur);
              cur.pop();
            }
          }
        };
        bt([]);
        const pVal = perms[0] || [0, 1, 2, 3];
        return pVal.map((i) => instancia.piezas[i].id);
      },
      validar: function (instancia, entrada) {
        const esp = this.resolver(instancia);
        const arr = Array.isArray(entrada) ? entrada : [];
        let bien = 0;
        for (let i = 0; i < esp.length; i++) if (arr[i] === esp[i]) bien++;
        if (arr.length === esp.length && bien === esp.length) {
          return { correcto: true, retroalimentacion: 'Mosaico recompuesto con precisión.' };
        }
        return {
          correcto: false,
          retroalimentacion: bien + ' de 4 losetas del mosaico están en su lugar.'
        };
      },
      pistasSuficientes: function (instancia) {
        return Array.isArray(instancia.reglas) && instancia.reglas.length === 3;
      }
    });

    // 11. Laberinto de cámaras con puertas marcadas por glifos decorativos propios
    reg({
      id: 'laberinto_camaras',
      nombre: 'Laberinto de Cámaras Marcadas',
      dificultad: 2,
      prometeSolucionUnica: true,
      esMigrada: false,
      parametrosVariables: ['topologiaSalas', 'puertasGlifos', 'pasosProfundidad', 'glifosDescartados'],
      generar: function (rng, contexto) {
        const piel = contexto.piel || Juego.puzles.obtenerPielCultural(contexto.cultura);
        const nombresSalas = S.barajar(rng, piel.nombresSalas).slice(0, 5);
        const glifos = S.barajar(rng, piel.glifosPreferidos).slice(0, 6);
        const rutaLen = S.entero(rng, 3, 4);

        // Grafo de salas: cada sala en el nivel k tiene 2..3 puertas (solo una conduce adelante según pistas)
        const niveles = [];
        const caminoGlifos = [];
        const descartados = [];
        let idxG = 0;
        for (let paso = 0; paso < rutaLen; paso++) {
          const gCorrecto = glifos[idxG % glifos.length];
          idxG++;
          const gTrampa = glifos[idxG % glifos.length];
          idxG++;
          caminoGlifos.push(gCorrecto);
          descartados.push(gTrampa);
          const opciones = S.barajar(rng, [
            { glifoId: gCorrecto, nombre: Juego.datos.GLIFOS_POR_ID[gCorrecto].nombre, destinoSala: paso + 1 < rutaLen ? nombresSalas[paso + 1] : 'Santuario Interior', segura: true },
            { glifoId: gTrampa, nombre: Juego.datos.GLIFOS_POR_ID[gTrampa].nombre, destinoSala: 'Galería Cerrada', segura: false }
          ]);
          niveles.push({
            salaActual: nombresSalas[paso],
            puertas: opciones
          });
        }

        const instancia = {
          modo: 'laberinto_camaras',
          cultura: piel.cultura,
          colorAcento: piel.colorAcento,
          niveles: niveles,
          glifosSeguros: caminoGlifos,
          glifosBloqueados: descartados,
          fragmentos: [
            {
              titulo: 'Mapa de pasajes (' + piel.cultura + ')',
              texto: 'Evita las puertas con el sello ' + Juego.datos.GLIFOS_POR_ID[descartados[0]].nombre + ' o conducirás a galerías cerradas.',
              dibujo: Juego.datos.serializarDibujoGlifos([caminoGlifos[0], caminoGlifos[1]], 'Primeras puertas', piel.colorAcento)
            },
            {
              titulo: 'Guía del tramo final',
              texto: 'La ruta hacia el Santuario Interior atraviesa: ' + caminoGlifos.map((id) => Juego.datos.GLIFOS_POR_ID[id].nombre).join(' -> ') + '.',
              dibujo: Juego.datos.serializarDibujoGlifos(caminoGlifos.slice(2), 'Tramo final', piel.colorAcento)
            }
          ]
        };

        return {
          instancia: instancia,
          solucion: caminoGlifos,
          pistas: [
            'Cada sala presenta puertas con glifos decorativos propios; solo una lleva a la cámara final.',
            'Signos que conducen al santuario: ' + caminoGlifos.map((id) => Juego.datos.GLIFOS_POR_ID[id].nombre).join(' -> ') + '.',
            'En la sala inicial (' + niveles[0].salaActual + ') cruza la puerta "' + Juego.datos.GLIFOS_POR_ID[caminoGlifos[0]].nombre + '".'
          ],
          reglasUI: {
            modo: 'laberinto_camaras',
            titulo: 'Laberinto de ' + piel.cultura,
            instrucciones: 'Elige la puerta con glifo seguro en cada sala hasta alcanzar la cámara final.'
          }
        };
      },
      resolver: function (instancia) {
        const ruta = [];
        for (const niv of instancia.niveles) {
          const p = niv.puertas.find((x) => x.segura);
          if (p) ruta.push(p.glifoId);
        }
        return ruta;
      },
      validar: function (instancia, entrada) {
        const esp = this.resolver(instancia);
        const arr = Array.isArray(entrada) ? entrada : [];
        let ok = 0;
        for (let i = 0; i < esp.length; i++) if (arr[i] === esp[i]) ok++;
        if (arr.length === esp.length && ok === esp.length) {
          return { correcto: true, retroalimentacion: 'Recorrido por las cámaras completado.' };
        }
        return {
          correcto: false,
          retroalimentacion: ok + ' de ' + esp.length + ' puertas elegidas forman parte de la ruta abierta.'
        };
      },
      pistasSuficientes: function (instancia) {
        return Array.isArray(instancia.niveles) && instancia.niveles.length >= 3;
      }
    });

    // 12. Cadena de favores / trueque acíclico entre artesanos locales (nunca figuras veneradas)
    reg({
      id: 'cadena_favores',
      nombre: 'Cadena de Trueques Locales',
      dificultad: 1,
      prometeSolucionUnica: true,
      esMigrada: false,
      parametrosVariables: ['participantes', 'cadenaObjetos', 'ordenOfertas', 'longitudTrueque'],
      generar: function (rng, contexto) {
        const piel = contexto.piel || Juego.puzles.obtenerPielCultural(contexto.cultura);
        const longitud = S.entero(rng, 3, 4);
        const personajes = S.barajar(rng, piel.guardianesLocales).slice(0, longitud);
        const objetos = S.barajar(rng, piel.nombresObjetos).slice(0, longitud + 1);
        const glifos = S.barajar(rng, piel.glifosPreferidos).slice(0, longitud + 1);

        // Cadena estrictamente acíclica: objeto[0] -> personaje[0] -> objeto[1] -> ... -> objeto[longitud]
        const truequesOrdenados = [];
        for (let i = 0; i < longitud; i++) {
          truequesOrdenados.push({
            id: 'tr_' + i,
            personaje: personajes[i],
            pide: objetos[i],
            entrega: objetos[i + 1],
            glifoId: glifos[i + 1]
          });
        }
        const ofertasMezcladas = S.barajar(rng, truequesOrdenados);
        const textoCadena = truequesOrdenados.map((t) => t.pide + ' -> ' + t.personaje + ' -> ' + t.entrega);

        const instancia = {
          modo: 'cadena_favores',
          cultura: piel.cultura,
          colorAcento: piel.colorAcento,
          objetoInicial: objetos[0],
          objetoMeta: objetos[longitud],
          ofertas: ofertasMezcladas,
          fragmentos: [
            {
              titulo: 'Acuerdo de trueque (' + piel.cultura + ')',
              texto: 'Partes con "' + objetos[0] + '" y necesitas obtener "' + objetos[longitud] + '".',
              dibujo: Juego.datos.serializarDibujoGlifos([glifos[0], glifos[longitud]], objetos[0] + ' -> ' + objetos[longitud], piel.colorAcento)
            },
            {
              titulo: 'Primer intercambio',
              texto: truequesOrdenados[0].personaje + ' acepta tu "' + objetos[0] + '".',
              dibujo: Juego.datos.serializarDibujoGlifos([glifos[1]], truequesOrdenados[0].personaje, piel.colorAcento)
            }
          ]
        };

        return {
          instancia: instancia,
          solucion: truequesOrdenados.map((t) => t.id),
          pistas: [
            'Cada artesano te entrega un objeto solo si le traes exactamente el que necesita.',
            'Sigue el rastro sin ciclos: ' + textoCadena.join(' | '),
            'Comienza llevando "' + objetos[0] + '" a ' + truequesOrdenados[0].personaje + '.'
          ],
          reglasUI: {
            modo: 'cadena_favores',
            titulo: 'Trueques de ' + piel.cultura,
            instrucciones: 'Comienzas con "' + objetos[0] + '". Elige en orden los intercambios hasta lograr "' + objetos[longitud] + '".'
          }
        };
      },
      resolver: function (instancia) {
        const ruta = [];
        let actual = instancia.objetoInicial;
        const visit = new Set();
        while (actual !== instancia.objetoMeta && !visit.has(actual)) {
          visit.add(actual);
          const tr = instancia.ofertas.find((o) => o.pide === actual);
          if (!tr) break;
          ruta.push(tr.id);
          actual = tr.entrega;
        }
        return ruta;
      },
      validar: function (instancia, entrada) {
        const esp = this.resolver(instancia);
        const arr = Array.isArray(entrada) ? entrada : [];
        let enOrden = 0;
        for (let i = 0; i < esp.length; i++) if (arr[i] === esp[i]) enOrden++;
        if (arr.length === esp.length && enOrden === esp.length) {
          return { correcto: true, retroalimentacion: 'Cadena de favores completada hasta "' + instancia.objetoMeta + '".' };
        }
        return {
          correcto: false,
          retroalimentacion: enOrden + ' de ' + esp.length + ' intercambios encadenados correctamente.'
        };
      },
      pistasSuficientes: function (instancia) {
        return Array.isArray(instancia.ofertas) && instancia.ofertas.length >= 3 && Boolean(instancia.objetoMeta);
      }
    });

    // 13. Rondas por fases del ciclo o de la luz (por turnos, 0 tiempo real, 0 reflejos)
    reg({
      id: 'rondas_ciclo',
      nombre: 'Rondas del Ciclo Luminoso',
      dificultad: 1,
      prometeSolucionUnica: true,
      esMigrada: false,
      parametrosVariables: ['faseInicial', 'tipoReglaCiclo', 'numRondas', 'glifosFase'],
      generar: function (rng, contexto) {
        const piel = contexto.piel || Juego.puzles.obtenerPielCultural(contexto.cultura);
        const nombresFases = piel.fasesCiclo && piel.fasesCiclo.length === 4
          ? piel.fasesCiclo
          : ['Alba', 'Cenit', 'Ocaso', 'Penumbra'];
        const glifos = S.barajar(rng, piel.glifosPreferidos).slice(0, 4);
        const fases = nombresFases.map((nom, idx) => ({
          id: 'f_' + idx,
          idx: idx,
          nombre: nom,
          glifoId: glifos[idx]
        }));

        const numRondas = S.entero(rng, 3, 4);
        const faseIni = S.entero(rng, 0, 3);
        const reglaTipo = S.elegir(rng, ['avanzar_1', 'retroceder_1', 'alternar_salto']);

        const pasos = [];
        let cur = faseIni;
        for (let r = 0; r < numRondas; r++) {
          if (reglaTipo === 'avanzar_1') cur = (cur + 1) % 4;
          else if (reglaTipo === 'retroceder_1') cur = (cur + 3) % 4;
          else cur = (cur + (r % 2 === 0 ? 1 : 2)) % 4;
          pasos.push(fases[cur].id);
        }

        const descRegla =
          reglaTipo === 'avanzar_1'
            ? 'Cada turno avanza 1 fase hacia adelante en el ciclo.'
            : reglaTipo === 'retroceder_1'
              ? 'Cada turno retrocede 1 fase en el ciclo.'
              : 'Los turnos impares avanzan 1 fase y los pares avanzan 2 fases.';

        const instancia = {
          modo: 'rondas_ciclo',
          cultura: piel.cultura,
          colorAcento: piel.colorAcento,
          fases: fases,
          faseInicialIdx: faseIni,
          reglaTipo: reglaTipo,
          numRondas: numRondas,
          descRegla: descRegla,
          fragmentos: [
            {
              titulo: 'Reloj sin prisa (' + piel.cultura + ')',
              texto: 'El ciclo parte en "' + fases[faseIni].nombre + '". ' + descRegla,
              dibujo: Juego.datos.serializarDibujoGlifos([fases[faseIni].glifoId], 'Inicio: ' + fases[faseIni].nombre, piel.colorAcento)
            },
            {
              titulo: 'Cierre de ciclo',
              texto: 'El mecanismo se sella al completar ' + numRondas + ' turnos sin límite de tiempo.',
              dibujo: Juego.datos.serializarDibujoGlifos([fases[Number(pasos[numRondas - 1].replace('f_', ''))].glifoId], 'Turno ' + numRondas, piel.colorAcento)
            }
          ]
        };

        return {
          instancia: instancia,
          solucion: pasos,
          pistas: [
            'Avanza por turnos tranquilos desde "' + fases[faseIni].nombre + '": ' + descRegla,
            'El ciclo completo es: ' + fases.map((f) => f.nombre).join(' -> ') + '.',
            'Turno 1 = ' + fases[Number(pasos[0].replace('f_', ''))].nombre + '; último = ' + fases[Number(pasos[numRondas - 1].replace('f_', ''))].nombre + '.'
          ],
          reglasUI: {
            modo: 'rondas_ciclo',
            titulo: 'Fases de ' + piel.cultura,
            instrucciones: 'Parte desde "' + fases[faseIni].nombre + '". ' + descRegla + ' Selecciona las ' + numRondas + ' fases por turno.'
          }
        };
      },
      resolver: function (instancia) {
        const out = [];
        let cur = instancia.faseInicialIdx;
        for (let r = 0; r < instancia.numRondas; r++) {
          if (instancia.reglaTipo === 'avanzar_1') cur = (cur + 1) % 4;
          else if (instancia.reglaTipo === 'retroceder_1') cur = (cur + 3) % 4;
          else cur = (cur + (r % 2 === 0 ? 1 : 2)) % 4;
          out.push(instancia.fases[cur].id);
        }
        return out;
      },
      validar: function (instancia, entrada) {
        const esp = this.resolver(instancia);
        const arr = Array.isArray(entrada) ? entrada : [];
        let bien = 0;
        for (let i = 0; i < esp.length; i++) if (arr[i] === esp[i]) bien++;
        if (arr.length === esp.length && bien === esp.length) {
          return { correcto: true, retroalimentacion: 'Ciclo completado en armonía.' };
        }
        return {
          correcto: false,
          retroalimentacion: bien + ' de ' + esp.length + ' turnos del ciclo coinciden.'
        };
      },
      pistasSuficientes: function (instancia) {
        return Array.isArray(instancia.fases) && instancia.fases.length === 4 && instancia.numRondas >= 3;
      }
    });
  }

  registrarMundo();
})();

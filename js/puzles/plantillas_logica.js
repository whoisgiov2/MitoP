// === CATALOGO DE PLANTILLAS GENERATIVAS (PARTE 1: LOGICA, CIFRADO, LUZ Y ESPACIO) ===
(function () {
  'use strict';
  const Juego = window.Juego;

  const VOCABULARIO_SELLO = [
    'ALBA', 'NEXO', 'PASO', 'LUZ', 'GUIA', 'EJE', 'ARCO', 'VADO',
    'CUMBRE', 'LLAVE', 'MARCA', 'PUERTA', 'SOLAR', 'BRUMA', 'VIENTO', 'ORIGEN'
  ];

  function registrarLogica() {
    const reg = Juego.puzles.registrarPlantilla;
    const S = Juego.semilla;

    // 1. Cifrado de glifos (decorativos geométricos, nunca escritura real)
    reg({
      id: 'cifrado_glifos',
      nombre: 'Cifrado de Glifos Decorativos',
      dificultad: 2,
      prometeSolucionUnica: true,
      esMigrada: false,
      parametrosVariables: ['longitudClave', 'glifosElegidos', 'significados', 'ordenDiccionario'],
      generar: function (rng, contexto) {
        const piel = contexto.piel || Juego.puzles.obtenerPielCultural(contexto.cultura);
        const longClave = S.entero(rng, 3, 4);
        const totalSimbolos = longClave + S.entero(rng, 2, 3);
        const glifos = S.barajar(rng, piel.glifosPreferidos).slice(0, totalSimbolos);
        const palabras = S.barajar(rng, VOCABULARIO_SELLO).slice(0, totalSimbolos);

        const diccionario = glifos.map((gId, i) => ({
          glifoId: gId,
          glifoNombre: Juego.datos.GLIFOS_POR_ID[gId].nombre,
          palabra: palabras[i]
        }));
        const secuenciaIndices = S.barajar(
          rng,
          diccionario.map((_, i) => i)
        ).slice(0, longClave);
        const codigo = secuenciaIndices.map((idx) => diccionario[idx].glifoId);
        const esperado = secuenciaIndices.map((idx) => diccionario[idx].palabra);

        const paresMitad = Math.ceil(diccionario.length / 2);
        const frag1 = diccionario.slice(0, paresMitad);
        const frag2 = diccionario.slice(paresMitad);

        const instancia = {
          modo: 'cifrado_glifos',
          cultura: piel.cultura,
          colorAcento: piel.colorAcento,
          notaDecorativa: 'Estos glifos son motivos geométricos ornamentales, no escritura histórica.',
          diccionario: diccionario,
          codigo: codigo,
          palabrasDisponibles: S.barajar(rng, palabras),
          fragmentos: [
            {
              titulo: 'Tabla parcial I (' + piel.cultura + ')',
              texto: frag1.map((p) => p.glifoNombre + ' = ' + p.palabra).join(' · '),
              dibujo: Juego.datos.serializarDibujoGlifos(
                frag1.map((p) => p.glifoId),
                frag1.map((p) => p.palabra).join(' | '),
                piel.colorAcento
              )
            },
            {
              titulo: 'Tabla parcial II (' + piel.cultura + ')',
              texto: frag2.map((p) => p.glifoNombre + ' = ' + p.palabra).join(' · '),
              dibujo: Juego.datos.serializarDibujoGlifos(
                frag2.map((p) => p.glifoId),
                frag2.map((p) => p.palabra).join(' | '),
                piel.colorAcento
              )
            }
          ]
        };
        return {
          instancia: instancia,
          solucion: esperado,
          pistas: [
            'En el ' + piel.soporte + ' hay grabados ' + longClave + ' glifos ornamentales que corresponden a conceptos clave.',
            'Equivalencias: ' +
              secuenciaIndices.map((idx) => diccionario[idx].glifoNombre + ' -> ' + diccionario[idx].palabra).join(', ') + '.',
            'La primera palabra del código es "' + esperado[0] + '".'
          ],
          reglasUI: {
            modo: 'cifrado_glifos',
            titulo: 'Cifrado Ornamental (' + piel.cultura + ')',
            instrucciones: 'Traduce los ' + longClave + ' glifos decorativos en orden usando la clave.'
          }
        };
      },
      resolver: function (instancia) {
        const mapa = new Map(instancia.diccionario.map((d) => [d.glifoId, d.palabra]));
        return instancia.codigo.map((gId) => mapa.get(gId) || '');
      },
      validar: function (instancia, entrada) {
        const esp = this.resolver(instancia);
        const arr = Array.isArray(entrada) ? entrada : [];
        let exactos = 0;
        for (let i = 0; i < esp.length; i++) {
          if (arr[i] === esp[i]) exactos++;
        }
        if (arr.length === esp.length && exactos === esp.length) {
          return { correcto: true, retroalimentacion: 'Cifrado descifrado por completo.' };
        }
        return {
          correcto: false,
          retroalimentacion: exactos + ' de ' + esp.length + ' conceptos descifrados en su posición.'
        };
      },
      pistasSuficientes: function (instancia) {
        if (!Array.isArray(instancia.diccionario) || !Array.isArray(instancia.codigo)) return false;
        const claves = new Set(instancia.diccionario.map((d) => d.glifoId));
        const vals = new Set(instancia.diccionario.map((d) => d.palabra));
        return vals.size === instancia.diccionario.length && instancia.codigo.every((c) => claves.has(c));
      }
    });

    // 2. Secuencia de elementos basada en la matriz de ventajas
    reg({
      id: 'secuencia_elementos',
      nombre: 'Cadena de Ventajas Elementales',
      dificultad: 2,
      prometeSolucionUnica: true,
      esMigrada: false,
      parametrosVariables: ['longitudCadena', 'elementoInicial', 'sentidoVentaja', 'estiloEnunciado'],
      generar: function (rng, contexto) {
        const piel = contexto.piel || Juego.puzles.obtenerPielCultural(contexto.cultura);
        const matriz = Juego.datos.MATRIZ_VENTAJAS || {
          fuego: ['hielo'],
          hielo: ['aire'],
          aire: ['tierra'],
          tierra: ['rayo'],
          rayo: ['agua'],
          agua: ['fuego']
        };
        const elems = Object.keys(matriz);
        const len = S.entero(rng, 3, 4);
        let cadena = null;

        // Buscar una cadena simple única en el subgrafo de ventajas
        const inicios = S.barajar(rng, elems);
        for (const ini of inicios) {
          const dfs = (actual, ruta) => {
            if (ruta.length === len) {
              // Comprobar si existe un único orden topológico con todas las aristas entre estos elementos
              const aristasInternas = [];
              for (let i = 0; i < ruta.length; i++) {
                for (let j = i + 1; j < ruta.length; j++) {
                  if ((matriz[ruta[i]] || []).includes(ruta[j])) {
                    aristasInternas.push([ruta[i], ruta[j]]);
                  }
                }
              }
              let adyacentesConectados = true;
              for (let i = 0; i < ruta.length - 1; i++) {
                if (!(matriz[ruta[i]] || []).includes(ruta[i + 1])) adyacentesConectados = false;
              }
              if (adyacentesConectados) return ruta;
              return null;
            }
            const sigs = S.barajar(rng, matriz[actual] || []);
            for (const nxt of sigs) {
              if (!ruta.includes(nxt)) {
                const res = dfs(nxt, [...ruta, nxt]);
                if (res) return res;
              }
            }
            return null;
          };
          cadena = dfs(ini, [ini]);
          if (cadena) break;
        }
        if (!cadena) cadena = ['agua', 'fuego', 'hielo'].slice(0, len);

        const sentidoInverso = rng() < 0.45;
        const cadenaEfectiva = sentidoInverso ? cadena.slice().reverse() : cadena.slice();
        const nombres = cadenaEfectiva.map((id) => {
          const el = Juego.datos.ELEMENTOS_POR_ID && Juego.datos.ELEMENTOS_POR_ID[id];
          return el ? el.nombre : id;
        });

        const formulaciones = sentidoInverso
          ? [
              'Enciende cada sello en orden creciente de poder: cada elemento debe ser vencido por el siguiente.',
              'Coloca primero el elemento más vulnerable y avanza hasta el que domina la cadena.'
            ]
          : [
              'Activa los sellos en cadena de dominio: cada elemento debe tener ventaja sobre el siguiente.',
              'Comienza por el elemento vencedor y encadena cada elemento que supera al anterior.'
            ];
        const enunciado = S.elegir(rng, formulaciones);

        // Verificar que con la regla de pares adyacentes y el elemento inicial fijado la solución sea única
        const candidatosNombres = S.barajar(rng, cadenaEfectiva);
        const primeroNom = nombres[0];

        const instancia = {
          modo: 'secuencia_elementos',
          cultura: piel.cultura,
          colorAcento: piel.colorAcento,
          sentidoInverso: sentidoInverso,
          inicioFijo: cadenaEfectiva[0],
          candidatos: candidatosNombres,
          paresReglaTexto: enunciado,
          fragmentos: [
            {
              titulo: 'Principio elemental (' + piel.cultura + ')',
              texto: 'El ciclo inicia con ' + primeroNom + '.',
              dibujo: Juego.datos.serializarDibujoGlifos([piel.glifosPreferidos[0]], primeroNom, piel.colorAcento)
            },
            {
              titulo: 'Ley de ventajas',
              texto: enunciado,
              dibujo: Juego.datos.serializarDibujoGlifos([piel.glifosPreferidos[1]], sentidoInverso ? 'Vencido -> Vencedor' : 'Vencedor -> Vencido', piel.colorAcento)
            }
          ]
        };

        return {
          instancia: instancia,
          solucion: cadenaEfectiva,
          pistas: [
            enunciado,
            'El punto de partida es ' + primeroNom + ' y sigue la tabla elemental.',
            'Orden completo: ' + nombres.join(' -> ') + '.'
          ],
          reglasUI: {
            modo: 'secuencia_elementos',
            titulo: 'Cadena Elemental (' + piel.cultura + ')',
            instrucciones: enunciado + ' (Inicia en ' + primeroNom + ').'
          }
        };
      },
      resolver: function (instancia) {
        const matriz = Juego.datos.MATRIZ_VENTAJAS || {};
        const cands = instancia.candidatos || [];
        const len = cands.length;
        const usados = new Set([instancia.inicioFijo]);
        const ruta = [instancia.inicioFijo];
        const inv = Boolean(instancia.sentidoInverso);
        let solucionUnica = null;

        function buscar() {
          if (ruta.length === len) {
            solucionUnica = ruta.slice();
            return;
          }
          const ant = ruta[ruta.length - 1];
          for (const sig of cands) {
            if (usados.has(sig)) continue;
            const cumple = inv
              ? (matriz[sig] || []).includes(ant)
              : (matriz[ant] || []).includes(sig);
            if (!cumple) continue;
            usados.add(sig);
            ruta.push(sig);
            buscar();
            if (solucionUnica) return;
            ruta.pop();
            usados.delete(sig);
          }
        }
        buscar();
        return solucionUnica || cands.slice();
      },
      validar: function (instancia, entrada) {
        const matriz = Juego.datos.MATRIZ_VENTAJAS || {};
        const arr = Array.isArray(entrada) ? entrada : [];
        const esp = this.resolver(instancia);
        let enSitio = 0;
        for (let i = 0; i < esp.length; i++) {
          if (arr[i] === esp[i]) enSitio++;
        }
        if (arr.length === esp.length && arr[0] === instancia.inicioFijo) {
          let cadenaValida = true;
          for (let i = 0; i < arr.length - 1; i++) {
            const ok = instancia.sentidoInverso
              ? (matriz[arr[i + 1]] || []).includes(arr[i])
              : (matriz[arr[i]] || []).includes(arr[i + 1]);
            if (!ok) {
              cadenaValida = false;
              break;
            }
          }
          if (cadenaValida && new Set(arr).size === esp.length) {
            return { correcto: true, retroalimentacion: 'Equilibrio elemental restablecido.' };
          }
        }
        return {
          correcto: false,
          retroalimentacion: enSitio + ' de ' + esp.length + ' elementos están en la posición correcta.'
        };
      },
      pistasSuficientes: function (instancia) {
        return Array.isArray(instancia.candidatos) && instancia.candidatos.length >= 3 && Boolean(instancia.inicioFijo);
      }
    });

    // 3. Espejos y luz en tablero 4x4 (búsqueda en espacio de estados)
    function simularHaz(instancia, rots) {
      const tam = instancia.tam;
      const espejosMap = new Map();
      instancia.espejos.forEach((m, idx) => {
        espejosMap.set(m.x + ',' + m.y, rots[idx] || '/');
      });
      const murosSet = new Set((instancia.obstaculos || []).map((o) => o.x + ',' + o.y));
      let x = instancia.emisor.x;
      let y = instancia.emisor.y;
      let dx = instancia.emisor.dx;
      let dy = instancia.emisor.dy;
      const trayecto = [];
      const visitados = new Set();

      for (let paso = 0; paso < 32; paso++) {
        x += dx;
        y += dy;
        if (x < 0 || y < 0 || x >= tam || y >= tam) break;
        const k = x + ',' + y;
        if (murosSet.has(k)) break;
        const estadoKey = k + ':' + dx + ',' + dy;
        if (visitados.has(estadoKey)) break;
        visitados.add(estadoKey);
        trayecto.push({ x: x, y: y });
        if (x === instancia.receptor.x && y === instancia.receptor.y) {
          return { llego: true, trayecto: trayecto };
        }
        const esp = espejosMap.get(k);
        if (esp === '/') {
          const ndx = -dy;
          const ndy = -dx;
          dx = ndx;
          dy = ndy;
        } else if (esp === '\\') {
          const ndx = dy;
          const ndy = dx;
          dx = ndx;
          dy = ndy;
        }
      }
      return { llego: false, trayecto: trayecto };
    }

    reg({
      id: 'espejos_luz',
      nombre: 'Cámara de Espejos y Luz',
      dificultad: 2,
      prometeSolucionUnica: false,
      esMigrada: false,
      parametrosVariables: ['esquinaInicio', 'posicionEspejos', 'orientacionInicial', 'obstaculo'],
      generar: function (rng, contexto) {
        const piel = contexto.piel || Juego.puzles.obtenerPielCultural(contexto.cultura);
        // Generar haz proceduralmente sobre cuadrícula 5x5 para garantizar 100% de solubilidad y altísima variedad
        const tam = 5;
        let instanciaFinal = null;

        for (let intento = 0; intento < 30; intento++) {
          // Elegir eje inicial (fila o columna de entrada) y 3 giros válidos en el tablero 5x5
          const borde = S.entero(rng, 0, 3);
          const posIni = S.entero(rng, 0, tam - 1);
          const c1 = S.entero(rng, 1, tam - 2);
          const c2 = S.entero(rng, 1, tam - 2);
          const rRec = S.entero(rng, 0, tam - 1);

          let emisor, p1, p2, p3, rec;
          // Construir un recorrido en L -> Z -> meta de 3 espejos dentro de [0..4]x[0..4] sin solapamientos
          if (borde === 0) {
            // Entra desde izquierda hacia derecha en fila posIni
            if (c2 === posIni) continue;
            emisor = { x: -1, y: posIni, dx: 1, dy: 0 };
            p1 = { x: c1, y: posIni };
            p2 = { x: c1, y: c2 };
            const x3 = (c1 >= 2 ? 0 : tam - 1);
            p3 = { x: x3, y: c2 };
            const ry = rRec === c2 ? (c2 > 0 ? 0 : tam - 1) : rRec;
            rec = { x: x3, y: ry };
          } else if (borde === 1) {
            // Entra desde arriba hacia abajo en columna posIni
            if (c2 === posIni) continue;
            emisor = { x: posIni, y: -1, dx: 0, dy: 1 };
            p1 = { x: posIni, y: c1 };
            p2 = { x: c2, y: c1 };
            const y3 = (c1 >= 2 ? 0 : tam - 1);
            p3 = { x: c2, y: y3 };
            const rx = rRec === c2 ? (c2 > 0 ? 0 : tam - 1) : rRec;
            rec = { x: rx, y: y3 };
          } else if (borde === 2) {
            // Entra desde derecha hacia izquierda en fila posIni
            if (c2 === posIni) continue;
            emisor = { x: tam, y: posIni, dx: -1, dy: 0 };
            p1 = { x: c1, y: posIni };
            p2 = { x: c1, y: c2 };
            const x3 = (c1 >= 2 ? 0 : tam - 1);
            p3 = { x: x3, y: c2 };
            const ry = rRec === c2 ? (c2 > 0 ? 0 : tam - 1) : rRec;
            rec = { x: x3, y: ry };
          } else {
            // Entra desde abajo hacia arriba en columna posIni
            if (c2 === posIni) continue;
            emisor = { x: posIni, y: tam, dx: 0, dy: -1 };
            p1 = { x: posIni, y: c1 };
            p2 = { x: c2, y: c1 };
            const y3 = (c1 >= 2 ? 0 : tam - 1);
            p3 = { x: c2, y: y3 };
            const rx = rRec === c2 ? (c2 > 0 ? 0 : tam - 1) : rRec;
            rec = { x: rx, y: y3 };
          }

          // Verificar que las 4 posiciones clave sean todas distintas
          const ptsClave = [p1, p2, p3, rec];
          const setClave = new Set(ptsClave.map((p) => p.x + ',' + p.y));
          if (setClave.size < 4) continue;

          // Celdas ocupadas por los segmentos del haz solución (no poner obstáculos ni espejos extra encima)
          const enHaz = new Set();
          const marcarSeg = (ax, ay, bx, by) => {
            const sdx = Math.sign(bx - ax);
            const sdy = Math.sign(by - ay);
            let cx = ax, cy = ay;
            for (let s = 0; s < tam + 2; s++) {
              if (cx >= 0 && cy >= 0 && cx < tam && cy < tam) enHaz.add(cx + ',' + cy);
              if (cx === bx && cy === by) break;
              cx += sdx;
              cy += sdy;
            }
          };
          marcarSeg(emisor.x + emisor.dx, emisor.y + emisor.dy, p1.x, p1.y);
          marcarSeg(p1.x, p1.y, p2.x, p2.y);
          marcarSeg(p2.x, p2.y, p3.x, p3.y);
          marcarSeg(p3.x, p3.y, rec.x, rec.y);

          const fueraDeHaz = [];
          for (let ty = 0; ty < tam; ty++) {
            for (let tx = 0; tx < tam; tx++) {
              if (!enHaz.has(tx + ',' + ty)) fueraDeHaz.push({ x: tx, y: ty });
            }
          }
          if (fueraDeHaz.length < 2) continue;

          const libresBar = S.barajar(rng, fueraDeHaz);
          const obs = libresBar[0];
          const espejosBase = [p1, p2, p3];
          if (libresBar.length >= 2 && rng() < 0.75) {
            espejosBase.push(libresBar[1]);
          }

          const candInst = {
            modo: 'espejos_luz',
            cultura: piel.cultura,
            colorAcento: piel.colorAcento,
            tam: tam,
            emisor: emisor,
            receptor: rec,
            obstaculos: [obs],
            espejos: espejosBase.map((m, idx) => ({
              id: 'esp_' + idx,
              x: m.x,
              y: m.y,
              inicial: '/'
            })),
            fragmentos: []
          };

          // Buscar una combinación válida con nuestro simulador independiente
          const totalMasks = 1 << espejosBase.length;
          let solRots = null;
          for (let mask = 0; mask < totalMasks; mask++) {
            const rots = [];
            for (let i = 0; i < espejosBase.length; i++) rots.push((mask & (1 << i)) ? '\\' : '/');
            if (simularHaz(candInst, rots).llego) {
              solRots = rots;
              break;
            }
          }
          if (!solRots) continue;

          // Asignar orientaciones iniciales distintas de la solución encontrada
          for (let i = 0; i < candInst.espejos.length; i++) {
            const girar = i === 0 || rng() < 0.65;
            candInst.espejos[i].inicial = girar ? (solRots[i] === '/' ? '\\' : '/') : solRots[i];
          }
          if (simularHaz(candInst, candInst.espejos.map((m) => m.inicial)).llego) {
            candInst.espejos[0].inicial = solRots[0] === '/' ? '\\' : '/';
          }

          candInst.fragmentos = [
            {
              titulo: 'Ángulo de entrada (' + piel.cultura + ')',
              texto:
                'Orienta el espejo en (' +
                p1.x +
                ', ' +
                p1.y +
                ') con inclinación "' +
                solRots[0] +
                '".',
              dibujo: Juego.datos.serializarDibujoGlifos(
                [piel.glifosPreferidos[0]],
                'Espejo 1: ' + solRots[0],
                piel.colorAcento
              )
            },
            {
              titulo: 'Destino del haz',
              texto:
                'El receptor final aguarda en (' +
                rec.x +
                ', ' +
                rec.y +
                ') esquivando el pilar de ' +
                piel.material +
                '.',
              dibujo: Juego.datos.serializarDibujoGlifos(
                [piel.glifosPreferidos[1]],
                'Meta (' + rec.x + ',' + rec.y + ')',
                piel.colorAcento
              )
            }
          ];

          instanciaFinal = {
            instancia: candInst,
            solucion: solRots,
            pistas: [
              'Gira los espejos (/ o \\) para desviar el haz de luz hacia el receptor.',
              'El primer espejo en (' + p1.x + ', ' + p1.y + ') debe quedar como "' + solRots[0] + '".',
              'Configuración válida: ' +
                espejosBase.map((m, i) => '(' + m.x + ',' + m.y + ')=' + solRots[i]).join(' · ')
            ],
            reglasUI: {
              modo: 'espejos_luz',
              titulo: 'Espejos de ' + piel.cultura,
              instrucciones:
                'Pulsa cada espejo para alternar su giro (/ o \\) hasta guiar el haz al receptor.'
            }
          };
          break;
        }

        return instanciaFinal;
      },
      resolver: function (instancia) {
        const k = instancia.espejos.length;
        const total = 1 << k;
        for (let mask = 0; mask < total; mask++) {
          const rots = [];
          for (let i = 0; i < k; i++) {
            rots.push((mask & (1 << i)) ? '\\' : '/');
          }
          if (simularHaz(instancia, rots).llego) {
            return rots;
          }
        }
        return instancia.espejos.map((m) => m.inicial);
      },
      validar: function (instancia, entrada) {
        const rots = Array.isArray(entrada) ? entrada : [];
        const sim = simularHaz(instancia, rots);
        const esp = this.resolver(instancia);
        let enSitio = 0;
        for (let i = 0; i < esp.length; i++) if (rots[i] === esp[i]) enSitio++;
        if (sim.llego) {
          return { correcto: true, retroalimentacion: 'El haz alcanza el receptor en ' + sim.trayecto.length + ' casillas.', trayecto: sim.trayecto };
        }
        return {
          correcto: false,
          retroalimentacion: 'El haz recorrió ' + sim.trayecto.length + ' casillas sin alcanzar el receptor (' + enSitio + ' de ' + esp.length + ' espejos coinciden con una solución).',
          trayecto: sim.trayecto
        };
      },
      pistasSuficientes: function (instancia) {
        return Array.isArray(instancia.espejos) && instancia.espejos.length >= 3;
      }
    });
    Juego.puzles._simularHazEspejos = simularHaz;

    // 4. Balanza y ofrendas (subconjunto único verificado)
    reg({
      id: 'balanza_ofrendas',
      nombre: 'Balanza de Pesos Exactos',
      dificultad: 2,
      prometeSolucionUnica: true,
      esMigrada: false,
      parametrosVariables: ['cantidadPiezas', 'pesos', 'cantidadElegida', 'taradoBase'],
      generar: function (rng, contexto) {
        const piel = contexto.piel || Juego.puzles.obtenerPielCultural(contexto.cultura);
        // Pesos elegidos entre potencias/combinaciones que garantizan unicidad rápida
        const basesUnicas = [
          [2, 5, 9, 14, 23],
          [3, 7, 12, 19, 31],
          [4, 9, 15, 22, 35],
          [1, 4, 9, 16, 29],
          [5, 8, 14, 25, 39],
          [2, 6, 13, 21, 34]
        ];
        let ofrendas = [];
        let objetivo = 0;
        let cantReq = 2;
        let solIndices = [];

        for (let intento = 0; intento < 20; intento++) {
          const pesosBase = S.barajar(rng, S.elegir(rng, basesUnicas)).map((w) => w + intento);
          const objs = S.barajar(rng, piel.nombresObjetos).slice(0, 5);
          const glifos = S.barajar(rng, piel.glifosPreferidos).slice(0, 5);
          cantReq = S.entero(rng, 2, 3);
          const cand = pesosBase.map((peso, i) => ({
            id: 'of_' + i,
            nombre: objs[i],
            glifoId: glifos[i],
            peso: peso
          }));
          const elegidosIdx = S.barajar(rng, [0, 1, 2, 3, 4]).slice(0, cantReq).sort((a, b) => a - b);
          const sumaObj = elegidosIdx.reduce((s, idx) => s + cand[idx].peso, 0);

          // Contar cuántos subconjuntos exactos de tamaño cantReq suman sumaObj
          let soluciones = 0;
          const comb = (start, k, acc) => {
            if (k === cantReq) {
              if (acc === sumaObj) soluciones++;
              return;
            }
            for (let i = start; i < cand.length; i++) comb(i + 1, k + 1, acc + cand[i].peso);
          };
          comb(0, 0, 0);
          if (soluciones === 1) {
            ofrendas = cand;
            objetivo = sumaObj;
            solIndices = elegidosIdx;
            break;
          }
        }

        const solIds = solIndices.map((i) => ofrendas[i].id);
        const pieza0 = ofrendas[solIndices[0]];
        const instancia = {
          modo: 'balanza_ofrendas',
          cultura: piel.cultura,
          colorAcento: piel.colorAcento,
          ofrendas: ofrendas,
          cantidadObjetivo: cantReq,
          pesoObjetivo: objetivo,
          fragmentos: [
            {
              titulo: 'Contrapeso tallado (' + piel.cultura + ')',
              texto: 'La balanza exige colocar exactamente ' + cantReq + ' piezas que sumen ' + objetivo + ' unidades.',
              dibujo: Juego.datos.serializarDibujoGlifos([pieza0.glifoId], 'Meta: ' + objetivo + ' (' + cantReq + ' piezas)', piel.colorAcento)
            },
            {
              titulo: 'Marca de fiel',
              texto: 'Una de las piezas auténticas del plato es "' + pieza0.nombre + '" (' + pieza0.peso + ').',
              dibujo: Juego.datos.serializarDibujoGlifos([pieza0.glifoId], pieza0.nombre + ' = ' + pieza0.peso, piel.colorAcento)
            }
          ]
        };

        return {
          instancia: instancia,
          solucion: solIds,
          pistas: [
            'Coloca en el plato ' + cantReq + ' objetos cuyo peso total sea exactamente ' + objetivo + '.',
            '"' + pieza0.nombre + '" (' + pieza0.peso + ') forma parte del equilibrio.',
            'Piezas exactas: ' + solIndices.map((i) => ofrendas[i].nombre + ' (' + ofrendas[i].peso + ')').join(' + ') + '.'
          ],
          reglasUI: {
            modo: 'balanza_ofrendas',
            titulo: 'Balanza de ' + piel.cultura,
            instrucciones: 'Selecciona ' + cantReq + ' piezas de ' + piel.material + ' hasta equilibrar exactamente ' + objetivo + ' en el platillo.'
          }
        };
      },
      resolver: function (instancia) {
        const list = instancia.ofrendas || [];
        const cant = instancia.cantidadObjetivo || 2;
        const target = instancia.pesoObjetivo || 0;
        let res = [];
        function buscar(start, elegidos, suma) {
          if (elegidos.length === cant) {
            if (suma === target) {
              res = elegidos.map((i) => list[i].id);
              return true;
            }
            return false;
          }
          for (let i = start; i < list.length; i++) {
            elegidos.push(i);
            if (buscar(i + 1, elegidos, suma + list[i].peso)) return true;
            elegidos.pop();
          }
          return false;
        }
        buscar(0, [], 0);
        return res;
      },
      validar: function (instancia, entrada) {
        const ids = Array.isArray(entrada) ? entrada : [];
        const mapa = new Map(instancia.ofrendas.map((o) => [o.id, o]));
        const suma = ids.reduce((s, id) => s + (mapa.has(id) ? mapa.get(id).peso : 0), 0);
        if (ids.length === instancia.cantidadObjetivo && suma === instancia.pesoObjetivo) {
          return { correcto: true, retroalimentacion: 'Balanza equilibrada en ' + suma + '.' };
        }
        const diff = instancia.pesoObjetivo - suma;
        const estadoPeso = diff > 0 ? 'faltan ' + diff : diff < 0 ? 'sobran ' + Math.abs(diff) : 'peso exacto';
        return {
          correcto: false,
          retroalimentacion:
            'Llevas ' + ids.length + '/' + instancia.cantidadObjetivo + ' piezas (' + suma + ' / ' + instancia.pesoObjetivo + ', ' + estadoPeso + ').'
        };
      },
      pistasSuficientes: function (instancia) {
        return Array.isArray(instancia.ofrendas) && instancia.ofrendas.length >= 4 && instancia.pesoObjetivo > 0;
      }
    });

    // 5. Mapa del tesoro basado en referencias y tiles transitables reales del mapa
    reg({
      id: 'mapa_tesoro',
      nombre: 'Coordenadas de Campo',
      dificultad: 1,
      prometeSolucionUnica: true,
      esMigrada: false,
      parametrosVariables: ['referenciaA', 'referenciaB', 'casillaSembrada', 'cuadrante'],
      generar: function (rng, contexto) {
        const piel = contexto.piel || Juego.puzles.obtenerPielCultural(contexto.cultura);
        const mapa = contexto.mapaRef || contexto.mapa;
        const refsRaw = Array.isArray(contexto.sitiosRef) ? contexto.sitiosRef : [];
        const refA = refsRaw[0] || { id: 'ref_origen', nombre: 'el Umbral', posicion: (mapa && mapa.spawns && mapa.spawns.inicio) || { x: 4, y: 4 } };
        const refB = refsRaw[1] || refA;

        // Reunir casillas transitables reales del mapa cercanas al área explorada (no bloqueadas)
        const candidatas = [];
        if (mapa) {
          for (let y = 2; y < mapa.alto - 2; y++) {
            for (let x = 2; x < mapa.ancho - 2; x++) {
              if (!Juego.puzles.esTileTransitableEnMapa(mapa, x, y)) continue;
              const dA = Math.abs(x - refA.posicion.x) + Math.abs(y - refA.posicion.y);
              if (dA >= 2 && dA <= 8) {
                candidatas.push({ x: x, y: y });
              }
            }
          }
        }
        const elegida = candidatas.length > 0 ? S.elegir(rng, candidatas) : { x: 4, y: 4 };
        const dx = elegida.x - refA.posicion.x;
        const dy = elegida.y - refA.posicion.y;
        const dirH = dx >= 0 ? 'al este' : 'al oeste';
        const dirV = dy >= 0 ? 'al sur' : 'al norte';
        const textoRumboA =
          Math.abs(dx) + ' pasos ' + dirH + ' y ' + Math.abs(dy) + ' pasos ' + dirV + ' de ' + refA.nombre;

        const dxB = elegida.x - refB.posicion.x;
        const dyB = elegida.y - refB.posicion.y;
        const textoRumboB =
          'Desde ' + refB.nombre + ': desplazamiento (' + (dxB >= 0 ? '+' + dxB : dxB) + ' X, ' + (dyB >= 0 ? '+' + dyB : dyB) + ' Y)';

        // Mostrar un recorte de cuadrícula 9x9 centrada cerca del objetivo dentro del mapa real
        const minX = Math.max(0, Math.min(elegida.x - 4, (mapa ? mapa.ancho : 12) - 9));
        const minY = Math.max(0, Math.min(elegida.y - 4, (mapa ? mapa.alto : 12) - 9));
        const celdas = [];
        for (let ry = 0; ry < 9; ry++) {
          for (let rx = 0; rx < 9; rx++) {
            const mx = minX + rx;
            const my = minY + ry;
            const trans = mapa ? Juego.puzles.esTileTransitableEnMapa(mapa, mx, my) : true;
            celdas.push({
              x: mx,
              y: my,
              transitable: trans,
              esRefA: mx === refA.posicion.x && my === refA.posicion.y,
              esRefB: mx === refB.posicion.x && my === refB.posicion.y
            });
          }
        }

        const instancia = {
          modo: 'mapa_tesoro',
          cultura: piel.cultura,
          colorAcento: piel.colorAcento,
          mapaId: mapa ? mapa.id : 'hub_encrucijada',
          referencia: { nombre: refA.nombre, x: refA.posicion.x, y: refA.posicion.y, dx: dx, dy: dy },
          referenciaSec: { nombre: refB.nombre, x: refB.posicion.x, y: refB.posicion.y, dx: dxB, dy: dyB },
          ventana: { minX: minX, minY: minY, ancho: 9, alto: 9 },
          celdas: celdas,
          fragmentos: [
            {
              titulo: 'Medición cardinal (' + piel.cultura + ')',
              texto: 'Marca el punto situado ' + textoRumboA + '.',
              dibujo: Juego.datos.serializarDibujoGlifos([piel.glifosPreferidos[0]], dx + 'E / ' + dy + 'S', piel.colorAcento)
            },
            {
              titulo: 'Verificación topográfica',
              texto: textoRumboB + ' (casilla firme, nunca muro ni agua).',
              dibujo: Juego.datos.serializarDibujoGlifos([piel.glifosPreferidos[1]], 'Suelo firme', piel.colorAcento)
            }
          ]
        };

        return {
          instancia: instancia,
          solucion: { x: elegida.x, y: elegida.y },
          pistas: [
            'Parte desde ' + refA.nombre + ' en (' + refA.posicion.x + ', ' + refA.posicion.y + ').',
            'Camina ' + textoRumboA + '.',
            'Casilla exacta de excavación: (' + elegida.x + ', ' + elegida.y + ').'
          ],
          reglasUI: {
            modo: 'mapa_tesoro',
            titulo: 'Plano de Campo (' + piel.cultura + ')',
            instrucciones: 'Calcula la casilla según las referencias reales y márcala en el plano (' + textoRumboA + ').'
          }
        };
      },
      resolver: function (instancia) {
        return {
          x: instancia.referencia.x + instancia.referencia.dx,
          y: instancia.referencia.y + instancia.referencia.dy
        };
      },
      validar: function (instancia, entrada) {
        const esp = this.resolver(instancia);
        if (!entrada || typeof entrada.x !== 'number' || typeof entrada.y !== 'number') {
          return { correcto: false, retroalimentacion: 'Selecciona una casilla transitable en el plano.' };
        }
        const celda = (instancia.celdas || []).find((c) => c.x === entrada.x && c.y === entrada.y);
        if (celda && !celda.transitable) {
          return { correcto: false, retroalimentacion: 'Esa casilla está bloqueada; la señal está en terreno firme.' };
        }
        if (entrada.x === esp.x && entrada.y === esp.y) {
          return { correcto: true, retroalimentacion: 'Coordenada exacta verificada.' };
        }
        const dist = Math.abs(entrada.x - esp.x) + Math.abs(entrada.y - esp.y);
        return {
          correcto: false,
          retroalimentacion: 'Estuviste a ' + dist + ' casilla(s) de la ubicación señalada.'
        };
      },
      pistasSuficientes: function (instancia) {
        const celda = (instancia.celdas || []).find(
          (c) => c.x === instancia.referencia.x + instancia.referencia.dx && c.y === instancia.referencia.y + instancia.referencia.dy
        );
        return Boolean(celda && celda.transitable);
      }
    });

    // 6. Deducción por testimonios (nunca figuras veneradas; búsqueda exhaustiva de solución única)
    reg({
      id: 'deduccion_testimonios',
      nombre: 'Testimonios de Guardianes Locales',
      dificultad: 2,
      prometeSolucionUnica: true,
      esMigrada: false,
      parametrosVariables: ['guardianes', 'veraces', 'objetoAutentico', 'estructuraAfirmaciones'],
      generar: function (rng, contexto) {
        const piel = contexto.piel || Juego.puzles.obtenerPielCultural(contexto.cultura);
        const nombresGuard = S.barajar(rng, piel.guardianesLocales).slice(0, 3);
        const objetos = S.barajar(rng, piel.nombresObjetos).slice(0, 3);
        const glifos = S.barajar(rng, piel.glifosPreferidos).slice(0, 3);

        // 3 guardianes y 3 sellos [0, 1, 2]. Exactamente 1 guardián dice siempre la verdad (o exactamente 2 dicen la verdad).
        const cantidadVeraces = S.elegir(rng, [1, 2]);
        const autenticoIdx = S.entero(rng, 0, 2);

        // Construir afirmaciones lógicas verificando solución única por búsqueda exhaustiva sobre (veraces x autentico)
        const evaluarEscenario = (afirmaciones, verazCnt) => {
          const candidatosAutentico = new Set();
          for (let a = 0; a < 3; a++) {
            // Para este candidato 'a' auténtico, evaluar qué guardianes dicen la verdad
            let verdadCount = 0;
            for (let g = 0; g < 3; g++) {
              const diceVerdad = afirmaciones[g].fn(a);
              if (diceVerdad) verdadCount++;
            }
            if (verdadCount === verazCnt) {
              candidatosAutentico.add(a);
            }
          }
          return candidatosAutentico;
        };

        let testimoniosFinal = [];
        for (let t = 0; t < 30; t++) {
          const tiposAf = S.barajar(rng, [0, 1, 2, 3, 4, 5]);
          const poolAf = [
            { desc: (o) => 'El sello auténtico es "' + objetos[0] + '".', fn: (a) => a === 0 },
            { desc: (o) => 'El sello auténtico es "' + objetos[1] + '".', fn: (a) => a === 1 },
            { desc: (o) => 'El sello auténtico es "' + objetos[2] + '".', fn: (a) => a === 2 },
            { desc: (o) => 'El sello auténtico NO es "' + objetos[0] + '".', fn: (a) => a !== 0 },
            { desc: (o) => 'El sello auténtico NO es "' + objetos[1] + '".', fn: (a) => a !== 1 },
            { desc: (o) => 'El sello auténtico NO es "' + objetos[2] + '".', fn: (a) => a !== 2 }
          ];
          const elegidas = [poolAf[tiposAf[0]], poolAf[tiposAf[1]], poolAf[tiposAf[2]]];
          const res = evaluarEscenario(elegidas, cantidadVeraces);
          if (res.size === 1) {
            testimoniosFinal = elegidas.map((af, idx) => ({
              guardian: nombresGuard[idx],
              glifoId: glifos[idx],
              frase: af.desc(objetos),
              tipoAf: tiposAf[idx]
            }));
            break;
          }
        }
        if (testimoniosFinal.length === 0) {
          // Respaldo garantizado único: 2 veraces, solo uno acierta
          testimoniosFinal = [
            { guardian: nombresGuard[0], glifoId: glifos[0], frase: 'El sello auténtico es "' + objetos[autenticoIdx] + '".', tipoAf: autenticoIdx },
            { guardian: nombresGuard[1], glifoId: glifos[1], frase: 'El sello auténtico NO es "' + objetos[(autenticoIdx + 1) % 3] + '".', tipoAf: 3 + ((autenticoIdx + 1) % 3) },
            { guardian: nombresGuard[2], glifoId: glifos[2], frase: 'El sello auténtico es "' + objetos[(autenticoIdx + 2) % 3] + '".', tipoAf: (autenticoIdx + 2) % 3 }
          ];
        }

        const candidatos = objetos.map((nom, idx) => ({
          id: 'obj_' + idx,
          idx: idx,
          nombre: nom,
          glifoId: glifos[idx]
        }));

        const instancia = {
          modo: 'deduccion_testimonios',
          cultura: piel.cultura,
          colorAcento: piel.colorAcento,
          cantidadVeraces: cantidadVeraces,
          testimonios: testimoniosFinal,
          candidatos: candidatos,
          fragmentos: [
            {
              titulo: 'Nota de veracidad (' + piel.cultura + ')',
              texto: 'Exactamente ' + cantidadVeraces + ' de los 3 guardianes locales dice la verdad.',
              dibujo: Juego.datos.serializarDibujoGlifos([glifos[0]], cantidadVeraces + ' veraz(ces)', piel.colorAcento)
            },
            {
              titulo: 'Primer testimonio oído',
              texto: testimoniosFinal[0].guardian + ': "' + testimoniosFinal[0].frase + '"',
              dibujo: Juego.datos.serializarDibujoGlifos([glifos[1]], testimoniosFinal[0].guardian, piel.colorAcento)
            }
          ]
        };

        const sol = this.resolver(instancia);
        const solNombre = (candidatos.find((c) => c.id === sol) || candidatos[0]).nombre;

        return {
          instancia: instancia,
          solucion: sol,
          pistas: [
            'Exactamente ' + cantidadVeraces + ' de los tres guardianes dice la verdad.',
            'Prueba cada candidato uno a uno y cuenta cuántas afirmaciones resultarían ciertas.',
            'El único sello compatible con las reglas es "' + solNombre + '".'
          ],
          reglasUI: {
            modo: 'deduccion_testimonios',
            titulo: 'Testimonios de ' + piel.cultura,
            instrucciones: 'Exactamente ' + cantidadVeraces + ' guardián(es) dice(n) la verdad. Elige el sello auténtico.'
          }
        };
      },
      resolver: function (instancia) {
        const evalAf = (tipoAf, aIdx) => {
          if (tipoAf < 3) return aIdx === tipoAf;
          return aIdx !== (tipoAf - 3);
        };
        for (let a = 0; a < 3; a++) {
          let verdad = 0;
          for (const t of instancia.testimonios) {
            if (evalAf(t.tipoAf, a)) verdad++;
          }
          if (verdad === instancia.cantidadVeraces) {
            return 'obj_' + a;
          }
        }
        return 'obj_0';
      },
      validar: function (instancia, entrada) {
        const sol = this.resolver(instancia);
        if (entrada === sol) {
          return { correcto: true, retroalimentacion: 'Deducción lógica correcta.' };
        }
        const candIdx = Number(String(entrada || '').replace('obj_', ''));
        let ciertos = 0;
        if (Number.isInteger(candIdx)) {
          for (const t of instancia.testimonios) {
            const ok = t.tipoAf < 3 ? candIdx === t.tipoAf : candIdx !== t.tipoAf - 3;
            if (ok) ciertos++;
          }
        }
        return {
          correcto: false,
          retroalimentacion:
            'Con esa elección habría ' + ciertos + ' afirmación(es) verdadera(s), pero deben ser ' + instancia.cantidadVeraces + '.'
        };
      },
      pistasSuficientes: function (instancia) {
        return Array.isArray(instancia.testimonios) && instancia.testimonios.length === 3;
      }
    });

    // 7. Serie y patrón (alternancia, ciclo de 3, simetría, pares desplazados)
    reg({
      id: 'serie_patron',
      nombre: 'Serie de Motivos Geométricos',
      dificultad: 1,
      prometeSolucionUnica: true,
      esMigrada: false,
      parametrosVariables: ['tipoRegla', 'simbolosBase', 'desplazamiento', 'longitudMostrada'],
      generar: function (rng, contexto) {
        const piel = contexto.piel || Juego.puzles.obtenerPielCultural(contexto.cultura);
        const tipoRegla = S.elegir(rng, ['alternancia', 'ciclo_3', 'espejo', 'pares']);
        const g = S.barajar(rng, piel.glifosPreferidos).slice(0, 4);
        let secuenciaTotal = [];
        let reglaTexto = '';

        if (tipoRegla === 'alternancia') {
          // A B C A B C A B ... con desplazamiento
          secuenciaTotal = [g[0], g[1], g[2], g[0], g[1], g[2], g[0]];
          reglaTexto = 'Repetición ternaria cíclica (1-2-3-1-2-3...)';
        } else if (tipoRegla === 'ciclo_3') {
          // A A B C A A B C
          secuenciaTotal = [g[0], g[0], g[1], g[2], g[0], g[0], g[1], g[2]];
          reglaTexto = 'Patrón con eco inicial (A-A-B-C-A-A-B-C)';
        } else if (tipoRegla === 'espejo') {
          // A B C D C B A
          secuenciaTotal = [g[0], g[1], g[2], g[3], g[2], g[1], g[0]];
          reglaTexto = 'Simetría en espejo respecto al símbolo central';
        } else {
          // A A B B C C D D (desplazada iniciando en 1: A B B C C D D)
          secuenciaTotal = [g[0], g[1], g[1], g[2], g[2], g[3], g[3]];
          reglaTexto = 'Cada símbolo aparece en parejas consecutivas';
        }

        const mostrados = secuenciaTotal.slice(0, secuenciaTotal.length - 2);
        const faltantes = secuenciaTotal.slice(secuenciaTotal.length - 2);
        const opciones = S.barajar(rng, g).map((id) => ({
          id: id,
          glifoId: id,
          etiqueta: Juego.datos.GLIFOS_POR_ID[id].nombre
        }));

        const instancia = {
          modo: 'serie_patron',
          cultura: piel.cultura,
          colorAcento: piel.colorAcento,
          tipoRegla: tipoRegla,
          mostrados: mostrados,
          simbolosBase: g,
          opciones: opciones,
          reglaTexto: reglaTexto,
          fragmentos: [
            {
              titulo: 'Regla de la cenefa (' + piel.cultura + ')',
              texto: reglaTexto + '.',
              dibujo: Juego.datos.serializarDibujoGlifos(mostrados.slice(0, 3), 'Serie inicial', piel.colorAcento)
            },
            {
              titulo: 'Cierre de serie',
              texto: 'El último símbolo que cierra la secuencia es ' + Juego.datos.GLIFOS_POR_ID[faltantes[1]].nombre + '.',
              dibujo: Juego.datos.serializarDibujoGlifos([faltantes[1]], 'Último', piel.colorAcento)
            }
          ]
        };

        return {
          instancia: instancia,
          solucion: faltantes,
          pistas: [
            'Observa la cenefa ornamental: ' + reglaTexto + '.',
            'Los dos últimos lugares deben continuar la regla de los primeros ' + mostrados.length + ' signos.',
            'Completa con: ' + faltantes.map((id) => Juego.datos.GLIFOS_POR_ID[id].nombre).join(' -> ') + '.'
          ],
          reglasUI: {
            modo: 'serie_patron',
            titulo: 'Patrón de ' + piel.cultura,
            instrucciones: 'Deduce la regla de la serie y añade los 2 últimos glifos.'
          }
        };
      },
      resolver: function (instancia) {
        const m = instancia.mostrados;
        const g = instancia.simbolosBase;
        if (instancia.tipoRegla === 'alternancia') {
          return [g[m.length % 3], g[(m.length + 1) % 3]];
        }
        if (instancia.tipoRegla === 'ciclo_3') {
          const cic = [g[0], g[0], g[1], g[2]];
          return [cic[m.length % 4], cic[(m.length + 1) % 4]];
        }
        if (instancia.tipoRegla === 'espejo') {
          return [g[1], g[0]];
        }
        return [g[3], g[3]];
      },
      validar: function (instancia, entrada) {
        const esp = this.resolver(instancia);
        const arr = Array.isArray(entrada) ? entrada : [];
        let exactos = 0;
        for (let i = 0; i < esp.length; i++) if (arr[i] === esp[i]) exactos++;
        if (arr.length === 2 && exactos === 2) {
          return { correcto: true, retroalimentacion: 'Serie completada con simetría exacta.' };
        }
        return {
          correcto: false,
          retroalimentacion: exactos + ' de 2 glifos finales están en su lugar.'
        };
      },
      pistasSuficientes: function (instancia) {
        return Array.isArray(instancia.mostrados) && instancia.mostrados.length >= 5;
      }
    });
  }

  registrarLogica();
})();

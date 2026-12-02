// === NUCLEO DE ECONOMIA, RELIQUIAS, MEJORAS, BOTIN Y TESOROS (FASE 4) ===
(function () {
  'use strict';
  const Juego = window.Juego;

  let ultimaAnimacionMonedas = 0;

  function asegurarEstadoEconomia() {
    if (!Juego.estado) return null;
    const eco = Juego.balance.ECONOMIA || {};
    if (typeof Juego.estado.monedas !== 'number') {
      Juego.estado.monedas = eco.MONEDAS_INICIALES != null ? eco.MONEDAS_INICIALES : 40;
    }
    if (typeof Juego.estado.esencia !== 'number') {
      Juego.estado.esencia = eco.ESENCIA_INICIAL != null ? eco.ESENCIA_INICIAL : 3;
    }
    if (!Array.isArray(Juego.estado.reliquiasPoseidas)) {
      Juego.estado.reliquiasPoseidas = [];
    }
    if (!Juego.estado.reliquiasEquipadas || typeof Juego.estado.reliquiasEquipadas !== 'object') {
      Juego.estado.reliquiasEquipadas = {};
    }
    if (!Juego.estado.mejorasCartas || typeof Juego.estado.mejorasCartas !== 'object') {
      Juego.estado.mejorasCartas = {};
    }
    if (!Array.isArray(Juego.estado.mejorasPersonaje)) {
      Juego.estado.mejorasPersonaje = [];
    }
    if (!Juego.estado.duplicados || typeof Juego.estado.duplicados !== 'object') {
      Juego.estado.duplicados = {};
    }
    if (!Juego.estado.ingresosRepeticiones || typeof Juego.estado.ingresosRepeticiones !== 'object') {
      Juego.estado.ingresosRepeticiones = {};
    }
    if (!Array.isArray(Juego.estado.misionesCompletadas)) {
      Juego.estado.misionesCompletadas = [];
    }
    if (!Array.isArray(Juego.estado.atajosPagados)) {
      Juego.estado.atajosPagados = [];
    }
    return Juego.estado;
  }

  function obtenerMonedas() {
    asegurarEstadoEconomia();
    return Juego.estado ? Juego.estado.monedas : 0;
  }

  function obtenerEsencia() {
    asegurarEstadoEconomia();
    return Juego.estado ? Juego.estado.esencia : 0;
  }

  function tieneMejoraExploracion(id) {
    asegurarEstadoEconomia();
    return Juego.estado && Array.isArray(Juego.estado.mejorasExploracion)
      ? Juego.estado.mejorasExploracion.includes(id)
      : false;
  }

  function actualizarBarraEconomiaUI(animar) {
    if (typeof document === 'undefined') return;
    asegurarEstadoEconomia();
    const monEl = document.getElementById('hud-monedas-valor');
    const esEl = document.getElementById('hud-esencia-valor');
    if (monEl) monEl.textContent = String(obtenerMonedas());
    if (esEl) esEl.textContent = String(obtenerEsencia());

    if (animar) {
      const barra = document.getElementById('barra-economia');
      if (barra) {
        barra.classList.remove('pulso-economia');
        void barra.offsetWidth;
        barra.classList.add('pulso-economia');
        ultimaAnimacionMonedas = Date.now();
      }
    }
  }

  function aplicarFactorTasador(monedas) {
    if (tieneMejoraExploracion('exp_ojo_tasador')) {
      return Math.round(monedas * 1.25);
    }
    return monedas;
  }

  function ganarMonedas(cantidad, claveFuente) {
    asegurarEstadoEconomia();
    let base = Math.max(0, Math.round(cantidad || 0));
    if (base <= 0) return 0;

    let factor = 1;
    if (claveFuente) {
      const rep = Juego.estado.ingresosRepeticiones[claveFuente] || 0;
      const tabla = (Juego.balance.ECONOMIA && Juego.balance.ECONOMIA.RENDIMIENTOS_DECRECIENTES) || [1, 0.75, 0.5, 0.35];
      factor = tabla[Math.min(rep, tabla.length - 1)];
      Juego.estado.ingresosRepeticiones[claveFuente] = rep + 1;
    }

    const baseConTasador = Math.round(aplicarFactorTasador(base) * factor);
    const conPasiva =
      Juego.pasivas && typeof Juego.pasivas.modificador === 'function'
        ? Juego.pasivas.modificador('economia', 'monedas_ganadas', baseConTasador, {
            monedasBase: Math.round(base * factor),
            claveFuente: claveFuente || null
          })
        : baseConTasador;
    const total = Math.max(1, conPasiva);
    Juego.estado.monedas += total;
    actualizarBarraEconomiaUI(true);
    return total;
  }

  function gastarMonedas(cantidad) {
    asegurarEstadoEconomia();
    const costo = Math.max(0, Math.round(cantidad || 0));
    if (Juego.estado.monedas < costo) return false;
    Juego.estado.monedas -= costo;
    actualizarBarraEconomiaUI(true);
    return true;
  }

  function ganarEsencia(cantidad) {
    asegurarEstadoEconomia();
    const total = Math.max(0, Math.round(cantidad || 0));
    if (total <= 0) return 0;
    Juego.estado.esencia += total;
    actualizarBarraEconomiaUI(true);
    return total;
  }

  function gastarEsencia(cantidad) {
    asegurarEstadoEconomia();
    const costo = Math.max(0, Math.round(cantidad || 0));
    if (Juego.estado.esencia < costo) return false;
    Juego.estado.esencia -= costo;
    actualizarBarraEconomiaUI(true);
    return true;
  }

  function obtenerReliquiaPorId(id) {
    return (Juego.datos.RELIQUIAS || []).find((r) => r.id === id) || null;
  }

  function otorgarReliquia(reliquiaId) {
    asegurarEstadoEconomia();
    const rel = obtenerReliquiaPorId(reliquiaId);
    if (!rel) return null;
    if (!Juego.estado.reliquiasPoseidas.includes(reliquiaId)) {
      Juego.estado.reliquiasPoseidas.push(reliquiaId);
      return { reliquia: rel, nueva: true };
    }
    // Si ya la posee, compensa en monedas + esencia para no perder valor
    const monedas = ganarMonedas(Math.round((rel.precioMonedas || 20) * 0.5), null);
    const esencia = ganarEsencia(1);
    return { reliquia: rel, nueva: false, compensacionMonedas: monedas, compensacionEsencia: esencia };
  }

  // Contrato de tesoros y cofres:
  // { tipo: 'moneda' | 'esencia' | 'reliquia', id (si es reliquia), cantidad }
  function cobrarTesoro(tesoro, claveIngreso) {
    if (!tesoro || !tesoro.tipo) return null;
    asegurarEstadoEconomia();
    const cant = Math.max(1, Number(tesoro.cantidad) || 1);

    if (tesoro.tipo === 'moneda') {
      const ganado = ganarMonedas(cant, claveIngreso || null);
      return { tipo: 'moneda', cantidad: ganado, mensaje: '+' + ganado + ' monedas' };
    }
    if (tesoro.tipo === 'esencia') {
      const bonus = tieneMejoraExploracion('exp_bolsa_alquimica') && cant >= 2 ? 1 : 0;
      const ganado = ganarEsencia(cant + bonus);
      return { tipo: 'esencia', cantidad: ganado, mensaje: '+' + ganado + ' esencia astral' };
    }
    if (tesoro.tipo === 'reliquia' && tesoro.id) {
      const res = otorgarReliquia(tesoro.id);
      if (!res) return null;
      return {
        tipo: 'reliquia',
        reliquia: res.reliquia,
        nueva: res.nueva,
        mensaje: res.nueva
          ? 'Reliquia obtenida: ' + res.reliquia.nombre
          : 'Reliquia repetida convertida en +' + res.compensacionMonedas + ' monedas y +' + res.compensacionEsencia + ' esencia'
      };
    }
    return null;
  }

  function obtenerRanurasCarta(carta) {
    if (!carta) return 1;
    const mapaRanuras = (Juego.balance.RELIQUIAS && Juego.balance.RELIQUIAS.RANURAS_POR_RAREZA) || { comun: 1, rara: 2, epica: 3 };
    return mapaRanuras[carta.rareza] || 1;
  }

  function esReliquiaCompatible(reliquia, carta) {
    if (!reliquia || !carta) return false;
    const comp = reliquia.compatibilidad || { tipo: 'universal' };
    if (comp.tipo === 'universal') return true;
    if (comp.tipo === 'cultura') return carta.cultura === comp.cultura;
    if (comp.tipo === 'elemento') {
      const els = typeof Juego.datos.obtenerElementosCarta === 'function'
        ? Juego.datos.obtenerElementosCarta(carta)
        : carta.elementos || [];
      return els.includes(comp.elemento);
    }
    return true;
  }

  function estaReliquiaEquipadaEnOtraCarta(reliquiaId, cartaIdExcluida) {
    asegurarEstadoEconomia();
    for (const [cId, lista] of Object.entries(Juego.estado.reliquiasEquipadas)) {
      if (cId !== cartaIdExcluida && Array.isArray(lista) && lista.includes(reliquiaId)) {
        return cId;
      }
    }
    return null;
  }

  function equiparReliquia(cartaId, reliquiaId) {
    asegurarEstadoEconomia();
    const carta = Juego.mapa.obtenerCartaPorId(cartaId);
    const rel = obtenerReliquiaPorId(reliquiaId);
    if (!carta || !rel) return { ok: false, error: 'Carta o reliquia inválida.' };
    if (!Juego.estado.reliquiasPoseidas.includes(reliquiaId)) {
      return { ok: false, error: 'No posees esta reliquia.' };
    }
    if (!esReliquiaCompatible(rel, carta)) {
      return { ok: false, error: 'Reliquia incompatible con esta carta.' };
    }

    const actuales = Juego.estado.reliquiasEquipadas[cartaId] || [];
    if (actuales.includes(reliquiaId)) return { ok: true };

    const ranuras = obtenerRanurasCarta(carta);
    if (actuales.length >= ranuras) {
      return { ok: false, error: 'Esta carta ya ocupa todas sus ranuras (' + ranuras + ').' };
    }

    if (rel.efecto && rel.efecto.tipo === 'afinidad_elemental') {
      const baseEls = [];
      if (carta.elemento) baseEls.push(carta.elemento);
      if (carta.elementoSecundario && !baseEls.includes(carta.elementoSecundario)) baseEls.push(carta.elementoSecundario);
      if (baseEls.length >= 2) {
        return { ok: false, error: 'Esta carta ya posee 2 elementos nativos y no admite un tercero.' };
      }
    }

    // Si estaba equipada en otra carta, se mueve limpiamente sin perderla
    const otra = estaReliquiaEquipadaEnOtraCarta(reliquiaId, cartaId);
    if (otra) {
      Juego.estado.reliquiasEquipadas[otra] = Juego.estado.reliquiasEquipadas[otra].filter((id) => id !== reliquiaId);
    }

    Juego.estado.reliquiasEquipadas[cartaId] = [...actuales, reliquiaId];
    Juego.nucleo.guardarProgreso();
    return { ok: true };
  }

  function desequiparReliquia(cartaId, reliquiaId) {
    asegurarEstadoEconomia();
    const lista = Juego.estado.reliquiasEquipadas[cartaId];
    if (!Array.isArray(lista)) return false;
    // Al desequipar, la reliquia permanece en Juego.estado.reliquiasPoseidas (nunca se pierde)
    Juego.estado.reliquiasEquipadas[cartaId] = lista.filter((id) => id !== reliquiaId);
    if (Juego.estado.reliquiasEquipadas[cartaId].length === 0) {
      delete Juego.estado.reliquiasEquipadas[cartaId];
    }
    Juego.nucleo.guardarProgreso();
    return true;
  }

  function obtenerTopeMejoraCarta(cartaId) {
    const prog = Juego.mapa.obtenerProgresoCarta(cartaId);
    const topePorNivel = (Juego.balance.ECONOMIA && Juego.balance.ECONOMIA.TOPE_MEJORA_POR_NIVEL) || 1;
    return prog.nivel * topePorNivel;
  }

  function obtenerCostoMejoraCarta(cartaId) {
    asegurarEstadoEconomia();
    const eco = Juego.balance.ECONOMIA || {};
    const nivelActual = Juego.estado.mejorasCartas[cartaId] || 0;
    return {
      monedas: (eco.COSTO_MEJORA_CARTA_MONEDAS_BASE || 20) + nivelActual * 12,
      esencia: (eco.COSTO_MEJORA_CARTA_ESENCIA_BASE || 1) + Math.floor(nivelActual / 2)
    };
  }

  function mejorarCarta(cartaId) {
    asegurarEstadoEconomia();
    const actual = Juego.estado.mejorasCartas[cartaId] || 0;
    const tope = obtenerTopeMejoraCarta(cartaId);
    if (actual >= tope) {
      return { ok: false, error: 'Alcanzaste el tope de mejora para el nivel actual de esta carta (Nv.' + tope + ').' };
    }
    const costo = obtenerCostoMejoraCarta(cartaId);
    if (obtenerMonedas() < costo.monedas || obtenerEsencia() < costo.esencia) {
      return { ok: false, error: 'Recursos insuficientes (' + costo.monedas + ' monedas y ' + costo.esencia + ' esencia).' };
    }
    gastarMonedas(costo.monedas);
    gastarEsencia(costo.esencia);
    Juego.estado.mejorasCartas[cartaId] = actual + 1;
    Juego.nucleo.guardarProgreso();
    return { ok: true, nuevoNivelMejora: actual + 1 };
  }

  function comprarMejoraPersonaje(mejoraId) {
    asegurarEstadoEconomia();
    const def = Juego.datos.MEJORAS_PERSONAJE && Juego.datos.MEJORAS_PERSONAJE[mejoraId];
    if (!def) return { ok: false, error: 'Mejora inexistente.' };
    if (Juego.estado.mejorasPersonaje.includes(mejoraId)) {
      return { ok: false, error: 'Ya posees esta mejora.' };
    }
    const jefesVencidos = Object.values(Juego.estado.progresoJefes || {}).filter((p) => p && p.derrotado).length;
    if ((def.minJefes || 0) > jefesVencidos) {
      return { ok: false, error: 'Requiere haber derrotado al menos ' + def.minJefes + ' jefe(s).' };
    }
    if (obtenerMonedas() < def.costoMonedas || obtenerEsencia() < (def.costoEsencia || 0)) {
      return { ok: false, error: 'Recursos insuficientes.' };
    }
    gastarMonedas(def.costoMonedas);
    if (def.costoEsencia) gastarEsencia(def.costoEsencia);
    Juego.estado.mejorasPersonaje.push(mejoraId);
    Juego.nucleo.guardarProgreso();
    return { ok: true };
  }

  function comprarMejoraExploracion(mejoraId) {
    asegurarEstadoEconomia();
    const def = Juego.datos.MEJORAS_EXPLORACION_ECONOMIA && Juego.datos.MEJORAS_EXPLORACION_ECONOMIA[mejoraId];
    if (!def) return { ok: false, error: 'Mejora no encontrada.' };
    if (Juego.estado.mejorasExploracion.includes(mejoraId)) {
      return { ok: false, error: 'Ya desbloqueada.' };
    }
    if ((def.minCartas || 0) > (Juego.estado.cartasObtenidas || []).length) {
      return { ok: false, error: 'Requiere ' + def.minCartas + ' cartas obtenidas.' };
    }
    if (obtenerMonedas() < def.costoMonedas || obtenerEsencia() < (def.costoEsencia || 0)) {
      return { ok: false, error: 'Recursos insuficientes.' };
    }
    gastarMonedas(def.costoMonedas);
    if (def.costoEsencia) gastarEsencia(def.costoEsencia);
    Juego.estado.mejorasExploracion.push(mejoraId);
    Juego.nucleo.guardarProgreso();
    return { ok: true };
  }

  function comprarAtajoPagable(atajoId) {
    asegurarEstadoEconomia();
    const def = (Juego.datos.ATAJOS_PAGABLES || []).find((a) => a.id === atajoId);
    if (!def) return { ok: false, error: 'Atajo inexistente.' };
    if (Juego.estado.atajosPagados.includes(atajoId)) return { ok: true };
    if (!gastarMonedas(def.costoMonedas)) {
      return { ok: false, error: 'Necesitas ' + def.costoMonedas + ' monedas.' };
    }
    Juego.estado.atajosPagados.push(atajoId);
    Juego.nucleo.guardarProgreso();
    return { ok: true };
  }

  function registrarDuplicadoCarta(cartaId, cantidad) {
    asegurarEstadoEconomia();
    if (!cartaId) return 0;
    const prev = Juego.estado.duplicados[cartaId] || 0;
    Juego.estado.duplicados[cartaId] = prev + (cantidad || 1);
    return Juego.estado.duplicados[cartaId];
  }

  function valorVentaDuplicado(carta) {
    const tabla = (Juego.balance.ECONOMIA && Juego.balance.ECONOMIA.VENTA_DUPLICADO_POR_RAREZA) || { comun: 12, rara: 25, epica: 50 };
    const base = tabla[carta ? carta.rareza : 'comun'] || 12;
    return aplicarFactorTasador(base);
  }

  function venderDuplicado(cartaId) {
    asegurarEstadoEconomia();
    const cant = Juego.estado.duplicados[cartaId] || 0;
    if (cant <= 0) return null;
    const carta = Juego.mapa.obtenerCartaPorId(cartaId);
    if (!carta) return null;
    Juego.estado.duplicados[cartaId] = cant - 1;
    if (Juego.estado.duplicados[cartaId] <= 0) delete Juego.estado.duplicados[cartaId];
    const monedas = ganarMonedas(valorVentaDuplicado(carta), null);
    const esencia = ganarEsencia(carta.rareza === 'epica' ? 2 : 1);
    Juego.nucleo.guardarProgreso();
    return { monedas, esencia, carta };
  }

  function venderTodosDuplicados() {
    asegurarEstadoEconomia();
    let totalM = 0;
    let totalE = 0;
    let vendidos = 0;
    for (const [cartaId, cant] of Object.entries({ ...Juego.estado.duplicados })) {
      const carta = Juego.mapa.obtenerCartaPorId(cartaId);
      if (!carta || cant <= 0) continue;
      totalM += valorVentaDuplicado(carta) * cant;
      totalE += (carta.rareza === 'epica' ? 2 : 1) * cant;
      vendidos += cant;
      delete Juego.estado.duplicados[cartaId];
    }
    if (vendidos === 0) return { vendidos: 0, monedas: 0, esencia: 0 };
    Juego.estado.monedas += totalM;
    Juego.estado.esencia += totalE;
    actualizarBarraEconomiaUI(true);
    Juego.nucleo.guardarProgreso();
    return { vendidos, monedas: totalM, esencia: totalE };
  }

  function otorgarBotinDuelo(rivalCarta) {
    asegurarEstadoEconomia();
    const rareza = rivalCarta && rivalCarta.rareza ? rivalCarta.rareza : 'comun';
    const tabla = (Juego.datos.BOTIN_DUELO && Juego.datos.BOTIN_DUELO.porRareza && Juego.datos.BOTIN_DUELO.porRareza[rareza]) || { monedas: 18, esencia: 1, probReliquia: 0.1, poolReliquias: [] };
    const clave = 'duelo_' + (rivalCarta ? rivalCarta.id : rareza);
    const monedas = ganarMonedas(tabla.monedas, clave);
    const esencia = ganarEsencia(tabla.esencia);
    let reliquiaRes = null;
    if (tabla.poolReliquias && tabla.poolReliquias.length > 0 && Math.random() < (tabla.probReliquia || 0)) {
      const candidatas = tabla.poolReliquias.filter((id) => !Juego.estado.reliquiasPoseidas.includes(id));
      if (candidatas.length > 0) {
        const elegida = candidatas[Math.floor(Math.random() * candidatas.length)];
        reliquiaRes = otorgarReliquia(elegida);
      }
    }
    const partes = ['+' + monedas + ' monedas', '+' + esencia + ' esencia'];
    if (reliquiaRes && reliquiaRes.reliquia) {
      partes.push('Reliquia: ' + reliquiaRes.reliquia.nombre);
    }
    return { monedas, esencia, reliquiaRes, texto: 'Botín: ' + partes.join(', ') + '.' };
  }

  function otorgarBotinJefe(jefe, counterCompleto) {
    asegurarEstadoEconomia();
    const cfg = (Juego.datos.BOTIN_JEFE && Juego.datos.BOTIN_JEFE[jefe.id]) || { monedas: 55, esencia: 4 };
    const bonoMonedas = counterCompleto ? (Juego.balance.BONO_COUNTER_COMPLETO_MONEDAS || 25) : 0;
    const monedas = ganarMonedas(cfg.monedas + bonoMonedas, 'jefe_' + jefe.id);
    const bonusAlambique = tieneMejoraExploracion('exp_bolsa_alquimica') ? 1 : 0;
    const esencia = ganarEsencia(cfg.esencia + bonusAlambique);

    let reliquiaRes = null;
    const pool = [...(cfg.reliquiasPrimeraVictoria || []), ...(cfg.poolReliquiasRepetido || [])];
    const noPoseida = pool.find((id) => !Juego.estado.reliquiasPoseidas.includes(id));
    if (noPoseida) {
      reliquiaRes = otorgarReliquia(noPoseida);
    }

    const partes = ['+' + monedas + ' monedas', '+' + esencia + ' esencia'];
    if (bonoMonedas > 0) partes.push('incluye +' + bonoMonedas + ' por Counter completo');
    if (reliquiaRes && reliquiaRes.reliquia) partes.push('Reliquia: ' + reliquiaRes.reliquia.nombre);
    return { monedas, esencia, reliquiaRes, texto: 'Botín del jefe: ' + partes.join(', ') + '.' };
  }

  function obtenerInventarioTienda(tiendaId) {
    asegurarEstadoEconomia();
    const tienda = (Juego.datos.TIENDAS && Juego.datos.TIENDAS[tiendaId]) || null;
    if (!tienda) return [];
    const numCartas = (Juego.estado.cartasObtenidas || []).length;
    const numJefes = Object.values(Juego.estado.progresoJefes || {}).filter((p) => p && p.derrotado).length;

    return (tienda.articulos || [])
      .filter((a) => numCartas >= (a.minCartas || 0) && numJefes >= (a.minJefes || 0))
      .map((a) => {
        const ajustarPrecio = (p) =>
          typeof p === 'number' && p > 0 && Juego.pasivas && typeof Juego.pasivas.modificador === 'function'
            ? Juego.pasivas.modificador('economia', 'precio_monedas', p)
            : p;
        if (a.tipo === 'reliquia') {
          const rel = obtenerReliquiaPorId(a.reliquiaId);
          return rel
            ? {
                ...a,
                nombre: rel.nombre,
                rareza: rel.rareza,
                descripcion: rel.descripcion,
                precioMonedas: ajustarPrecio(rel.precioMonedas),
                precioEsencia: rel.precioEsencia || 0,
                yaPoseido: Juego.estado.reliquiasPoseidas.includes(rel.id)
              }
            : null;
        }
        return { ...a, precioMonedas: ajustarPrecio(a.precioMonedas), yaPoseido: false };
      })
      .filter(Boolean);
  }

  function comprarArticuloTienda(tiendaId, articuloId) {
    const lista = obtenerInventarioTienda(tiendaId);
    const art = lista.find((item) => item.id === articuloId);
    if (!art) return { ok: false, error: 'Artículo no disponible.' };
    if (art.yaPoseido && !art.repetible) return { ok: false, error: 'Ya posees esta reliquia.' };
    if (obtenerMonedas() < (art.precioMonedas || 0) || obtenerEsencia() < (art.precioEsencia || 0)) {
      return { ok: false, error: 'Recursos insuficientes.' };
    }

    gastarMonedas(art.precioMonedas || 0);
    if (art.precioEsencia) gastarEsencia(art.precioEsencia);

    if (art.tipo === 'reliquia') {
      otorgarReliquia(art.reliquiaId);
    } else if (art.tipo === 'esencia') {
      ganarEsencia(art.cantidad || 1);
    }
    Juego.nucleo.guardarProgreso();
    return { ok: true, articulo: art };
  }

  function evaluarYReclamarMisiones(npcId) {
    asegurarEstadoEconomia();
    const list = (Juego.datos.MISIONES_NPC || []).filter((m) => !npcId || m.npcId === npcId);
    const completadasAhora = [];
    for (const m of list) {
      if (Juego.estado.misionesCompletadas.includes(m.id)) continue;
      if (Juego.mapa && typeof Juego.mapa.evaluarCondicionGenerica === 'function' && Juego.mapa.evaluarCondicionGenerica(m.condicion)) {
        Juego.estado.misionesCompletadas.push(m.id);
        const res = cobrarTesoro(m.recompensa, 'mision_' + m.id);
        completadasAhora.push({ mision: m, resultado: res });
      }
    }
    if (completadasAhora.length > 0) Juego.nucleo.guardarProgreso();
    return completadasAhora;
  }

  // Envolver otorgarCarta de forma segura para contabilizar duplicados vendibles sin editar personaje.js
  if (Juego.mapa && typeof Juego.mapa.otorgarCarta === 'function' && !Juego.mapa._otorgarCartaConDuplicados) {
    const origOtorgar = Juego.mapa.otorgarCarta;
    Juego.mapa.otorgarCarta = function (cartaId) {
      const res = origOtorgar.apply(this, arguments);
      if (res && res.nueva === false) {
        registrarDuplicadoCarta(cartaId, 1);
      }
      return res;
    };
    Juego.mapa._otorgarCartaConDuplicados = true;
  }

  Juego.economia = {
    asegurarEstadoEconomia: asegurarEstadoEconomia,
    obtenerMonedas: obtenerMonedas,
    obtenerEsencia: obtenerEsencia,
    ganarMonedas: ganarMonedas,
    gastarMonedas: gastarMonedas,
    ganarEsencia: ganarEsencia,
    gastarEsencia: gastarEsencia,
    actualizarBarraEconomiaUI: actualizarBarraEconomiaUI,
    obtenerReliquiaPorId: obtenerReliquiaPorId,
    otorgarReliquia: otorgarReliquia,
    cobrarTesoro: cobrarTesoro,
    obtenerRanurasCarta: obtenerRanurasCarta,
    esReliquiaCompatible: esReliquiaCompatible,
    estaReliquiaEquipadaEnOtraCarta: estaReliquiaEquipadaEnOtraCarta,
    equiparReliquia: equiparReliquia,
    desequiparReliquia: desequiparReliquia,
    obtenerTopeMejoraCarta: obtenerTopeMejoraCarta,
    obtenerCostoMejoraCarta: obtenerCostoMejoraCarta,
    mejorarCarta: mejorarCarta,
    comprarMejoraPersonaje: comprarMejoraPersonaje,
    comprarMejoraExploracion: comprarMejoraExploracion,
    comprarAtajoPagable: comprarAtajoPagable,
    registrarDuplicadoCarta: registrarDuplicadoCarta,
    valorVentaDuplicado: valorVentaDuplicado,
    venderDuplicado: venderDuplicado,
    venderTodosDuplicados: venderTodosDuplicados,
    otorgarBotinDuelo: otorgarBotinDuelo,
    otorgarBotinJefe: otorgarBotinJefe,
    obtenerInventarioTienda: obtenerInventarioTienda,
    comprarArticuloTienda: comprarArticuloTienda,
    evaluarYReclamarMisiones: evaluarYReclamarMisiones
  };
})();

// === MOTOR CENTRAL DE HABILIDADES PASIVAS DE PERSONAJES BASE (FASE 6) ===
(function () {
  'use strict';
  const Juego = window.Juego;

  function obtenerPersonajeActivo(personajeIdOpcional) {
    const id =
      personajeIdOpcional ||
      (Juego.estado && Juego.estado.personajeBaseId) ||
      'generico';
    if (Juego.datos && typeof Juego.datos.obtenerPersonajeBasePorId === 'function') {
      return Juego.datos.obtenerPersonajeBasePorId(id);
    }
    return (Juego.datos && Juego.datos.PERSONAJE_GENERICO) || null;
  }

  function obtenerPasivaActiva(personajeIdOpcional, contexto) {
    if (contexto && contexto.pasivaId && Juego.datos.PASIVAS && Juego.datos.PASIVAS[contexto.pasivaId]) {
      return Juego.datos.PASIVAS[contexto.pasivaId];
    }
    const pj = obtenerPersonajeActivo(
      (contexto && contexto.personajeId) || personajeIdOpcional
    );
    if (!pj || !pj.pasivaId) return null;
    return (Juego.datos.PASIVAS && Juego.datos.PASIVAS[pj.pasivaId]) || null;
  }

  function cfgPasivas(clave) {
    return (Juego.config && Juego.config.PASIVAS && Juego.config.PASIVAS[clave]) || {};
  }

  function modificador(ambito, clave, valorBase, contexto) {
    const pasiva = obtenerPasivaActiva(null, contexto);
    const numBase = typeof valorBase === 'number' ? valorBase : 0;
    if (!pasiva || pasiva.ambito !== ambito) return valorBase;

    if (ambito === 'exploracion' && clave === 'radio_destello_oculto' && pasiva.id === 'pasiva_rastreador') {
      const cfg = cfgPasivas('RASTREADOR');
      const tope = cfg.topeRadioTotal || 6;
      return Math.min(tope, Math.max(0, numBase + (cfg.radioExtra || 0)));
    }

    if (ambito === 'exploracion' && clave === 'radio_luz_cueva' && pasiva.id === 'pasiva_aventurero') {
      const cfg = cfgPasivas('AVENTURERO');
      const extraBase = Math.max(0, (contexto && contexto.extraAcumulado) || 0);
      const extraCapado = Math.min(cfg.topeRadioLuzExtra || 24, extraBase + (cfg.radioLuzExtra || 0));
      return Math.round(numBase - extraBase + extraCapado);
    }

    if (ambito === 'exploracion' && clave === 'duracion_paso' && pasiva.id === 'pasiva_aventurero') {
      const cfg = cfgPasivas('AVENTURERO');
      const factor = Math.max(cfg.topeFactorDuracionPasoMin || 0.78, cfg.factorDuracionPaso || 0.85);
      return Number((numBase * factor).toFixed(4));
    }

    if (ambito === 'exploracion' && clave === 'sitios_marcados_entrada' && pasiva.id === 'pasiva_cartografo') {
      const cfg = cfgPasivas('CARTOGRAFO');
      return Math.min(cfg.topeSitiosMarcados || 2, Math.max(numBase, cfg.sitiosMarcadosAlEntrar || 1));
    }

    if (ambito === 'puzles' && clave === 'nivel_pista_primer_paso' && pasiva.id === 'pasiva_erudito') {
      const cfg = cfgPasivas('ERUDITO');
      const tope = cfg.topeNivelPrimerPaso || 2;
      return Math.min(tope, Math.max(numBase, cfg.nivelPrimerPaso || 2));
    }

    if (ambito === 'puzles' && clave === 'bono_descifrado_glifos' && pasiva.id === 'pasiva_erudito') {
      const base = Math.max(0, Math.min(1, numBase));
      if (base >= 1) return 1;
      return Number(Math.min(0.85, base + 0.25).toFixed(4));
    }

    if (ambito === 'economia' && clave === 'monedas_ganadas' && pasiva.id === 'pasiva_mercader') {
      const cfg = cfgPasivas('MERCADER');
      const pct = Math.min(cfg.topeBonoMonedasPct || 25, cfg.bonoMonedasPct || 12);
      const refBase = Math.max(1, (contexto && contexto.monedasBase) || numBase);
      const topeGlobal = Math.round(refBase * (cfg.topeMultiplicadorMonedasGlobal || 1.45));
      const calculado = Math.round(numBase * (1 + pct / 100));
      return Math.max(numBase > 0 ? 1 : 0, Math.min(topeGlobal, calculado));
    }

    if (ambito === 'economia' && clave === 'precio_monedas' && pasiva.id === 'pasiva_mercader') {
      if (numBase <= 0) return 0;
      const cfg = cfgPasivas('MERCADER');
      const desc = Math.min(cfg.topeDescuentoPreciosPct || 20, cfg.descuentoPreciosPct || 10);
      return Math.max(1, Math.round(numBase * (1 - desc / 100)));
    }

    if (ambito === 'progresion' && clave === 'xp_jefe' && pasiva.id === 'pasiva_estratega') {
      if (numBase <= 0) return 0;
      const cfg = cfgPasivas('ESTRATEGIA');
      const xpBase = Math.max(1, (contexto && contexto.xpBaseSinBonos) || numBase);
      const pct = cfg.bonoXpJefePct || 20;
      const calculado = Math.round(numBase + (xpBase * pct) / 100);
      const topeAbs = Math.round(xpBase * (1 + (cfg.topeBonoXpTotalPct || 45) / 100));
      return Math.min(topeAbs, calculado);
    }

    return valorBase;
  }

  function aplicarEfectoEntradaMapa(mapa) {
    if (!mapa || !Juego.estado) return 0;
    const pasiva = obtenerPasivaActiva();
    if (!pasiva || pasiva.id !== 'pasiva_cartografo') return 0;

    if (!Array.isArray(Juego.estado.mapasReveladosCartografo)) {
      Juego.estado.mapasReveladosCartografo = [];
    }
    if (Juego.estado.mapasReveladosCartografo.includes(mapa.id)) return 0;
    Juego.estado.mapasReveladosCartografo.push(mapa.id);

    const cantidadMax = modificador('exploracion', 'sitios_marcados_entrada', 0);
    if (cantidadMax <= 0) return 0;

    const sitios =
      Juego.mapa && typeof Juego.mapa.obtenerSitiosEnMapa === 'function'
        ? Juego.mapa.obtenerSitiosEnMapa(mapa.id)
        : (Juego.datos.SITIOS || []).filter((s) => s.mapa === mapa.id);

    let marcados = 0;
    for (const s of sitios) {
      if (marcados >= cantidadMax) break;
      if (Juego.mapa && typeof Juego.mapa.esSitioDescubierto === 'function' && Juego.mapa.esSitioDescubierto(s.id)) {
        continue;
      }
      if (s.posicion && Juego.mapa && typeof Juego.mapa.agregarMarcadorMinimapa === 'function') {
        Juego.mapa.agregarMarcadorMinimapa({
          id: 'carto_' + mapa.id + '_' + s.id,
          mapa: mapa.id,
          x: s.posicion.x,
          y: s.posicion.y,
          etiqueta: 'Hito señalado: ' + s.nombre,
          color: '#38bdf8'
        });
        marcados++;
      }
    }
    return marcados;
  }

  function inyectarPasivaEnResumenCombate(resumen) {
    const out = resumen || { statsTotales: { ataque: 0, defensa: 0, vida: 0 }, habilidadesActivas: [], habilidadesPasivas: [] };
    if (!Array.isArray(out.habilidadesPasivas)) out.habilidadesPasivas = [];
    const pasiva = obtenerPasivaActiva();
    if (!pasiva || pasiva.ambito !== 'duelo' || !pasiva.efectoDeclarativo) return out;

    const cfg = cfgPasivas(pasiva.configClave);
    const efectoId = pasiva.efectoDeclarativo.efecto;
    const valorCfg = cfg.valor || 1;
    const topeEf = cfg.topeValor || valorCfg;
    const duracion = Math.min(cfg.topeDuracion || cfg.duracion || 99, cfg.duracion || 99);

    const existente = out.habilidadesPasivas.find((h) => h && h.efecto === efectoId);
    if (existente) {
      existente.valor = Math.min(topeEf, (existente.valor || 0) + valorCfg);
      existente.duracion = Math.max(existente.duracion || 1, duracion);
      existente.itemNombre = (existente.itemNombre || 'Equipo') + ' + ' + pasiva.nombre;
    } else {
      out.habilidadesPasivas.push({
        id: pasiva.id,
        nombre: pasiva.nombre,
        tipo: 'pasiva',
        efecto: efectoId,
        valor: Math.min(topeEf, valorCfg),
        duracion: duracion,
        inmutable: true,
        origen: 'personaje_base',
        itemNombre: 'Oficio base'
      });
    }
    out.pasivaBase = obtenerResumenPasivaUI();
    return out;
  }

  function obtenerResumenPasivaUI(personajeIdOpcional) {
    const pj = obtenerPersonajeActivo(personajeIdOpcional);
    const pasiva = obtenerPasivaActiva(personajeIdOpcional);
    if (!pasiva) {
      return {
        personajeId: pj ? pj.id : 'generico',
        nombre: 'Sin pasiva fija',
        icono: '👤',
        ambito: 'general',
        resumenCorto: 'Personaje genérico de partida previa (sin bonificación pasiva).',
        descripcion: 'Puedes elegir un personaje base desde el aviso inicial o en Personaje cuando corresponda.',
        tope: 'Sin bonificación.'
      };
    }
    return {
      id: pasiva.id,
      personajeId: pj ? pj.id : null,
      nombre: pasiva.nombre,
      icono: pasiva.icono || '★',
      ambito: pasiva.ambito,
      resumenCorto: pasiva.resumenCorto,
      descripcion: pasiva.descripcion,
      tope: pasiva.tope
    };
  }

  Juego.pasivas = Object.assign(Juego.pasivas || {}, {
    obtenerPersonajeActivo: obtenerPersonajeActivo,
    obtenerPasivaActiva: obtenerPasivaActiva,
    modificador: modificador,
    aplicarEfectoEntradaMapa: aplicarEfectoEntradaMapa,
    inyectarPasivaEnResumenCombate: inyectarPasivaEnResumenCombate,
    obtenerResumenPasivaUI: obtenerResumenPasivaUI
  });
})();

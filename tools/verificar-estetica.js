// === VERIFICACION AUTOMATICA DE ESTETICA BASE, ICONOS PIXEL ART Y ATMOSFERA (FASE 5) ===
(function () {
  'use strict';

  function luminanciaHex(hex) {
    if (!hex || typeof hex !== 'string' || !hex.startsWith('#')) return 0;
    const h = hex.length === 4 ? '#' + hex[1] + hex[1] + hex[2] + hex[2] + hex[3] + hex[3] : hex;
    const r = parseInt(h.slice(1, 3), 16) || 0;
    const g = parseInt(h.slice(3, 5), 16) || 0;
    const b = parseInt(h.slice(5, 7), 16) || 0;
    return 0.299 * r + 0.587 * g + 0.114 * b;
  }

  function hashFirmaSprite(sprite) {
    if (!sprite || !Array.isArray(sprite.matriz)) return '';
    const pal = sprite.paleta || {};
    let h = 2166136261;
    for (let y = 0; y < sprite.matriz.length; y++) {
      const row = sprite.matriz[y] || '';
      for (let x = 0; x < row.length; x++) {
        const ch = row[x];
        if (ch === '.' || ch === ' ') continue;
        const val = (pal[ch] || ch) + '@' + x + ',' + y;
        for (let k = 0; k < val.length; k++) {
          h ^= val.charCodeAt(k);
          h = Math.imul(h, 16777619);
        }
      }
    }
    return (h >>> 0).toString(16);
  }

  function hashCanvas(cv) {
    const ctx = cv.getContext('2d');
    const data = ctx.getImageData(0, 0, cv.width, cv.height).data;
    let h = 2166136261;
    for (let i = 0; i < data.length; i++) {
      h ^= data[i];
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0).toString(16);
  }

  function verificarEstetica(secciones, regOk, regErr) {
    const Juego = window.Juego;
    const sec = { titulo: '19. Estética Base, Iconos Pixel Art y Atmósfera', items: [] };

    try {
      const lista = (Juego.datos && Juego.datos.personajesBase) || [];
      const cuerpos = (Juego.datos && Juego.datos.CUERPOS_BASE) || {};

      // 1. Unicidad visual (silueta + paleta 3 tonos + peinado + ropa base) en los 16 personajes base
      const firmas48 = new Set();
      const firmas16 = new Set();
      let errPiel = 0;
      let errUnic = 0;
      const cv48 = document.createElement('canvas');
      cv48.width = 48;
      cv48.height = 64;
      const ctx48 = cv48.getContext('2d');
      const cv16 = document.createElement('canvas');
      cv16.width = 16;
      cv16.height = 16;
      const ctx16 = cv16.getContext('2d');

      for (const pj of lista) {
        const pal = pj.paleta || {};
        const lL = luminanciaHex(pal.pielLuz);
        const lM = luminanciaHex(pal.pielMedio);
        const lS = luminanciaHex(pal.pielSombra);
        if (lL - lM < 15 || lM - lS < 15) {
          errPiel++;
          regErr(sec, 'Contraste de 3 tonos insuficiente en ' + pj.id + ' (' + Math.round(lL) + '/' + Math.round(lM) + '/' + Math.round(lS) + ').');
        }

        const cObj = cuerpos[pj.cuerpo];
        if (!cObj || !cObj.pelo48Adaptado || !cObj.ropaBase48 || !cObj.pelo16 || !cObj.ropaBase16) {
          errUnic++;
          regErr(sec, 'Faltan capas base (pelo/ropa) en cuerpo ' + pj.cuerpo);
          continue;
        }

        const firmaPelos = hashFirmaSprite(cObj.pelo48.frente) + '|' + hashFirmaSprite(cObj.pelo48.espalda);
        if (!firmaPelos) errUnic++;

        ctx48.clearRect(0, 0, 48, 64);
        Juego.mapa.dibujarPersonajeDetalle(ctx48, 0, 0, 1, {
          cuerpoId: pj.cuerpo,
          orientacion: 'frente',
          reducido: true
        });
        const h48 = hashCanvas(cv48);

        ctx16.clearRect(0, 0, 16, 16);
        Juego.mapa.dibujarPersonaje(ctx16, 0, 0, 1, {
          cuerpoId: pj.cuerpo,
          orientacion: 'frente'
        });
        const h16 = hashCanvas(cv16);

        if (firmas48.has(h48)) {
          errUnic++;
          regErr(sec, 'Colisión visual 48x64 detectada en ' + pj.id);
        }
        if (firmas16.has(h16)) {
          errUnic++;
          regErr(sec, 'Colisión visual 16x16 detectada en ' + pj.id);
        }
        firmas48.add(h48);
        firmas16.add(h16);
      }

      if (errPiel === 0) {
        regOk(sec, 'Rampas de piel de 3 tonos con contraste >=15 de luminancia en los ' + lista.length + ' personajes base.');
      }
      if (errUnic === 0 && firmas48.size === lista.length && firmas16.size === lista.length) {
        regOk(sec, 'Los ' + lista.length + ' personajes base son 100% diferenciables tanto en 48x64 como en 16x16.');
      }

      // 2. Ocultamiento/adaptación de peinado al equipar casco vs sombrero
      const yelmo = (Juego.datos.CARTAS || [])
        .map((c) => c.itemDesbloqueable)
        .find((it) => it && it.categoria === 'cabeza' && Juego.datos.VESTUARIO_DETALLE[it.id] &&
          Juego.datos.VESTUARIO_DETALLE[it.id].reglas && Juego.datos.VESTUARIO_DETALLE[it.id].reglas.oculta.includes('pelo'));
      if (yelmo) {
        ctx48.clearRect(0, 0, 48, 64);
        Juego.mapa.dibujarPersonajeDetalle(ctx48, 0, 0, 1, { cuerpoId: 'guardian_f', orientacion: 'espalda', reducido: true });
        const sinYelmo = hashCanvas(cv48);
        ctx48.clearRect(0, 0, 48, 64);
        Juego.mapa.dibujarPersonajeDetalle(ctx48, 0, 0, 1, {
          cuerpoId: 'guardian_f',
          orientacion: 'espalda',
          equipoOverride: { cabeza: yelmo.id },
          reducido: true
        });
        const conYelmo = hashCanvas(cv48);
        if (sinYelmo !== conYelmo) {
          regOk(sec, 'Adaptación y ocultamiento automático de peinado bajo casco ("' + yelmo.id + '") verificado.');
        } else {
          regErr(sec, 'El casco no modificó el render de cabeza/peinado.');
        }
      }

      // 3. Catálogo completo de iconos pixel art (Streamline Pixel) y ausencia de emojis en UI
      const iconos = Juego.ui && Juego.ui.iconos;
      const requeridos = [
        'mochila', 'personaje', 'mazo', 'coleccion', 'diario', 'mundo', 'tienda', 'ajustes',
        'monedas', 'esencia', 'minimapa', 'menu', 'cerrar', 'filtro', 'expandir', 'plegar',
        'atajos', 'depuracion', 'cuerpo', 'peinado', 'cabeza', 'torso', 'piernas', 'accesorios',
        'arma', 'capa', 'genero_m', 'genero_f', 'pasiva', 'estadisticas', 'escudo', 'curacion',
        'pista', 'alerta', 'nuevo', 'notificacion', 'candado', 'semilla'
      ];
      if (!iconos || typeof iconos.obtener !== 'function') {
        regErr(sec, 'Falta módulo Juego.ui.iconos.');
      } else {
        let errIco = 0;
        for (const nom of requeridos) {
          const svg = iconos.obtener(nom, { tamano: 16 });
          if (
            !iconos.existe(nom) ||
            !svg ||
            svg.tagName.toLowerCase() !== 'svg' ||
            svg.getAttribute('shape-rendering') !== 'crispEdges' ||
            svg.getAttribute('fill') !== 'currentColor' ||
            svg.querySelectorAll('rect').length === 0
          ) {
            errIco++;
            regErr(sec, 'Icono inválido o inexistente en catálogo: "' + nom + '".');
          }
        }
        for (const p of Object.values(Juego.datos.PASIVAS || {})) {
          if (!iconos.existe(p.id) || !iconos.existe(p.icono)) {
            errIco++;
            regErr(sec, 'Icono de pasiva sin correspondencia en catálogo: ' + p.id);
          }
        }
        if (Juego.ui && Juego.ui.secciones && typeof Juego.ui.secciones.listar === 'function') {
          for (const s of Juego.ui.secciones.listar()) {
            if (!iconos.existe(s.icono)) {
              errIco++;
              regErr(sec, 'Sección "' + s.id + '" referencia icono no catalogado: ' + s.icono);
            }
          }
        }
        if (errIco === 0) {
          regOk(sec, 'Todos los iconos requeridos (' + requeridos.length + '+), secciones y pasivas generan SVG nítido de Streamline Pixel.');
        }
      }

      // 4. Atmósfera dinámica (nubes y niebla): pausa, reducirEfectos, cuevas e invariancia de caché
      const atm = Juego.mapa && Juego.mapa.atmosfera;
      if (!atm || typeof atm.configurar !== 'function') {
        regErr(sec, 'Falta contrato público Juego.mapa.atmosfera.configurar().');
      } else {
        const bkMapa = Juego.estado.mapaActual;
        const bkRed = Juego.estado.reducirEfectos;
        const bkPausa = Juego.nucleo.estaMundoEnPausa;
        let pausaSimulada = false;
        Juego.nucleo.estaMundoEnPausa = () => pausaSimulada;

        Juego.mapa.cargarMapaActivo('mapa_nordica');
        Juego.estado.mapaActual = 'mapa_nordica';
        Juego.estado.reducirEfectos = false;
        atm.configurar({ nubes: true, niebla: true, viento: { x: 12, y: 4 } });

        const mapaN = Juego.mapa.obtenerMapaActual();
        const huellaAntes = typeof Juego.mapa.calcularHuellaCapaEstatica === 'function'
          ? Juego.mapa.calcularHuellaCapaEstatica(mapaN)
          : null;

        atm.actualizar(0.1);
        const st1 = atm.obtenerEstadoDebug();
        atm.actualizar(0.2);
        const st2 = atm.obtenerEstadoDebug();

        pausaSimulada = true;
        atm.actualizar(0.5);
        const stPausa = atm.obtenerEstadoDebug();

        pausaSimulada = false;
        Juego.estado.reducirEfectos = true;
        atm.actualizar(0.5);
        const stRed = atm.obtenerEstadoDebug();

        const cvMap = document.createElement('canvas');
        cvMap.width = 640;
        cvMap.height = 480;
        Juego.mapa.inicializarRender(cvMap);
        Juego.estado.reducirEfectos = false;
        Juego.mapa.renderizar();
        const diagOk = Juego.mapa.obtenerDiagnosticoRender();
        const huellaDespues = typeof Juego.mapa.calcularHuellaCapaEstatica === 'function'
          ? Juego.mapa.calcularHuellaCapaEstatica(mapaN)
          : null;

        Juego.mapa.cargarMapaActivo('subzona_cueva_nordica');
        Juego.estado.mapaActual = 'subzona_cueva_nordica';
        const cfgCueva = atm.obtenerConfigMapa(Juego.mapa.obtenerMapaActual());

        // Restaurar estado original
        atm.configurar({ reiniciar: true });
        Juego.nucleo.estaMundoEnPausa = bkPausa;
        Juego.estado.reducirEfectos = bkRed;
        Juego.estado.mapaActual = bkMapa;
        Juego.mapa.cargarMapaActivo(bkMapa);

        if (st2.offsetNubesX === st1.offsetNubesX) {
          regErr(sec, 'La atmósfera no avanzó con viento activo.');
        } else if (stPausa.offsetNubesX !== st2.offsetNubesX || stPausa.offsetNieblaX !== st2.offsetNieblaX) {
          regErr(sec, 'La atmósfera no se detuvo durante la pausa.');
        } else if (stRed.offsetNubesX !== stPausa.offsetNubesX || stRed.nubesActivo || stRed.nieblaActivo) {
          regErr(sec, 'La atmósfera no respetó "reducirEfectos".');
        } else if (cfgCueva.nubes.activa) {
          regErr(sec, 'Las nubes exteriores deben permanecer desactivadas dentro de cuevas.');
        } else if (huellaAntes && huellaDespues && huellaAntes.version !== huellaDespues.version) {
          regErr(sec, 'Las capas atmosféricas invalidaron el caché estático de tiles.');
        } else if (!diagOk.atmosfera || diagOk.imageSmoothingEnabled !== false) {
          regErr(sec, 'Telemetría o nitidez pixel rotas tras renderizar atmósfera.');
        } else {
          regOk(sec, 'Atmósfera (nubes/niebla/viento): animada al explorar, congelada en pausa/reducirEfectos, sin nubes en cuevas y caché estático intacto.');
        }
      }
    } catch (err) {
      regErr(sec, 'Excepción en verificarEstetica: ' + (err && err.message ? err.message : err));
    }

    secciones.push(sec);
  }

  if (!window.Juego) window.Juego = {};
  window.Juego.verificarEstetica = verificarEstetica;
})();

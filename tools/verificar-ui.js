// === VERIFICACION AUTOMATICA DE INTERFAZ Y CONTRATOS UI (FASE 5) ===
(function () {
  'use strict';

  function verificarUI(secciones, regOk, regErr) {
    const Juego = window.Juego;
    const secUI = { titulo: '16. Interfaz Progresiva, Secciones y Render', items: [] };

    try {
      // 1. Compatibilidad de guardado y campos aditivos
      if (!Juego.config || Juego.config.STORAGE_KEY !== 'mitocartas_progreso_v1') {
        regErr(secUI, 'STORAGE_KEY debe mantenerse en "mitocartas_progreso_v1".');
      } else {
        regOk(secUI, 'STORAGE_KEY conservado intacto ("mitocartas_progreso_v1").');
      }

      if (!Juego.estado) {
        regErr(secUI, 'Juego.estado no inicializado.');
        secciones.push(secUI);
        return;
      }

      const camposRequeridos = [
        'mercaderesConocidos',
        'historialDialogos',
        'pistasVistas',
        'novedadesSecciones',
        'preferenciasUI'
      ];
      const faltantesEstado = camposRequeridos.filter((k) => !(k in Juego.estado));
      if (faltantesEstado.length > 0) {
        regErr(secUI, 'Faltan campos aditivos en Juego.estado: ' + faltantesEstado.join(', '));
      } else {
        regOk(secUI, 'Campos aditivos de persistencia UI presentes en Juego.estado.');
      }

      // 2. Contratos publicos Juego.ui.secciones y Juego.ui.componentes
      const apiSec = Juego.ui && Juego.ui.secciones;
      const metodosSec = ['registrar', 'obtener', 'listar', 'abrir', 'cerrar', 'alternar', 'activa', 'estaAbierta', 'marcarNovedad', 'refrescarBarra'];
      if (!apiSec || metodosSec.some((m) => typeof apiSec[m] !== 'function')) {
        regErr(secUI, 'Contrato Juego.ui.secciones incompleto.');
      } else {
        regOk(secUI, 'Contrato público Juego.ui.secciones completo (10 métodos).');
      }

      const apiComp = Juego.ui && Juego.ui.componentes;
      const metodosComp = ['registrar', 'montar', 'existe', 'listar'];
      if (!apiComp || metodosComp.some((m) => typeof apiComp[m] !== 'function')) {
        regErr(secUI, 'Contrato Juego.ui.componentes incompleto.');
      } else {
        regOk(secUI, 'Contrato público Juego.ui.componentes completo ("semilla" disponible: ' + apiComp.existe('semilla') + ').');
      }

      // 3. Sandbox DOM oculto para montar secciones y verificar renderizado sin errores
      const backupMerc = Array.isArray(Juego.estado.mercaderesConocidos) ? Juego.estado.mercaderesConocidos.slice() : [];
      const backupModal = Juego.estado.pestanaActiva;
      const sandbox = document.createElement('div');
      sandbox.style.display = 'none';
      sandbox.innerHTML =
        '<div id="notificacion-cola"></div>' +
        '<button id="btn-cola-avisos" class="oculto"></button>' +
        '<div id="hud-sup-izq"><div id="hud-mapa-nombre-chip"><strong id="mapa-nombre-actual"></strong><span id="mapa-detalle-actual"></span><span id="mapa-contador-cartas"></span></div><div id="hud-ayuda-contextual" class="oculto"></div></div>' +
        '<div id="hud-sup-der"><button id="btn-toggle-minimapa"></button><div id="hud-minimapa-caja"><canvas id="minimapa-canvas" width="112" height="80"></canvas></div></div>' +
        '<div id="hud-inf-der"><div id="barra-secciones-botones"></div><button id="btn-abrir-menu-principal"></button></div>' +
        '<div id="hud-tactil" class="oculto"></div>' +
        '<pre id="panel-debug-render" class="oculto"></pre>' +
        '<section id="panel-seccion-overlay" class="oculto"><h2 id="panel-seccion-titulo"></h2><nav id="panel-seccion-nav"></nav><button id="btn-cerrar-seccion"></button><div id="panel-seccion-cuerpo"></div></section>' +
        '<div id="vistas-legacy-pool" class="oculto"><div id="vista-vestuario" class="oculto"><div id="vestuario-controles"></div><canvas id="vestuario-canvas" width="288" height="384"></canvas><div id="vestuario-preview-estado"></div><div id="vestuario-total-stats"></div><div id="vestuario-categorias"></div><div id="vestuario-detalle"></div><div id="vestuario-items"></div></div></div>';
      document.body.appendChild(sandbox);

      if (typeof Juego.ui.registrarTodasLasSecciones === 'function') {
        Juego.ui.registrarTodasLasSecciones();
      }
      if (!Juego.estado.mercaderesConocidos.includes('mercader_encrucijada')) {
        Juego.estado.mercaderesConocidos.push('mercader_encrucijada');
      }
      if (typeof Juego.ui.inicializarHUD === 'function') {
        Juego.ui.inicializarHUD();
      }

      const esperadas = ['mochila', 'personaje', 'mazo', 'coleccion', 'diario', 'mundo', 'tienda', 'ajustes'];
      const registradas = apiSec ? apiSec.listar().map((s) => s.id) : [];
      const faltanSecs = esperadas.filter((id) => !registradas.includes(id));
      if (faltanSecs.length > 0) {
        regErr(secUI, 'Faltan secciones registradas: ' + faltanSecs.join(', '));
      } else {
        regOk(secUI, 'Las 8 secciones esperadas están registradas: ' + registradas.join(', ') + '.');
      }

      // Abrir y cerrar cada seccion
      let erroresSecciones = 0;
      for (const id of esperadas) {
        try {
          const ok = apiSec.abrir(id);
          const cuerpo = document.getElementById('panel-seccion-cuerpo');
          if (!ok || !apiSec.estaAbierta() || apiSec.activa() !== id || !cuerpo || cuerpo.children.length === 0) {
            erroresSecciones++;
            regErr(secUI, 'La sección "' + id + '" no montó contenido o no marcó estado activo.');
          }
          if (id === 'ajustes' && cuerpo) {
            const tieneSemilla = Boolean(cuerpo.querySelector('#semilla-actual-valor')) || /Semilla/i.test(cuerpo.textContent || '');
            const tieneNP = Boolean(cuerpo.querySelector('#input-semilla-nueva')) || /Nueva partida/i.test(cuerpo.textContent || '');
            if (!tieneSemilla || !tieneNP) {
              erroresSecciones++;
              regErr(secUI, 'El componente "semilla" no se montó correctamente en Ajustes y Nueva partida.');
            }
          }
          apiSec.cerrar();
          if (apiSec.estaAbierta()) {
            erroresSecciones++;
            regErr(secUI, 'La sección "' + id + '" permaneció abierta tras cerrar().');
          }
        } catch (errSec) {
          erroresSecciones++;
          regErr(secUI, 'Excepción al abrir/cerrar sección "' + id + '": ' + (errSec && errSec.message ? errSec.message : errSec));
          if (apiSec) apiSec.cerrar();
        }
      }
      if (erroresSecciones === 0) {
        regOk(secUI, 'Apertura y cierre limpios en las 8 secciones (incluido adaptador Personaje y componente Semilla en Ajustes/Nueva partida).');
      }

      // 4. Prueba de componente personalizado
      if (apiComp) {
        const slotTmp = document.createElement('div');
        apiComp.registrar('test_ui_widget', (c, opts) => {
          const sp = document.createElement('span');
          sp.textContent = 'ok:' + (opts && opts.tag ? opts.tag : 'def');
          c.appendChild(sp);
        });
        apiComp.montar('test_ui_widget', slotTmp, { tag: 'v5' });
        if (slotTmp.textContent === 'ok:v5') {
          regOk(secUI, 'Registro y montaje dinámico de Juego.ui.componentes verificado.');
        } else {
          regErr(secUI, 'Fallo al montar componente personalizado via Juego.ui.componentes.');
        }
      }

      // 5. Cola de notificaciones (max 2 visibles + agrupacion menores)
      if (typeof Juego.ui.mostrarMensajeNotificacion === 'function' && typeof Juego.ui.obtenerEstadoColaAvisos === 'function') {
        Juego.ui.ocultarNotificacion();
        Juego.ui.mostrarMensajeNotificacion('Carta encontrada: Aviso 1', 'Detalle 1');
        Juego.ui.mostrarMensajeNotificacion('Ítem encontrado: Aviso 2', 'Detalle 2');
        Juego.ui.mostrarMensajeNotificacion('Tesoro hallado: Aviso 3', 'Detalle 3');
        Juego.ui.mostrarMensajeNotificacion('Aviso rutinario', 'Detalle menor', { importante: false });
        const stCola = Juego.ui.obtenerEstadoColaAvisos();
        const maxVis = (Juego.config && Juego.config.UI && Juego.config.UI.MAX_NOTIFICACIONES_VISIBLES) || 2;
        if (stCola.visibles <= maxVis && stCola.pendientes >= 1 && stCola.menores >= 1) {
          regOk(secUI, 'Cola de notificaciones limitada a ' + maxVis + ' visibles con agrupación de avisos menores.');
        } else {
          regErr(secUI, 'Estado inesperado de cola de notificaciones: ' + JSON.stringify(stCola));
        }
        Juego.ui.ocultarNotificacion();
      }

      // 6. Capas estaticas separadas de render
      if (
        Juego.mapa &&
        typeof Juego.mapa.construirCacheEstaticoMapa === 'function' &&
        typeof Juego.mapa.obtenerInfoCacheEstatico === 'function' &&
        typeof Juego.mapa.calcularHuellaCapaEstatica === 'function'
      ) {
        const hub = (Juego.datos.MAPAS || []).find((m) => m.id === Juego.config.MAPA_INICIAL);
        if (hub) {
          Juego.mapa.construirCacheEstaticoMapa(hub);
          const info = Juego.mapa.obtenerInfoCacheEstatico();
          const h1 = Juego.mapa.calcularHuellaCapaEstatica(hub);
          const h2 = Juego.mapa.calcularHuellaCapaEstatica(hub);
          if (
            info &&
            info.listo &&
            info.anchoPx === hub.ancho * 16 &&
            h1 &&
            h2 &&
            h1.terreno === h2.terreno &&
            h1.decoracion === h2.decoracion
          ) {
            regOk(secUI, 'Caché estático de terreno y decoración separado e invariante verificado sobre ' + hub.id + '.');
          } else {
            regErr(secUI, 'Inconsistencia en caché estático separado de mapa.');
          }
        }
      }

      // Limpieza y restauracion
      Juego.estado.mercaderesConocidos = backupMerc;
      Juego.estado.pestanaActiva = backupModal;
      if (sandbox.parentNode) sandbox.parentNode.removeChild(sandbox);
    } catch (err) {
      regErr(secUI, 'Error inesperado en verificarUI: ' + (err && err.message ? err.message : err));
    }

    secciones.push(secUI);
  }

  if (!window.Juego) window.Juego = {};
  window.Juego.verificarUI = verificarUI;
})();

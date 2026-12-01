// === INTERFAZ DEL DIARIO DEL EXPLORADOR ===
(function () {
  'use strict';
  const Juego = window.Juego;

  let filtroDiario = 'todo';

  function actualizarDiarioUI() {
    const vista = document.getElementById('vista-diario');
    if (!vista) return;

    vista.replaceChildren();

    const entradas = Array.isArray(Juego.estado.diario) ? Juego.estado.diario : [];
    const mejoras = Array.isArray(Juego.estado.mejorasExploracion)
      ? Juego.estado.mejorasExploracion
      : [];

    // Resumen superior + mejoras de exploracion activas
    const cajaResumen = document.createElement('div');
    cajaResumen.className = 'coleccion-resumen';

    const tit = document.createElement('div');
    tit.className = 'coleccion-total';
    tit.textContent =
      'Diario del Explorador (' + entradas.length + ' registros)';
    cajaResumen.appendChild(tit);

    const mejWrap = document.createElement('div');
    mejWrap.className = 'coleccion-culturas-progreso';
    if (mejoras.length === 0) {
      const m0 = document.createElement('span');
      m0.className = 'coleccion-cultura-chip';
      m0.textContent = 'Sin mejoras de exploración aún';
      mejWrap.appendChild(m0);
    } else {
      for (const mId of mejoras) {
        const info =
          Juego.datos.MEJORAS_EXPLORACION && Juego.datos.MEJORAS_EXPLORACION[mId];
        const chip = document.createElement('span');
        chip.className = 'coleccion-cultura-chip completa';
        chip.textContent = info ? info.nombre : mId;
        mejWrap.appendChild(chip);
      }
    }
    cajaResumen.appendChild(mejWrap);
    vista.appendChild(cajaResumen);

    // Filtros
    const filtrosBar = document.createElement('div');
    filtrosBar.className = 'diario-filtros';
    const tipos = [
      ['todo', 'Todo'],
      ['pista', 'Pistas'],
      ['inscripcion', 'Inscripciones'],
      ['sitio', 'Sitios'],
      ['lore', 'Historia'],
      ['bestiario', 'Bestiario'],
      ['pendientes', 'Pendientes']
    ];
    for (const [clave, label] of tipos) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className =
        'btn-secundario' + (filtroDiario === clave ? ' activa-filtro' : '');
      btn.textContent = label;
      btn.addEventListener('click', () => {
        filtroDiario = clave;
        actualizarDiarioUI();
      });
      filtrosBar.appendChild(btn);
    }
    vista.appendChild(filtrosBar);

    const lista = document.createElement('div');
    lista.className = 'diario-lista';

    if (filtroDiario === 'bestiario') {
      if (Juego.ui && typeof Juego.ui.renderizarBestiario === 'function') {
        Juego.ui.renderizarBestiario(lista);
      }
      vista.appendChild(lista);
      return;
    }

    if (filtroDiario === 'pendientes') {
      for (const mapa of Juego.datos.MAPAS || []) {
        const sitiosMapa = (Juego.datos.SITIOS || []).filter((s) => s.mapa === mapa.id);
        const sitiosPend = sitiosMapa.filter(
          (s) => !Juego.mapa.esSitioDescubierto(s.id)
        );
        const secMapa = (mapa.objetos || []).filter(
          (o) =>
            (o.tipo === 'muro_secreto' || o.tipo === 'zona_secreta') &&
            !Juego.mapa.esSecretoDescubierto(o.id)
        );
        const card = document.createElement('article');
        card.className = 'diario-entrada';
        const h = document.createElement('strong');
        h.textContent = mapa.nombre;
        const d = document.createElement('div');
        d.className = 'tarjeta-meta';
        d.textContent =
          'Sitios por descubrir: ' +
          sitiosPend.length +
          ' · Secretos pendientes: ' +
          secMapa.length;
        card.appendChild(h);
        card.appendChild(d);
        lista.appendChild(card);
      }
      vista.appendChild(lista);
      return;
    }

    const filtradas = entradas.filter(
      (e) => filtroDiario === 'todo' || e.tipo === filtroDiario
    );

    if (filtradas.length === 0) {
      const vacio = document.createElement('p');
      vacio.className = 'inventario-vacio';
      vacio.textContent =
        'Aún no hay notas aquí. Habla con los personajes, lee runas y explora sitios.';
      vista.appendChild(vacio);
      return;
    }

    for (let i = filtradas.length - 1; i >= 0; i--) {
      const ent = filtradas[i];
      const mapaObj = Juego.mapa.obtenerMapaPorId(ent.mapa);
      const card = document.createElement('article');
      card.className = 'diario-entrada';

      const cab = document.createElement('div');
      cab.className = 'tarjeta-cabecera';
      const nom = document.createElement('strong');
      nom.className = 'tarjeta-nombre';
      nom.textContent = ent.titulo;
      const tag = document.createElement('span');
      tag.className = 'etiqueta-rareza';
      tag.textContent = ent.tipo;
      cab.appendChild(nom);
      cab.appendChild(tag);

      const sub = document.createElement('div');
      sub.className = 'tarjeta-meta';
      sub.textContent = 'Zona: ' + (mapaObj ? mapaObj.nombre : ent.mapa);

      const txt = document.createElement('p');
      txt.className = 'tarjeta-descripcion';
      txt.textContent = ent.texto;

      card.appendChild(cab);
      card.appendChild(sub);
      card.appendChild(txt);
      lista.appendChild(card);
    }

    vista.appendChild(lista);
  }

  Object.assign(Juego.ui, {
    actualizarDiarioUI: actualizarDiarioUI
  });
})();

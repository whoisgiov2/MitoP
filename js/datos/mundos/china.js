// === ENRIQUECIMIENTO CULTURAL: CHINA (3 ZONAS, DECORACION PROPIA Y ESTRATEGA) ===
(function () {
  'use strict';
  const d = window.Juego.datos;
  const C = d._constructorMundo;
  const sp = C.clonarSpriteNpc;

  // China ya posee mapa_china (34x24), 2 subzonas, 10 sitios, 2 puzzles (erlang_shen) y 4 NPCs locales.
  // Se conservan intactas las ubicaciones ya existentes y se añaden zonas diferenciadas, decoración china, estratega y tesoro.
  const mapaChina = d.MAPAS.find((m) => m.id === 'mapa_china');
  if (mapaChina) {
    mapaChina.zonas = [
      { id: 'zch_calzada', nombre: 'Calzada de Bambú y Ciruelos', tipoZona: 'poblado', x: 0, y: 0, w: 12, h: 24, paleta: { suelo: '#c8b698', pasto: '#15803d', agua: '#0284c7', muro: '#6b2d2c' } },
      { id: 'zch_kunlun', nombre: 'Laderas de Kunlun y Estanques', tipoZona: 'montana', x: 12, y: 0, w: 13, h: 24, paleta: { suelo: '#b5a895', pasto: '#3e6b48', agua: '#0e7490', muro: '#57534e' } },
      { id: 'zch_muelle', nombre: 'Muelle del Mar del Este', tipoZona: 'costa', x: 25, y: 0, w: 9, h: 24, paleta: { suelo: '#d6c3a5', pasto: '#4d7c0f', agua: '#1d4ed8', muro: '#7f1d1d' } }
    ];
    mapaChina.decoraciones = [
      { tipo: 'farol', cultura: 'china', x: 4, y: 10 },
      { tipo: 'farol', cultura: 'china', x: 4, y: 14 },
      { tipo: 'arco_paifang', cultura: 'china', x: 15, y: 11 },
      { tipo: 'leon_guardian', cultura: 'china', x: 27, y: 11 },
      { tipo: 'leon_guardian', cultura: 'china', x: 27, y: 13 },
      { tipo: 'ciruelo_flor', cultura: 'china', x: 8, y: 8 },
      { tipo: 'bambu_jade', cultura: 'china', x: 20, y: 14 },
      { tipo: 'incensario_bronce', cultura: 'china', x: 10, y: 16 },
      { tipo: 'grulla', cultura: 'china', x: 12, y: 9 },
      { tipo: 'carpa', cultura: 'china', x: 25, y: 9 }
    ];
    const npcsCh = d.NPCS.filter((n) => n.mapa === 'mapa_china');
    C.poblarDecoracionesMapa(
      mapaChina,
      'china',
      ['ciruelo_flor', 'bambu_jade', 'sauce_lloron', 'farol', 'mesa_te', 'estela_jade', 'pabellon_tejado', 'grulla'],
      d.SITIOS,
      npcsCh
    );
  }

  // NPC Estratega obligatorio para China (sobre tile libre adyacente a calzada: 14, 14)
  C.registrarNpc({
    id: 'npc_china_estratega',
    nombre: 'Zhuge, Estratega de Jade',
    tipo: 'estratega',
    rol: 'estratega',
    cultura: 'China',
    mapa: 'mapa_china',
    posicion: { x: 14, y: 14 },
    jefesQueAconseja: ['jefe_ao_guang', 'jefe_surtr', 'jefe_tezcatlipoca'],
    sprite: sp({}, { pelo: '#0f172a', tunica: '#1d4ed8', detalle: '#fde047' }),
    dialogos: [
      { id: 'dlg_ch_est', lineas: ['Ao Guang protege el Muelle Oriental con tres escudos de marea y tormenta. Consulta conmigo cómo romperlos.'] }
    ]
  });

  // Cofre de tesoro adicional en la Cámara de Cristal siguiendo contrato
  C.registrarSitio({
    id: 'sitio_china_tesoro_cristal',
    mapa: 'subzona_camara_cristal',
    tipo: 'vestigio',
    posicion: { x: 13, y: 5 },
    nombre: 'Arca del Palacio de Jade',
    aspecto: { color: '#10b981', borde: '#064e3b', icono: '#fef08a' },
    interaccion: {
      etiqueta: 'Abrir Arca del Palacio [E]',
      textoTitulo: 'Arca del Palacio de Jade',
      textoDetalle: 'Contiene una reliquia imperial guardada desde tiempos antiguos.'
    },
    recompensa: {
      tesoro: { tipo: 'reliquia', id: 'rel_sello_celestial_chino', cantidad: 1 }
    }
  });
})();

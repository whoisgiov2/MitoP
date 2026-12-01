// === ITEMS BASE DE VESTUARIO ===
(function () {
  'use strict';
  window.Juego.datos.ITEMS_DEFAULT = [
      {
        id: 'default_cuerpo',
        categoria: 'cuerpo',
        nombre: 'Viajero (Default)',
        color: '#f1c27d',
        esDefault: true,
        sprite: window.Juego.datos.sprites['default_cuerpo']
      },
      {
        id: 'default_cabeza',
        categoria: 'cabeza',
        nombre: 'Banda Simple (Default)',
        color: '#4a5568',
        esDefault: true,
        sprite: window.Juego.datos.sprites['default_cabeza']
      },
      {
        id: 'default_torso',
        categoria: 'torso',
        nombre: 'Túnica Inicial (Default)',
        color: '#475569',
        esDefault: true,
        sprite: window.Juego.datos.sprites['default_torso']
      },
      {
        id: 'default_arma',
        categoria: 'arma',
        nombre: 'Daga Corta (Default)',
        color: '#cbd5e1',
        esDefault: true,
        sprite: window.Juego.datos.sprites['default_arma']
      },
      {
        id: 'default_capa',
        categoria: 'capa',
        nombre: 'Capa Parda (Default)',
        color: '#7c2d12',
        esDefault: true,
        sprite: window.Juego.datos.sprites['default_capa']
      },
      {
        id: 'default_accesorio',
        categoria: 'accesorio',
        nombre: 'Cordón de Viajero (Default)',
        color: '#a16207',
        esDefault: true,
        sprite: window.Juego.datos.sprites['default_accesorio']
      }
  ];
})();

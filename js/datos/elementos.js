// === ELEMENTOS MITOLOGICOS, ICONOS EN CODIGO Y MATRIZ DE VENTAJAS ===
(function () {
  'use strict';
  const datos = window.Juego.datos;

  function dibujarIconoElementoCanvas(ctx, elemId, x, y, tam) {
    if (!ctx) return;
    const el = ELEMENTOS_POR_ID[elemId];
    const color = el ? el.color : '#cbd5e1';
    const sec = el ? el.colorSec : '#ffffff';
    const s = Math.max(6, Math.round(tam || 8));
    const rx = Math.round(x);
    const ry = Math.round(y);
    const m = Math.floor(s / 2);

    ctx.save();
    ctx.fillStyle = color;

    if (elemId === 'fuego') {
      ctx.fillRect(rx + m - 1, ry + 1, 2, 2);
      ctx.fillRect(rx + m - 2, ry + 3, 4, 3);
      ctx.fillRect(rx + 1, ry + 4, s - 2, s - 5);
      ctx.fillStyle = sec;
      ctx.fillRect(rx + m - 1, ry + 4, 2, 2);
    } else if (elemId === 'agua') {
      ctx.fillRect(rx + m - 1, ry + 1, 2, 2);
      ctx.fillRect(rx + m - 2, ry + 3, 4, 2);
      ctx.fillRect(rx + 1, ry + 5, s - 2, s - 6);
      ctx.fillStyle = sec;
      ctx.fillRect(rx + 2, ry + 5, 2, 2);
    } else if (elemId === 'tierra') {
      ctx.fillRect(rx + m - 1, ry + 2, 2, 2);
      ctx.fillRect(rx + 1, ry + 4, s - 2, s - 5);
      ctx.fillStyle = sec;
      ctx.fillRect(rx + 2, ry + 4, s - 4, 1);
    } else if (elemId === 'aire') {
      ctx.fillRect(rx + 1, ry + 2, s - 3, 1);
      ctx.fillRect(rx + 2, ry + 4, s - 3, 1);
      ctx.fillRect(rx + 1, ry + 6, s - 4, 1);
      ctx.fillStyle = sec;
      ctx.fillRect(rx + s - 3, ry + 1, 2, 2);
    } else if (elemId === 'rayo') {
      ctx.fillRect(rx + m, ry + 1, 2, 3);
      ctx.fillRect(rx + 2, ry + 3, s - 4, 2);
      ctx.fillRect(rx + m - 1, ry + 5, 2, 3);
      ctx.fillStyle = sec;
      ctx.fillRect(rx + m, ry + 2, 1, 3);
    } else if (elemId === 'hielo') {
      ctx.fillRect(rx + m - 1, ry + 1, 2, s - 2);
      ctx.fillRect(rx + 1, ry + m - 1, s - 2, 2);
      ctx.fillStyle = sec;
      ctx.fillRect(rx + 2, ry + 2, 1, 1);
      ctx.fillRect(rx + s - 3, ry + 2, 1, 1);
      ctx.fillRect(rx + 2, ry + s - 3, 1, 1);
      ctx.fillRect(rx + s - 3, ry + s - 3, 1, 1);
    } else if (elemId === 'naturaleza') {
      ctx.fillRect(rx + 2, ry + 2, s - 4, s - 4);
      ctx.fillRect(rx + m - 1, ry + 1, 2, s - 2);
      ctx.fillStyle = sec;
      ctx.fillRect(rx + 3, ry + 3, 2, 2);
    } else if (elemId === 'luz') {
      ctx.fillRect(rx + m - 2, ry + m - 2, 4, 4);
      ctx.fillRect(rx + m - 1, ry + 1, 2, s - 2);
      ctx.fillRect(rx + 1, ry + m - 1, s - 2, 2);
      ctx.fillStyle = sec;
      ctx.fillRect(rx + m - 1, ry + m - 1, 2, 2);
    } else if (elemId === 'sombra') {
      ctx.fillRect(rx + 2, ry + 1, s - 4, s - 2);
      ctx.fillRect(rx + 1, ry + 2, s - 2, s - 4);
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(rx + m, ry + 2, 3, s - 4);
    } else if (elemId === 'cosmos') {
      ctx.fillRect(rx + m - 1, ry + 1, 2, s - 2);
      ctx.fillRect(rx + 1, ry + m - 1, s - 2, 2);
      ctx.fillStyle = sec;
      ctx.fillRect(rx + 2, ry + 2, 1, 1);
      ctx.fillRect(rx + s - 3, ry + s - 3, 1, 1);
      ctx.fillRect(rx + m - 1, ry + m - 1, 2, 2);
    } else if (elemId === 'inframundo') {
      ctx.fillRect(rx + 2, ry + 1, s - 4, s - 3);
      ctx.fillRect(rx + m - 1, ry + s - 3, 2, 2);
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(rx + 2, ry + 3, 1, 2);
      ctx.fillRect(rx + s - 3, ry + 3, 1, 2);
    }

    ctx.restore();
  }

  function crearIconoElementoSVG(elemId, tam) {
    const el = ELEMENTOS_POR_ID[elemId];
    const color = el ? el.color : '#cbd5e1';
    const sec = el ? el.colorSec : '#ffffff';
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    const pxTam = tam || 12;
    svg.setAttribute('viewBox', '0 0 12 12');
    svg.setAttribute('width', String(pxTam));
    svg.setAttribute('height', String(pxTam));
    svg.setAttribute('class', 'elemento-icono');
    svg.setAttribute('aria-hidden', 'true');

    const crear = (tag, attrs) => {
      const node = document.createElementNS(ns, tag);
      for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
      return node;
    };

    if (elemId === 'fuego') {
      svg.appendChild(crear('path', { d: 'M6 1C8 3.5 10 5 9.5 8C9.2 10 7.7 11 6 11C4.3 11 2.8 10 2.5 8C2 5.2 4.5 3.8 6 1Z', fill: color }));
      svg.appendChild(crear('circle', { cx: 6, cy: 7.5, r: 1.5, fill: sec }));
    } else if (elemId === 'agua') {
      svg.appendChild(crear('path', { d: 'M6 1.5C8 4.5 9.5 6.2 9.5 8C9.5 9.8 8 11 6 11C4 11 2.5 9.8 2.5 8C2.5 6.2 4 4.5 6 1.5Z', fill: color }));
      svg.appendChild(crear('circle', { cx: 4.8, cy: 7.2, r: 1, fill: sec }));
    } else if (elemId === 'tierra') {
      svg.appendChild(crear('polygon', { points: '6,2 10.5,10 1.5,10', fill: color }));
      svg.appendChild(crear('polygon', { points: '6,4 8.5,9 3.5,9', fill: sec }));
    } else if (elemId === 'aire') {
      svg.appendChild(crear('path', { d: 'M1.5 4H8.5C9.5 4 9.5 2.5 8.2 2.5M1.5 6.5H10M2.5 9H7.5C8.5 9 8.5 10.5 7.2 10.5', stroke: color, 'stroke-width': '1.5', fill: 'none', 'stroke-linecap': 'round' }));
    } else if (elemId === 'rayo') {
      svg.appendChild(crear('polygon', { points: '7,1 3,6.5 6,6.5 5,11 9,5.5 6,5.5', fill: color }));
    } else if (elemId === 'hielo') {
      svg.appendChild(crear('path', { d: 'M6 1V11M1.5 3.5L10.5 8.5M10.5 3.5L1.5 8.5', stroke: color, 'stroke-width': '1.4' }));
      svg.appendChild(crear('circle', { cx: 6, cy: 6, r: 1.4, fill: sec }));
    } else if (elemId === 'naturaleza') {
      svg.appendChild(crear('path', { d: 'M9.5 2.5C5.5 2.5 2.5 5 2.5 9.5C7 9.5 9.5 6.5 9.5 2.5Z', fill: color }));
      svg.appendChild(crear('path', { d: 'M3 9L8 4', stroke: sec, 'stroke-width': '1.2' }));
    } else if (elemId === 'luz') {
      svg.appendChild(crear('circle', { cx: 6, cy: 6, r: 2.6, fill: sec }));
      svg.appendChild(crear('path', { d: 'M6 1V2.5M6 9.5V11M1 6H2.5M9.5 6H11M2.5 2.5L3.6 3.6M8.4 8.4L9.5 9.5M9.5 2.5L8.4 3.6M3.6 8.4L2.5 9.5', stroke: color, 'stroke-width': '1.3' }));
    } else if (elemId === 'sombra') {
      svg.appendChild(crear('path', { d: 'M7.5 1.8A4.5 4.5 0 1 0 10.2 9A3.6 3.6 0 1 1 7.5 1.8Z', fill: color }));
    } else if (elemId === 'cosmos') {
      svg.appendChild(crear('polygon', { points: '6,1 7.2,4.8 11,6 7.2,7.2 6,11 4.8,7.2 1,6 4.8,4.8', fill: color }));
      svg.appendChild(crear('circle', { cx: 6, cy: 6, r: 1.2, fill: sec }));
    } else {
      svg.appendChild(crear('path', { d: 'M3 4.5C3 2.8 4.3 1.5 6 1.5C7.7 1.5 9 2.8 9 4.5V7.5L7.8 9.5H4.2L3 7.5Z', fill: color }));
      svg.appendChild(crear('circle', { cx: 4.8, cy: 5.5, r: 0.8, fill: '#0f172a' }));
      svg.appendChild(crear('circle', { cx: 7.2, cy: 5.5, r: 0.8, fill: '#0f172a' }));
    }

    return svg;
  }

  const ELEMENTOS = [
    { id: 'fuego', nombre: 'Fuego', sigla: 'FUE', color: '#f97316', colorSec: '#fef08a' },
    { id: 'agua', nombre: 'Agua', sigla: 'AGU', color: '#38bdf8', colorSec: '#bae6fd' },
    { id: 'tierra', nombre: 'Tierra', sigla: 'TIE', color: '#a16207', colorSec: '#eab308' },
    { id: 'aire', nombre: 'Aire', sigla: 'AIR', color: '#cbd5e1', colorSec: '#ffffff' },
    { id: 'rayo', nombre: 'Rayo', sigla: 'RAY', color: '#facc15', colorSec: '#fef9c3' },
    { id: 'hielo', nombre: 'Hielo', sigla: 'HIE', color: '#7dd3fc', colorSec: '#f0f9ff' },
    { id: 'naturaleza', nombre: 'Naturaleza', sigla: 'NAT', color: '#22c55e', colorSec: '#bbf7d0' },
    { id: 'luz', nombre: 'Luz', sigla: 'LUZ', color: '#fde047', colorSec: '#ffffff' },
    { id: 'sombra', nombre: 'Sombra', sigla: 'SOM', color: '#a855f7', colorSec: '#e9d5ff' },
    { id: 'cosmos', nombre: 'Cosmos', sigla: 'COS', color: '#818cf8', colorSec: '#fef08a' },
    { id: 'inframundo', nombre: 'Inframundo', sigla: 'INF', color: '#f43f5e', colorSec: '#fda4af' }
  ];

  const ELEMENTOS_POR_ID = {};
  for (const el of ELEMENTOS) {
    el.dibujarIconoCanvas = function (ctx, x, y, tam) {
      dibujarIconoElementoCanvas(ctx, el.id, x, y, tam);
    };
    el.crearIconoSVG = function (tam) {
      return crearIconoElementoSVG(el.id, tam);
    };
    ELEMENTOS_POR_ID[el.id] = el;
  }

  // Matriz de ventajas definida por datos: elemento atacante -> elementos sobre los que tiene ventaja
  const MATRIZ_VENTAJAS = {
    fuego: ['hielo', 'naturaleza', 'sombra'],
    agua: ['fuego', 'tierra'],
    tierra: ['rayo', 'fuego'],
    aire: ['tierra', 'naturaleza', 'sombra'],
    rayo: ['agua', 'aire'],
    hielo: ['aire', 'agua', 'naturaleza'],
    naturaleza: ['agua', 'tierra'],
    luz: ['sombra', 'inframundo'],
    sombra: ['luz', 'cosmos'],
    cosmos: ['inframundo', 'fuego', 'rayo'],
    inframundo: ['luz', 'naturaleza']
  };

  function obtenerVentajaElemental(elementosAtq, elementosDef) {
    const atq = Array.isArray(elementosAtq) ? elementosAtq : elementosAtq ? [elementosAtq] : [];
    const def = Array.isArray(elementosDef) ? elementosDef : elementosDef ? [elementosDef] : [];
    for (const a of atq) {
      const fuertes = MATRIZ_VENTAJAS[a] || [];
      for (const d of def) {
        if (fuertes.includes(d)) {
          return { tieneVentaja: true, elementoAtq: a, elementoDef: d };
        }
      }
    }
    return { tieneVentaja: false, elementoAtq: null, elementoDef: null };
  }

  datos.ELEMENTOS = ELEMENTOS;
  datos.ELEMENTOS_POR_ID = ELEMENTOS_POR_ID;
  datos.MATRIZ_VENTAJAS = MATRIZ_VENTAJAS;
  datos.dibujarIconoElementoCanvas = dibujarIconoElementoCanvas;
  datos.crearIconoElementoSVG = crearIconoElementoSVG;
  datos.obtenerVentajaElemental = obtenerVentajaElemental;
})();

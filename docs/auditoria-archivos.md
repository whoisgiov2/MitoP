# Auditoría de Archivos y Carpetas — MitoCartas

Convención de nombres activa: **minúsculas, sin espacios ni acentos** (única excepción conservada por contrato del repositorio: `ESTRUCTURA.md`). Los archivos fuente residuales de extracción y copias de respaldo antiguas fueron trasladados a `_papelera/` (ver [docs/limpieza.md](limpieza.md)).

## Inventario de archivos activos

| Ruta | Función | Referenciado por |
|---|---|---|
| `index.html` | Entrada principal del juego, HUD, paneles y orden de carga | Navegador / usuario |
| `galeria.html` | Visor de cartas `48x64`, rarezas y siluetas | Herramienta dev |
| `ESTRUCTURA.md` | Guía de arquitectura y extensión | Documentación |
| `css/animaciones.css` | `@keyframes` y `body.reducir-efectos` | `index.html` |
| `css/coleccion.css` | Cuadrícula de colección, galería y modal de carta | `index.html`, `galeria.html` |
| `css/duelo.css` | Layout de batalla y escena canvas | `index.html` |
| `css/duelo_componentes.css` | Cartas en duelo, paneles de jefe/rasgos y resaltado | `index.html`, `galeria.html` |
| `css/estilos.css` | Layout general, vestuario, barra económica, reliquias y tienda | `index.html`, `galeria.html`, `tools/vestuario-prueba.html` |
| `css/exploracion.css` | Diario del explorador, diálogos y puzzles | `index.html` |
| `css/mapa.css` | HUD superior del mapa, minimapa y avisos | `index.html` |
| `js/config.js` | Espacio `window.Juego`, `balance` y `config` (`STORAGE_KEY`) | Todos los HTML y JS |
| `js/datos/sprites*.js` | Sprites pixel art `16x16` y `24x24` de ítems, personajes y jefes | `index.html`, `galeria.html`, `tools/*.html` |
| `js/datos/arte/*.js` | Ilustraciones `48x64` (`<=16` colores) de las 11 culturas | `index.html`, `galeria.html`, `tools/verificar.html` |
| `js/datos/decoracion/constructor_decoracion.js` | Helper `16x16` para kits de decoración | `index.html`, `tools/verificar.html`, `js/datos/decoracion/*.js` |
| `js/datos/decoracion/*.js` | Kits de `>=15` decoraciones por cada una de las 11 culturas | `index.html`, `tools/verificar.html`, `js/mapa/render_tiles.js` |
| `js/datos/mundos/constructor_mundo.js` | Constructor modular de mapas `36x24`, subzonas, sitios, puzzles y NPCs | `index.html`, `tools/verificar.html`, `js/datos/mundos/*.js` |
| `js/datos/mundos/*.js` | Definición ampliada y contenido explorable por cada cultura (11 archivos) | `index.html`, `tools/verificar.html` |
| `js/datos/vestuario_esqueleto.js` | Esqueleto `48x64`, anclas, capas base y zonas protegidas | `index.html`, `tools/vestuario-prueba.html`, `tools/verificar.html` |
| `js/datos/vestuario_detalle.js` | Sprites `48x64` (`frente`, `perfil`, `espalda`) y reglas de 153 ítems | `index.html`, `tools/vestuario-prueba.html`, `tools/verificar.html` |
| `js/datos/{habilidades,items,cartas,jefes,mapas,sitios,npcs,china_cartas,china_mundo,integracion_html}.js` | Catálogos base y de integración | `index.html`, `galeria.html`, `tools/*.html` |
| `js/datos/{elementos,elementos_cartas,consejos,reliquias,economia}.js` | Elementos, consejos de estratega, reliquias y tiendas | `index.html`, `tools/verificar.html` (`elementos*`, `reliquias` también en `galeria.html`) |
| `js/nucleo/{estado,guardado,animacion,input,economia,bucle}.js` | Estado global, `localStorage`, reloj/partículas, input, economía y loop 60 FPS | `index.html` (`estado.js` también en `tools/vestuario-prueba.html`) |
| `js/mapa/{exploracion,personaje,sitios,puzzles,npcs,render_tiles,render_sitios,render}.js` | Motor de exploración, caché estático 60 FPS, vestuario dual-resolución y canvas | `index.html` (`personaje.js` y `render_tiles.js` también en `vestuario-prueba.html`) |
| `js/duelo/*.js` | Lógica, FX y UI de combates 1v1 y jefes por rasgos | `index.html` (`reglas.js` también en `galeria.html`) |
| `js/ui/*.js` | Render de cartas, inventario, colección, diario, bestiario, estratega, reliquias, mejoras, tienda y vestuario 6x | `index.html` (`carta_fondos.js`, `carta_render.js` también en `galeria.html`) |
| `tools/verificar.html` | Suite integral de verificación (mapas, alcance, combate, economía) | Dev / QA |
| `tools/verificar-combate.js` | Comprobaciones de elementos, rasgos pre-jefe, estrategas y economía | `tools/verificar.html` |
| `tools/verificar-mapas.js` | Comprobaciones de cobertura cultural, anti-bloqueo, FPS y decoración | `tools/verificar.html` |
| `tools/vestuario-prueba.html` | Matriz combinatoria y validador anti-solapamiento de rostro/capas `48x64` | Dev / QA |
| `docs/*.md` | Documentación de auditoría, referentes culturales, progreso y limpieza | Equipo / revisión |

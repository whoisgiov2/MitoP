# Diagnóstico y Corrección del Bug de Detalles del Mapa

## Síntoma reportado
Los detalles y decoraciones del mapa se aplanaban o desaparecían de forma intermitente al moverse por el mapa, al cambiar la posición de la cámara, o al alternar entre modos de efectos visuales.

## Comprobación de hipótesis (a–j)

| Hipótesis | Resultado | Archivo y líneas inspeccionadas | Hallazgo exacto |
| --- | --- | --- | --- |
| **a. Caché fuera de pantalla de capas estáticas** | **CONFIRMADA (Causa raíz #1 y #2)** | `js/mapa/render_tiles.js:258-299` | `construirCacheEstaticoMapa` combinaba suelo y decoraciones estáticas en un solo `<canvas>` off-screen (`cacheEstaticoMapa`). Después, `dibujarAnimacionesTilesVisible` pintaba encima del mismo buffer lógico, borrando las decoraciones estáticas ya dibujadas en ese canvas. Además, `dibujarCapaEstaticaVisible` copiaba siempre `320x240` (`ANCHO_LOGICO` x `ALTO_LOGICO`) aunque la subzona fuese menor (`18x14` = `288x224`) y `bufferCtx` no se limpiaba entre cambios de mapa. |
| **b. Recorte (culling) y coordenadas al mover cámara** | **CONFIRMADA (parcial)** | `js/mapa/render.js:202-246`, `render_tiles.js:294-298` | El origen `cam.x * ts, cam.y * ts, w, h` se pasaba sin acotar a las dimensiones reales del caché cuando el mapa era menor que la vista, ni existía centrado para mapas pequeños al ampliar la vista. |
| **c. Reinicio de contexto al cambiar `width`/`height`** | **CONFIRMADA (Causa raíz #3)** | `js/mapa/render.js:58-63, 180-200`, `js/mapa/render_sitios.js:9-15` | `actualizarEscalaCanvas()` cambia `canvasPrincipal.width` y `height`, lo que reinicia todas las propiedades del contexto. Aunque ponía `imageSmoothingEnabled = false`, ni `renderizar()` ni `dibujarMascaraLuzCueva()` restablecían `setTransform`, `globalAlpha`, `globalCompositeOperation` y `filter` al inicio de cada fotograma, y `luzCanvas` quedaba congelado en `320x240`. |
| **d. Escala entera y consistencia entre capas** | **CONFIRMADA (parcial)** | `js/mapa/render.js:502-517` | `sacX` y `sacY` no garantizaban entero exacto ni compensación limpia cuando `bufferCanvas` no coincidía con la vista redimensionada. |
| **e. Orden de dibujo y animaciones de tiles** | **CONFIRMADA (Causa raíz #1 directa)** | `js/mapa/render_tiles.js:301-331`, `js/mapa/render.js:193-230` | `dibujarAnimacionesTilesVisible` dibujaba rectángulos opacos planos encima del tile bliteado: en `PASTO`, `fillRect(px + 2, py + 4, 12, 9)` (línea 323) cuando `Math.round(Math.sin(tiempo * 2.4 + mx * 0.8 + my * 0.5)) !== 0`, y en `AGUA`, `fillRect(px, py + 2, ts, ts - 2)` (línea 313). Como `render.js:228` saltaba todas las decoraciones no animadas (`if (usoCache && !esDecoracionAnimada(dec.tipo)) continue;`), cualquier decoración estática sobre pasto o agua quedaba cubierta por un bloque opaco liso. Al mover cámara/tiempo cambiaban los tiles afectados, creando el efecto de "detalles que se aplanan o desaparecen con el movimiento". |
| **f. "Reducir efectos" o tope de partículas** | **RELACIONADA CON CAUSA #1** | `js/mapa/render_tiles.js:302` | Con `reducido === true`, `dibujarAnimacionesTilesVisible` regresaba en la primera línea (`if (reducido) return;`), por lo que las decoraciones estáticas reaparecían de golpe al activar "Reducir efectos" y volvían a taparse al desactivarlo. |
| **g. Deltas de tiempo enormes** | **Descartada** | `js/nucleo/bucle.js:8` | `dt = Math.min(0.05, ...)` ya acota el delta máximo a 50 ms. |
| **h. Transiciones sin restaurar estado del contexto** | **CONFIRMADA (preventiva)** | `js/mapa/render.js:180`, `js/mapa/render_sitios.js:141-176` | `dibujarMascaraLuzCueva` alternaba `globalCompositeOperation` entre `'source-over'` y `'destination-out'` sin envolver ni restablecer explícitamente todo el estado por fotograma. |
| **i. Calidad adaptativa / LOD al bajar FPS** | **Descartada** | Búsqueda completa en `js/mapa/` y `js/nucleo/` | No existe ningún sistema de degradación adaptativa por FPS. |
| **j. Sprites o patrones reasignados/liberados** | **Descartada** | `js/mapa/render_tiles.js:210, 234-251` | `cacheDecoracionCanvas` conserva los sprites `16x16` intactos tras construirlos. |

## Corrección raíz aplicada

1. **Separación estricta de capas en `js/mapa/render_tiles.js`**:
   - Se divide `cacheEstaticoMapa` en **dos canvases independientes con versión incremental**: `canvasTerreno` (solo suelo/pasto/agua/muros base) y `canvasDecoracion` (canal transparente con únicamente las decoraciones estáticas).
   - Se elimina cualquier `fillRect` opaco destructivo en orden equivocado y se impone el orden estricto de capas:
     1. Fondo temático (y centrado limpio si el mapa es menor que la vista).
     2. Blit de `canvasTerreno` con recorte acotado `(sx, sy, sw, sh, dx, dy)`.
     3. Animaciones sutiles de agua y pasto **por debajo de las decoraciones**.
     4. Blit de `canvasDecoracion` (siempre íntegra encima del terreno animado).
     5. Decoraciones animadas, conexiones, objetos interactivos, sitios, NPCs, personaje, partículas/destellos y máscara de luz.
2. **Sincronización de tamaño dinámico y estado de contexto por fotograma (`js/mapa/render.js`, `js/mapa/render_sitios.js`, `js/nucleo/animacion.js`)**:
   - `restablecerEstadoContexto(ctx)` reinicia explícitamente `setTransform(1,0,0,1,0,0)`, `globalAlpha = 1`, `globalCompositeOperation = 'source-over'`, `filter = 'none'` e `imageSmoothingEnabled = false` al comienzo y final de cada fotograma.
   - `luzCanvas` y `bufferCanvas` se redimensionan exactamente al tamaño lógico calculado por `actualizarEscalaCanvas()` sin estirar la imagen.
3. **Instrumentación y verificación automática**:
   - Modo depuración activable con `F3` (`Juego.mapa.DEBUG_RENDER`) y diagnóstico vivo (`Juego.mapa.obtenerDiagnosticoRender()`), con advertencias en consola si se rompe cualquier invariante.
   - Página `tools/prueba-render.html` para verificar automáticamente huella de capa estática y preservación de decoraciones tras desplazamiento, redimensionamiento, cambio de mapa, apertura de menús y alternancia de "reducir efectos".

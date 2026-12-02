# Auditoría de Reproducibilidad y Alcance de Semillas — MitoCartas

## 1. Alcance actual de la semilla (antes de la ampliación)

### Qué cambiaba ya con la semilla
- **Reparto espacial y social de cartas (`js/mapa/reparto.js`)**: selección ponderada de puntos de hallazgo (`a_la_vista`, `oculto`, `excavacion`, `cofre`, `cueva_camara`, `mirador`, `tras_puzzle`, `obsequio_npc`, `viajero`), cartas foráneas (~15%), tesoros dispersos (`moneda`, `esencia`, `reliquia`) y progreso válido garantizado por punto fijo.
- **Instanciación de puzles (`js/puzles/registro.js`)**: elección determinista de plantilla entre las compatibles, parámetros internos de cada plantilla, glifos decorativos y distribución de fragmentos de pista en sitios y NPCs alcanzables.

### Qué permanecía fijo (sin cambiar por semilla)
- **Topología entre mapas**: los 7 enlaces de `hub_encrucijada`, la dirección cardinal de entrada (`Norte/Sur/Este/Oeste/Portal`), qué mapa se ubicaba en cada conector y los atajos entre culturas.
- **Disposición interna de cada mapa**: los patrones de terreno/ríos/canales, la ubicación exacta de los sitios de interés, las entradas a cuevas/cámaras, la posición de los NPCs locales y la distribución de la decoración.
- **Códigos compartibles**: solo existía un identificador plano sin etiqueta de versión (`VERSION_DATOS` de topología y reparto).

---

## 2. Auditoría de fuentes no deterministas (`Math.random`, `Date.now`, orden de iteración)

Se inspeccionaron todos los archivos bajo `js/`:

| Archivo y línea | Hallazgo | Clasificación | Decisión |
| :--- | :--- | :--- | :--- |
| `js/duelo/fx.js` (126–367) | `Math.random()` en chispas, flotantes y sacudida de cámara | Efecto visual / partículas | Se conserva (permitido por regla del proyecto) |
| `js/nucleo/animacion.js` (160–410) | `Math.random()` en partículas ambientales y pasos | Efecto visual / partículas | Se conserva (permitido por regla del proyecto) |
| `js/mapa/render.js:296` | `Date.now()` fallback de reloj de FPS | Métrica de rendimiento | No afecta al mundo |
| `js/puzles/registro.js:289,294` | `Date.now()` fallback para medir ms de generación | Métrica de rendimiento | No afecta al mundo |
| `js/nucleo/economia.js:75` | `Date.now()` marca animación visual de monedas | Efecto visual HUD | No afecta al mundo |
| `js/duelo/jefes.js:20` | `Date.now()` + `Math.random()` para ID de combate único | Sesión efímera de combate | No afecta generación del mundo |
| `js/nucleo/semilla.js:50` | `Date.now()` solo como fallback si falta `crypto.getRandomValues` al crear semilla aleatoria | Entropía inicial | Correcto cuando el jugador pide una semilla aleatoria nueva |
| `js/nucleo/economia.js:418-421` | `Math.random()` para drop opcional de reliquia en botín de duelo | Botín en combate | Se preserva intacto por restricción `NO CAMBIAR` en economía |
| Tablas de conectores, anclajes y léxicos | Posible sensibilidad al orden de inserción | Orden de iteración | **Corregido**: ordenación explícita por `id` antes de cada barajado/selección sembrada |
| `js/nucleo/semilla.js:38-41` | `normalizar()` truncaba a 48 chars y descartaba distinción más allá de 48 chars en cadenas muy largas | Entradas límite | **Corregido**: `aEntero32(texto)` y `subsemilla()` hashean el texto normalizado completo (soportando Unicode, `"0"`, negativos, espacios y textos > 2000 chars) manteniendo una etiqueta legible para mostrar |

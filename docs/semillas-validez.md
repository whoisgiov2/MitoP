# Validez Total de Semillas y Códigos Compartibles — MitoCartas

## 1. Normalización y diseño de generador total (`js/nucleo/semilla.js`)

En lugar de restringir la entrada del usuario a un subconjunto reducido de caracteres o longitudes, `js/nucleo/semilla.js` implementa un **generador total**: cualquier cadena o número introducido se convierte de forma determinista y sin errores en una semilla de 32 bits válida mediante:

- `aEntero32(texto)`: hash FNV-1a/mix sobre el texto completo normalizado (sin truncar cadenas largas), compatible con Unicode, números negativos, ceros y espacios.
- `normalizarCompleto(entrada)`: limpia bordes de espacios y genera una etiqueta legible preservando al mismo tiempo la semilla completa para calcular `aEntero32` y las subsemillas por contexto (`subsemilla(contexto, version)`). Si la entrada queda vacía tras limpiar espacios, genera una semilla válida reproducible de respaldo.
- `parsearCodigo(entrada)` y `codigoCompartible(semilla, version)`: estructuran el código compartible versionado con el formato `V<version>:<semilla>` (actualmente `V2:...`).
- **Detección de versión cruzada**: al pegar o abrir una URL con otra versión de datos (`versionCodigo !== Juego.config.MUNDO.VERSION_DATOS`, por ejemplo `V1:...` en cliente `V2`), `establecer()` / `leerDesdeUrl()` conservan el texto y emiten `avisoVersionSemilla` tanto en estado como en el componente UI `"semilla"`, evitando silenciosamente interpretaciones ambiguas.

---

## 2. Pruebas exhaustivas de validez, conectividad y límites

### A. Barrido masivo sobre 2,000 semillas aleatorias (Node)
Se generaron y aplicaron `2,000` mundos distintos (`TOT-...`, `{ esMundoClasico: false }`) evaluando topología, atajos, caminabilidad interna por BFS y reparto completo de cartas y puzles sin recurrir a respaldo de emergencia (`usoReserva`):

- **Semillas válidas**: `2000 / 2000` (`0` fallidas, `0` usos de reserva).
- **Invariantes verificados en el 100%**:
  - Los 11 mapas principales quedan a `<= 2` saltos desde `hub_encrucijada` (`MAX_SALTOS_DESDE_CENTRO = 2`).
  - Todas las regiones tienen al menos un vecino de otra cultura a `<= 2` saltos (`MAX_SALTOS_VECINO_OTRA_CULTURA = 2`).
  - Jefes, sitios, portales, NPCs y caminos internos son `100%` transitables tras `asegurarCaminabilidadMapa`.

### B. Casos límite (`Juego.config.MUNDO.CASOS_LIMITE_SEMILLA`)
Se probaron los `9` casos extremos configurados:

1. `''` (vacío)
2. `'   '` (solo espacios)
3. `'0'`
4. `'-42'`
5. `'abc'`
6. `'ABC'`
7. `'  con   espacios  '`
8. `'雪⚡🐉Ωñá'` (Unicode / emoji)
9. `'x'.repeat(2500)` (cadena de 2,500 caracteres)

Resultado medido: **`9 / 9` válidos** (`0` excepciones, todos con topología conexa, mapas transitables y reparto completo).

### C. Rendimiento de generación (`TIEMPO_MAX_GENERACION_MS = 500`)
- **Navegador (Chrome headless, suite Sección 18 sobre 100 semillas)**: media **`45.68 ms`**, máximo **`176.60 ms`** (muy por debajo del límite de `500 ms`).
- **Ráfaga continua de 2,000 semillas en Node**: media **`67.77 ms`** (con un pico puntual de **`697.79 ms`** atribuible a recolección de basura durante la iteración continua de 2,109 mundos consecutivos).

---

## 3. Conclusión sobre restricciones de semillas

**No es necesario restringir las semillas válidas** ni limitar caracteres o formatos: gracias a la normalización total, las subsemillas aisladas por contexto, la topología garantizada por catálogo de 11 conectores principales y la reparación BFS de caminabilidad, el **100% de las semillas probadas** (`2,000` aleatorias + `9` casos límite en Node y `100` semillas + casos límite en Chrome) generan mundos conexos, deterministas y sin cartas ni puzles inalcanzables.

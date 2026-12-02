# Diversidad Medible entre Mundos Sembrados — MitoCartas

## 1. Definición de la métrica (`Juego.mundo.calcularDistanciaMundos`)

Para garantizar que cambiar la semilla produzca partidas percibidas como mundos distintos (no solo permutaciones cosméticas), `Juego.mundo.calcularDistanciaMundos(mundoA, mundoB)` calcula una distancia normalizada `[0, 1]` a partir de cuatro componentes independientes y su media aritmética (`total`):

1. **`topologia`**: fracción de conectores de `hub_encrucijada` y atajos entre culturas cuyo destino u orientación de llegada difiere entre ambos mundos (`hashes.topologia`).
   - Qué cambia: asignación de las 11 culturas principales a los portales cardinales/umbrales de la Encrucijada, dirección de llegada y conjunto de atajos directos entre regiones culturales.
2. **`disposicion`**: diferencia por mapa en la variante de terreno/kit decorativo elegida y las posiciones concretas de sitios de interés, entradas de cámaras/cuevas y NPCs locales (`hashes.disposicion`).
   - Qué cambia: distribución interna de plazas, senderos, conjuntos decorativos propios de cada cultura y reubicación caminable (validada por BFS) de sitios y NPCs sin modificar las conexiones declaradas.
3. **`cartas`**: distancia simétrica del reparto de cartas entre puntos de hallazgo y mapas (`hashes.cartas`), manteniendo intactas las cartas exclusivas de jefe.
4. **`puzles`**: diferencia en la asignación de plantillas generativas por ranura y sus configuraciones/pistas derivadas de la subsemilla (`hashes.puzles`).

$$\text{distancia total} = \frac{\text{topologia} + \text{disposicion} + \text{cartas} + \text{puzles}}{4}$$

---

## 2. Umbrales mínimos configurados (`Juego.config.MUNDO.MIN_DIVERSIDAD_PCT`)

| Componente | Umbral mínimo configurado |
| :--- | :---: |
| `topologia` | `>= 85%` |
| `disposicion` | `>= 80%` |
| `cartas` | `>= 90%` |
| `puzles` | `>= 85%` |

---

## 3. Resultados medidos en 100 semillas distintas

Medición ejecutada en Node (`DIV100-0-...` a `DIV100-99-...`, 99 pares consecutivos) y contrastada en la suite automática de navegador (`tools/verificar-semillas.js`, Sección 18 de `tools/verificar.html`):

| Componente | Configuraciones únicas (100 semillas) | Umbral | Distancia media entre pares | Estado |
| :--- | :---: | :---: | :---: | :--- |
| Topología | `100%` | `>= 85%` | `0.9100` | Superado |
| Disposición interna | `100%` | `>= 80%` | `0.6825` | Superado |
| Reparto de cartas | `100%` | `>= 90%` | `0.9597` | Superado |
| Puzles generativos | `100%` | `>= 85%` | `1.0000` | Superado |
| **Total combinado** | `100%` | — | **`0.888` (Node) · `0.887` (Chrome)** | **OK** |

Conclusión: las 100 semillas evaluadas producen mundos `100%` distintos en las cuatro dimensiones, superando ampliamente los umbrales establecidos y alcanzando una distancia media global entre pares cercana a `0.89`.

# Registro de Limpieza y Auditoría de Código

Verificación previa al traslado: **145 / 145 cartas** cuentan ya con el campo `fuente` integrado directamente en `js/datos/cartas.js`, `js/datos/china_cartas.js` y `js/datos/integracion_html.js` (`0` cartas sin fuente).

Las claves de `localStorage` (`mitocartas_progreso_v1`) se mantienen intactas para conservar todas las partidas guardadas.

## Archivos residuales movidos a `_papelera/` (sin eliminar)

| Archivo / Carpeta original | Destino | Motivo | Estado |
|---|---|---|---|
| `Estadisticas_Dioses_Asiaticos_1_a_10.htm` | `_papelera/Estadisticas_Dioses_Asiaticos_1_a_10.htm` | Fuente HTML ya extraída e integrada en `js/datos/` (no cargada por el juego) | Movido |
| `Estadisticas_Dioses_Asiaticos_1_a_10_archivos/` | `_papelera/Estadisticas_Dioses_Asiaticos_1_a_10_archivos/` | Recursos auxiliares del HTML de estadísticas asiáticas | Movido |
| `Estadisticas_Dioses_Mundiales_1_a_10.htm` | `_papelera/Estadisticas_Dioses_Mundiales_1_a_10.htm` | Fuente HTML ya extraída e integrada en `js/datos/` (no cargada por el juego) | Movido |
| `Estadisticas_Dioses_Mundiales_1_a_10_archivos/` | `_papelera/Estadisticas_Dioses_Mundiales_1_a_10_archivos/` | Recursos auxiliares del HTML de estadísticas mundiales | Movido |
| `Estadisticas_Dioses_Nordicos_Mexicanos_1_a_10.htm` | `_papelera/Estadisticas_Dioses_Nordicos_Mexicanos_1_a_10.htm` | Fuente HTML ya extraída e integrada en `js/datos/` (no cargada por el juego) | Movido |
| `Estadisticas_Dioses_Nordicos_Mexicanos_1_a_10_archivos/` | `_papelera/Estadisticas_Dioses_Nordicos_Mexicanos_1_a_10_archivos/` | Recursos auxiliares del HTML de estadísticas nórdicas/mexicas | Movido |
| `datos_cultura_mexicana.json` | `_papelera/datos_cultura_mexicana.json` | Borrador JSON previo ya integrado; nada lo carga en runtime | Movido |
| `datos_cultura_nordica.json` | `_papelera/datos_cultura_nordica.json` | Borrador JSON previo ya integrado; nada lo carga en runtime | Movido |
| `index.backup.html` | `_papelera/index.backup.html` | Copia de respaldo monolítica antigua; sustituida por `index.html` modular | Movido |

## Funciones duplicadas y selectores CSS sin uso detectados (sin eliminar)

- **Funciones locales con nombre repetido en distintos IIFE:**
  - `tieneMejoraExploracion` definida localmente tanto en `js/mapa/sitios.js` como en `js/nucleo/economia.js` (`revisar` en futura refactorización para exponer un único helper en `Juego.mapa`).
- **Selectores CSS sin referencias activas en HTML/JS (conservados por compatibilidad):**
  - `css/duelo_componentes.css`: `.duelo-acciones-jugador`, `.clickable`
  - `css/estilos.css`: `.tarjeta-stats`
  - `css/mapa.css`: `.carta-recogida-nombre`, `.carta-recogida-cultura`
  - *(Nota: clases dinámicas como `.destello-*`, `.estela-*`, `.rareza-*` y `.rareza-borde-*` sí se componen en tiempo de ejecución desde JS).*
- **Nomenclatura especial conservada:**
  - `ESTRUCTURA.md` permanece en mayúsculas en la raíz por ser documento estándar del proyecto referido directamente por todas las herramientas.

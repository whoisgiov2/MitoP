# Cobertura de Mapas, Sitios, NPCs y Puzzles — Auditoría Comparativa

## Estado previo a la expansión (línea base)

| Cultura | Cartas | Común | Rara | Épica | No épicas | Mapas principales | Subzonas | Sitios | NPCs | Puzzles | Jefe | Requisito Fase 2 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|---|
| Encrucijada (Central) | 0 | 0 | 0 | 0 | 0 | 1 (`hub_encrucijada`) | 1 (`subzona_cueva_encrucijada`) | 5 | 3 (1 local + 2 ejemplo) | 1 | — | Conexiones a todas las culturas |
| Nórdica | 19 | 10 | 6 | 3 | 16 | 1 (`mapa_nordica` 28x20) | 0 | 0 | 0 | 0 | `jefe_surtr` | **>12 no épicas: requiere ≥2 mapas** + ≥7 sitios, NPCs, subzonas |
| Mexica | 23 | 9 | 10 | 4 | 19 | 1 (`mapa_mexica` 28x20) | 0 | 0 | 0 | 0 | `jefe_tezcatlipoca` | **>12 no épicas: requiere ≥2 mapas** + ≥7 sitios, NPCs, subzonas |
| Griega | 15 | 0 | 10 | 5 | 10 | 1 (`mapa_griega` 24x18) | 0 | 0 | 0 | 0 | — | Ampliar mapa + ≥7 sitios, NPCs, subzonas |
| Japonesa | 13 | 2 | 7 | 4 | 9 | 1 (`mapa_japonesa` 24x18) | 0 | 0 | 0 | 0 | — | Ampliar mapa + ≥7 sitios, NPCs, subzonas |
| Yoruba | 12 | 1 | 5 | 6 | 6 | 1 (`mapa_yoruba` 24x18) | 0 | 0 | 0 | 0 | — | Ampliar mapa + ≥7 sitios, NPCs, subzonas |
| Egipcia | 13 | 1 | 8 | 4 | 9 | 1 (`mapa_egipcia` 24x18) | 0 | 0 | 0 | 0 | — | Ampliar mapa + ≥7 sitios, NPCs, subzonas |
| China | 12 | 4 | 5 | 3 | 9 | 1 (`mapa_china` 34x24) | 2 | 10 | 4 | 2 | `jefe_ao_guang` | Añadir zonas explícitas, decoraciones culturales y estratega |
| Hindú | 12 | 2 | 1 | 9 | 3 | 0 (cartas en Hub) | 0 | 0 | 0 | 0 | — | **Sin mapa propio: crear `mapa_hindu` + subzonas** |
| Coreana | 6 | 0 | 1 | 5 | 1 | 0 (cartas en cueva Hub) | 0 | 0 | 0 | 0 | — | **Sin mapa propio: crear `mapa_coreana` + subzonas** |
| Celta | 10 | 0 | 3 | 7 | 3 | 0 (cartas en Hub) | 0 | 0 | 0 | 0 | — | **Sin mapa propio: crear `mapa_celta` + subzonas** |
| Inca | 10 | 0 | 5 | 5 | 5 | 0 (cartas en cueva Hub) | 0 | 0 | 0 | 0 | — | **Sin mapa propio: crear `mapa_inca` + subzonas** |
| **Total** | **145** | **29** | **61** | **55** | **90** | **8** | **3** | **15** | **7** | **3** | **3** | **11 culturas cubiertas y conectadas** |

## Arquitectura objetivo tras Fases 2–4

- **13 mapas principales culturales** (Nórdica y Mexica cuentan con 2 mapas principales cada una por superar 12 cartas no épicas; Hindú, Coreana, Celta e Inca reciben mapa principal propio y dejan de depender del Hub).
- **23 subzonas interiores** (al menos 1 cueva oscura con `visionLimitada` y 1 cámara sellada/refugio por cada una de las 11 culturas, más la gruta del Hub y las 2 de China).
- **Cada mapa principal** supera el tamaño inicial (`34x24` o `36x24`), posee ≥3 zonas con paleta y propósito propios, conexión bidireccional con `hub_encrucijada`, ≥1 atajo hacia otra cultura y ≥1 `zona_secreta`.
- **Cada cultura** cuenta con ≥15 sprites propios en `js/datos/decoracion/<cultura>.js`, ≥7 sitios (2 vestigios, 2 piedras/runas, 1 cueva, 1 cámara, 1 monumento), ≥1 carta rara exclusiva de puzzle, 3–5 NPCs locales + ≥1 NPC `estratega` (y `mercader` en Hub + 4 regiones).

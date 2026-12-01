# Auditoría de Datos — MitoCartas

## 1. Inventario comparativo por cultura

Fuentes HTML analizadas en el proyecto:
- `Estadisticas_Dioses_Asiaticos_1_a_10.htm` (`sheet002.htm`: 42 deidades asiáticas).
- `Estadisticas_Dioses_Nordicos_Mexicanos_1_a_10.htm` (`sheet002.htm`: 42 deidades nórdicas y mexicanas).
- `Estadisticas_Dioses_Mundiales_1_a_10.htm` (`sheet002.htm`: 59 deidades mundiales: Yoruba, Griega, Egipcia, Celta e Inca).
- Referencia adicional revisada: `index.backup.html` (22 cartas, 2 jefes, 0 entradas de arte `48x64`).

| Cultura | Cartas / Deidades (HTML) | Cartas (Proyecto antes) | Cartas (Proyecto después) | Jefes (HTML) | Jefes (Proyecto) | Ítems (HTML) | Ítems desbloqueables (Antes → Después) | Habilidades de carta/ítem (HTML) | Habilidades en proyecto (Antes → Después) | Entradas de arte `48x64` (Antes → Después) |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Nórdica | 19 | 9 | 19 | 0 | 1 (`jefe_surtr`) | 0 | 9 → 19 | 19 (rel. clave) | 9 → 19 | 9 → 19 |
| Mexica | 23 | 9 | 23 | 0 | 1 (`jefe_tezcatlipoca`) | 0 | 9 → 23 | 23 (rel. clave) | 9 → 23 | 9 → 23 |
| China | 12 | 8 | 12 | 0 | 1 (`jefe_ao_guang`) | 0 | 8 → 12 (+1 expl.) | 12 (rel. clave) | 8 → 12 (+1 expl.) | 8 → 12 |
| Japonesa | 12 | 1 (`kitsune`) | 13 | 0 | 0 | 0 | 1 → 13 | 12 (rel. clave) | 1 → 13 | 1 → 13 |
| Hindú | 12 | 0 | 12 | 0 | 0 | 0 | 0 → 12 | 12 (rel. clave) | 0 → 12 | 0 → 12 |
| Coreana | 6 | 0 | 6 | 0 | 0 | 0 | 0 → 6 | 6 (rel. clave) | 0 → 6 | 0 → 6 |
| Yoruba | 12 | 1 (`oshun`) | 12 | 0 | 0 | 0 | 1 → 12 | 12 (rel. clave) | 1 → 12 | 1 → 12 |
| Griega | 14 | 1 (`odiseo`) | 15 | 0 | 0 | 0 | 1 → 15 | 14 (rel. clave) | 1 → 15 | 1 → 15 |
| Egipcia | 13 | 1 (`anubis`) | 13 | 0 | 0 | 0 | 1 → 13 | 13 (rel. clave) | 1 → 13 | 1 → 13 |
| Celta | 10 | 0 | 10 | 0 | 0 | 0 | 0 → 10 | 10 (rel. clave) | 0 → 10 | 0 → 10 |
| Inca | 10 | 0 | 10 | 0 | 0 | 0 | 0 → 10 | 10 (rel. clave) | 0 → 10 | 0 → 10 |
| Base / Exploración | — | — | — | — | 1 (`guardian_prueba`) | — | 5 default + 2 expl. | — | 5 default + 2 expl. | — |
| **Total** | **143** | **30** | **145** | **0** | **3 (+1 prueba)** | **0** | **37 → 152** | **143** | **37 → 152** | **30 → 145** |

*(Nota: `odiseo` y `kitsune` provienen del catálogo previo y no figuran en los HTML de estadísticas, por lo que el total final es `143 + 2 = 145` cartas jugables; `anubis` y `oshun` coinciden en nombre con `Estadisticas_Dioses_Mundiales_1_a_10.htm` y conservan sus entradas originales intactas).*

---

## 2. Causas de la pérdida o ausencia de datos

Se revisaron los cinco puntos de auditoría:

1. **Archivos de datos que sobrescriben arreglos u objetos:**
   - **Descartado.** `js/datos/cartas.js` inicializa `CARTAS`, `js/datos/china_cartas.js` amplía con `CARTAS.push(...)` y `Object.assign(datos.ATRIBUTOS_ITEMS, ...)`, y `js/datos/arte/*.js` amplía `window.Juego.datos.arte` con `Object.assign`. El módulo `js/datos/integracion_html.js` mantiene el mismo patrón aditivo.
2. **IDs duplicados o inconsistentes entre archivos:**
   - **Descartado.** Los 30 IDs originales de cartas, los 37 IDs de ítems y las 30 entradas de arte coincidían 1 a 1 sin duplicados. Tras integrar las **115 figuras nuevas** de los tres HTML, los 145 IDs de carta, 145 IDs de ítem desbloqueable y 145 entradas de arte son únicos.
3. **Orden de carga de scripts incorrecto o archivos no cargados:**
   - **Causa parcial (contenido sin integrar):** el orden de carga en `index.html`, `galeria.html` y `tools/verificar.html` era correcto para los 30 registros originales, pero **no existían scripts que cargaran las 115 deidades faltantes** de `Estadisticas_Dioses_Asiaticos_1_a_10.htm`, `Estadisticas_Dioses_Nordicos_Mexicanos_1_a_10.htm` y `Estadisticas_Dioses_Mundiales_1_a_10.htm`. Se crearon y enlazaron `js/datos/integracion_html.js`, `js/datos/sprites_integracion.js`, `js/datos/arte/hindu.js`, `js/datos/arte/coreana.js`, `js/datos/arte/celta.js` y `js/datos/arte/inca.js`.
4. **Filtros del mapa, colección o inventario:**
   - **Descartado.** Ni `js/ui/coleccion.js`, ni `js/ui/inventario.js`, ni `js/mapa/exploracion.js` filtran cartas por presencia de arte, ubicación o ítem.
5. **Cartas sin ubicación en mapas / Causa real principal:**
   - **Causa real:** De las **143 deidades** repartidas en los tres archivos HTML de estadísticas, solo estaban integradas **28** (9 Nórdica, 9 Mexica, 8 China, `anubis` en Egipcia, `oshun` en Yoruba); las otras **115** faltaban porque no habían sido importadas al catálogo ni a `js/datos/arte/*.js` ni ubicadas en los mapas.

---

## 3. Campos del esquema faltantes en el HTML (pendientes y provisionales visibles)

Los archivos `Estadisticas_*.htm` solo proporcionan `Mitología/Panteón`, `Tradición/Origen`, `Deidad`, `Clase/Rol`, atributos `1-10` (`FUE`, `MAG`, `DEF`, `VEL`, `AST`, `Total`, `Promedio`) y `Habilidad / Reliquia Clave`. Para las 115 cartas nuevas:

- `descripcion`: conserva el texto literal exacto de `Habilidad / Reliquia Clave`.
- `nota`: conserva literalmente `Tradición / Origen`, `Clase / Rol` y los valores exactos `1-10`, `Total (50)` y `Promedio` del HTML.
- `fuente` (**PENDIENTE**): los HTML no incluyen fuentes bibliográficas primarias; se muestra en el juego el valor provisional visible: `"Pendiente de fuente primaria (HTML: <archivo>.htm · <Tradición / Origen>)"`.
- `origen` (**PENDIENTE**): los HTML no clasifican entre `mito`, `leyenda` y `folclore`; se usa provisionalmente `"mito"`.
- `rareza`, `nivel`, `ataque`, `defensa`, `vida`, `costo`, `habilidad` (**ADAPTADOS DESDE HTML**): mapeados determinísticamente desde los valores `1-10` y `Promedio` del HTML al esquema del duelo (`nivel: 1`, `habilidad.tipo` en `curar | escudo | dano_extra`).
- `itemDesbloqueable` y `ATRIBUTOS_ITEMS` (**PENDIENTE DE DISEÑO DEFINITIVO**): creados usando el nombre literal de la reliquia antes de `:` en `Habilidad / Reliquia Clave`, con efectos compatibles con `EFECTOS_ESTADO` (`regeneracion`, `berserk`, `veneno`, `escudo`, `quemadura`, `debilitar`).

---

## 4. Ubicación en mapas (sin inventar mapas nuevos ni usar recompensas de jefe)

- **`mapa_nordica` (Fiordos de Midgard):** 10 cartas nuevas repartidas en cámara secreta (`loki`, `hel`), cámara tras jefe (`fenrir`, `baldr`) y zonas abiertas/escondidas (`freyja`, `tyr`, `frigg`, `ullr`, `vidarr`, `forseti`).
- **`mapa_mexica` (Calzada de Tenochtitlan):** 14 cartas nuevas repartidas en cámara secreta (`ometeotl`, `mictlantecuhtli`), cámara tras jefe (`coatlicue`, `tonatiuh`) y zonas abiertas/escondidas (`tlaloc`, `xipe_totec`, `chalchiuhtlicue`, `tepeyollotl`, `xochiquetzal`, `xochipilli`, `tlazolteotl`, `centeotl`, `mayahuel`, `cihuacoatl`).
- **`mapa_japonesa` (Bosque de Inari):** 12 cartas nuevas repartidas en el altar oculto tras el muro secreto (`amaterasu`, `izanagi`, `izanami`, `inari_okami`) y el bosque (`susanoo`, `tsukuyomi`, `raijin`, `fujin`, `hachiman`, `bishamonten`, `benzaiten`, `kagutsuchi`).
- **`mapa_china` y sus subzonas:** 4 cartas nuevas (`guanyin` en la alcoba secreta de `mapa_china`, `emperador_de_jade` en la bóveda oriental de `mapa_china`, `yanluo_wang` en `subzona_cueva_kunlun`, `guan_yu` en `subzona_camara_cristal`).
- **`mapa_yoruba` (Riberas de Osogbo):** 11 cartas nuevas repartidas en el Manantial Sagrado tras el muro secreto (`olodumare`, `obatala`, `shango`) y las riberas (`oggun`, `yemaya`, `oya`, `elegua`, `orunmila`, `oshosi`, `babalu_aye`, `agayu_sola`).
- **`mapa_griega` (Costas de Ítaca):** 14 cartas nuevas repartidas en la Gruta de las Náyades tras el muro secreto (`zeus`, `cronos`, `hades`), el embarcadero tras Odiseo (`poseidon`, `atenea`) y las costas (`ares`, `apolo`, `artemisa`, `hermes`, `hefesto`, `hera`, `demeter`, `dioniso`, `hecate`).
- **`mapa_egipcia` (Arenas de la Necrópolis):** 12 cartas nuevas repartidas en la Cámara del Pesaje tras el muro secreto (`ra`, `osiris`, `isis`, `horus`) y las arenas (`set`, `thoth`, `sekhmet`, `bastet`, `sobek`, `ptah`, `nephthys`, `ammit`).
- **Hindú (12) y Celta (10) — SIN MAPA PROPIO:** Ni la cultura Hindú ni la Celta tienen mapa propio en el proyecto (no se inventaron mapas). Sus cartas se ubicaron provisionalmente en `hub_encrucijada` (bóveda secreta y periferia).
- **Coreana (6) e Inca (10) — SIN MAPA PROPIO:** Ni la cultura Coreana ni la Inca tienen mapa propio en el proyecto (no se inventaron mapas). Sus cartas se ubicaron provisionalmente en `subzona_cueva_encrucijada` (Gruta de los Tres Ecos).
- Ninguna carta colocada corresponde a recompensas de jefe (`odin`, `huitzilopochtli`, `sun_wukong`).

---

## 5. Análisis de balance frente a la curva existente (sin modificar stats)

Rangos observados en las **30 cartas originales** por rareza:
- **`comun` (14 cartas):** ATQ `4–6`, DEF `3–5`, VIDA `10–12`, Costo `1–2`, Habilidad `+2 a +3`.
- **`rara` (8 cartas):** ATQ `5–7`, DEF `4–6`, VIDA `12–13`, Costo `2`, Habilidad `+3`.
- **`epica` (8 cartas):** ATQ `7–9`, DEF `4–6`, VIDA `14–16`, Costo `3`, Habilidad `+3 a +4`.

Al transformar directamente las escalas `1-10` de los HTML (`ATQ = round(max(FUE, MAG*0.92))`, `DEF = round(DEF*0.62)`, `VIDA = round((DEF + (FUE+MAG)/2)*0.85)`), **81 de las 115 cartas nuevas** quedan por encima o por debajo de la curva original en al menos un stat (señaladas aquí sin alterarlas):

| Carta | Cultura | Rareza | Desviaciones respecto a la curva existente |
|---|---|---|---|
| Izanami (`izanami`) | Japonesa | rara | ATQ 9 (curva 5-7); VIDA 14 (curva 12-13) |
| Susanoo (`susanoo`) | Japonesa | epica | ATQ 10 (curva 7-9) |
| Tsukuyomi (`tsukuyomi`) | Japonesa | rara | ATQ 9 (curva 5-7); VIDA 14 (curva 12-13) |
| Raijin (`raijin`) | Japonesa | rara | ATQ 9 (curva 5-7); VIDA 15 (curva 12-13) |
| Fūjin (`fujin`) | Japonesa | rara | ATQ 8 (curva 5-7) |
| Inari Ōkami (`inari_okami`) | Japonesa | rara | ATQ 8 (curva 5-7) |
| Bishamonten (`bishamonten`) | Japonesa | rara | ATQ 9 (curva 5-7); VIDA 16 (curva 12-13) |
| Benzaiten (`benzaiten`) | Japonesa | comun | ATQ 8 (curva 4-6) |
| Kagutsuchi (`kagutsuchi`) | Japonesa | rara | ATQ 9 (curva 5-7); VIDA 14 (curva 12-13) |
| Guan Yu (`guan_yu`) | China | rara | ATQ 10 (curva 5-7); VIDA 15 (curva 12-13) |
| Guanyin (`guanyin`) | China | rara | ATQ 9 (curva 5-7) |
| Yanluo Wang (`yanluo_wang`) | China | rara | ATQ 9 (curva 5-7); VIDA 15 (curva 12-13) |
| Shiva (`shiva`) | Hindú | epica | ATQ 10 (curva 7-9) |
| Kali (`kali`) | Hindú | epica | ATQ 10 (curva 7-9) |
| Durga (`durga`) | Hindú | epica | ATQ 10 (curva 7-9) |
| Hanuman (`hanuman`) | Hindú | epica | ATQ 10 (curva 7-9) |
| Saraswati (`saraswati`) | Hindú | comun | ATQ 9 (curva 4-6) |
| Lakshmi (`lakshmi`) | Hindú | comun | ATQ 8 (curva 4-6); VIDA 13 (curva 10-12) |
| Agni (`agni`) | Hindú | rara | ATQ 9 (curva 5-7); VIDA 15 (curva 12-13) |
| Mago (Diosa Primordial) (`mago`) | Coreana | rara | ATQ 10 (curva 5-7); VIDA 16 (curva 12-13) |
| Loki (`loki`) | Nórdica | comun | ATQ 8 (curva 4-6) |
| Freyja (`freyja`) | Nórdica | rara | ATQ 9 (curva 5-7); VIDA 14 (curva 12-13) |
| Tyr (`tyr`) | Nórdica | rara | ATQ 9 (curva 5-7); VIDA 15 (curva 12-13) |
| Baldr (`baldr`) | Nórdica | rara | ATQ 8 (curva 5-7); VIDA 15 (curva 12-13) |
| Frigg (`frigg`) | Nórdica | comun | ATQ 8 (curva 4-6) |
| Ullr (`ullr`) | Nórdica | comun | ATQ 8 (curva 4-6); VIDA 13 (curva 10-12) |
| Víðarr (`vidarr`) | Nórdica | comun | ATQ 10 (curva 4-6); DEF 6 (curva 3-5); VIDA 15 (curva 10-12) |
| Hel (`hel`) | Nórdica | comun | ATQ 9 (curva 4-6); VIDA 14 (curva 10-12) |
| Forseti (`forseti`) | Nórdica | comun | ATQ 8 (curva 4-6); VIDA 14 (curva 10-12) |
| Fenrir (`fenrir`) | Nórdica | rara | ATQ 10 (curva 5-7); VIDA 15 (curva 12-13) |
| Ometéotl (`ometeotl`) | Mexica | epica | ATQ 10 (curva 7-9) |
| Tláloc (`tlaloc`) | Mexica | rara | ATQ 9 (curva 5-7); VIDA 15 (curva 12-13) |
| Xipe Tótec (`xipe_totec`) | Mexica | rara | ATQ 9 (curva 5-7); VIDA 15 (curva 12-13) |
| Coatlicue (`coatlicue`) | Mexica | rara | ATQ 10 (curva 5-7); VIDA 17 (curva 12-13) |
| Mictlantecuhtli (`mictlantecuhtli`) | Mexica | rara | ATQ 9 (curva 5-7); VIDA 15 (curva 12-13) |
| Tonatiuh (`tonatiuh`) | Mexica | rara | ATQ 9 (curva 5-7); VIDA 15 (curva 12-13) |
| Chalchiuhtlicue (`chalchiuhtlicue`) | Mexica | rara | ATQ 8 (curva 5-7); VIDA 14 (curva 12-13) |
| Tepeyóllotl (`tepeyollotl`) | Mexica | rara | ATQ 10 (curva 5-7); VIDA 15 (curva 12-13) |
| Xochiquétzal (`xochiquetzal`) | Mexica | comun | ATQ 8 (curva 4-6) |
| Xochipilli (`xochipilli`) | Mexica | comun | ATQ 8 (curva 4-6) |
| Tlazolteotl (`tlazolteotl`) | Mexica | comun | ATQ 8 (curva 4-6); VIDA 13 (curva 10-12) |
| Centéotl (`centeotl`) | Mexica | comun | ATQ 8 (curva 4-6); VIDA 13 (curva 10-12) |
| Mayahuel (`mayahuel`) | Mexica | comun | ATQ 8 (curva 4-6); VIDA 13 (curva 10-12) |
| Cihuacóatl (`cihuacoatl`) | Mexica | rara | ATQ 9 (curva 5-7); VIDA 14 (curva 12-13) |
| Shangó (`shango`) | Yoruba | epica | ATQ 10 (curva 7-9) |
| Oggún (`oggun`) | Yoruba | epica | ATQ 10 (curva 7-9) |
| Eleguá (`elegua`) | Yoruba | rara | ATQ 8 (curva 5-7) |
| Orunmila (`orunmila`) | Yoruba | comun | ATQ 9 (curva 4-6); VIDA 13 (curva 10-12) |
| Oshosi (`oshosi`) | Yoruba | rara | ATQ 8 (curva 5-7) |
| Babalú Ayé (`babalu_aye`) | Yoruba | rara | ATQ 9 (curva 5-7); VIDA 15 (curva 12-13) |
| Agayú Solá (`agayu_sola`) | Yoruba | rara | ATQ 10 (curva 5-7); VIDA 16 (curva 12-13) |
| Ares (`ares`) | Griega | rara | ATQ 10 (curva 5-7); VIDA 15 (curva 12-13) |
| Apolo (`apolo`) | Griega | rara | ATQ 9 (curva 5-7); VIDA 14 (curva 12-13) |
| Artemisa (`artemisa`) | Griega | rara | ATQ 8 (curva 5-7) |
| Hermes (`hermes`) | Griega | rara | ATQ 8 (curva 5-7) |
| Hefesto (`hefesto`) | Griega | rara | ATQ 9 (curva 5-7); VIDA 16 (curva 12-13) |
| Hera (`hera`) | Griega | rara | ATQ 9 (curva 5-7); VIDA 14 (curva 12-13) |
| Deméter (`demeter`) | Griega | rara | ATQ 8 (curva 5-7); VIDA 14 (curva 12-13) |
| Dioniso (`dioniso`) | Griega | rara | ATQ 8 (curva 5-7) |
| Cronos (`cronos`) | Griega | epica | ATQ 10 (curva 7-9) |
| Hécate (`hecate`) | Griega | rara | ATQ 9 (curva 5-7) |
| Osiris (`osiris`) | Egipcia | rara | ATQ 9 (curva 5-7); VIDA 15 (curva 12-13) |
| Isis (`isis`) | Egipcia | rara | ATQ 9 (curva 5-7); VIDA 14 (curva 12-13) |
| Set (`set`) | Egipcia | epica | ATQ 10 (curva 7-9) |
| Thoth (`thoth`) | Egipcia | rara | ATQ 9 (curva 5-7) |
| Sekhmet (`sekhmet`) | Egipcia | epica | ATQ 10 (curva 7-9) |
| Bastet (`bastet`) | Egipcia | rara | ATQ 8 (curva 5-7) |
| Sobek (`sobek`) | Egipcia | rara | ATQ 10 (curva 5-7); VIDA 16 (curva 12-13) |
| Ptah (`ptah`) | Egipcia | rara | ATQ 9 (curva 5-7); VIDA 15 (curva 12-13) |
| Nephthys (`nephthys`) | Egipcia | rara | ATQ 8 (curva 5-7); VIDA 14 (curva 12-13) |
| Ammit (`ammit`) | Egipcia | rara | ATQ 10 (curva 5-7); VIDA 15 (curva 12-13) |
| The Dagda (`the_dagda`) | Celta | epica | ATQ 10 (curva 7-9) |
| Brigid (`brigid`) | Celta | rara | ATQ 9 (curva 5-7); VIDA 14 (curva 12-13) |
| Aengus (`aengus`) | Celta | rara | ATQ 8 (curva 5-7) |
| Balor (`balor`) | Celta | rara | ATQ 10 (curva 5-7); VIDA 16 (curva 12-13) |
| Mama Quilla (`mama_quilla`) | Inca | rara | ATQ 9 (curva 5-7); VIDA 14 (curva 12-13) |
| Pachamama (`pachamama`) | Inca | epica | VIDA 17 (curva 14-16) |
| Mama Cocha (`mama_cocha`) | Inca | rara | ATQ 9 (curva 5-7); VIDA 14 (curva 12-13) |
| Chaska (`chaska`) | Inca | rara | ATQ 8 (curva 5-7) |
| Kon (`kon`) | Inca | rara | ATQ 8 (curva 5-7) |
| Urcuchillay (`urcuchillay`) | Inca | rara | ATQ 8 (curva 5-7); VIDA 14 (curva 12-13) |

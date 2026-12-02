# Asignación Elemental de Cartas — MitoCartas

## 1. Catálogo de 11 elementos y matriz de ventajas

Se adoptaron los 10 elementos base más **`inframundo`** (11 en total, dentro del máximo de 12) debido a la presencia directa de deidades funerarias y de inframundo en las fuentes (Anubis, Hades, Hel, Izanami, Yama, Yanluo Wang, Mictlantecuhtli, Osiris, Supay).

| ID | Nombre | Sigla | Color | Ventaja sobre |
|---|---|---|---|---|
| `fuego` | Fuego | `FUE` | `#f97316` | hielo, naturaleza, sombra |
| `agua` | Agua | `AGU` | `#38bdf8` | fuego, tierra |
| `tierra` | Tierra | `TIE` | `#a16207` | rayo, fuego |
| `aire` | Aire | `AIR` | `#cbd5e1` | tierra, naturaleza, sombra |
| `rayo` | Rayo | `RAY` | `#facc15` | agua, aire |
| `hielo` | Hielo | `HIE` | `#7dd3fc` | aire, agua, naturaleza |
| `naturaleza` | Naturaleza | `NAT` | `#22c55e` | agua, tierra |
| `luz` | Luz | `LUZ` | `#fde047` | sombra, inframundo |
| `sombra` | Sombra | `SOM` | `#a855f7` | luz, cosmos |
| `cosmos` | Cosmos | `COS` | `#818cf8` | inframundo, fuego, rayo |
| `inframundo` | Inframundo | `INF` | `#f43f5e` | luz, naturaleza |

## 2. Cobertura por cultura y por elemento

Todas las culturas superan el mínimo de 5 elementos distintos (entre 8 y 11) y todos los elementos tienen cartas obtenibles en al menos 6 culturas (mínimo exigido: 3).

| Cultura | Cartas | Elementos distintos | Lista de elementos |
|---|---:|---:|---|
| Nórdica | 19 | 11 | rayo, cosmos, sombra, naturaleza, aire, hielo, agua, luz, fuego, tierra, inframundo |
| Mexica | 23 | 11 | aire, luz, fuego, naturaleza, sombra, hielo, cosmos, inframundo, agua, rayo, tierra |
| Griega | 15 | 11 | agua, aire, rayo, tierra, inframundo, sombra, luz, fuego, naturaleza, hielo, cosmos |
| Japonesa | 13 | 10 | sombra, fuego, luz, agua, inframundo, rayo, cosmos, aire, tierra, naturaleza |
| Yoruba | 12 | 10 | agua, naturaleza, cosmos, luz, aire, rayo, fuego, tierra, sombra, inframundo |
| Egipcia | 13 | 9 | inframundo, sombra, luz, fuego, naturaleza, aire, cosmos, agua, tierra |
| China | 12 | 11 | tierra, cosmos, fuego, luz, hielo, aire, naturaleza, rayo, agua, inframundo, sombra |
| Hindú | 12 | 10 | cosmos, luz, agua, fuego, inframundo, sombra, tierra, rayo, aire, naturaleza |
| Coreana | 6 | 8 | luz, cosmos, aire, agua, tierra, naturaleza, fuego, sombra |
| Celta | 10 | 10 | tierra, naturaleza, sombra, inframundo, luz, rayo, fuego, aire, agua, hielo |
| Inca | 10 | 11 | cosmos, rayo, luz, fuego, hielo, sombra, tierra, naturaleza, inframundo, agua, aire |

## 3. Asignaciones dudosas o interpretativas para revisión

Las siguientes cartas tuvieron una asignación elemental interpretativa al no mencionar un fenómeno físico explícito en su campo `fuente` (o tener fuente primaria pendiente en el HTML):

| Carta | Cultura | Principal | Secundario | Nota / Justificación |
|---|---|---|---|---|
| Bragi (`bragi`) | Nórdica | `aire` | — | Divinidad de la poesía cantada y la elocuencia oral (Lokasenna, Skáldskaparmál). |
| Paynal (`paynal`) | Mexica | `aire` | — | Lugarteniente veloz en procesiones rituales (Códice Florentino, Libros I y II). |
| Erlang Shen (`erlang_shen`) | China | `luz` | `rayo` | Tercer ojo que discierne ilusiones y obras hidráulicas (Xiyouji, Fengshen Yanyi). |
| Hachiman (`hachiman`) | Japonesa | `tierra` | `luz` | Guerrero estratega del Arco Divino (HTML: Arco Divino). |
| Guan Yu (`guan_yu`) | China | `tierra` | `aire` | Vanguardia marcial de lealtad inquebrantable (HTML: Guandao Dragón Verde). |
| Dangun (`dangun`) | Coreana | `tierra` | `naturaleza` | Rey fundador de Gojoseon ligado a la montaña y el territorio (HTML). |
| Loki (`loki`) | Nórdica | `sombra` | `fuego` | Ilusionista cambiante asociado al engaño y veneno (HTML: Metamorfosis). |
| Tyr (`tyr`) | Nórdica | `tierra` | — | Guerrero de firmeza inquebrantable y juramento (HTML: Juramento Inquebrantable). |
| Víðarr (`vidarr`) | Nórdica | `tierra` | — | Ejecutor firme de la Bota Primordial contra bestias (HTML: Bota Primordial). |
| Forseti (`forseti`) | Nórdica | `luz` | — | Juez neutralizador de Glitnir (HTML: Veredicto de Glitnir). |
| Tlazolteotl (`tlazolteotl`) | Mexica | `sombra` | `tierra` | Purificadora de inmundicias y maldiciones (HTML: Devoradora de Inmundicia). |
| Ares (`ares`) | Griega | `fuego` | — | Vanguardia bélica del frenesí de combate (HTML: Frenesí Bélico). |
| Hera (`hera`) | Griega | `luz` | `aire` | Soberana olímpica del cielo y el trono (HTML: Soberanía Olímpica). |
| Dioniso (`dioniso`) | Griega | `naturaleza` | `sombra` | Deidad del éxtasis, vid y locura ritual (HTML: Éxtasis y Locura). |
| Bastet (`bastet`) | Egipcia | `sombra` | `luz` | Protectora ágil del sigilo felino y purificación (HTML: Sigilo Felino). |
| Aengus (`aengus`) | Celta | `aire` | — | Soporte acompañado por las Aves del Amor (HTML: Aves del Amor). |
| Scáthach (`scathach`) | Celta | `sombra` | `inframundo` | Maestra guerrera de la lanza letal Gáe Bulg (HTML). |

# Estructura del Proyecto — MitoCartas

El proyecto está organizado en módulos clásicos de JavaScript unidos mediante el espacio de nombres único `window.Juego`, cargados con etiquetas `<script src="...">` en orden de dependencias para funcionar directamente con `file://` sin compiladores, servidores ni módulos ES.

## Mapa de archivos

- `index.html` — Estructura DOM principal, enlaces a hojas de estilo y carga ordenada de scripts.
- `galeria.html` — Herramienta de desarrollo aparte para previsualizar todas las cartas, rarezas, siluetas, reverso y paletas `48x64`.
- `tools/verificar.html` — Herramienta de verificación automática de mapas, subzonas, sitios, puzzles, NPCs, combate y alcanzabilidad de cartas.
- `tools/vestuario-prueba.html` — Validador de combinaciones y solapamientos de capas del vestuario `48x64`.
- `docs/figuras-pendientes.md` — Registro de figuras con veneración viva o contexto sagrado/restringido (integradas para revisión).
- `docs/auditoria-datos.md` — Auditoría comparativa por cultura, causas, esquema provisional, ubicaciones y curva de balance.
- `docs/arte-pendiente.md` — Registro y estado del arte `48x64` e ítems (`16x16` y `48x64` de detalle).
- `docs/mapas-cobertura.md`, `docs/mapas-referentes.md` y `docs/progreso-mapas.md` — Cobertura por cultura, referentes históricos y estado por fases.
- `docs/auditoria-archivos.md` y `docs/limpieza.md` — Inventario completo de archivos activos y registro de residuales movidos a `_papelera/`.
- `ESTRUCTURA.md` — Guía de arquitectura y mantenimiento.

### Hojas de estilo (`css/`)
- `css/estilos.css` — Layout principal, paneles laterales, inventario, mazo y vestuario.
- `css/duelo.css` — Layout de la pantalla de duelo, barras de vida, estados y escena.
- `css/duelo_componentes.css` — Tarjetas de cartas, paneles de habilidades/jefes, registro y responsive.
- `css/mapa.css` — HUD del mapa, minimapa, banners, overlay de cartas y transiciones.
- `css/animaciones.css` — `@keyframes` y reglas de movimiento reducido (`body.reducir-efectos`).
- `css/coleccion.css` — Cuadrícula de colección, filtros, modal de carta ampliada, galeria y tarjetas en canvas.
- `css/exploracion.css` — Diario del explorador y modales de diálogo con NPCs y puzzles.

### Configuración y datos (`js/`)
- `js/config.js` — Inicializa `window.Juego`, `Juego.balance` (escalado, energía, XP) y `Juego.config` (dimensiones, tiles, rarezas y `STORAGE_KEY`).
- `js/datos/sprites.js`, `js/datos/sprites_culturas.js`, `js/datos/sprites_china.js`, `js/datos/sprites_integracion.js` — Sprites `16x16` y `24x24`.
- `js/datos/arte/*.js` — Ilustraciones en pixel art de `48x64` (`paleta` de máximo 16 colores + `matriz` de 64 cadenas de 48 caracteres) separadas por cultura (`nordica.js`, `mexica.js`, `griega.js`, `japonesa.js`, `yoruba.js`, `egipcia.js`, `china.js`, `hindu.js`, `coreana.js`, `celta.js`, `inca.js`).
- `js/datos/habilidades.js` — `EFECTOS_ESTADO` y `ATRIBUTOS_ITEMS` (stats y habilidades pasivas/activas).
- `js/datos/items.js` — `ITEMS_DEFAULT` del viajero.
- `js/datos/cartas.js` — `CARTAS` con atributos, fuente, rareza y su ítem desbloqueable.
- `js/datos/jefes.js` — `JEFES` (escudos de debilidad, escalado, tema visual) y `ENEMIGO_PRUEBA`.
- `js/datos/mapas.js` — `MAPAS` (matrices de tiles, paletas, spawns, conexiones, atajos, secretos, decoraciones, ubicación de cartas/jefes y subzonas).
- `js/datos/sitios.js` — `SITIOS`, `PUZZLES`, `MEJORAS_EXPLORACION` e `ITEMS_EXPLORACION`.
- `js/datos/npcs.js` — `NPCS` con sprites `16x16`, roles y diálogos progresivos.
- `js/datos/china_cartas.js`, `js/datos/china_mundo.js` y `js/datos/integracion_html.js` — Cartas, jefe, mapas, subzonas, sitios, puzzles, NPCs de la cultura China e integración de las 58 deidades de los HTML de estadísticas.
- `js/datos/elementos.js` y `js/datos/elementos_cartas.js` — Catálogo de elementos, iconos SVG/Canvas, matriz de ventajas y asignación elemental por carta.
- `js/datos/consejos.js`, `js/datos/reliquias.js` y `js/datos/economia.js` — Consejos por jefe, mini-misiones NPC, catálogo de reliquias, tiendas progresivas, tablas de botín y mejoras permanentes.
- `docs/elementos-asignacion.md` — Justificación elemental por carta y listado de asignaciones dudosas.
- `js/datos/vestuario_esqueleto.js` y `js/datos/vestuario_detalle.js` — Esqueleto común `48x64`, anclas, reglas de ocultamiento y sprites de detalle en frente/perfil/espalda.
- `js/datos/decoracion/*.js` — Kits de `>=15` sprites de decoración `16x16` por cada una de las 11 culturas.
- `js/datos/mundos/*.js` — Mapas culturales principales (`34x24`/`36x24`), zonas con paleta propia, subzonas, sitios, puzzles y NPCs.
- `tools/verificar-combate.js` — Comprobaciones de elementos, cobertura de rasgos pre-jefe, estrategas y balance económico (cargado desde `tools/verificar.html`).
- `tools/verificar-mapas.js` — Comprobaciones de cobertura por cultura, grafo sin bloqueos circulares y rendimiento 60 FPS (cargado desde `tools/verificar.html`).

### Núcleo (`js/nucleo/`)
- `js/nucleo/estado.js` — Estado vivo (`Juego.estado`), inicializadores, reducción de efectos y gestión del mazo.
- `js/nucleo/guardado.js` — Persistencia y migración en `localStorage` (`mitocartas_progreso_v1`) y reinicio de progreso.
- `js/nucleo/economia.js` — Monedas, esencia astral, rendimientos decrecientes, tesoros, reliquias equipables, mejoras de cartas y tienda.
- `js/nucleo/animacion.js` — Sistema de partículas, destellos, sacudidas, interpolación de movimiento y reloj `ANIM`.
- `js/nucleo/input.js` — Listeners globales de teclado (movimiento, interacción y atajos de duelo).
- `js/nucleo/bucle.js` — Bucle `requestAnimationFrame` a 60 FPS y arranque inicial (debe cargarse al final).

### Exploración y render de mapa (`js/mapa/`)
- `js/mapa/exploracion.js` — Carga de mapas, colisiones, atajos, pasadizos secretos, transiciones, recolección y encuentros.
- `js/mapa/personaje.js` — Catálogo/caché de equipo, stats totales del viajero, XP de cartas y pasos del personaje.
- `js/mapa/sitios.js` — Interacción con sitios de interés, condiciones, recompensas y registro en el Diario.
- `js/mapa/puzzles.js` — Motor e interfaz de puzzles (`secuencia`, `alineacion`, `ofrenda`, `inscripcion`) con pistas de 3 niveles.
- `js/mapa/npcs.js` — Ubicación dinámica de NPCs, diálogos progresivos y marcadores en minimapa.
- `js/mapa/render_tiles.js` — Dibujo de sprites por capas, tiles animados, decoraciones culturales y minimapa.
- `js/mapa/render_sitios.js` — Render en mapa de sitios de interés, NPCs y máscara de luz en subzonas con visión limitada.
- `js/mapa/render.js` — Inicialización del canvas del mapa, cámara, indicadores contextuales y `renderizar()`.

### Sistema de duelo (`js/duelo/`)
- `js/duelo/fx.js` — Partículas, anillos, hit-stop, sacudidas y efectos visuales propios del duelo.
- `js/duelo/render.js` — Dibujo en canvas del escenario, rival/jefe, auras por escalado y escudos.
- `js/duelo/reglas.js` — Reglas puras 1 vs 1, cálculo de daño/stats/XP, requisitos de escudos e IA rival.
- `js/duelo/efectos.js` — Resolución de efectos de estado, enfriamientos y habilidades activas.
- `js/duelo/jefes.js` — Lógica pura de creación y resolución de turnos contra jefes.
- `js/duelo/animaciones.js` — Estado visual `Juego.duelo.UI`, secuenciación de turnos, velocidad/omitir y confirmaciones.
- `js/duelo/controlador.js` — Flujo de inicio, turno y cierre del duelo 1 vs 1 y atajos de teclado.
- `js/duelo/controlador_jefes.js` — Flujo de combate contra jefes, persistencia en recarga y fin de pelea.
- `js/duelo/interfaz_cartas.js` — Construcción DOM de cartas de duelo, detalle, barras de vida y botones de habilidades.
- `js/duelo/interfaz_paneles.js` — Construcción DOM de bloques de participante/jefe y campo central.
- `js/duelo/interfaz.js` — Pantalla de victoria/derrota, panel del personaje y `renderizarDuelo()`.

### Interfaz lateral y avisos (`js/ui/`)
- `js/ui/carta_fondos.js` — Pre-render y caché off-screen de ilustraciones `48x64`, siluetas, ítems `16x16`, fondos culturales, reverso e iconos pixel art.
- `js/ui/carta_render.js` — Plantilla única `Juego.ui.dibujarCarta(ctx, carta, x, y, escala, opciones)`, marcos por rareza/jefe y animación holográfica suave.
- `js/ui/notificaciones.js` — Mensajes flotantes, banners de mapa, avisos de ítem y animación al recoger carta.
- `js/ui/inventario.js` — Lista de cartas del jugador y editor de mazo usando `dibujarCarta`.
- `js/ui/coleccion.js` — Cuadrícula de colección completa con siluetas, filtros por cultura/rareza/origen, contadores por cultura y modal de detalle ampliado.
- `js/ui/diario.js` — Diario del explorador con pistas, inscripciones, sitios descubiertos, bestiario, mejoras y pendientes por mapa.
- `js/ui/bestiario.js` y `js/ui/estratega.js` — Bestiario gradual de jefes y modal de NPCs estrategas (consejos niveles 1–3 y sugerencia de trío).
- `js/ui/reliquias.js`, `js/ui/mejoras.js` y `js/ui/tienda.js` — Gestión de reliquias por ranura, mejoras de cartas (Antes -> Después), mejoras del viajero y modal del mercader.
- `js/ui/vestuario.js` — Previsualización del personaje, categorías, stats/habilidades y equipamiento.
- `js/ui/menus.js` — Cambio de pestañas, vista de resumen de mapas e `inicializarUI()`.

## Orden de carga de scripts

1. `js/config.js` (define `window.Juego`, `balance` y `config`).
2. `js/datos/sprites.js`, `js/datos/sprites_culturas.js`, `js/datos/sprites_china.js`, `js/datos/sprites_integracion.js` (sprites requeridos por ítems, cartas y jefes).
3. `js/datos/arte/*.js` (`nordica`, `mexica`, `griega`, `japonesa`, `yoruba`, `egipcia`, `china`, `hindu`, `coreana`, `celta`, `inca`).
4. Resto de `js/datos/*` (`habilidades.js`, `items.js`, `cartas.js`, `jefes.js`, `mapas.js`, `sitios.js`, `npcs.js`, `china_cartas.js`, `china_mundo.js`, `integracion_html.js`, `elementos.js`, `elementos_cartas.js`, `consejos.js`, `reliquias.js`, `economia.js`).
5. `js/nucleo/{estado, guardado, animacion, input}.js`.
6. `js/mapa/{exploracion, personaje, sitios, puzzles, npcs, render_tiles, render_sitios, render}.js`.
7. `js/nucleo/economia.js` (se carga después de `personaje.js` y `npcs.js` para envolver duplicados).
8. `js/duelo/{fx, render, reglas, efectos, jefes, animaciones, controlador, controlador_jefes, interfaz_cartas, interfaz_paneles, interfaz}.js`.
9. `js/ui/{carta_fondos, carta_render, notificaciones, inventario, coleccion, diario, bestiario, estratega, reliquias, mejoras, tienda, vestuario, menus}.js`.
10. `js/nucleo/bucle.js` (arranca el juego cuando todo está registrado en `window.Juego`).

## Guías rápidas de extensión

- **Agregar el arte de una carta nueva (`48x64`):**
  1. Abre `js/datos/arte/<cultura>.js` correspondiente (o crea un nuevo archivo de cultura en `js/datos/arte/<cultura>.js` e inclúyelo en `index.html` y `galeria.html`).
  2. Agrega una entrada con el mismo `id` de la carta bajo `window.Juego.datos.arte`:
     - `paleta`: mapa de carácter -> color hex, **máximo 16 colores** (el carácter `.` siempre es transparente).
     - `matriz`: arreglo exacto de **64 strings de 48 caracteres cada uno**.
  3. Mantén el estilo visual común: contorno oscuro (`o`), sombreado de 3 tonos por material (luz desde arriba a la izquierda) y silueta clara fiel a las fuentes.
  4. Abre `galeria.html` en el navegador para revisar la carta en cada rareza, en modo silueta y verificar que el conteo de colores y dimensiones sea `48x64` (`<= 16` colores). Si cambias el tema visual de una cultura nueva, registra su paleta y patrón en `TEMAS_CULTURA` / `dibujarPatronCultural` dentro de `js/ui/carta_fondos.js`.
- **Agregar una carta nueva:** añade el arte `48x64` en `js/datos/arte/<cultura>.js`, añade el sprite `16x16` de su ítem en `js/datos/sprites_culturas.js`, agrega la entrada de la carta en `js/datos/cartas.js`, registra los stats/habilidad de su ítem en `js/datos/habilidades.js` (`ATRIBUTOS_ITEMS`) y colócala en el arreglo `cartas` de algún mapa en `js/datos/mapas.js`.
- **Agregar un jefe nuevo:** añade su sprite 24x24 en `js/datos/sprites.js`, define el jefe en `js/datos/jefes.js` (indicando su `cartaJefeId`, `recompensa` y `debilidades`) y enlaza su `id` en el campo `jefe` del mapa correspondiente en `js/datos/mapas.js`.
- **Agregar un mapa o subzona:** añade un objeto en `js/datos/mapas.js` con `id`, `nombre`, `ancho`, `alto`, `tiles`, `tema`, `spawns`, `conexiones` y `decoraciones` (si es subzona interior oscura, añade `esSubzona: true`, `mapaPadre`, `visionLimitada: true` y `radioLuzBase`); luego agrega la conexión o sitio de entrada/salida y valida con `tools/verificar.html`.
- **Agregar un sitio de interés:** añade una entrada en `Juego.datos.SITIOS` (`js/datos/sitios.js`) con `id`, `mapa`, `tipo` (`vestigio`, `runa`, `cueva`, `camara`, `monumento` o `mirador`), `posicion: { x, y }`, `nombre`, `aspecto`, `condicion` opcional, `interaccion` (puede incluir `inscripcion`, `marcadores` o `pistaDiario`), `destinoMapa`/`destinoSpawn` si abre una subzona, `puzzleId` si activa un puzzle, y `recompensa` (nunca uses la carta de recompensa de un jefe).
- **Agregar un puzzle:** añade una entrada en `Juego.datos.PUZZLES` (`js/datos/sitios.js`) con `id`, `tipo` (`secuencia`, `alineacion`, `ofrenda` o `inscripcion`), `nombre`, `descripcion`, `elementos`, `solucion`, `pistas` (3 niveles graduales), `inscripcionesRelacionadas` opcional y `recompensa`. Vincula su `id` en el campo `puzzleId` de un sitio y comprueba en `tools/verificar.html`.
- **Agregar un NPC:** añade una entrada en `Juego.datos.NPCS` (`js/datos/npcs.js`) con `id`, `nombre` (sin usar divinidades ni figuras veneradas), `rol` (`guia_local`, `erudito`, `cartografo`, `guardian` o `viajero`), `mapa`, `posicion` (o `ubicacionesPorProgreso`), `sprite` (`16x16`) y `dialogos` ordenados por prioridad con `condicion`, `lineas` y `opciones` (con soporte para marcar el minimapa o anotar pistas en el Diario).
- **Agregar un ítem de vestuario:** añade su sprite en `js/datos/sprites.js` o `sprites_culturas.js`, regístralo en `js/datos/items.js` (si es base), en `js/datos/sitios.js` (`ITEMS_EXPLORACION`) o dentro de `itemDesbloqueable` de una carta en `js/datos/cartas.js`, y define sus bonificadores/habilidad en `js/datos/habilidades.js` (`ATRIBUTOS_ITEMS`) o en `sitios.js`.

## Cómo agregar un elemento, un rasgo, una reliquia y un consejo

- **Agregar un elemento:** añade la definición `{ id, nombre, color, brillo }` en `ELEMENTOS` dentro de `js/datos/elementos.js` (máximo 12 elementos en total), dibuja su geometría en `dibujarIconoElementoCanvas` / `crearIconoElementoSVG`, registra sus ventajas en `MATRIZ_VENTAJAS` y asigna cartas obtenibles en al menos 3 culturas dentro de `js/datos/elementos_cartas.js`.
- **Agregar un rasgo de jefe:** añade de 2 a 3 objetos `{ id, nombre, escudo, resistenciaBase, elementosCounter, pista }` en el arreglo `rasgos` del jefe en `js/datos/jefes.js` (o `china_cartas.js`). Cada `elementosCounter` debe tener 1 o 2 elementos válidos y al menos un trío pre-jefe que cubra todos los rasgos (validado por `tools/verificar-combate.js`).
- **Agregar una reliquia:** añade una entrada `{ id, nombre, rareza, compatibilidad, efecto, precioMonedas, precioEsencia, descripcion }` en `js/datos/reliquias.js` (tipos de efecto soportados: `ataque`, `defensa`, `vida`, `dano_rasgo`, `menos_enfriamiento`, `potencia_habilidad`, `bono_xp`, `afinidad_elemental`; compatibilidad: `universal`, `elemento` o `cultura`). Si se vende en tienda, agrégala también al inventario en `js/datos/economia.js`.
- **Agregar un consejo de estratega:** registra la clave del jefe bajo `CONSEJOS_JEFES` en `js/datos/consejos.js` con `pistaLejana` y `nivelesPorRasgo[rasgoId]: { nivel1, nivel2 }` (el nivel 3 se calcula dinámicamente en `js/ui/estratega.js`), y añade el `id` del jefe al arreglo `jefesQueAconseja` del NPC estratega correspondiente en `js/datos/npcs.js`.

## Cómo agregar una cultura, un mapa, un sitio, un ítem con sus dos versiones y un NPC

- **Agregar una cultura completa:**
  1. Crea su arte de cartas en `js/datos/arte/<cultura>.js` e inclúyelo en `index.html`, `galeria.html` y `tools/verificar.html`.
  2. Crea su kit de decoración (`>= 15` sprites `16x16`) en `js/datos/decoracion/<cultura>.js` y documenta sus referentes reales en `docs/mapas-referentes.md`.
  3. Crea `js/datos/mundos/<cultura>.js` apoyándote en `Juego.datos._constructorMundo.construirCulturaEstandar` para definir su mapa principal (`>= 36x24`, 3 zonas), 2 subzonas (cueva + cámara), portal bidireccional desde `hub_encrucijada`, atajo externo, sitios (`2 vestigio, 2 runa, 1 cueva, 1 camara, 1 monumento`), puzzle con 1 carta rara exclusiva y NPCs locales + estratega.
  4. Carga ambos scripts en `index.html` y `tools/verificar.html` y valida con `tools/verificar.html`.
- **Agregar un mapa o subzona adicional:** usa `construirGrilla36x24` o `construirGrillaSubzona` en `js/datos/mundos/<cultura>.js`, define `zonas` con paletas propias, al menos una `zona_secreta`, `conexiones` de entrada/salida y regístralo mediante `reemplazarOAgregarMapa`.
- **Agregar un sitio o tesoro:** regístralo con `Juego.datos._constructorMundo.registrarSitio` indicando `id`, `mapa`, `tipo` (`vestigio|runa|cueva|camara|monumento|mirador`), `posicion` sobre tile libre y opcionalmente `recompensa: { tesoro: { tipo: 'moneda'|'esencia'|'reliquia', id?, cantidad } }`.
- **Agregar un ítem cosmético con sus dos versiones (`16x16` mapa y `48x64` detalle):**
  1. Añade el sprite `16x16` para mapa en `js/datos/sprites*.js` e inclúyelo en `items.js`, `sitios.js` (`ITEMS_EXPLORACION`) o en `carta.itemDesbloqueable`.
  2. Define su versión `48x64` (`frente`, `perfil`, `espalda`) y `reglas: { oculta, orientacionesVisibles }` en `js/datos/vestuario_detalle.js` respetando `ESQUELETO_PERSONAJE.anclas` y `zonasProtegidas.rostro`.
  3. Comprueba visualmente en `tools/vestuario-prueba.html` que el validador reporte `0 conflictos`.
- **Agregar un NPC:** usa `registrarNpc` en `js/datos/mundos/<cultura>.js` (o `js/datos/npcs.js`) evitando usar nombres de divinidades o figuras veneradas, sobre una casilla transitable, indicando `tipo`/`rol` (`guia_local`, `erudito`, `cartografo`, `guardian`, `viajero`, `estratega` o `mercader`), `sprite` `16x16` y `dialogos` progresivos (`condicion`).

## Semilla, reparto disperso y puntos de hallazgo

- `js/nucleo/semilla.js` — Generador pseudoaleatorio determinista (`Mulberry32` + hash 32 bits) con subsemillas aisladas por contexto (`Juego.semilla.actual()`, `.rng(contexto)`, `.entero()`, `.elegir()`, `.barajar()`, `.ponderado()`). Admite semilla por parámetro de URL (`?semilla=...`) y persistencia en `localStorage` (`mitocartas_progreso_v1`) con `versionDatos` y migración de partidas antiguas.
- `js/datos/hallazgos/*.js` — `constructor_hallazgos.js` y los bancos por mapa (`hub.js` + las 11 culturas) con al menos 3 puntos transitables por cada carta que puede alojar el mapa (`a_la_vista`, `oculto`, `excavacion`, `cofre`, `cueva_camara`, `mirador`, `tras_puzzle`, `obsequio_npc`, `viajero`), profundidad `1..3` y `requisitos`.
- `js/mapa/reparto.js` — Algoritmo determinista `Juego.mapa.generarReparto(semilla, opciones)` con arranque suave, cartas foráneas (~15%), validación progresiva de punto fijo (`validarReparto`) para impedir bloqueos circulares llave-puerta, hidratación sin mutar plantillas (`aplicarRepartoAlMundo`), contadores por mapa/zona, pistas aproximadas del cartógrafo y `% explorado`.
- **Contrato con Prompt D (`Juego.puzles.instanciar(slotId, rng)`):** implementado en `js/mapa/puzzles.js` y consumido desde `reparto.js` para instanciar cada slot `tras_puzzle` con la semilla correspondiente.
- `tools/verificar-reparto.js` y `docs/reparto-estadisticas.md` — Validación automática de 300 semillas, determinismo, migración de partidas antiguas, cobertura de banco y métricas promedio.
- **Cómo añadir puntos de hallazgo nuevos:** agrega entradas en `js/datos/hallazgos/<cultura>.js` mediante `registrarHallazgosMapa(mapaId, [...])` con `{ id, mapa, posicion: { x, y }, zona, tipo, profundidad, requisitos }` sobre casillas transitables sin solapamientos con portales o NPCs sólidos.
- **Cómo ajustar el reparto:** edita `Juego.config.REPARTO` en `js/config.js` (`ESPACIADO_MIN_TILES`, `MAX_CARTAS_POR_ZONA`, `MAX_CARTAS_POR_SUBZONA`, `MIN_ZONAS_CON_CARTAS_POR_MAPA`, `PORCENTAJE_FORANEO`, `RADIO_DESTELLO_OCULTO`, `PESOS_TIPO_POR_RAREZA` y `VERSION_DATOS`). Incrementa `VERSION_DATOS` si cambian los mapas o hallazgos para regenerar únicamente lo pendiente al cargar partidas guardadas.

## Puzzles generativos y pieles culturales

- `js/datos/puzles/pieles.js` — Catálogo de 16 glifos geométricos decorativos (`GLIFOS_DECORATIVOS`, `crearGlifoDecorativoSVG`) y pieles culturales (`PIELES_CULTURALES`) para las 11 culturas + `Central`. Nunca usa escritura real ni inventa relatos ni nombra figuras veneradas.
- `js/puzles/registro.js` — Marco de registro, validación de contrato, selección por variedad sin repeticiones consecutivas, distribución de fragmentos de pista por semilla en sitios/NPCs accesibles, persistencia en `Juego.estado.puzlesInstancias` y la implementación definitiva de `Juego.puzles.instanciar(slotId, rng)`.
- `js/puzles/plantillas_base.js`, `js/puzles/plantillas_logica.js`, `js/puzles/plantillas_mundo.js` — Las 4 plantillas clásicas migradas y 13 plantillas generativas nuevas (cifrado de glifos, secuencia de elementos, espejos y luz, balanza y ofrendas, mapa del tesoro, testimonios, serie y patrón, palancas encadenadas, elementos y cartas sin consumo, mosaico decorativo, laberinto de cámaras, cadena de favores y rondas por fases).
- `js/puzles/panel.js` — Panel genérico reutilizable accesible (símbolo SVG + etiqueta textual en cada control, retroalimentación parcial, pistas en 3 niveles con costo opcional en monedas en nivel 3, anotaciones libres en Diario, partículas y sin tiempo real ni penalizaciones).
- `tools/verificar-puzles.js` y `docs/puzles-catalogo.md` — Pruebas de 500 semillas por plantilla, tasa de variedad (`>= 90%` en 100 semillas), latencia (`< 50 ms`), alcanzabilidad de fragmentos y migración de partidas antiguas.
- **Cómo crear una plantilla nueva:** llama a `Juego.puzles.registrarPlantilla({ id, nombre, dificultad, prometeSolucionUnica, esMigrada: false, parametrosVariables: [...], generar(rng, contexto), resolver(instancia), validar(instancia, entrada), pistasSuficientes(instancia) })`, añade su modo interactivo en `js/puzles/panel.js` si introduce una interacción nueva e inclúyela en `plantillasPermitidas` de las pieles culturales correspondientes (validando en `tools/verificar.html`).
- **Cómo añadir o editar una piel cultural:** agrega o ajusta una clave bajo `PIELES_CULTURALES` en `js/datos/puzles/pieles.js` definiendo `{ cultura, colorAcento, material, recipiente, soporte, nombresObjetos, guardianesLocales, nombresSalas, fasesCiclo, motivosMosaico, glifosPreferidos, plantillasPermitidas }`, cuidando usar solo referentes materiales/geométricos sobrios, al menos 4 plantillas permitidas y ningún nombre de figura venerada.

## Pantalla completa, registro de secciones y componentes

- `js/ui/secciones.js` — Registro central de secciones (`Juego.ui.secciones`) y componentes montables (`Juego.ui.componentes`), además de navegación modal por overlay (`#panel-seccion-overlay`), indicadores de novedad (`nuevo`) y ayudas contextuales descartables.
- `js/ui/hud.js` — HUD minimalista sobre el escenario a pantalla completa (`100vw x 100vh`): chip de mapa con atenuación automática, barra de secciones con auto-atenuación por inactividad, minimapa ocultable (`M`, oculto por defecto en `<= 760px`), controles táctiles para pantallas pequeñas/táctiles y overlay de depuración de render (`F3`).
- `js/ui/secciones_registro.js` — Registra las 8 secciones estándar (`mochila`, adaptador `personaje`, `mazo`, `coleccion`, `diario`, `mundo`, `tienda`, `ajustes`), montando el componente `semilla` en Ajustes y Nueva partida.
- `docs/bug-detalles-mapa.md` y `docs/ui-mapa-de-funciones.md` — Diagnóstico estructural del bug de desaparición/aplanamiento de detalles durante el movimiento (separación de caché de terreno y decoración, recorte por vista y reinicio de contexto) y mapa completo de reubicación funcional.
- `tools/prueba-render.html` y `tools/verificar-ui.js` — Pruebas de invariancia de render con cámara en movimiento y verificación automática de los contratos de secciones/componentes, cola de notificaciones y compatibilidad de guardado (`mitocartas_progreso_v1`).
- **Cómo añadir una sección nueva:** llama a `Juego.ui.secciones.registrar({ id, titulo, icono, atajo, abrir(contenedor), cerrar(), insignia, visible })`; evita colisiones con teclas de movimiento (`WASD`) y colócala en orden tras cargar `js/ui/secciones.js`.
- **Cómo añadir un componente reutilizable:** regístralo con `Juego.ui.componentes.registrar(id, montarFn)` donde `montarFn(contenedor, opciones)` construya su DOM; las pantallas que lo necesiten (como `ajustes` para `'semilla'`) lo montan llamando a `Juego.ui.componentes.montar(id, contenedor, opciones)`.

## Elenco de personajes base, cuerpos con anclajes y pasivas

- `js/datos/pasivas.js` — Catálogo declarativo `Juego.datos.PASIVAS` (`id`, `oficio`, `nombre`, `icono`, `ambito`, `resumenCorto`, `descripcion`, `efectoDeclarativo`, `configClave`, `tope`).
- `js/datos/personajes-base.js` — Elenco `Juego.datos.personajesBase` (8 oficios con versión femenina y masculina sin asociación a culturas del juego ni mitos reales, más `PERSONAJE_GENERICO` para partidas previas).
- `js/datos/cuerpos-base.js` — Generador `Juego.datos.CUERPOS_BASE` con sprites de mapa `16x16` (`vistas16`), detalle `48x64` (`vistas48` y `pelo48`), tablas propias de `anclas` por complexión y tabla de ajustes individuales `AJUSTES_ANCLA_ITEM_CUERPO`.
- `js/nucleo/pasivas.js` — Módulo central `Juego.pasivas` con la API `modificador(ambito, clave, valorBase, contexto)`, `aplicarEfectoEntradaMapa`, `inyectarPasivaEnResumenCombate` y topes globales.
- `js/ui/personaje_seleccion.js` y `js/ui/personaje.js` — Pantalla modal de selección inicial (`#modal-seleccion-personaje`) antes del mapa (fija por partida salvo `config.permitirCambiarPersonajeBase = true`), aviso único para partidas previas y sección `"Personaje"` con pestañas `Personaje base`, `Vestuario` y `Estadísticas y habilidades`.
- `tools/verificar-pasivas.js` — Suite automática (Sección 17 en `tools/verificar.html`) que valida simetría F/M, ausencia de nombres culturales, topes estrictos sin ingresos infinitos, migración de partidas previas y visibilidad UI.
- **Cómo crear una pasiva nueva:** añade su objeto de configuración y tope bajo `Juego.config.PASIVAS` en `js/config.js`, regístrala en `PASIVAS_LISTA` dentro de `js/datos/pasivas.js` y añade su caso acotado dentro de `Juego.pasivas.modificador` (o `inyectarPasivaEnResumenCombate`) en `js/nucleo/pasivas.js`.
- **Cómo crear un personaje base y cuerpo con anclajes:** añade el oficio en `OFICIOS_PERSONAJES` (si es nuevo) y sus versiones `'f'` y `'m'` con el mismo `pasivaId` y nombres neutros en `js/datos/personajes-base.js`; su `cuerpo`, sprites `16x16`/`48x64`, peinado y tabla de anclas se generan automáticamente en `js/datos/cuerpos-base.js` (usa `PERFILES_COMPLEXION` y `AJUSTES_ANCLA_ITEM_CUERPO` si algún ítem requiere ajuste fino) y valídalo contra los 153 ítems en `tools/vestuario-prueba.html`.

## Semillas de mundo, topología, disposición interna y coherencia cultural

- `js/nucleo/semilla.js` — Normalización total de semillas (`aEntero32`, `normalizarCompleto`, `parsearCodigo`, `codigoCompartible` con prefijo `V<n>:`), hash estable de 32 bits y subsemillas por versión/contexto con detección de códigos de versión distinta.
- `js/mapa/mundo_semilla.js` — Generador `Juego.mundo`: captura/restauración del mundo clásico, catálogo de conectores (`construirCatalogoConectores`), reasignación sembrada de topología y atajos entre culturas (`aplicarTopologiaSembrada`), selección de variantes de disposición interna y clusters decorativos (`generarDisposicionInterna`), reparación BFS de caminabilidad (`asegurarCaminabilidadMapa`), rutas dinámicas (`obtenerRutasDesde`, `formatearRuta`), métrica de distancia (`calcularDistanciaMundos`) y preservación automática de partidas previas como `"mundo clásico"` bajo `mitocartas_progreso_v1`.
- `js/datos/puzles/lexico/` (`neutral.js` + 11 léxicos culturales: `nordica.js`, `mexica.js`, `griega.js`, `japonesa.js`, `yoruba.js`, `egipcia.js`, `china.js`, `hindu.js`, `coreana.js`, `celta.js`, `inca.js`) — Léxicos revisables de símbolos, materiales, oficios, motivos y flora/fauna propios de cada cultura para puzles generativos.
- `js/datos/puzles/matriz_cultural.js` — Matriz `MATRIZ_PLANTILLAS_CULTURA` (`Cultura × Plantilla` con justificaciones e incompatibilidades explícitas) y verificador `Juego.puzles.verificarCoherenciaCultural(instancia, cultura)` enlazado a `registro.js`.
- `js/ui/componente_semilla.js` — Componente reutilizable `"semilla"` (`Juego.ui.componentes.registrar('semilla', ...)`) con código compartible `V2:...`, copia rápida, insignia `"Mundo clásico"`, entrada libre con aviso de versión y creación de nueva partida.
- `tools/verificar-semillas.js` y `docs/` (`semillas-auditoria.md`, `semillas-diversidad.md`, `semillas-validez.md`, `puzles-coherencia.md`) — Suite de verificación automática (Sección 18 en `tools/verificar.html`) e informes de auditoría, diversidad, validez total y coherencia cultural.
- **Cómo declarar un conector o atajo nuevo:** asegúrate de que el destino principal esté registrado en el catálogo de conectores (`construirCatalogoConectores`) y usa `Juego.mundo.obtenerRutasDesde(mapaId)` en cartógrafos o interfaces de ruta para reflejar la topología sembrada real sin textos fijos de brújula.
- **Cómo añadir una variante de disposición o kit decorativo:** añade identificadores o props de la cultura en `js/datos/decoracion/<cultura>.js` y reutilízalos dentro de `generarDisposicionInterna` respetando los rangos de sitios, NPCs y pasillos despejados validados por `asegurarCaminabilidadMapa`.
- **Cómo añadir o ajustar léxico o matriz cultural de puzles:** edita `js/datos/puzles/lexico/<cultura>.js` (añadiendo la traducción del vocabulario neutro/temático) y ajusta `MATRIZ_PLANTILLAS_CULTURA` en `js/datos/puzles/matriz_cultural.js` con la justificación o incompatibilidad correspondiente antes de ejecutar `tools/verificar.html`.

## Diferenciación estética de personajes, atmósfera dinámica e iconos pixel art

- `js/datos/cuerpos-base.js` y `js/mapa/render_tiles.js` — Diferenciación anatómica por género (`f`/`m`) y complexión en `48x64` (`vistas48`, `ropaBase48`, `pelo48`, `pelo48Adaptado`, `anclas`) y `16x16` (`vistas16`, `ropaBase16`, `pelo16`, `pelo16Adaptado`, `anclas16`), con 16 peinados base individuales, 8 indumentarias iniciales de oficio y ocultamiento/adaptación automática del cabello al equipar cascos o sombreros.
- `js/mapa/atmosfera.js` — Capa atmosférica dinámica (`Juego.mapa.atmosfera`) que dibuja sombras de nubes sobre terreno, niebla ambiental con tramado Bayer pixel art por bioma (`bruma`, `densa`, `penumbra`, `arena`, `nieve`) y nubes altas exteriores con recorte de visibilidad sobre entidades y destellos, respetando el caché estático, la pausa de paneles y `reducirEfectos`.
- `js/ui/iconos.js` — Catálogo autocontenido de iconos SVG pixel art de `16x16` en estilo Streamline Pixel (`shape-rendering="crispEdges"`, `fill="currentColor"`), accesible vía `Juego.ui.iconos.obtener(nombre, opciones)` con compatibilidad retroactiva mediante alias.
- `docs/mejoras-esteticas.md` y `tools/verificar-estetica.js` — Auditoría estética inicial y suite automática (Sección 19 en `tools/verificar.html`) de unicidad visual, rampas de piel de 3 tonos, iconos SVG y estado de atmósfera.
- **Cómo añadir un icono pixel art al catálogo:** define una matriz de `16` cadenas de `16` caracteres (`'#'` sólido, `'.'` transparente) dentro de `CATALOGO_MATRICES` en `js/ui/iconos.js` (o regístrala en tiempo de ejecución con `Juego.ui.iconos.registrar(nombre, matriz)`) e insértala en la UI llamando a `Juego.ui.iconos.obtener(nombre, { tamano, clase, color })`. Si reemplaza a un icono previo o emoji, añade la clave equivalente en `ALIAS_ICONOS`.
- **Cómo configurar nubes y niebla en un mapa:** define la propiedad opcional `atmosfera: { nubes: { activa, densidad, opacidadSombra, opacidadAlta }, niebla: { activa, tipo, densidad, opacidad, color }, viento: { x, y } }` en los datos del mapa o llama en tiempo de ejecución a `Juego.mapa.atmosfera.configurar({ nubes, niebla, viento, mapaId })`. En mapas con `visionLimitada: true` (cuevas) las nubes exteriores permanecen desactivadas por defecto salvo anulación explícita por `mapaId`.

## Diario tipo grimorio, escritura ancestral y despliegue lateral en puzles

- `js/nucleo/escritura-ancestral.js` — Motor `Juego.escrituraAncestral` con alfabetos pixel art (`12x12` SVG `shape-rendering="crispEdges"`) para las 12 regiones culturales y sellos propios de deidades, cifrado progresivo (`renderizarTexto({ texto, culturaId, deidadId, nivelDescifrado })`) sin marcadores genéricos `"???"` e integración con la pasiva del Erudito/a (`bono_descifrado_glifos` en `js/nucleo/pasivas.js`).
- `js/ui/diario.js` — Rediseño del Diario en libro abierto de dos páginas con lomo central, 4 marcadores (`Pistas activas`, `Culturas y Deidades`, `Bestiario y Notas`, `Progreso completado` colapsado por defecto), paginación, contratos `Juego.ui.diario.{abrirLateral, cerrarLateral, marcarUsado, archivarPorPuzzle, esUsado}` y archivo automático persistente (`entradasDiarioUsadas` en `mitocartas_progreso_v1`).
- `js/puzles/panel.js`, `js/mapa/puzzles.js` y `js/nucleo/input.js` — Botón visible y atajo `[J]` para alternar el grimorio en vista dividida lateral junto a cualquier puzle (`#modal-puzzle.vista-dividida`) sin cubrir el tablero ni bloquear controles.
- `tools/verificar-diario.js` — Suite automática (Sección 20 en `tools/verificar.html`) que valida glifos de culturas y deidades, descifrado progresivo con pasiva del Erudito/a, vista dividida en puzles y traslado persistente a `Progreso completado`.
- **Cómo registrar un nuevo alfabeto cultural o glifo de deidad:** llama a `Juego.escrituraAncestral.registrarAlfabeto(culturaId, { nombre, escritura, epoca, color, descripcion, glifos })` o `Juego.escrituraAncestral.registrarDeidad(deidadId, { nombre, culturaId, titulo, color, glifos })`, donde cada entrada de `glifos` es una matriz de `12` filas × `12` columnas (`'#'` sólido, `'.'` transparente).
- **Cómo vincular entradas del diario a un puzzle:** pasa `{ id, tipo, mapa, cultura, deidadId, puzzleId, slotId, titulo, texto }` a `Juego.mapa.registrarEntradaDiario(entrada)`; al abrir el puzle (`Juego.ui.diario.abrirLateral({ puzzleId, culturaId, deidadId })`) el grimorio priorizará esas pistas, y al resolverlo (`archivarPorPuzzle(puzzleId)` o `marcarUsado(entradaId)`) se sellarán y moverán automáticamente a `Progreso completado`.

## Marcos pixel art globales, microinteracciones y celebración de recompensas

- `css/pixel-ui.css` — Tokens de color/legibilidad (`--px-bg-panel`, `--px-borde-oro`, `--px-ancho-lectura: 45ch`) y clases reutilizables de marcos biselados en píxel (`.marco-pixel`, `.marco-pixel-oro`, `.marco-pixel-hud`, `.marco-pixel-tarjeta`, `.separador-pixel`) con microinteracciones de botones, pestañas, tarjetas y modales, respetando `body.reducir-efectos`.
- `js/ui/recompensas.js` — Módulo `Juego.ui.recompensas` con overlay modal pausado (`#overlay-recompensa-celebracion`), cola encadenada entre puzzles y cartas, partículas acordes al elemento, contraste de rareza, lectura pausada y bloqueo anti-clic accidental (`BLOQUEO_DEFAULT_MS = 1300`) antes de habilitar la confirmación explícita.
- `tools/verificar-recompensas.js` — Suite automática (Sección 21 en `tools/verificar.html`) que valida la revelación por rareza y elemento, el bloqueo anti-clic, el encadenamiento de puzzle completado hacia carta y la presencia de marcos pixel art en las 8 secciones.
- **Cómo usar las clases CSS de marcos pixel art:** aplica `.marco-pixel-oro` a modales o contenedores principales, `.marco-pixel` a bloques internos de sección, `.marco-pixel-tarjeta` a tarjetas o filas interactivas, `.marco-pixel-hud` a paneles flotantes sobre el mapa y `.separador-pixel` entre encabezados y cuerpo.
- **Cómo invocar la pantalla de obtención de carta o puzzle completado:** llama a `Juego.ui.recompensas.mostrarCarta(cartaOResultado, { esSecreta, rareza, bloqueoMs })` para revelar una carta, o a `Juego.ui.recompensas.mostrarPuzzleCompletado({ puzzleId, nombre, cultura, deidadId, dificultad, premios, cartas, pistasArchivadas, feedback })` para celebrar un puzle y encadenar automáticamente las cartas en `cartas`.

## Selector visual interactivo de cartas en puzzles

- `js/ui/componentes/selector-cartas-puzzle.js` — Componente reutilizable registrado como `Juego.ui.componentes.registrar('selector-cartas-puzzle', montar)` (`montar(contenedor, props)`). Renderiza una cuadrícula pixel art de cartas con lienzo `Juego.ui.crearCanvasCarta`, iconos de elementos (`Juego.ui.iconos`), marco por rareza (`.marco-pixel-tarjeta`), vista previa de atributos antes de confirmar y soporte completo de mouse, teclado (flechas + `Enter`/`Espacio`) y táctil, coexistiendo con `#modal-puzzle.vista-dividida`.
- **Iconos pixel art de elementos:** `js/ui/iconos.js` incluye las matrices `16x16` para los 11 elementos mitológicos (`fuego`, `agua`, `tierra`, `aire`, `rayo`, `hielo`, `naturaleza`, `luz`, `sombra`, `cosmos`, `inframundo`), además de alias `elem_<id>`.
- **Filtrado inteligente y no spoilers:** cuando `pistaDescubierta` es `true`, filtra por defecto según `requisito` con la insignia `"Filtrado según pista descubierta"` y ofrece un botón para alternar a toda la colección; cuando es `false`, muestra todas las cartas disponibles sin revelar el requisito, permite probar suerte libremente y aplica la sacudida `.selector-rechazo-anim` (respetando `body.reducir-efectos`) en caso de error sin bloquear reintentos. Incluye estado vacío con acciones directas para abrir el Diario o cerrar.
- `js/puzles/panel.js` y `js/mapa/puzzles.js` — Integran el selector visual tanto en `elementos_cartas` / `ofrenda_clasica` como en el modo heredado `ofrenda`, sustituyendo por completo los desplegables `<select>` y listas de texto plano de cartas.
- `tools/verificar-selector-puzzle.js` — Suite automática (Sección 22 en `tools/verificar.html`) que valida los 11 iconos elementales, render visual sin `<select>`, filtrado inteligente con pista, ausencia de spoilers sin pista, estado vacío e integración viva con el Diario lateral.
- **Cómo conectar un nuevo puzzle que requiera presentar o entregar una carta:** evita crear `<select>` o botones de solo texto; evalúa si el jugador ya descubrió la pista en `Juego.estado.fragmentosPistasDescubiertos`, `Juego.estado.puzzlesProgreso` o `Juego.estado.diario` y monta `Juego.ui.componentes.montar('selector-cartas-puzzle', contenedor, { cartasDisponibles, requisito, pistaDescubierta, alSeleccionar, alConfirmar, mostrarRechazo, alAbrirDiario, alCerrar })`.

## Armado de Mazo estilo selector de luchadores pixel art

- `js/ui/mazo.js` y `css/mazo.css` — Rediseño completo de la sección `"mazo"` (`Juego.ui.registrarSeccionMazo`, registrada en `Juego.ui.secciones` con atajo `K` y cierre con `Esc`) en composición panorámica de tres columnas:
  - **Elenco izquierdo (`.mazo-col-roster`):** cuadrícula de retratos pixel art desbloqueados, filtros rápidos por elemento y rareza, indicador de equipadas (`#N`), doble clic para equipar y cursor arcade animado (`.mazo-cursor-arcade`).
  - **Vitrina central (`.mazo-col-vitrina`):** retrato `144x192` nítido con aura elemental y solo las características principales (nombre, elemento, rareza, coste, ATQ/DEF/VIDA y efecto principal); la historia y XP permanecen ocultos bajo el botón opcional `Ver detalle`.
  - **Mazo activo derecho (`.mazo-col-activo`):** contador `X / Máx`, validación de legalidad para duelo, distribución elemental con iconos de `Juego.ui.iconos`, ranuras ocupadas y vacías interactivas (clic para quitar), confirmación en línea para limpiar, restaurar último válido y botón directo de duelo.
- **Transición visual y accesibilidad:** al añadir una carta, un retrato volador (`.mazo-carta-volando`) viaja hacia la ranura destino con destello de confirmación (desactivado automáticamente bajo `body.reducir-efectos`). En pantallas estrechas (`<= 860px`) las pestañas móviles alternan Elenco y Mazo activo manteniendo visible la Vitrina central.
- **Controles de teclado:** `Flechas` o `WASD` para recorrer el elenco izquierdo actualizando al instante la vitrina, `Enter` (o doble clic) para añadir la carta enfocada, `Retroceso` / `Supr` para quitarla si está equipada y `Esc` para cerrar la sección.
- `tools/verificar-mazo.js` — Suite automática (Sección 23 en `tools/verificar.html`) que valida la composición de tres columnas, navegación por teclado/ratón, vitrina minimalista, flujo añadir/quitar desde vacío y lleno, límites de copia y tamaño máximo, guardado en `localStorage` (`mitocartas_progreso_v1`) y modo `reducirEfectos`.

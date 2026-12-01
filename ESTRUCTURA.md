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

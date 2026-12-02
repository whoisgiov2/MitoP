# MitoCartas (MitoP)

Juego de exploración, puzles y duelos tácticos por turnos en **pixel art** inspirado en 11 tradiciones mitológicas (*Nórdica, Mexica, Griega, Japonesa, Yoruba, Egipcia, China, Hindú, Coreana, Celta e Inca*).

## Qué ofrece el juego

- **145 cartas coleccionables** con ilustraciones pixel art (`48x64`), rarezas (`común`, `rara`, `épica`), habilidades activas y afinidades entre **11 elementos** (`Fuego`, `Agua`, `Tierra`, `Aire`, `Rayo`, `Hielo`, `Naturaleza`, `Luz`, `Sombra`, `Cosmos` e `Inframundo`).
- **Mundos por semilla compartible (`V2:...`):** cada partida puede cambiar la topología de conexiones entre regiones, la disposición interna de los mapas y el reparto disperso de hallazgos y puzles.
- **Elenco de 16 personajes base (`F`/`M`)** con 8 oficios y habilidades pasivas inmutables, más sistema de **vestuario pixel art** de `16x16` (mapa) y `48x64` (detalle).
- **Puzles generativos con coherencia cultural:** acertijos lógicos, secuencias, espejos, mosaicos, balanzas y altares con **selector visual interactivo de cartas** (que filtra según pistas descubiertas o permite probar suerte sin spoilers).
- **Diario tipo grimorio con escritura ancestral:** fragmentos cifrados con alfabetos propios de cada cultura y deidad, vista dividida lateral junto a cualquier puzle y archivo automático en *Progreso completado*.
- **Armado de mazo estilo selector de luchadores:** vista panorámica de 3 columnas (Elenco — Vitrina del luchador — Mazo activo de 3 cartas) con transición visual hacia las ranuras.
- **Duelos tácticos y jefes regionales:** combate por turnos con gestión de energía, rasgos elementales, escudos, reliquias y consejos progresivos de estrategas.

## Cómo jugar

1. **Elige tu personaje base:** al iniciar una partida nueva seleccionas tu oficio y apariencia base (con una habilidad pasiva permanente para exploración, puzles, economía o combate).
2. **Explora la Encrucijada y las 11 culturas:** muévete por el mapa en pantalla completa e interactúa con vestigios, runas, cofres, cuevas, altares y NPCs para conseguir cartas, reliquias, monedas, esencia y pistas.
3. **Consulta el Diario (`J`) y resuelve puzles:** reúne fragmentos dispersos para descifrar inscripciones antiguas; puedes desplegar el grimorio lateralmente dentro de cualquier puzle pulsando `J`.
4. **Arma tu mazo (`K`):** navega por tu elenco desbloqueado, inspecciona cada carta en la vitrina central y equipa tu trío legal de `3` cartas en el panel derecho.
5. **Desafía duelos y jefes:** aprovecha las ventajas entre los 11 elementos, mejora tus cartas con XP/duplicados y equipa reliquias para derribar los escudos de cada jefe regional.

## Controles y atajos

| Tecla / Acción | Función |
| :--- | :--- |
| `W` `A` `S` `D` o `Flechas` | Mover personaje por el mapa / Navegar elenco en Mazo |
| `E`, `Espacio` o `Enter` | Interactuar con sitios, cofres, NPCs y portales |
| `Enter` / `Retroceso` o `Supr` (en Mazo) | Añadir carta enfocada / Quitar carta del mazo |
| `I` | Abrir **Mochila** (cartas, reliquias y objetos) |
| `P` | Abrir **Personaje** (personaje base, vestuario y estadísticas) |
| `K` | Abrir **Mazo** (armado de 3 columnas) |
| `C` | Abrir **Colección** completa (145 cartas) |
| `J` | Abrir **Diario** / Alternar grimorio lateral dentro de un puzle |
| `U` | Abrir **Mundo** (progreso por zonas y rutas sembradas) |
| `T` | Abrir **Tienda** (cuando hayas conocido algún mercader) |
| `O` | Abrir **Ajustes** (semilla, nueva partida, `Reducir efectos` y atajos) |
| `M` | Mostrar u ocultar minimapa del HUD |
| `V` / `S` / `L` (en Duelo) | Cambiar velocidad / Omitir turno / Mostrar registro |
| `Esc` | Cerrar panel o modal activo |

## Ejecutar en local

El proyecto es HTML/CSS/JS estático puro (compatible sin compilación ni empaquetador):

- Abre `index.html` directamente en el navegador o sirve la carpeta con un servidor estático local (por ejemplo `npx serve .` o `python -m http.server`).
- Puedes iniciar con una semilla específica añadiendo `?semilla=MI-SEMILLA` a la URL.
- El progreso se guarda automáticamente en `localStorage` (`mitocartas_progreso_v1`).
- Desde **Ajustes (`O`)** puedes activar **Reducir efectos** para deshabilitar animaciones intensas y partículas.

## Herramientas y documentación

- `galeria.html`: catálogo visual de las 145 cartas del proyecto.
- `tools/verificar.html`: suite automática de verificación integral (23 secciones: combate, mapas, reparto, puzles, UI, pasivas, semillas, estética, diario, recompensas, selector visual de puzles y mazo).
- `tools/vestuario-prueba.html`: validador visual de anclajes y prendas `48x64`.
- `tools/prueba-render.html`: prueba de invarianza de render con cámara en movimiento.
- `ESTRUCTURA.md`: guía técnica de módulos, contratos y puntos de extensión.

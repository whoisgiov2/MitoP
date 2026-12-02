# Mapa de reubicación de funciones de interfaz — MitoCartas

Todas las funciones existentes antes del paso a pantalla completa se conservan accesibles desde las nuevas secciones registradas en `Juego.ui.secciones` o desde el HUD minimalista. Ninguna función fue eliminada.

| Función previa | Sección nueva | Cómo acceder (tecla / ruta) |
| :--- | :--- | :--- |
| **Inventario de cartas** (`#vista-inventario`, cuadrícula, stats, detalle y modal ampliado) | **Mochila → Cartas** | Tecla `I` · Botón `Mochila [I]` · Enlace legado `cambiarPestana('inventario')` |
| **Reliquias equipables y ranuras por carta** (`#vista-reliquias`) | **Mochila → Reliquias** | Tecla `I` → subpestaña `Reliquias` · Enlace legado `cambiarPestana('reliquias')` |
| **Objetos / atuendos desbloqueados y mejoras permanentes** (cartas y viajero) | **Mochila → Objetos y Mejoras** | Tecla `I` → subpestaña `Objetos y Mejoras` |
| **Vestuario y personalización del viajero** (`#vista-vestuario`, stats y capas) | **Personaje → Personaje base / Vestuario / Estadísticas y habilidades** | Tecla `P` · Botón `Personaje [P]` · Enlace legado `cambiarPestana('vestuario')` |
| **Armado del mazo de 3 cartas** (`#vista-armado-mazo`) | **Mazo** | Tecla `K` · Botón `Mazo [K]` · Botón `Armar mazo (3 cartas)` en Mochila |
| **Colección de cartas, progreso por cultura y modal reverso** (`#vista-coleccion`) | **Colección** | Tecla `C` · Botón `Colección [C]` · Enlace legado `cambiarPestana('coleccion')` |
| **Diario del Explorador** (pistas, inscripciones, sitios, historia, bestiario, puzles + notas y pendientes) | **Diario** | Tecla `J` · Botón `Diario [J]` · Enlace legado `cambiarPestana('diario')` |
| **Historial de diálogos con NPCs** (archivo automático de conversaciones) | **Diario → Historial** | Tecla `J` → pestaña `Historial` |
| **Registro de zonas, cartas restantes y secretos/atajos descubiertos** (`#vista-mapa`) | **Mundo** | Tecla `U` · Botón `Mundo [U]` · Enlace legado `cambiarPestana('mapa')` |
| **Minimapa HUD de exploración** | **HUD superior derecho** y **Mundo** | Tecla `M` o botón `Minimapa (M)` (oculto por defecto en pantallas ≤ 760px) |
| **Tiendas de mercaderes conocidos y venta de duplicados** | **Tienda** (aparece al conocer al menos 1 mercader) e interacción directa con NPC mercader | Tecla `T` · Botón `Tienda [T]` o interactuando (`E` / `Espacio`) frente a un mercader |
| **Semilla actual, botón copiar y nueva partida con semilla** (`#panel-semilla-menu`) | **Ajustes** (componente `semilla`) | Tecla `O` o `Esc` → pestaña `Ajustes` |
| **Reducir efectos (`Efectos: Activos / Reducidos`)** | **Ajustes** y **Duelo** | Tecla `O` → `Efectos` · Botón en cabecera del duelo |
| **Duelo de prueba y Reiniciar progreso** | **Ajustes** | Tecla `O` → `Duelo de prueba` / `Reiniciar progreso` |
| **Telemetría de render (`canvas`, vista, escala, caché estático)** | **Overlay debug HUD** y **Ajustes** | Tecla `F3` o botón `Depuración render [F3]` en `Ajustes` |
| **Indicador de zona actual, coordenadas, cartas restantes y monedas/esencia** | **HUD superior izquierdo** | Siempre visible en esquina superior izquierda durante exploración |
| **Cola de notificaciones y avisos menores agrupados** | **HUD inferior central / derecho** | Máx. 2 notificaciones visibles; avisos menores agrupados en icono contador `🔔` |
| **Ayudas contextuales descartables** | **HUD superior izquierdo** | Banner breve de 1 línea en la primera visita; se descarta con `✕` y se reactiva en `Ajustes` |
| **Controles táctiles (direcciones e interacción)** | **HUD inferior izquierdo** | Automático en dispositivos táctiles (`pointer: coarse`) o pantallas pequeñas |
| **Rasgos conocidos del jefe y registro de combate** | **Modal pre-combate y Duelo** | Bloques `<details>` plegables (`Ver rasgos conocidos` / `Rasgos / Escudos` / `Mostrar registro (L)`) |

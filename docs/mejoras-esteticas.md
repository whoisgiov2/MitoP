# Auditoría Visual, de Personajes Base y de Iconografía — MitoCartas

## 1. Por qué no se distinguen los personajes base en `16x16` y `48x64`

Tras revisar `js/datos/personajes-base.js`, `js/datos/cuerpos-base.js`, `js/datos/vestuario_esqueleto.js`, `js/datos/items.js` y `js/mapa/render_tiles.js`, se identificaron cinco causas raíz:

1. **`dibujarPersonaje` (`16x16`) sobrescribe el sprite del personaje elegido con los ítems `default_*`**:
   - En `js/mapa/render_tiles.js` (`dibujarPersonaje`), cuando el jugador usa un cuerpo base personalizado (`cuerpoObj.vistas16[ori]`), inmediatamente después ejecuta `for (let i = 1; i < Juego.mapa.equipoSpritesCache.length; i++)` siguiendo `ORDEN_CAPAS = ['capa', 'cuerpo', 'torso', 'cabeza', 'accesorio', 'arma']`.
   - Eso omite `capa` (`i = 0`) pero **pinta encima** los sprites genéricos `default_cuerpo` (`i = 1`), `default_torso` (`i = 2`) y `default_cabeza` (`i = 3`), tapando la piel, el rostro, la silueta y el peinado propios de `cuerpoObj.vistas16` en el mapa.
2. **En `48x64` (`dibujarPersonajeDetalle`) los ítems `default_torso` y `default_cabeza` tapan la ropa y el peinado iniciales**:
   - Si el jugador no ha equipado cosméticos desbloqueados, `equipoBase.torso === 'default_torso'` y `equipoBase.cabeza === 'default_cabeza'` dibujan la misma túnica azul/gris y banda parda en todos los personajes base.
3. **Siluetas sin diferenciación de género ni verdadera variación entre complexiones (`js/datos/cuerpos-base.js`)**:
   - `construirCuerpoDetallePersonalizado(paleta, complexion)` no recibe ni usa `genero` ni `oficio`: mujeres y hombres comparten exactamente los mismos rectángulos de hombros, cintura, cadera, ojos y botas.
   - Cuatro de seis complexiones (`media`, `atletica`, `compacta`, `alta`) tienen exactamente el mismo `torsoW: 18` y `armW: 4`.
   - En `16x16`, `construirMapa16Cuerpo` usa un único color plano de piel (`'s'`) sin luz ni sombra y la misma anchura de `6 px` para 5 de 6 complexiones.
4. **Colapso de los 16 peinados en 3 banderas booleanas**:
   - `construirPeloDetalle` reduce los 16 identificadores únicos (`trenza_lateral`, `corona_trenza`, `flequillo_largo`, `rizado_corto`, `mono_bajo`, etc.) a tres expresiones regulares (`largo`, `alto`, `rapado`), produciendo peinados idénticos entre la mayoría de personajes y sin capa de pelo separada/adaptable en `16x16`.
5. **Ausencia de ropa base por oficio**:
   - Ninguno de los 8 oficios (`rastreador`, `erudito`, `mercader`, `guardian`, `curandero`, `cartografo`, `aventurero`, `estratega`) dispone de prendas base propias (chaleco, toga, peto, mandil, casaca, abrigo) ni en `48x64` ni en `16x16`.

---

## 2. Inventario de emojis y marcadores provisionales en la UI

Se auditaron `index.html`, `js/ui/*.js` y los puentes con `js/datos/pasivas.js`:

| Archivo y punto | Emoji / marcador actual | Icono pixel art destino (`Juego.ui.iconos`) |
| :--- | :--- | :--- |
| `js/ui/secciones_registro.js:17,80,134,149,171,187,201` | `🎒`, `🧙`, `🃏`, `📚`, `📖`, `🗺`, `🪙`, `⚙` | `mochila`, `personaje`, `mazo`, `coleccion`, `diario`, `mundo`, `tienda`, `ajustes` |
| `js/ui/personaje.js:334` y tabs/pasiva | `🧙`, `pas.icono` (`🔎 📜 🪙 🛡 🌿 🧭 🔦 🎯`) | `personaje`, `torso`, `estadisticas`, `genero_f`/`genero_m`, `pasiva` e iconos propios por pasiva |
| `js/ui/personaje_seleccion.js:189,278,363` | `✕`, `pasOfi.icono` / `pas.icono` | `cerrar`, `genero_f`/`genero_m`, iconos pixel por pasiva |
| `js/ui/hud.js:42` y barra HUD | `▾` / `▸`, botones texto plano | `minimapa`, `expandir`, `plegar`, `menu`, `cerrar`, `monedas`, `esencia` |
| `js/ui/notificaciones.js:54` | `🔔` en `#btn-cola-avisos` | `notificacion`, `alerta`, `nuevo` |
| `js/ui/secciones.js:18,79,136` | `•` por defecto y texto plano `sec.icono` | Resolución automática mediante `Juego.ui.iconos.obtener(...)` |
| `js/ui/vestuario.js` | Etiquetas sin icono / texto de bloqueo | `cuerpo`, `cabeza`, `torso`, `arma`, `capa`, `accesorios`, `candado` |
| `js/ui/componente_semilla.js` | Botones sin icono | `semilla`, `copiar`, `alerta` |
| `js/datos/pasivas.js` (contrato inmutable) | Propiedad `icono` con emoji heredado | **Se preserva intacto** y `Juego.ui.iconos` mapea esos emojis hacia atrás para compatibilidad |

---

## 3. Estado del renderizado atmosférico actual

Actualmente el mapa solo dispone de partículas puntuales en primer plano (`js/nucleo/animacion.js`) y máscara radial oscura en cuevas (`dibujarMascaraLuzCueva` en `js/mapa/render_sitios.js`). No existe capa dinámica de sombras de nubes, nubes altas ni bandas de niebla con tramado pixel art configurables por bioma o mapa ni integradas en el panel de depuración `F3`.

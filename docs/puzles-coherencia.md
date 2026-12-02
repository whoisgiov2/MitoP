# Coherencia Cultural de Puzles — MitoCartas (FASE 6)

## Principios aplicados
1. Los **16 glifos** (`js/datos/puzles/pieles.js`) son puramente geométricos y decorativos; ninguna pista los presenta como alfabetos reales ni atribuye relatos míticos inventados.
2. Ningún puzle trata recintos funerarios o sagrados actuales como botín trivial (se eliminaron términos impropios como `lápida` y anacronismos modernos en `LEXICO_NEUTRAL_PUZLES`).
3. Cada cultura usa únicamente términos de su léxico (`js/datos/puzles/lexico/<cultura>.js`) + el léxico neutral común (`neutral.js`).

## Matriz Cultura × Plantilla × Piel × Justificación

| Cultura | Material y soporte de piel | Plantillas compatibles | Plantillas descartadas (y motivo) |
| :--- | :--- | :--- | :--- |
| **Central** | Piedra gris labrada / losa de cruce | 13/13 | Ninguna (entorno neutral de cruce) |
| **Nórdica** | Granito boreal tallado / estela de madera y hierro | 12/13 | `espejos_luz` (climas boreales cubiertos priorizan fogatas, rutas y geometría tallada) |
| **Mexica** | Basalto y obsidiana pulida / losa de piedra volcánica | 12/13 | `palancas_encadenadas` (prioridad a calzadas, hidráulica lacustre y terrazas) |
| **Griega** | Mármol blanco estriado / pedestal jónico | 12/13 | `laberinto_camaras` (evita confusión con relatos míticos específicos; prioriza geometría, mosaico y óptica) |
| **Japonesa** | Madera de cedro y piedra musgosa / marco lacado | 12/13 | `balanza_ofrendas` (jardines y carpintería encajan mejor con secuencias, linternas y mosaico) |
| **Yoruba** | Latón fundido y madera tallada / panel repujado | 12/13 | `espejos_luz` (prioriza fundición de latón, ritmo y geometría en madera/patios) |
| **Egipcia** | Caliza y arenisca pulida / tablero de fayenza | 12/13 | `cadena_favores` (prioriza agrimensura, balanza de pesas, óptica solar y sala hipóstila) |
| **China** | Jade tallado y piedra caliza / estela de pizarra y jade | 12/13 | `balanza_ofrendas` (prioriza brújula de aguja imantada, sellos, secuencias y pabellones) |
| **Hindú** | Arenisca roja esculpida / losa geométrica | 12/13 | `espejos_luz` (prioriza estanques escalonados, geometría floral, deducción y artesanía) |
| **Coreana** | Granito claro y pino / marco de piedra tallada | 12/13 | `balanza_ofrendas` (prioriza celosías geométricas, cerámica celadón y recorridos de pabellón) |
| **Celta** | Piedra musgosa y bronce / menhir de piedra gris | 12/13 | `espejos_luz` (prioriza espirales, menhires, vados y secuencias naturales) |
| **Inca** | Piedra sillar perfectamente encajada / muro de andenes | 12/13 | `espejos_luz` (prioriza cordones anudados, sillares, andenes y motivos escalonados) |

### Detalle de correcciones aplicadas a las pieles
- **Mexica**: `lápida de piedra volcánica` reemplazada por `losa de piedra volcánica` (evita connotación funeraria).
- **China**: `Alfarero de Celadón` reemplazado por `Alfarero de Porcelana` (reserva `celadón` al léxico coreano Goryeo) y corregido `Guardia de las Terrazas`.
- **Hindú**: fase de ciclo `Océano` ajustada a `Ocaso` (coherencia con ciclo diurno).
- **Ortografía**: normalizado `Vigía` con tilde en todas las pieles.

## Casos dudosos (`revisar`) para decisión del equipo

1. **revisar — Plantilla `balanza_ofrendas` en culturas donde aún permanece activa (Nórdica, Mexica, Yoruba, Celta, Inca)**: el nombre interno es `balanza_ofrendas` aunque en pantalla se redacta como pesaje comercial/equilibrio de piezas artesanales locales; decidir si mantenerlas activas o restringir `balanza_ofrendas` únicamente a culturas con tradición documentada de balanzas de platillos (Griega, Egipcia, Hindú, Central).
2. **revisar — Plantilla `cadena_favores` en Mexica / Inca**: implica intercambio de objetos cotidianos entre vigías; actualmente marcada compatible, confirmar si se prefiere texto aún más específico de oficios agrarios/artesanales locales.
3. **revisar — Glifo decorativo `g_reloj_arena` en Egipcia / Nórdica**: se presenta puramente como geometría `"Reloj de vértices"`, pero conviene confirmar si se mantiene o se sustituye por `"Doble triángulo"` en la lista de Egipcia/Nórdica.

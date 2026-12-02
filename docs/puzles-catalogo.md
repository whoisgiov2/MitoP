# Catálogo de Plantillas Generativas de Puzzles

Resumen ejecutado automáticamente sobre **500 semillas por plantilla** (solubilidad, unicidad, pistas y latencia `< 50 ms`) y **100 semillas** para medir la tasa de variedad (`>= 90%`).

- Plantillas registradas: **17** (13 generativas nuevas + 4 clásicas migradas).
- Total de instancias verificadas en 500 semillas × plantilla: **8500** (fallos: **0**).
- Pieles culturales definidas: **12** (11 culturas + Encrucijada Central).

| ID | Nombre | Origen | Dif. | Sol. Única | Parámetros variables | 500 Semillas | Prom. ms | Máx. ms | Variedad (100 sem.) |
| --- | --- | --- | ---: | :---: | --- | ---: | ---: | ---: | ---: |
| `secuencia_clasica` | Secuencia de Altares | Migrada | 1 | Sí | longitud, glifos, ordenObjetivo, marcosNarrativos | 500/500 | 0.022 | 1.077 | 100% |
| `alineacion_clasica` | Alineación Cardinal | Migrada | 2 | Sí | cantidadLosas, rumbos, orientacionesObjetivo, glifoPorLosa | 500/500 | 0.029 | 3.488 | 100% |
| `inscripcion_clasica` | Selección de Inscripción | Migrada | 1 | Sí | cantidadPares, objetivoCount, glifos, objetosCultura | 500/500 | 0.016 | 0.985 | 100% |
| `ofrenda_clasica` | Altar de Afinidad | Migrada | 1 | Múltiple válida | elementoRequerido, glifoAltar, objetoCeremonial, estiloAltar | 500/500 | 0.008 | 0.691 | 99% |
| `cifrado_glifos` | Cifrado de Glifos Decorativos | Nueva | 2 | Sí | longitudClave, glifosElegidos, significados, ordenDiccionario | 500/500 | 0.041 | 3.705 | 100% |
| `secuencia_elementos` | Cadena de Ventajas Elementales | Nueva | 2 | Sí | longitudCadena, elementoInicial, sentidoVentaja, estiloEnunciado | 500/500 | 0.034 | 3.870 | 100% |
| `espejos_luz` | Cámara de Espejos y Luz | Nueva | 2 | Múltiple válida | esquinaInicio, posicionEspejos, orientacionInicial, obstaculo | 500/500 | 0.151 | 4.731 | 100% |
| `balanza_ofrendas` | Balanza de Pesos Exactos | Nueva | 2 | Sí | cantidadPiezas, pesos, cantidadElegida, taradoBase | 500/500 | 0.040 | 4.387 | 100% |
| `mapa_tesoro` | Coordenadas de Campo | Nueva | 1 | Sí | referenciaA, referenciaB, casillaSembrada, cuadrante | 500/500 | 0.138 | 9.368 | 98% |
| `deduccion_testimonios` | Testimonios de Guardianes Locales | Nueva | 2 | Sí | guardianes, veraces, objetoAutentico, estructuraAfirmaciones | 500/500 | 0.040 | 3.437 | 100% |
| `serie_patron` | Serie de Motivos Geométricos | Nueva | 1 | Sí | tipoRegla, simbolosBase, desplazamiento, longitudMostrada | 500/500 | 0.013 | 0.603 | 100% |
| `palancas_encadenadas` | Mecanismo de Palancas Enlazadas | Nueva | 2 | Múltiple válida | cantidadPalancas, matrizAcoplamiento, pasosMezcla, glifoPalanca | 500/500 | 0.045 | 5.040 | 100% |
| `elementos_cartas` | Altares de Resonancia Elemental | Nueva | 1 | Múltiple válida | cantidadAltares, elementosPedidos, glifosAltar, ordenAltares | 500/500 | 0.049 | 5.729 | 100% |
| `mosaico` | Mosaico Geométrico de Piedra | Nueva | 2 | Sí | motivos, glifos, reglaEsquina, reglaAdyacencia | 500/500 | 0.067 | 9.133 | 100% |
| `laberinto_camaras` | Laberinto de Cámaras Marcadas | Nueva | 2 | Sí | topologiaSalas, puertasGlifos, pasosProfundidad, glifosDescartados | 500/500 | 0.019 | 1.240 | 100% |
| `cadena_favores` | Cadena de Trueques Locales | Nueva | 1 | Sí | participantes, cadenaObjetos, ordenOfertas, longitudTrueque | 500/500 | 0.024 | 1.949 | 100% |
| `rondas_ciclo` | Rondas del Ciclo Luminoso | Nueva | 1 | Sí | faseInicial, tipoReglaCiclo, numRondas, glifosFase | 500/500 | 0.022 | 4.273 | 100% |

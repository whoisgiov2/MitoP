# Estadísticas del Reparto Disperso (300 Semillas)

Generado automáticamente sobre las 300 semillas de prueba (`VERIF_SEMILLA_1` .. `VERIF_SEMILLA_300`).

## Resumen de Validación y Métricas Globales

| Métrica | Resultado |
| --- | --- |
| Semillas evaluadas | 300 |
| Semillas válidas (100% alcanzables) | 300 / 300 |
| Semillas con respaldo (`usoReserva`) | 0 |
| Reintentos promedio / máximo | 0.02 / 2 |
| Tiempo total (300 semillas) | 9202 ms (30.67 ms/semilla) |
| Distancia media entre cartas (tiles Manhattan) | 19.53 |
| Distancia mínima observada entre cartas | 4 tiles |
| Media de cartas por zona con hallazgos | 2.28 |
| Porcentaje real de cartas foráneas (sobre no épicas) | 14.44% |
| Tesoros promedio colocados por partida | 111.0 |

## Distribución Promedio por Tipo de Punto de Hallazgo y Rareza

| Tipo de punto | Total prom./partida | Común | Rara | Épica |
| --- | ---: | ---: | ---: | ---: |
| `a_la_vista` | 23.57 | 18.51 | 4.71 | 0.35 |
| `oculto` | 30.32 | 1.33 | 13.24 | 15.74 |
| `excavacion` | 10.51 | 2.52 | 4.45 | 3.54 |
| `cofre` | 30.21 | 2.47 | 13.32 | 14.42 |
| `cueva_camara` | 14.43 | 0.18 | 5.90 | 8.35 |
| `mirador` | 11.14 | 1.26 | 2.10 | 7.79 |
| `tras_puzzle` | 12.00 | 0.01 | 10.72 | 1.26 |
| `obsequio_npc` | 0.83 | 0.14 | 0.14 | 0.54 |
| `viajero` | 9.00 | 2.57 | 6.43 | 0.00 |

## Cobertura del Banco de Puntos de Hallazgo

- Total de puntos en `Juego.datos.HALLAZGOS`: **694** repartidos en **37** mapas.
- Cartas colocables por partida: **142** (todas las 90 no épicas + 52 épicas no jefe; las 3 recompensas de jefe `odin`, `huitzilopochtli`, `sun_wukong` quedan excluidas del reparto).

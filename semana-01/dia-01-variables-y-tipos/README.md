# Odometro
## Enunciado

hacer un programa que reciba los kilometros recorridos y la duración de una salida en bicicleta para calcular las millas las horas, los minutos y la velocidad promedio 

## Entradas

- km: kilometros recorridos
- minutos: duracion total del recorrido

## Salida

un tipo resumen del recorrido con la distancia, duracion y velocidad promedio

## Restricciones

- no utilizar condicionales ni ciclos
- utilizar let o const
- utilizar Mathround y Mathfloor
- mostrar el resultado con un solo template

## Análisis y fórmulas

- millas = km * 0.621371
- moras = trunc(minutos / 60)
- minutos restantes = minutos % 60
- velocidad = km / (minutos / 60)

## Solución paso a paso

1. declare las constantes con los datos
2. converti los km a millas y redondeo a dos decimales
3. calculo las horas completas utilizando Mathfloor
4. consigo los minutos restantes utilizando el operador %
5. calculo la velocidad promedio y redondeo a un decimal
6. muestro todos los resultados utilizando un solo templat

## primer ejemplo

Datos: 42.5 km y 125 minutos.

- millas: 42.5 * 0.621371 = 26.41 mi
- moras: Math.floor(125 / 60) = 2
- minutos restantes: 125 % 60 = 5
- velocidad: 42.5 / (125 / 60) = 20.4 km/h

## Tabla de pruebas

| Km | Minutos | Resultado esperado | Resultado obtenido |
|---|---|---|---|
| 42.5 | 125 | 26.41 mi, 2 h 5 min, 20.4 km/h | 26.41 mi, 2 h 5 min, 20.4 km/h |
| 10 | 60 | 6.21 mi, 1 h 0 min, 10 km/h | 6.21 mi, 1 h 0 min, 10 km/h |
| 0 | 45 | 0 mi, 0 h 45 min, 0 km/h | 0 mi, 0 h 45 min, 0 km/h |
| 25 | 90 | 15.53 mi, 1 h 30 min, 16.7 km/h | 15.53 mi, 1 h 30 min, 16.7 km/h |
| 80 | 180 | 49.71 mi, 3 h 0 min, 26.7 km/h | 49.71 mi, 3 h 0 min, 26.7 km/h |

## Complejidad

- Temporal O(1): siempre se realiza la misma cantidad de operaciones no importa los valores que esten ingresados
- Espacial O(1): se utiliza una cantidad fija de variables y constantes
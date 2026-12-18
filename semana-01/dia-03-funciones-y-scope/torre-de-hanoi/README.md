# Reto difícil - Torres de Hanoi

**Autor:** Mateo Cárdenas  
**Semana:** 01  
**Día:** 03 - Funciones y scope

## Enunciado

Resolver las Torres de Hanoi utilizando recursión y un contador de movimientos mediante closure

## Entradas

- n: cantidad de discos entre 0 y 20
- imprimir: booleano que indica si se muestran los movimientos

## Salidas

- Movimientos realizados
- Total de movimientos

## Restricciones

- No utilizar arreglos
- No utilizar variables globales para el contador
- No imprimir movimientos cuando n sea mayor a 10
- Utilizar recursión y un callback

## Solución paso a paso

1. Creo una función contador con una variable privada que inicia en cero
2. Defino el caso base de la recursión cuando n es igual a cero
3. Muevo los n - 1 discos al poste auxiliar
4. Muevo el disco principal al destino e incremento el contador
5. Muevo los discos restantes del auxiliar al destino
6. Muestro el total y verifico el resultado con console.assert

## Traza del ejemplo n = 3

| Movimiento | Disco | Origen | Destino |
|---|---|---|---|
| 1 | 1 | A | C |
| 2 | 2 | A | B |
| 3 | 1 | C | B |
| 4 | 3 | A | C |
| 5 | 1 | B | A |
| 6 | 2 | B | C |
| 7 | 1 | A | C |

Total esperado: 7 movimientos

## Tabla de pruebas

| n | Imprimir | Esperado | Obtenido |
|---|---|---|---|
| 1 | true | 1 | Pendiente |
| 3 | true | 7 | Pendiente |
| 0 | true | 0 | Pendiente |
| 20 | false | 1048575 | Pendiente |
| 2 | true | 3 | Pendiente |
| 11 | true | 2047 | Pendiente |

## Complejidad

**Temporal: O(2^n)**

Por cada disco se realizan dos llamadas recursivas y un movimiento. El total de movimientos es 2^n - 1.

**Espacial: O(n)**

La profundidad de la pila de llamadas aumenta según la cantidad de discos. El contador solamente utiliza una variable.

## Captura del Call Stack

![Call Stack](call-stack.png)

## Conclusión

Con este ejercicio aprendí cómo utilizar la recursión para dividir un problema grande en problemas más pequeños, utilizar un closure para guardar información privada y ejecutar funciones mediante callbacks.
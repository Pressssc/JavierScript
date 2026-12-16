# Primos gemelos

## Enunciado

Dos primos son gemelos si su diferencia es 2, como (11, 13). El programa recorre los numeros hasta N y muestra todas las parejas de primos gemelos, cuantas parejas hay y cuantas divisiones hizo.

## Entradas

- N: numero entero mayor o igual a 2. En el codigo es una constante y se cambia en `index.js`. Si N no es entero o es menor que 2, el programa muestra un mensaje de entrada invalida.

## Salidas

- Las parejas en formato `(3, 5) (5, 7) ...`
- `Parejas: X`
- `Operaciones: Y`

## Restricciones

- Sin funciones propias ni arreglos.
- Solo `for`, `if`, `break`, `continue`, `let` y `const`.
- N maximo 100.000.
- La primalidad prueba divisores solo hasta la raiz cuadrada.

## Como ejecutarlo

```bash
node index.js
```

Para probar otro valor de N se cambia `const N = 20;` al inicio de `index.js`.

## Solucion paso a paso

1. Valido que N sea entero y mayor o igual a 2 con `N % 1 !== 0 || N < 2`. Si no cumple, imprimo `Entrada inválida: N debe ser un entero mayor o igual a 2.` y no hago mas calculos.
2. Recorro `p` desde 2 mientras `p + 2 <= N`. Si `p` es par y mayor que 2 uso `continue`, porque ningun par mayor que 2 es primo.
3. Para revisar si `p` es primo guardo `n = p`, calculo `Math.sqrt(n)` y pruebo divisores `d` desde 2 hasta la raiz. Si `n % d === 0` marco `esPrimo = false` y hago `break`.
4. Si `p` no es primo hago `continue` y paso al siguiente.
5. Repito lo mismo con `n = p + 2` para revisar el segundo numero de la pareja.
6. Si los dos son primos agrego la pareja al string con `+=` y sumo uno a `parejas`.
7. Al final imprimo las parejas, la cantidad y las operaciones. Si no hay parejas imprimo `Sin parejas`.

## Traza con N = 20

| p | n revisado | divisores probados | operaciones | resultado |
| --- | --- | --- | --- | --- |
| 2 | 2 y 4 | 4 prueba d=2 y divide | 1 | no hay pareja |
| 3 | 3 y 5 | 5 prueba d=2 y no divide | 2 | (3, 5) |
| 4 | - | se salta con continue | 2 | - |
| 5 | 5 y 7 | 5 prueba d=2, 7 prueba d=2 | 4 | (5, 7) |
| 7 | 7 y 9 | 7 prueba d=2, 9 prueba d=2 y d=3 | 7 | no hay pareja |
| 9 | 9 | 9 prueba d=2 y d=3, divide | 9 | se salta con continue |
| 11 | 11 y 13 | 11 prueba d=2 y d=3, 13 prueba d=2 y d=3 | 13 | (11, 13) |
| 13 | 13 y 15 | 13 prueba d=2 y d=3, 15 prueba d=2 y d=3 | 17 | no hay pareja |
| 15 | 15 | 15 prueba d=2 y d=3, divide | 19 | se salta con continue |
| 17 | 17 y 19 | 17 prueba d=2, d=3 y d=4, 19 prueba d=2, d=3 y d=4 | 25 | (17, 19) |

Con N = 20 quedan 4 parejas: (3, 5) (5, 7) (11, 13) (17, 19) y 25 operaciones.

## Tabla de pruebas

| N | Esperado | Obtenido |
| --- | --- | --- |
| 20 | (3, 5) (5, 7) (11, 13) (17, 19), Parejas: 4, Operaciones: 25 | (3, 5) (5, 7) (11, 13) (17, 19), Parejas: 4, Operaciones: 25 |
| 6 | (3, 5), Parejas: 1, Operaciones: 2 | (3, 5), Parejas: 1, Operaciones: 2 |
| 4 | Sin parejas, Parejas: 0, Operaciones: 1 | Sin parejas, Parejas: 0, Operaciones: 1 |
| 1 | Entrada inválida: N debe ser un entero mayor o igual a 2. | Entrada inválida: N debe ser un entero mayor o igual a 2. |
| 2 | Sin parejas, Parejas: 0, Operaciones: 0 | Sin parejas, Parejas: 0, Operaciones: 0 |
| 100 | 8 parejas, Operaciones: 261 | 8 parejas, Operaciones: 261 |

Los casos N = 2 y N = 100 son propios. N = 2 es borde porque es el menor N valido y no alcanza a formar pareja. N = 100 prueba un caso con varias parejas.

## Complejidad

- Temporal: O(N * sqrt(N)). El ciclo externo recorre p hasta N, o sea O(N) vueltas. Por cada p se revisan dos numeros con un ciclo interno que llega hasta la raiz cuadrada, o sea O(sqrt(N)) por numero. El continue de los pares y el break cuando encuentra un divisor ayudan en la practica, pero en el peor caso (cuando los numeros son primos) el ciclo interno llega hasta la raiz. Por eso el costo queda O(N * sqrt(N)).
- Espacial: O(1). Se usan siempre las mismas variables (N, operaciones, parejas, salida, p, n, esPrimo, raiz, raizQ, d). El string de salida crece con las parejas, pero no es memoria auxiliar del algoritmo.

## Mediciones

| N | Operaciones |
| --- | --- |
| 100 | 261 |
| 1.000 | 5.904 |
| 10.000 | 131.324 |

Al multiplicar N por 10 las operaciones crecen mas o menos 22 veces, bastante mas que 10. Eso muestra que el costo no es lineal y es coherente con O(N * sqrt(N)); el continue de los pares y el break de los divisores bajan la constante en la practica.

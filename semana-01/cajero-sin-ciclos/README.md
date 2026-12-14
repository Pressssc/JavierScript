# Reto difícil: Cajero sin ciclos

> "El cajero no piensa en billetes, piensa en divisiones y residuos."

## Enunciado resumido

Un cajero automático de prueba debe entregar un monto en pesos usando la **menor cantidad de piezas posible**. Las denominaciones disponibles son billetes de 100.000, 50.000, 20.000, 10.000, 5.000 y 2.000, y una moneda de 1.000.

El problema se resuelve con una **estrategia voraz** (elegir siempre la denominación más grande posible) usando solo división entera, residuo y asignación compuesta.

### Entradas

- `monto`: una constante entera ≥ 0 y múltiplo de 1.000.

### Salidas

- Siete líneas, una por denominación, con la cantidad que se entrega (por ejemplo `100.000 x1`).
- Una línea final con el total de piezas (por ejemplo `Total piezas: 6`).

### Restricciones

- Sin ciclos ni arreglos: una línea de cálculo por denominación.
- Sin condicionales: también se imprimen las denominaciones con 0 unidades.

## Cómo ejecutarlo

```bash
node index.js
```

Para probar otro monto, cambia el valor de la constante `monto` en `index.js`.

## Solución paso a paso

1. **Constantes:** declaro una constante por denominación con separador numérico (`const BILLETE_100 = 100_000;`) para no escribir los números a mano en los cálculos y evitar errores con los ceros.
2. **Variables de trabajo:**
   - `const monto`: el valor pedido. No cambia.
   - `let restante = monto`: lo que falta por entregar. Se va reduciendo en cada paso, por eso es `let`.
   - `let totalPiezas = 0`: acumulador de piezas entregadas.
3. **Por cada denominación, de mayor a menor**, repito tres líneas:

   ```js
   const b100 = Math.floor(restante / BILLETE_100); // cuántas caben
   restante %= BILLETE_100;                         // lo que sobra
   totalPiezas += b100;                             // acumulo piezas
   ```

   - `Math.floor(restante / denominación)` es la **división entera**: cuántas piezas de ese valor caben en lo que falta.
   - `restante %= denominación` deja en `restante` el **residuo**, es decir, lo que queda después de entregar todas esas piezas. Equivale a `restante -= b100 * BILLETE_100`.
   - `totalPiezas += b100` suma las piezas de esta denominación al total.
4. **Salida:** imprimo cada cantidad con template literals (`` `100.000 x${b100}` ``) y al final el total.

## Traza del ejemplo 187.000

| Paso | Denominación | `restante` antes | Cantidad = `Math.floor(restante / den)` | `restante` después (`%=`) | `totalPiezas` |
|---|---|---|---|---|---|
| 0 | — | 187.000 | — | 187.000 | 0 |
| 1 | 100.000 | 187.000 | 1 | 87.000 | 1 |
| 2 | 50.000 | 87.000 | 1 | 37.000 | 2 |
| 3 | 20.000 | 37.000 | 1 | 17.000 | 3 |
| 4 | 10.000 | 17.000 | 1 | 7.000 | 4 |
| 5 | 5.000 | 7.000 | 1 | 2.000 | 5 |
| 6 | 2.000 | 2.000 | 1 | 0 | 6 |
| 7 | 1.000 | 0 | 0 | 0 | 6 |

Salida obtenida:

```
100.000 x1
50.000 x1
20.000 x1
10.000 x1
5.000 x1
2.000 x1
1.000 x0
Total piezas: 6
```

## Tabla de pruebas

Orden de las cantidades: 100.000 / 50.000 / 20.000 / 10.000 / 5.000 / 2.000 / 1.000.

| # | Entrada | Esperado | Obtenido | ¿Coincide? |
|---|---|---|---|---|
| 1 | 187.000 | 1 / 1 / 1 / 1 / 1 / 1 / 0 · Total 6 | 1 / 1 / 1 / 1 / 1 / 1 / 0 · Total 6 | ✅ |
| 2 | 9.000 | 0 / 0 / 0 / 0 / 1 / 2 / 0 · Total 3 | 0 / 0 / 0 / 0 / 1 / 2 / 0 · Total 3 | ✅ |
| 3 | 0 (caso borde) | 0 / 0 / 0 / 0 / 0 / 0 / 0 · Total 0 | 0 / 0 / 0 / 0 / 0 / 0 / 0 · Total 0 | ✅ |
| 4 | 1.000 (caso borde) | 0 / 0 / 0 / 0 / 0 / 0 / 1 · Total 1 | 0 / 0 / 0 / 0 / 0 / 0 / 1 · Total 1 | ✅ |
| 5 | 388.000 (propio) | 3 / 1 / 1 / 1 / 1 / 1 / 1 · Total 9 | 3 / 1 / 1 / 1 / 1 / 1 / 1 · Total 9 | ✅ |
| 6 | 6.000 (propio) | 0 / 0 / 0 / 0 / 1 / 0 / 1 · Total 2 | 0 / 0 / 0 / 0 / 1 / 0 / 1 · Total 2 | ✅ |

- **Caso 5:** se repite una denominación (3 billetes de 100.000) y se usan todas las demás.
- **Caso 6:** el voraz entrega 5.000 + 1.000 (2 piezas) en lugar de 2.000 + 2.000 + 2.000 (3 piezas).

## ¿Por qué funciona la estrategia voraz?

Una estrategia voraz toma en cada paso la mejor opción inmediata (la denominación más grande que cabe) y nunca vuelve atrás. Esto **no siempre** da el mínimo: con monedas de 1, 3 y 4, para pagar 6 el voraz entrega 4 + 1 + 1 (3 piezas), cuando 3 + 3 son solo 2.

Con estas denominaciones sí funciona, porque siguen el patrón **1 – 2 – 5** en cada escala (1.000 / 2.000 / 5.000, 10.000 / 20.000 / 50.000 y 100.000), el mismo de los billetes y monedas del euro. Con este patrón, cualquier grupo de piezas pequeñas que sume lo mismo que una pieza más grande siempre se puede cambiar por **igual o menor** cantidad de piezas usando la grande. Por ejemplo:

- 2 × 1.000 → 1 × 2.000
- 3 × 2.000 = 6.000 → 5.000 + 1.000 (de 3 piezas a 2)
- 2 × 5.000 → 1 × 10.000
- 5 × 20.000 → 1 × 100.000

Por eso, tomar siempre la pieza más grande posible nunca empeora el resultado y se obtiene la menor cantidad de piezas.

## Complejidad

- **Tiempo: O(1).** El programa hace siempre las mismas operaciones: 7 divisiones, 7 residuos y 7 sumas, sin importar si el monto es 1.000 o 10.000.000. No hay ciclos cuyo número de vueltas dependa de la entrada.
- **Espacio: O(1).** Usa una cantidad fija de variables (7 constantes, `monto`, `restante`, `totalPiezas` y las 7 cantidades), que no crece con el monto.
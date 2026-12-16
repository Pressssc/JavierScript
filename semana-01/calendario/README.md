# Reto Medio · Calendario: ¿cuántos días tiene el mes?

## Enunciado resumido
Calcular cuántos días tiene un mes específico de un año dado para la vista de calendario de una aplicación de reservas, aplicando validaciones de entrada, la regla de años bisiestos con sus excepciones, agrupaciones en `switch` y un operador ternario para febrero.

## Entradas, salidas y restricciones
* **Entradas:** `mes` y `anio` recibidos como texto (por ejemplo, desde `prompt` o constantes de prueba) y convertidos explícitamente con `Number()`.
* **Salidas:**
  * Número de días del mes (`28`, `29`, `30` o `31`) cuando las entradas son válidas.
  * Mensaje `Entrada inválida: <motivo>` cuando falla alguna validación.
* **Restricciones:**
  * Usar comparación estricta (`===`) en lugar de `==`.
  * No utilizar arreglos (`Array`) ni objetos (`Object`).
  * Validar con `Number.isNaN()` y rangos/tipos correspondientes (`mes` entero entre `1` y `12`; `anio` entero positivo).
  * Agrupar casos en `switch` (sin `break` en los bloques agrupados) e incluir `default`.
  * Resolver febrero con un operador ternario (`? :`) y la expresión:
    ```js
    const esBisiesto = (anio % 4 === 0 && anio % 100 !== 0) || anio % 400 === 0;
    ```

## Regla de años bisiestos y tabla de verdad
Un año es bisiesto si es divisible entre `4`, excepto los múltiplos de `100`, salvo que también sean divisibles entre `400`.

Variables de la expresión `(anio % 4 === 0 && anio % 100 !== 0) || anio % 400 === 0`:
* **A:** `anio % 4 === 0` (divisible entre 4)
* **B:** `anio % 100 !== 0` (no divisible entre 100)
* **C:** `anio % 400 === 0` (divisible entre 400)

| A (`% 4 === 0`) | B (`% 100 !== 0`) | C (`% 400 === 0`) | `A && B` | `(A && B) \|\| C` (`esBisiesto`) | Ejemplo ilustrativo |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `false` | `true` | `false` | `false` | `false` | `2025` (no divisible entre 4) |
| `true` | `true` | `false` | `true` | `true` | `2024` (divisible entre 4, no entre 100) |
| `true` | `false` | `false` | `false` | `false` | `1900` (múltiplo de 100, no de 400) |
| `true` | `false` | `true` | `false` | `true` | `2000` (múltiplo de 100 y de 400) |

## Ejecución y pruebas
Ubica este archivo y `index.js` en:
`js-retos/semana-01/dia-02-condicionales-y-ciclos/medio-dias-del-mes/`

Para ejecutar el script con Node.js desde la carpeta del reto:
```bash
node index.js

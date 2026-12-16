const N = 20;

let operaciones = 0;
let parejas = 0;
let salida = "";

if (N % 1 !== 0 || N < 2) {
  console.log("Entrada inválida: N debe ser un entero mayor o igual a 2.");
} else {
  for (let p = 2; p + 2 <= N; p++) {
    if (p > 2 && p % 2 === 0) {
      continue; // los pares mayores que 2 no pueden ser primos
    }

    let n = p;
    let esPrimo = true;
    const raiz = Math.sqrt(n);
    for (let d = 2; d <= raiz; d++) {
      operaciones++;
      if (n % d === 0) {
        esPrimo = false;
        break;
      }
    }

    if (!esPrimo) {
      continue;
    }

    n = p + 2;
    esPrimo = true;
    const raizQ = Math.sqrt(n);
    for (let d = 2; d <= raizQ; d++) {
      operaciones++;
      if (n % d === 0) {
        esPrimo = false;
        break;
      }
    }

    if (esPrimo) {
      if (parejas > 0) {
        salida += " ";
      }
      salida += `(${p}, ${n})`;
      parejas++;
    }
  }

  if (parejas === 0) {
    console.log("Sin parejas");
  } else {
    console.log(salida);
  }
  console.log(`Parejas: ${parejas}`);
  console.log(`Operaciones: ${operaciones}`);
}

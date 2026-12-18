const esDigito = (caracter) => caracter >= "0" && caracter <= "9";

function valorCaracter(caracter, posicion) {
  if (esDigito(caracter)) {
    return Number(caracter);
  }
  if (caracter === "X" && posicion === 9) {
    return 10;
  }
  return null;
}

function esIsbn10Valido(isbn) {
  const texto = isbn.toUpperCase();

  if (texto.length !== 10) {
    return false;
  }

  let suma = 0;
  for (let i = 0; i < texto.length; i++) {
    const valor = valorCaracter(texto[i], i);
    if (valor === null) {
      return false;
    }
    suma += valor * (10 - i);
  }

  return suma % 11 === 0;
}

// Pruebas de esDigito
console.assert(esDigito("0") === true, "esDigito: '0' debería ser dígito");
console.assert(esDigito("9") === true, "esDigito: '9' debería ser dígito");
console.assert(esDigito("5") === true, "esDigito: '5' debería ser dígito");
console.assert(esDigito("X") === false, "esDigito: 'X' no es dígito");
console.assert(esDigito("a") === false, "esDigito: 'a' no es dígito");

// Pruebas de valorCaracter
console.assert(valorCaracter("7", 0) === 7, "valorCaracter: '7' en pos 0 vale 7");
console.assert(valorCaracter("X", 9) === 10, "valorCaracter: 'X' en pos 9 vale 10");
console.assert(valorCaracter("X", 0) === null, "valorCaracter: 'X' en pos 0 es null");
console.assert(valorCaracter("a", 3) === null, "valorCaracter: 'a' es null");

// Pruebas de esIsbn10Valido (ejemplos del enunciado y casos extra)
console.assert(esIsbn10Valido("0306406152") === true, "ISBN válido 0306406152");
console.assert(esIsbn10Valido("123456789X") === true, "ISBN válido 123456789X");
console.assert(esIsbn10Valido("123456789x") === true, "ISBN válido con x minúscula");
console.assert(esIsbn10Valido("0306406153") === false, "ISBN inválido por suma");
console.assert(esIsbn10Valido("12345") === false, "ISBN inválido por longitud");
console.assert(esIsbn10Valido("X123456789") === false, "X fuera de la última posición");
console.assert(esIsbn10Valido("12345678A9") === false, "carácter no válido");

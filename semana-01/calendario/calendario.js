function calcularDiasDelMes(mesEntrada, anioEntrada) {
  const mes = Number(mesEntrada);
  const anio = Number(anioEntrada);

  if (Number.isNaN(mes)) {
    return "Entrada inválida: el mes debe ser un número.";
  }

  if (Number.isNaN(anio)) {
    return "Entrada inválida: el año debe ser un número.";
  }

  if (!Number.isInteger(mes) || mes < 1 || mes > 12) {
    return "Entrada inválida: el mes debe estar entre 1 y 12.";
  }

  if (!Number.isInteger(anio) || anio <= 0) {
    return "Entrada inválida: el año debe ser un entero positivo.";
  }

  const esBisiesto = (anio % 4 === 0 && anio % 100 !== 0) || anio % 400 === 0;

  switch (mes) {
    case 1:
    case 3:
    case 5:
    case 7: 
    case 8:
    case 10:
    case 12:
      return 31;

    case 4:
    case 6:
    case 9:
    case 11:
      return 30;

    case 2:
      return esBisiesto ? 29 : 28;

    default:
      return "Entrada inválida: el mes debe estar entre 1 y 12.";
  }
}

console.log(calcularDiasDelMes(2, 2024));    
console.log(calcularDiasDelMes(2, 1900));     
console.log(calcularDiasDelMes(2, 2000));     
console.log(calcularDiasDelMes(11, 2026));    
console.log(calcularDiasDelMes(13, 2026));    
console.log(calcularDiasDelMes("abc", 2026)); 

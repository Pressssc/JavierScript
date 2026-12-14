const km = 80;
const minutos = 180;
const conversion = 0.621371;

let millas = km * conversion;
millas = Math.round(millas * 100) / 100;

const horas = Math.floor(minutos / 60);
const minutosrestantes = minutos % 60;

const tiempo = minutos / 60;
let velocidad = km / tiempo;
velocidad = Math.round(velocidad * 10) / 10;

console.log(`Recorrido: ${km} km (${millas} mi) | Duración: ${horas} h ${minutosrestantes} min | Velocidad: ${velocidad} km/h`);
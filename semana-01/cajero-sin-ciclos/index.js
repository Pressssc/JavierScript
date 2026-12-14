const BILLETE_100 = 100_000;
const BILLETE_50 = 50_000;
const BILLETE_20 = 20_000;
const BILLETE_10 = 10_000;
const BILLETE_5 = 5_000;
const BILLETE_2 = 2_000;
const MONEDA_1 = 1_000;

const monto = 1_000;
let restante = monto;
let totalPiezas = 0;

const b100 = Math.floor(restante/BILLETE_100);
restante %= BILLETE_100;
totalPiezas += b100;

const b50 = Math.floor(restante/BILLETE_50);
restante %= BILLETE_50;
totalPiezas += b50;

const b20 = Math.floor(restante/BILLETE_20);
restante %= BILLETE_20;
totalPiezas += b20;

const b10 = Math.floor(restante/BILLETE_10);
restante %= BILLETE_10;
totalPiezas += b10;

const b5 = Math.floor(restante/BILLETE_5);
restante %= BILLETE_5;
totalPiezas += b5;

const b2 = Math.floor(restante/BILLETE_2);
restante %= BILLETE_2;
totalPiezas += b2;

const m1 = Math.floor(restante/MONEDA_1);
restante %= MONEDA_1;
totalPiezas += m1;

console.log(`100.000 x${b100}`);
console.log(`50.000 x${b50}`);
console.log(`20.000 x${b20}`);
console.log(`10.000 x${b10}`);
console.log(`5.000 x${b5}`);
console.log(`2.000 x${b2}`);
console.log(`1.000 x${m1}`);

console.log(`Total piezas: ${totalPiezas}`);
// Ejercicio 7 · Repetir con for
for (let i = 1; i <= 5; i++) {
  console.log(i);
}

const numero = 7;
for (let i = 1; i <= 10; i++) {
  console.log(`${numero} x ${i} = ${numero * i}`);
}

let suma = 0;
for (let i = 1; i <= 100; i++) {
  suma += i;
}
console.log(`La suma del 1 al 100 es ${suma}`);

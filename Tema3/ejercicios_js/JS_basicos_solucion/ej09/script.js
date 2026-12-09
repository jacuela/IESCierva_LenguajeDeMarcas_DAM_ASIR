// Ejercicio 9 · Funciones
function saludar(nombre) {
  console.log(`¡Hola, ${nombre}!`);
}
saludar("Lucía");
saludar("Pablo");
saludar("Ana");

function sumar(a, b) {
  return a + b;
}
const resultado = sumar(3, 4);
console.log(resultado);
console.log(sumar(10, 20));

function precioConIva(precio) {
  return precio * 1.21;
}
console.log(`Con IVA: ${precioConIva(100)} €`);

// Ejercicio 6 · Varios caminos y verdadero/falso
const nota = Number(prompt("¿Qué nota has sacado? (0 a 10)"));
if (nota < 0 || nota > 10) {
  console.log("Nota no válida");
} else if (nota < 5) {
  console.log("Suspenso");
} else if (nota < 7) {
  console.log("Aprobado");
} else if (nota < 9) {
  console.log("Notable");
} else {
  console.log("Sobresaliente");
}

// Interruptor de modo oscuro
let modoOscuro = false;
console.log(`¿Modo oscuro? ${modoOscuro}`);
modoOscuro = !modoOscuro;
console.log(`¿Modo oscuro? ${modoOscuro}`);
if (modoOscuro) {
  console.log("Botón: Modo claro");
} else {
  console.log("Botón: Modo oscuro");
}

// Ejercicio 4 · Pedir datos al usuario
const nombre = prompt("¿Cómo te llamas?");
console.log(`Hola, ${nombre}`);

const texto = prompt("Escribe un número");
console.log(texto + 10);     // une los textos: "510"
const numero = Number(texto);
console.log(numero + 10);    // ahora sí suma: 15

const frase = prompt("Escribe una frase con espacios delante y detrás");
console.log(`Tiene ${frase.length} caracteres`);
const limpia = frase.trim();
console.log(`Sin espacios: "${limpia}" tiene ${limpia.length} caracteres`);

alert(`Adiós, ${nombre}`);

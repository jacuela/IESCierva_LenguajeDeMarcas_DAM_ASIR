// Ejercicio 5 · Tomar decisiones con if
const edad = Number(prompt("¿Cuántos años tienes?"));
if (edad >= 18) {
  console.log("Eres mayor de edad");
} else {
  console.log("Eres menor de edad");
}

const aficion = prompt("Escribe una afición").trim();
if (aficion === "") {
  console.log("Escribe algo antes de añadir");
} else {
  console.log(`Afición añadida: ${aficion}`);
}

const numero = Number(prompt("Escribe un número"));
if (numero % 2 === 0) {
  console.log(`${numero} es par`);
} else {
  console.log(`${numero} es impar`);
}

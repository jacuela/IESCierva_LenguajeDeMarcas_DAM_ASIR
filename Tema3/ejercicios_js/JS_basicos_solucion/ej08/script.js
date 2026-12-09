// Ejercicio 8 · Listas (arrays)
const aficiones = ["Videojuegos", "Música", "Fútbol"];
console.log(aficiones.length);
console.log(aficiones[0]);
console.log(aficiones[2]);

aficiones.push("Cine");
console.log(`Ahora tengo ${aficiones.length} aficiones`);

for (const aficion of aficiones) {
  console.log(`Me gusta: ${aficion}`);
}

const notas = [4, 7, 5, 9, 3, 6];
let aprobadas = 0;
for (const nota of notas) {
  if (nota >= 5) {
    aprobadas++;
  }
}
console.log(`Aprobadas: ${aprobadas} de ${notas.length}`);

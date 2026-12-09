// Ejercicio 10 · Repaso: todo junto
function esMayorDeEdad(edad) {
  return edad >= 18;
}
console.log(esMayorDeEdad(20));
console.log(esMayorDeEdad(15));

function calificacion(nota) {
  if (nota < 5) {
    return "Suspenso";
  } else if (nota < 7) {
    return "Aprobado";
  } else if (nota < 9) {
    return "Notable";
  } else {
    return "Sobresaliente";
  }
}
console.log(calificacion(8));

const notas = [8, 4, 9.5, 6];
for (const nota of notas) {
  console.log(`${nota}: ${calificacion(nota)}`);
}

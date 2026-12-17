console.log("Ejercicio3");
console.log("-----------");



// Paso 2: seleccionar los elementos
const formulario = document.getElementById("formulario");
const nombre = document.getElementById("nombre");
const email = document.getElementById("email");
const errorNombre = document.getElementById("errorNombre");
const errorEmail = document.getElementById("errorEmail");
const resultado = document.getElementById("resultado");
const claro = document.getElementById("claro");
const oscuro = document.getElementById("oscuro");
const reset = document.getElementById("reset");

// Paso 3: modo claro y modo oscuro
oscuro.addEventListener("click", function () {
  document.body.classList.add("oscuro");
});

claro.addEventListener("click", function () {
  document.body.classList.remove("oscuro");
});


// Pasos 4, 5 y 6: comprobar el formulario al enviarlo
const patronEmail = /^\S+@\S+\.\S+$/;

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const textoNombre = nombre.value.trim();
  const textoEmail = email.value.trim();
  let todoBien = true;

  // Paso 4: el nombre no puede estar vacío
  if (textoNombre === "") {
    errorNombre.textContent = "Escribe tu nombre";
    errorNombre.classList.add("error");
    todoBien = false;
  } else {
    errorNombre.textContent = "";
    errorNombre.classList.remove("error");
  }

  // Paso 5: el email tiene que tener buena forma
  if (textoEmail === "") {
    errorEmail.textContent = "Escribe tu email";
    errorEmail.classList.add("error");
    todoBien = false;
  } else if (!patronEmail.test(textoEmail)) {
    errorEmail.textContent = "El email no es válido";
    errorEmail.classList.add("error");
    todoBien = false;
  } else {
    errorEmail.textContent = "";
    errorEmail.classList.remove("error");
  }

  // Paso 6: si todo está bien, mostramos los datos
  if (todoBien) {
    resultado.textContent = `Datos enviados. Nombre: ${textoNombre}. Email: ${textoEmail}`;
    resultado.classList.add("mensaje");
  } else {
    resultado.textContent = "";
    resultado.classList.remove("mensaje");
  }
});


//RETO: borrar el mensaje de error si escribo algo para volver
//a chequearlo

nombre.addEventListener("input", function () {
  errorNombre.textContent = "";
  errorNombre.classList.remove("error");
});

email.addEventListener("input", function () {
  errorEmail.textContent = "";
  errorEmail.classList.remove("error");
});

//RETO2: boton de reset
reset.addEventListener("click",function(){
    resultado.textContent = "";
    resultado.classList.remove("mensaje");
});

//RETO3: un solo botón para claro y oscuro
const botonAlternar = document.getElementById("alternar-modo");
botonAlternar.addEventListener("click",function(){
    //Alterno con toggle entre modo claro y modo oscuro
    document.body.classList.toggle("oscuro");
    //IF--ELSE para saber si estoy en modo oscuro o modo claro
    if (document.body.classList.contains("oscuro")){
        //estoy en modo oscuro
        botonAlternar.innerHTML="Pasar a &#x2600;&#xFE0F;";
    }
    else{
        //estoy en modo claro
        botonAlternar.innerHTML = "Pasar a &#x1F319;";

    }



});
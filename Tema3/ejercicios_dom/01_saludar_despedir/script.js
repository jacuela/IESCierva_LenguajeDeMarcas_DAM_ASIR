console.log("Ejercicio01");
console.log("-----------");


//Obtengo el párrafo con el id "saludo"
let saludoP = document.getElementById("saludo");


//======= PROGRAMAMOS LA FUNCIÓN DEL BOTON DE SALUDAR
function saludar(){
    let nombre = document.getElementById("nombre").value;
    console.log(nombre);
    saludoP.textContent="Hola "+nombre; 
}


//======= PROGRAMAMOS LA FUNCIÓN DEL BOTON DE DESPEDIR
//Añadimos listener para boton despedir e INDICAMOS la función que lo maneja
const botonDespedir = document.getElementById("botonDespedir");
botonDespedir.addEventListener("click",despedir);

function despedir(){
    let nombre = document.getElementById("nombre").value;
    console.log(nombre);
    saludoP.textContent=`Adios ${nombre}`;
}



//======= PROGRAMAMOS LA FUNCIÓN DEL BOTON SALUDAR NEGRITA
//Añadimos listener para boton despedir e INDICAMOS la función que lo maneja
const botonNegrita = document.getElementById("botonNegrita");
botonNegrita.addEventListener("click",function(){
    let nombre = document.getElementById("nombre").value;
    console.log(nombre);
    saludoP.innerHTML=`Te llamas <strong>${nombre}</strong>`;

});


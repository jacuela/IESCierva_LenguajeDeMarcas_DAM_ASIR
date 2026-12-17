
const tarjeta1 = document.getElementById("tarjeta1");
const parrafo = document.getElementById("parrafo");

tarjeta1.addEventListener("click",function(){
    tarjeta1.classList.toggle("modo-oscuro");

});

parrafo.addEventListener("click",function(event){
    event.stopPropagation();

    if (parrafo.classList.contains("parrafo-resaltado")){
        parrafo.classList.remove("parrafo-resaltado");
    }else{
        parrafo.classList.add("parrafo-resaltado");
    }

});

//Para el header
const header = document.querySelector("header");
let colores = ["red", "blue", "green", "black", "orange", "purple","brown"];

header.addEventListener("click",function(){
    let indice = Math.floor(Math.random() * colores.length);
    header.style.background = colores[indice];

});










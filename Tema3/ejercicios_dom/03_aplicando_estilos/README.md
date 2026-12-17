# Ejercicio 03 - Aplicando estilos

## Enunciado
Vamos a practicar añadiendo y quitando estilos dinámicamente con js. Fíjate en lo que indica el HTML para saber lo que hay que hacer.


## Interfaz
![alt text](img/img1.png)

![alt text](img/img2.png)


## Archivos de partida

### index.html
```html
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Ejercicio04</title>
    <link rel="stylesheet" href="XXXXXX">
   
</head>
<body>
    <header>
         <h1>Ejercicio03 - Aplicando estilos</h1>
    </header>
    <main >
       
        <div id="tarjeta1" class="tarjeta">
            <p id="parrafo">Haz click en este párrafo para resaltarlo. Otro click para quitar resaltados</p>
        </div>

        <h3>Instrucciones</h3>
        <ul>
            
            <li>Haz click en la tarjeta para pasar a modo oscuro y viceversa. Usa <b>classList.toggle</b></li>
            <li>Haz click en el párrafo para resaltarlo con tonalidades verdes (fondo y color de letra).
            <ul>
                <li>Usa una clase para ello</li>
                <li>Si vuelves a hacer click, se quita el resaltado, Usa <b>classList.contains</b>para saber en que estado estás, resaltado o no resaltado</li>
                <li>Para evitar que la tarjeta capture el click al hacerlo en el párrafo, usa <b>function(event){event.stopPropagation(); ...}</b></li>

            </ul>
            </li>

            <li>Haz click en el header para cabiar su color de forma aleatoria</li>
    
    </main>
    
</body>
</html>

```


### estilos.css
Añade dos estilos más, uno para cambiar a modo oscuro (texto blanco y fondo negro) y otro estilo para resaltar un párrafo, con tonalidades verdes.

```css
body {
    font-family: Arial, Helvetica, sans-serif;
    text-align: center;
    background-color: lightgray;
    margin: 0px;
}

header{
    background-color: black;
    color: white;
    padding: 10px;
}

.tarjeta{
    padding: 50px;
    margin: 50px;
    background-color: white;
    border-radius: 30px;
}


ul li{
    margin: 10px;
    text-align: left;
}

```


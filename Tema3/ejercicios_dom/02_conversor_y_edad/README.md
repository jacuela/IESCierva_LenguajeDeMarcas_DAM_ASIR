# Ejercicio 02 - Conversor de grados y cálculo de la edad


## Enunciado
El ejercicio tiene dos partes:
- parte1: conversor de grados celsius y grados farenheit
- parte2: calculo de la edad a partir de la fecha de nacimiento

![alt text](img/imagen1.png)


### Conversor de grados
Crea dos input text, uno para los grados celsius y otro para los farenheit. En cuanto introduzcas una temperatura en alguno de los dos, el otro tiene que reaccionar con la conversión. Para poder hacer esto, usa el evento `oninput`. Fijate tambien que hay un `placeholder` con información de lo que hay que poner en cada caja. 
```html
<label for="celsius">Grados Celsius</label>
<input type="text" id="celsius" name="celsius" placeholder="ºC" oninput="nuevoValorCelsius()">
```            
Práctica con el listener en el segundo input text, añadiendo el evento `input`

```javascript
document.getElementById("farenheit").addEventListener("input",()=>{
        . . .
});

```

### Cálculo de la edad
La segunda parte consiste en mostrar la edad una vez introducida la misma con un input de tipo `date`. Puedes usar el mismo evento que para el conversor. La edad la mostraras en un párrafo debajo, inicialmente vacio, cun un _span_  

`<p>Edad:<span id="edad"></span></p>`

Observa como el `span` tambien nos puede valer para darle un id y luego mostrar información.

Pregunta a la IA como gestionar fechas en Javascript y como obtener la edad a partir de la fecha de nacimiento.

**OPCIONAL**
En caso de poner una fecha a futuro, mostrar un nuevo párrafo en color rojo con algo gracioso, como ves en la interfaz.



## Interfaz

![alt text](img/imagen2.png)
![alt text](img/imagen3.png)



# Ejercicio03 - Aplicando estilos. Formulario de inscripción

Lenguaje de Marcas · Tema 3 · Aplicar estilos desde JavaScript con `classList`, evento `submit` y expresiones regulares

## Enunciado

Tienes una página con un formulario de inscripción que pide **nombre** y **email**, y dos botones arriba para cambiar entre **modo claro** y **modo oscuro**. El HTML ya está terminado y no se toca. Tú escribes dos clases en el CSS y todo el JavaScript.

### Ficheros de partida

Crea una carpeta con estos tres ficheros.

**index.html** (no lo cambies)

```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Inscripción</title>
  <link rel="stylesheet" href="estilos.css">
</head>
<body>
  <div class="tarjeta">
    <div class="botones">
      <button id="claro">Modo claro</button>
      <button id="oscuro">Modo oscuro</button>
    </div>

    <h1>Inscripción</h1>

    <form id="formulario" novalidate>
      <label for="nombre">Nombre</label>
      <input type="text" id="nombre">
      <p id="errorNombre"></p>

      <label for="email">Email</label>
      <input type="email" id="email">
      <p id="errorEmail"></p>

      <button type="submit">Enviar</button>
    </form>

    <p id="resultado"></p>
  </div>

  <script src="script.js"></script>
</body>
</html>
```

**estilos.css** (solo añades al final las clases del paso 1)

```css
body {
  font-family: Arial, sans-serif;
  background: #eef1f7;
  color: #222;
  margin: 0;
  padding: 30px 15px;
}
.tarjeta {
  max-width: 400px;
  margin: 0 auto;
  background: white;
  padding: 20px 25px;
  border-radius: 10px;
}
.botones {
  text-align: right;
}
h1 {
  color: #2f5bd3;
}
label {
  display: block;
  font-weight: bold;
  margin-top: 12px;
}
input {
  width: 100%;
  padding: 6px;
  box-sizing: border-box;
}
button {
  padding: 6px 12px;
  cursor: pointer;
}
form button {
  margin-top: 15px;
}

/* Modo oscuro: se activa cuando el body tiene la clase "oscuro" */
body.oscuro {
  background: #1e2433;
}
body.oscuro .tarjeta {
  background: #2a3245;
  color: #f1f3f6;
}
body.oscuro h1 {
  color: #8fb3ff;
}

/* Paso 1: escribe aquí las clases .error y .mensaje */
```

**script.js**

```js
// Práctica DOM · Formulario de inscripción
// Escribe aquí tu código, paso a paso. Comprueba cada paso en el navegador (F12 › Consola).

// Paso 2: seleccionar los elementos


// Paso 3: modo claro y modo oscuro


// Pasos 4, 5 y 6: comprobar el formulario al enviarlo
```

### Pasos

1. **Las clases de estilo.** Al final de `estilos.css` escribe dos clases:
   - `.error`: fondo rojo claro (`#fde2e2`), texto rojo oscuro (`#b71c1c`), `padding: 6px 10px` y bordes redondeados de 5px.
   - `.mensaje`: fondo verde claro (`#e3f4e4`), texto verde oscuro (`#1b5e20`), `padding: 10px` y bordes redondeados de 5px.

   Ningún elemento del HTML tiene estas clases: se las pondrá y quitará JavaScript.

2. **Seleccionar.** En `script.js`, guarda en constantes con `getElementById` (sin `#`, solo el nombre del id) el formulario, los dos campos, los dos párrafos de error (`errorNombre` y `errorEmail`), el párrafo `resultado` y los dos botones de modo.

3. **Modo claro y modo oscuro.** Al pulsar «Modo oscuro», añade la clase `oscuro` al `body` (`classList.add`). Al pulsar «Modo claro», quítala (`classList.remove`). El CSS de modo oscuro ya está hecho.

4. **Comprobar el nombre.** Escucha el evento `submit` del formulario y empieza con `evento.preventDefault()` para que la página no se recargue. Lee el nombre con `value` y `trim()`.
   - Si está vacío, escribe «Escribe tu nombre» en `#errorNombre` y añádele la clase `error`.
   - Si no, deja `#errorNombre` vacío y quítale la clase `error`.

5. **Comprobar el email.** Lee el email igual que el nombre y compruébalo con esta expresión regular:

   ```js
   const patronEmail = /^\S+@\S+\.\S+$/;
   ```

   Se lee así: `^` es el principio del texto, `\S+` es «uno o más caracteres que no sean espacios», luego una `@`, más caracteres, un punto (`\.`) y más caracteres hasta el final (`$`). `patronEmail.test(texto)` devuelve `true` si el texto encaja y `false` si no.
   - Si está vacío: «Escribe tu email» con la clase `error`.
   - Si no encaja con el patrón: «El email no es válido» con la clase `error`.
   - Si está bien: vacía `#errorEmail` y quítale la clase `error`.

6. **Mostrar los datos.** Usa una variable `let todoBien = true;` y ponla a `false` cada vez que encuentres un error. Al final:
   - Si `todoBien` es `true`, escribe en `#resultado` «Datos enviados. Nombre: ... Email: ...» con los datos escritos y añádele la clase `mensaje`.
   - Si no, deja `#resultado` vacío y quítale la clase `mensaje`.

> **FÍJATE:** el formulario lleva el atributo `novalidate`. Sin él, el navegador comprobaría el email por su cuenta (porque el campo es `type="email"`) y no llegaría a ejecutarse nuestro código.

> **CUIDADO:** comprueba siempre las dos cosas, el nombre y el email, aunque el nombre ya esté mal. Así el usuario ve todos los errores de una vez.

### Pruébalo así

| Nombre | Email | Debe salir |
|---|---|---|
| (vacío) | (vacío) | Los dos mensajes en rojo |
| Lucía | lucia@gmail | Solo «El email no es válido» |
| Lucía | lucia@gmail.com | El mensaje verde con los datos |
| (solo espacios) | lucia@gmail.com | «Escribe tu nombre» y desaparece el verde |

**RETO (opcional):** haz que el mensaje de error de un campo desaparezca en cuanto el usuario empieza a escribir en él. Pista: evento `input` en cada campo.

---

## Solución

### estilos.css (lo que se añade al final)

```css
.error {
  background: #fde2e2;
  color: #b71c1c;
  padding: 6px 10px;
  border-radius: 5px;
}
.mensaje {
  background: #e3f4e4;
  color: #1b5e20;
  padding: 10px;
  border-radius: 5px;
}
```

### script.js

```js
// Paso 2: seleccionar los elementos
const formulario = document.getElementById("formulario");
const nombre = document.getElementById("nombre");
const email = document.getElementById("email");
const errorNombre = document.getElementById("errorNombre");
const errorEmail = document.getElementById("errorEmail");
const resultado = document.getElementById("resultado");
const claro = document.getElementById("claro");
const oscuro = document.getElementById("oscuro");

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
```

### Reto

```js
nombre.addEventListener("input", function () {
  errorNombre.textContent = "";
  errorNombre.classList.remove("error");
});

email.addEventListener("input", function () {
  errorEmail.textContent = "";
  errorEmail.classList.remove("error");
});
```

> **FÍJATE:** el estilo no se escribe en JavaScript. Está en el CSS como una clase, y JavaScript solo la pone (`classList.add`) o la quita (`classList.remove`). Es la forma más limpia de cambiar el aspecto de una página desde JS.

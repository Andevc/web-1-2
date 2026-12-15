# Guía de validaciones: entender el código

Abre [repaso-validaciones.html](repaso-validaciones.html) para probar los 23 ejemplos. Los números de esta guía corresponden a sus tarjetas. Aquí encontrarás **fragmentos cortos y explicaciones centradas en JavaScript**, junto al HTML y CSS que necesitas para entenderlos.

Los fragmentos pertenecen al código existente y se estudian por partes; no son formularios completos para copiar por separado.

## 1. La base: cuándo se valida un formulario

```html
<input type="email" id="correo" required>
```

Este campo tiene dos reglas del navegador: debe tener un valor por `required` y debe cumplir el formato básico de `type="email"`. El `id` permite encontrarlo desde JavaScript:

```js
const correo = document.getElementById("correo");
```

`document` representa la página y `getElementById` devuelve el elemento con ese identificador. La variable guarda una referencia al campo, no el texto escrito. Para leer ese texto se usa `correo.value`.

Al pulsar un botón `type="submit"`, el navegador revisa las restricciones. Si un campo es inválido, muestra un aviso y no dispara el evento `submit` del formulario. Si todos pasan, se ejecutan los manejadores de `submit`.

### Añadir y borrar errores personalizados

```js
correo.setCustomValidity(
  !correo.value || valido ? "" : "Ejemplo: ana@correo.com"
);
```

Este fragmento pertenece a la tarjeta 03; `valido` es el resultado de comprobar su patrón.

- `setCustomValidity("mensaje")` marca el campo como inválido y guarda ese mensaje.
- `setCustomValidity("")` borra **ese error personalizado**. Las reglas HTML, como `required` y `type`, siguen aplicándose.
- El error no desaparece solo porque el usuario corrija el valor: el código debe volver a llamar al método con `""`.
- El método cambia el estado de validez; por sí solo no abre el aviso del navegador.

### Operadores que aparecen en los ejemplos

| Expresión | Cómo leerla |
|---|---|
| `!valor` | El valor es falso al evaluarlo; una cadena vacía cumple esto |
| `a && b` | Evalúa `b` si `a` es verdadero al evaluarlo |
| `a \|\| b` | Evalúa `b` si `a` es falso al evaluarlo |
| `a === b` / `a !== b` | Igualdad / desigualdad estrictas |
| `condicion ? a : b` | Si se cumple, usa `a`; si no, usa `b` |

`&&` y `||` devuelven operandos, no siempre booleanos. Por ejemplo, `"" && condicion` devuelve `""`, que se interpreta como falso en una condición.

### Eventos que conviene distinguir

| Evento | Para qué se utiliza aquí |
|---|---|
| `input` | Recalcular al escribir o editar un campo |
| `change` | Reaccionar al elegir una opción, marcar una casilla o seleccionar un archivo |
| `beforeinput` | Intentar bloquear una edición antes de que se aplique |
| `submit` | Comprobar o interceptar el intento de envío que pasó la validación nativa |
| `invalid` | Detectar que un control falló la validación |

En `addEventListener("input", () => { ... })`, la función flecha se ejecuta cuando ocurre el evento, no al cargar la página.

## 2. Tarjetas que se resuelven con HTML

Estas tarjetas no necesitan una regla personalizada en JavaScript. Comparten el código final de demostración que muestra el resultado sin recargar.

| Tarjeta | Fragmento esencial | Qué debes entender |
|---|---|---|
| 01. Correo con extensión | `pattern="[a-zA-Z0-9.+]+@[a-zA-Z0-9.]+\.[a-zA-Z]{2,}"` | Limita los caracteres y exige al menos dos letras en la última extensión. Se combina con `type="email"` y `required`. |
| 02. Correo con patrón corto | `pattern=".+@.+\..+"` | Exige texto antes de `@`, después y tras un punto. Es más permisivo que el anterior. |
| 08. Aceptar términos | `<input type="checkbox" required>` | La casilla debe estar marcada. |
| 09. Nombre obligatorio | `<input type="text" required>` | Exige un valor; una cadena de espacios no se considera vacía. |
| 11. Máximo diez caracteres | `maxlength="10" required` | Limita la entrada del usuario a diez caracteres y exige un valor. |
| 12. Entre tres y diez | `minlength="3" maxlength="10" required` | Una entrada del usuario de dos caracteres falla; `required` evita que quede vacío. |
| 14. Código de seis dígitos | `type="text" inputmode="numeric" pattern="[0-9]{6}" required` | Usa texto para conservar ceros iniciales. El patrón exige seis dígitos. |
| 16. Turno obligatorio | `<select required>` y `<option value="">Elige un turno</option>` | La opción inicial tiene un valor vacío y no satisface `required`. |
| 18. Entero de cero a cien | `type="number" min="0" max="100" step="1" required` | Comprueba el rango y el paso entero. |
| 19. Precio en centavos | `type="number" min="0.01" step="0.01" required` | Acepta valores positivos en incrementos de un centavo; `1.255` no cumple el paso. |

`inputmode="numeric"` sugiere un teclado numérico; **no valida** el contenido. `min` y `max` establecen límites, pero no recortan automáticamente cualquier valor escrito.

### Leer las expresiones regulares

| Símbolo | Significado en estos ejemplos |
|---|---|
| `[a-zA-Z0-9]` | Una letra ASCII o un dígito |
| `+` después de un grupo o punto | Una o más repeticiones |
| `.` fuera de corchetes | Un carácter cualquiera, salvo ciertos saltos de línea |
| `\.` | Un punto literal |
| `{6}` / `{2,}` | Exactamente seis / al menos dos repeticiones |
| `^` y `$` | Inicio y final del texto |
| `[^...]` | Un carácter que no pertenece al conjunto |
| `/i` | No distinguir mayúsculas de minúsculas |

Dentro de `[a-zA-Z0-9.+]`, el punto y el `+` son caracteres permitidos. Fuera del conjunto, `.+` significa una o más repeticiones de cualquier carácter admitido por el punto.

El atributo HTML `pattern` comprueba el valor completo. En JavaScript se usan `^` y `$` cuando se quiere exigir esa coincidencia completa con `.test()`.

## 3. Tarjeta 03: correo con patrón corto en JavaScript

```js
correo.addEventListener("input", () => {
  const valido = /^.+@.+\..+$/.test(correo.value);
  correo.setCustomValidity(
    !correo.value || valido ? "" : "Ejemplo: ana@correo.com"
  );
});
```

`.test(texto)` comprueba si el texto coincide con la expresión y devuelve `true` o `false`. Aquí se exige texto, una `@`, más texto, un punto literal y texto final.

El ternario deja vacío el mensaje si no hay valor o si el patrón se cumple. Si hay contenido y no cumple, añade el error. El vacío se deja a cargo de `required`, para que el navegador muestre su aviso correspondiente.

El evento `input` vuelve a comprobarlo después de cada edición. El patrón es sencillo y permisivo; la regla nativa `type="email"` también participa.

## 4. Tarjeta 04: separar y comprobar las partes del correo

Dentro del manejador de `input`:

```js
const [usuario, dominio = ""] = correo.value.split("@");
const extension = dominio.split(".").pop();
let error = "";
```

`split("@")` divide el texto en partes. La desestructuración guarda la primera en `usuario` y la segunda en `dominio`. El valor por defecto `""` permite trabajar con el dominio aunque todavía no se haya escrito una `@`.

`dominio.split(".")` separa por puntos y `.pop()` devuelve la última parte. Para `correo.edu.bo`, la extensión es `bo`.

Después se elige el primer error que corresponda:

```js
if (/[^a-z0-9.+]/i.test(usuario)) {
  error = "Antes de la @ usa letras, números, puntos o +.";
} else if (/[^a-z0-9.]/i.test(dominio)) {
  error = "En el dominio usa letras, números y puntos.";
} else if (correo.value && (!dominio.includes(".") || !/^[a-z]{2,}$/i.test(extension))) {
  error = "Escribe un dominio con extensión, como correo.com.";
}

correo.setCustomValidity(error);
```

`[^...]` busca un carácter prohibido. Por ejemplo, el guion bajo no está permitido en el usuario por estas reglas concretas.

`includes(".")` comprueba que el dominio tenga un punto. La última expresión exige una extensión de al menos dos letras. El `!` invierte el resultado para detectar que falla.

Si ninguna condición se cumple, `error` conserva `""` y borra cualquier error personalizado anterior. El formato nativo de `type="email"` sigue aplicándose: este código añade reglas, no reemplaza esa comprobación.

## 5. Tarjeta 05: requisitos de contraseña

El HTML se encarga del vacío y de la longitud mínima:

```html
<input type="password" id="clave-reglas" minlength="8" autocomplete="new-password" required>
```

`autocomplete="new-password"` indica al navegador el propósito del campo; no es una regla de validación.

Dentro del evento `input`, JavaScript revisa los tipos de caracteres:

```js
const valor = clave.value;
const mayuscula = /[A-Z]/.test(valor);
const minuscula = /[a-z]/.test(valor);
const numero = /[0-9]/.test(valor);
const simbolo = /[\p{P}\p{S}]/u.test(valor);
const cumple = mayuscula && minuscula && numero && simbolo;

clave.setCustomValidity(
  !valor || cumple ? "" : "Incluye mayúscula, minúscula, número y símbolo."
);
```

Cada `.test()` busca al menos un carácter del tipo indicado. Las tres primeras expresiones comprueban letras ASCII y dígitos; `\p{P}` reconoce puntuación y `\p{S}` símbolos Unicode. La bandera `u` permite utilizar esas categorías Unicode.

`&&` exige que se cumplan las cuatro comprobaciones. `Curso123` falla por falta de símbolo; `Curso123!` pasa esas cuatro reglas y también la longitud mínima del HTML.

## 6. Tarjeta 06: mostrar u ocultar la contraseña

`clave` referencia el campo `clave-visible` y `mostrar` la casilla del mismo nombre:

```js
mostrar.addEventListener("change", () => {
  clave.type = mostrar.checked ? "text" : "password";
});
```

`checked` es un booleano que indica si la casilla está marcada. El ternario cambia el tipo a `text` para mostrar el valor o a `password` para ocultarlo visualmente.

El valor escrito no cambia. Este ejemplo controla la presentación del campo; `required` sigue comprobando que tenga contenido.

## 7. Tarjeta 07: confirmar contraseña

`clave` y `confirmacion` son las referencias a los dos campos:

```js
function compararClaves() {
  const distintas = confirmacion.value && clave.value !== confirmacion.value;
  confirmacion.setCustomValidity(
    distintas ? "Las contraseñas deben coincidir." : ""
  );
}

clave.addEventListener("input", compararClaves);
confirmacion.addEventListener("input", compararClaves);
```

Solo se marca el error de coincidencia si la confirmación tiene contenido y los valores son diferentes. Si está vacía, `required` se ocupa de avisarlo.

Es importante escuchar **los dos campos**: si la confirmación coincidía y después cambias la primera contraseña, debe comprobarse de nuevo.

Se pasa `compararClaves` sin paréntesis para registrar la función. Escribir `compararClaves()` la ejecutaría inmediatamente en lugar de esperar al evento.

## 8. Tarjeta 10: rechazar un nombre con solo espacios

Dentro del evento `input` del campo `nombre`:

```js
const soloEspacios = nombre.value && nombre.value.trim() === "";
nombre.setCustomValidity(soloEspacios ? "Escribe un nombre." : "");
```

`trim()` devuelve una cadena sin los espacios en blanco de los extremos. Si se escribieron solo espacios, el resultado es `""`.

La primera condición comprueba que el valor original tenga contenido. El vacío real queda a cargo de `required`; el error personalizado cubre los espacios.

`trim()` no modifica el campo por sí solo: aquí se utiliza únicamente para comprobar el valor.

## 9. Tarjeta 13: limitar un número a dos dígitos

HTML establece el rango y el paso:

```html
<input id="numero" type="number" min="0" max="99" step="1" inputmode="numeric" required>
```

`maxlength` no se utiliza para limitar la longitud de un `type="number"`. Este ejemplo añade dos manejadores.

### Intentar bloquear caracteres antes de introducirlos

```js
numero.addEventListener("beforeinput", (evento) => {
  if (evento.data && /\D/.test(evento.data)) {
    evento.preventDefault();
  }
});
```

`evento.data` contiene el texto de ciertas ediciones; puede estar ausente. `\D` reconoce un carácter que no sea un dígito del cero al nueve. Si aparece, `preventDefault()` cancela la edición cuando el evento permite cancelarla.

No todas las formas de editar un campo se pueden bloquear así. Por eso existe la segunda comprobación.

### Limpiar el valor después de la edición

```js
numero.addEventListener("input", () => {
  const limpio = numero.value.replace(/\D/g, "").slice(0, 2);
  if (numero.value !== limpio) numero.value = limpio;
});
```

`replace(/\D/g, "")` elimina los caracteres no numéricos que haya en el valor disponible; `g` significa buscar todas las coincidencias. `slice(0, 2)` conserva los primeros dos caracteres.

Si el valor difiere del resultado limpio, lo reemplaza. Por ejemplo, `123` se convierte en `12`. Al ser un campo numérico, el navegador puede convertir ciertas entradas no válidas en una cadena vacía antes de que el manejador las lea.

**Diferencia clave:** `min` y `max` validan el rango; este JavaScript modifica el contenido.

## 10. Tarjeta 15: hacer obligatorio el teléfono según una opción

`contacto` referencia el selector, cuyas opciones tienen los valores `correo` y `llamada`; `telefono` referencia el campo `type="tel"`.

```js
function actualizarTelefono() {
  telefono.required = contacto.value === "llamada";
}

contacto.addEventListener("change", actualizarTelefono);
actualizarTelefono();
```

La comparación devuelve un booleano que se asigna directamente a `required`: `true` para Llamada y `false` para Correo.

El evento actualiza la regla al cambiar la selección. La llamada final establece también el estado inicial, sin esperar al primer cambio del usuario.

`type="tel"` por sí solo no exige un formato concreto de teléfono. Este ejemplo solo cambia si el campo es obligatorio.

## 11. Tarjeta 17: seleccionar al menos dos casillas

`temas` referencia el `fieldset` que agrupa las tres opciones:

```js
const primera = temas.querySelector("input");

function validarCasillas() {
  const marcadas = temas.querySelectorAll("input:checked").length;
  primera.setCustomValidity(marcadas >= 2 ? "" : "Marca al menos dos opciones.");
}

temas.addEventListener("change", validarCasillas);
validarCasillas();
```

`querySelector` devuelve el primer elemento que coincide. `querySelectorAll` obtiene todos los que coinciden, y `.length` los cuenta. El selector `input:checked` filtra solo las casillas marcadas.

El error se coloca en la primera casilla para asociar la regla del grupo a un control que participa en la validación. No significa que esa casilla deba estar marcada: cualquier combinación de dos opciones borra el error.

Se escucha `change` en el grupo porque los eventos de sus casillas ascienden hasta él. La llamada inicial marca el grupo como inválido desde el comienzo, cuando aún no hay selecciones.

## 12. Tarjeta 20: limitar la cantidad por el stock

HTML ya exige un entero a partir de uno. JavaScript añade el límite disponible:

```js
const stock = 5;

cantidad.addEventListener("input", () => {
  cantidad.setCustomValidity(
    cantidad.valueAsNumber > stock ? "Solo quedan cinco unidades." : ""
  );
});
```

`.value` es texto; `.valueAsNumber` devuelve el valor numérico del campo. Se compara ese número con `stock` y se añade el error si lo supera.

Si no hay un número interpretable, `valueAsNumber` devuelve `NaN` y esa comparación no resulta verdadera. Borrar el error personalizado no evita que `required` o las otras restricciones HTML detecten el problema.

## 13. Tarjeta 21: comprobar el orden de dos fechas

`entrada` y `salida` son campos `type="date"` y ambos tienen `required`:

```js
function validarFechas() {
  const fueraDeOrden = entrada.value && salida.value && salida.value <= entrada.value;
  salida.setCustomValidity(
    fueraDeOrden ? "La salida debe ser posterior a la entrada." : ""
  );
}

entrada.addEventListener("input", validarFechas);
salida.addEventListener("input", validarFechas);
```

Las primeras condiciones evitan comparar si falta alguna fecha. `<=` rechaza tanto una salida anterior como una salida igual a la entrada.

Para las fechas habituales de cuatro dígitos de año, estos campos entregan valores normalizados como `2026-12-15`, aunque el navegador los muestre de otra forma. Ese orden año-mes-día permite comparar esas cadenas cronológicamente. No debe trasladarse esta comparación a textos libres como `15/12/2026`.

Se revisan ambos campos para que cambiar la entrada también actualice el error de la salida.

## 14. Tarjeta 22: comprobar el tamaño de un archivo

El campo es `type="file"`, tiene `id="adjunto"` y es obligatorio:

```js
adjunto.addEventListener("change", () => {
  const archivo = adjunto.files[0];
  const excede = archivo && archivo.size > 2_000_000;
  adjunto.setCustomValidity(excede ? "El archivo supera los 2 MB." : "");
});
```

`.files` es la lista de archivos seleccionados. `[0]` toma el primero; si no hay ninguno, no se intenta leer `.size` gracias a la condición con `&&`.

`.size` está expresado en bytes. `2_000_000` equivale a `2000000`: los guiones bajos solo facilitan la lectura del número. Un archivo de exactamente esa cantidad pasa; uno mayor falla.

El evento `change` vuelve a comprobar el tamaño al seleccionar otro archivo. `required` controla que exista una selección.

## 15. Tarjeta 23: cancelar el envío con preventDefault

`formulario` referencia el formulario `envio`, `palabra` el campo y `aviso` el párrafo de mensajes:

```js
formulario.addEventListener("submit", (evento) => {
  if (palabra.value.trim().toLowerCase() !== "acepto") {
    evento.preventDefault();
    aviso.textContent = "Debes escribir «acepto».";
  }
});
```

`trim()` elimina los espacios de los extremos y `toLowerCase()` pasa el texto a minúsculas. Así, ` ACEPTO ` se compara como `acepto`. Ninguno cambia el valor original del campo en este fragmento.

Si no coincide, `preventDefault()` cancela la acción predeterminada del envío y `textContent` muestra el aviso. A diferencia de `setCustomValidity`, esto **no marca el campo como inválido**: cancela ese intento y muestra un mensaje propio.

El `required` del HTML se comprueba antes de `submit`; si el campo está vacío, el navegador lo detiene antes de llegar a esta función.

```js
palabra.addEventListener("input", () => {
  aviso.textContent = "";
});
```

Al editar se borra el aviso para no mantener un mensaje sobre el valor anterior.

## 16. El JavaScript común: mostrar resultados sin recargar

Al final del archivo se preparan todos los formularios de demostración:

```js
document.querySelectorAll(".demo form").forEach((formulario) => {
  const resultado = formulario.nextElementSibling;
  // Aquí se registran los manejadores de cada formulario.
});
```

El comentario indica dónde se colocan los siguientes manejadores. `.demo form` selecciona los formularios dentro de las demostraciones; `forEach` los recorre y `nextElementSibling` obtiene el elemento hermano que sigue al formulario: el párrafo `.resultado`.

Dentro de ese recorrido se intercepta el envío:

```js
formulario.addEventListener("submit", (evento) => {
  if (evento.defaultPrevented) return;
  evento.preventDefault();
  resultado.textContent = "Datos válidos.";
});
```

`defaultPrevented` indica si otro manejador ya canceló la acción. Esto importa en la tarjeta 23: si su comprobación rechazó la palabra, `return` sale de esta función y evita mostrar un éxito incorrecto.

Si nadie canceló, este manejador evita la navegación y muestra `Datos válidos.`. El mensaje indica que pasó las comprobaciones de la demostración; **no se está enviando información a un servidor**.

También se borra el resultado al editar o cuando falla una validación:

```js
formulario.addEventListener("input", () => {
  resultado.textContent = "";
});

formulario.addEventListener("invalid", () => {
  resultado.textContent = "";
}, true);
```

El último `true` activa la escucha en la fase de captura. El evento `invalid` no asciende como `input`; la captura permite detectarlo en el formulario cuando lo emite uno de sus controles.

Los ejemplos del script están rodeados por bloques `{ ... }`. Cada bloque da un ámbito propio a sus variables `const` y `let`, por lo que varios ejemplos pueden declarar una variable llamada `correo` o `clave` sin colisionar.

## 17. HTML y CSS que ayudan a estudiar la página

### Mensajes accesibles y código desplegable

```html
<p class="resultado" role="status"></p>
```

`role="status"` permite anunciar actualizaciones del resultado mediante tecnologías de asistencia sin mover el foco al mensaje.

Las etiquetas `details` y `summary` permiten abrir y cerrar Ver código sin JavaScript. Dentro de `pre` y `code`, los caracteres como `<` se escriben escapados como `&lt;` para mostrar las etiquetas en lugar de ejecutarlas como HTML.

### Distinguir casillas de campos de texto

El selector de los campos con ancho completo es:

```css
.demo input:not([type="checkbox"]), .demo select
```

Es la cabecera de una regla del archivo. `:not(...)` excluye las casillas para que no reciban el ancho y el espaciado de los campos de texto. La coma aplica esos mismos estilos también a los selectores desplegables.

### Mantener visible el foco del teclado

```css
.demo :focus-visible, summary:focus-visible {
  outline: 3px solid #4338ca;
  outline-offset: 3px;
}
```

El contorno ayuda a identificar el control que tiene el foco, por ejemplo al recorrer la página con Tab. No añade ni elimina reglas de validación.

## Resumen para memorizar

| Necesitas… | Usa… |
|---|---|
| Leer el texto | `.value` |
| Leer un número | `.valueAsNumber` |
| Saber si una casilla está marcada | `.checked` |
| Comprobar un patrón | `expresion.test(valor)` |
| Añadir un error propio | `setCustomValidity("mensaje")` |
| Borrar ese error | `setCustomValidity("")` |
| Cambiar si un campo es obligatorio | `.required = condicion` |
| Leer el archivo seleccionado | `.files[0]` |
| Cancelar una acción del navegador | `evento.preventDefault()` |
| Mostrar un aviso | `.textContent` |

Para repasar cada tarjeta sigue este recorrido: **qué evento ocurre → qué valor se lee → qué condición se comprueba → cómo se comunica el resultado**.

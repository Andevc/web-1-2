# Guía de sliders: entender el código

Abre [repaso-sliders.html](repaso-sliders.html) para probar los cinco ejemplos. Esta guía se centra en el **JavaScript** y muestra solo el HTML y CSS necesarios para entenderlo. Los fragmentos se leen junto a los originales; no son páginas completas para copiar por separado.

| Ejemplo | Archivo | Idea principal |
|---|---|---|
| Manual | [slider.html](sliders/slider.html) | Clic → cambiar índice → desplazar |
| Automático | [slider_auto.html](sliders/slider_auto.html) | Programar el siguiente avance |
| Con pausa | [slider-auto-stop.html](sliders/slider-auto-stop.html) | Crear y cancelar un intervalo |
| Infinito | [slider-inf.html](sliders/slider-inf.html) | Animar y mover el primer elemento al final |
| Solo CSS | [slider_css.html](sliders/slider_css.html) | Animación y selectores de estado |

## 1. Base HTML y CSS de los primeros tres sliders

### HTML: identificar qué se mueve

```html
<div class="vista">
  <div class="slides" id="diapositivas">
    <div class="slide slide-1">Diapositiva 1</div>
    <div class="slide slide-2">Diapositiva 2</div>
    <div class="slide slide-3">Diapositiva 3</div>
  </div>
</div>
```

- `vista`: la ventana por la que vemos una diapositiva.
- `slides`: la fila completa que se desplaza.
- `slide`: cada diapositiva de esa fila.
- `class` permite aplicar estilos; `id="diapositivas"` permite que JavaScript encuentre esa fila concreta.

JavaScript mueve **la fila completa**, por eso el identificador está en el contenedor.

### CSS: ocultar, alinear y desplazar

Estas son las propiedades esenciales del manual, dejando fuera las decorativas:

```css
.vista {
  overflow: hidden;
}

.slides {
  display: flex;
  transition: transform 0.4s ease;
}

.slide {
  flex: 0 0 100%;
}
```

`overflow: hidden` oculta lo que queda fuera de la ventana. `display: flex` coloca las diapositivas en una fila.

`flex: 0 0 100%` reúne tres valores:

| Valor | Significado |
|---|---|
| Primer `0` | La diapositiva no crece |
| Segundo `0` | No se encoge para hacer que todas quepan |
| `100%` | Su tamaño inicial ocupa el ancho completo de la fila |

La fila conserva el ancho de la vista y sus hijos desbordan ese ancho. Desplazar la fila un `-100%` equivale así a avanzar una diapositiva.

`transition` suaviza los cambios de `transform` durante `0.4` segundos; **no inicia el movimiento por sí sola**. Los otros dos ejemplos usan `0.5s`. Los colores, bordes y tamaños de letra no deciden qué diapositiva se muestra.

## 2. Slider manual: índice y eventos

Archivo: [slider.html](sliders/slider.html).

### A. Guardar la fila y la posición

```js
const diapositivas = document.getElementById("diapositivas");
const total = diapositivas.children.length;
let indice = 0;
```

`document` representa la página. `getElementById` busca el elemento con ese identificador y devuelve una referencia a él. La guardamos en `diapositivas` para modificar su estilo después.

`children` contiene sus elementos hijos directos; `.length` cuenta cuántos hay. Aquí `total` vale `3`.

`indice` representa la posición actual. Empieza en cero: primera = `0`, segunda = `1`, tercera = `2`.

Usamos `let` para el índice porque cambia y `const` para valores que no reasignamos. Que la referencia `diapositivas` sea constante no impide cambiar el estilo de su elemento.

### B. Calcular la posición y mover la fila

```js
function moverSlider(paso) {
  indice = (indice + paso + total) % total;
  diapositivas.style.transform = `translateX(-${indice * 100}%)`;
}
```

`paso` es el parámetro que recibe la función: `1` avanza y `-1` retrocede.

La primera línea cambia el índice. `%` calcula el resto de una división y permite repetir las posiciones:

| Situación | Cálculo con tres diapositivas | Resultado |
|---|---|---|
| Siguiente desde la primera | `(0 + 1 + 3) % 3` | `1`, segunda |
| Siguiente desde la última | `(2 + 1 + 3) % 3` | `0`, primera |
| Anterior desde la primera | `(0 - 1 + 3) % 3` | `2`, última |

Sumar `total` evita un resultado negativo al retroceder una posición desde cero.

La segunda línea cambia el `transform` del elemento. Las comillas invertidas crean una plantilla de texto y `${...}` inserta el resultado de una expresión:

| Índice | Texto generado | Diapositiva |
|---|---|---|
| `0` | `translateX(-0%)` | Primera |
| `1` | `translateX(-100%)` | Segunda |
| `2` | `translateX(-200%)` | Tercera |

`translateX` mueve horizontalmente; el signo negativo desplaza la fila hacia la izquierda.

### C. Responder a los botones

Los botones tienen `id="anterior"` e `id="siguiente"`. JavaScript los conecta con la función:

```js
document.getElementById("anterior").addEventListener("click", () => moverSlider(-1));
document.getElementById("siguiente").addEventListener("click", () => moverSlider(1));
```

`addEventListener` registra una función para ejecutarla cuando ocurra un `click`.

`() => moverSlider(1)` es una función flecha: deja preparada la llamada para el clic. Pasar directamente `moverSlider(1)` como segundo argumento la ejecutaría durante la carga y pasaría su resultado, en lugar de una función.

**Para recordar:** clic → paso → índice → desplazamiento.

## 3. Slider automático: programar el siguiente cambio

Archivo: [slider_auto.html](sliders/slider_auto.html). Reutiliza la estructura, el índice y los botones del manual.

### A. Guardar el tiempo y el temporizador

```js
const intervalo = 1000;
let temporizador;
```

Los tiempos se expresan en milisegundos: `1000` equivale a un segundo. `temporizador` guardará el identificador devuelto por `setTimeout`, para poder cancelar el avance pendiente.

### B. Programar después de cada movimiento

Dentro de `moverSlider`, después de actualizar el índice y el desplazamiento:

```js
clearTimeout(temporizador);
temporizador = setTimeout(() => moverSlider(1), intervalo);
```

1. `clearTimeout` cancela el avance que estuviera pendiente.
2. `setTimeout` programa una función para ejecutarse una vez tras la espera indicada.
3. La función flecha llamará a `moverSlider(1)` para avanzar.
4. El identificador de la nueva espera queda guardado en `temporizador`.

Aunque `setTimeout` ejecuta una sola vez, el ciclo continúa: al llamar a `moverSlider`, esa función programa otro temporizador. La siguiente llamada ocurre después de la espera, no inmediatamente.

Los botones también llaman a `moverSlider`. Por eso un clic cancela la espera anterior y empieza una nueva; no se acumulan avances pendientes al pulsar varias veces.

### C. Iniciar el ciclo

```js
moverSlider(0);
```

El paso `0` mantiene la primera diapositiva, pero ejecuta la parte que programa el siguiente avance. Sin esa llamada inicial, el automático no empezaría hasta pulsar un botón.

**Para recordar:** mover → cancelar la espera anterior → programar el próximo avance.

## 4. Slider con pausa: iniciar y detener un intervalo

Archivo: [slider-auto-stop.html](sliders/slider-auto-stop.html).

### A. Preparar el botón y el avance

El botón tiene `id="pausa"`. Las referencias y el estado inicial son:

```js
const diapositivas = document.getElementById("diapositivas");
const boton = document.getElementById("pausa");
let indice = 0;
```

La función de avance siempre suma uno:

```js
function avanzar() {
  indice = (indice + 1) % diapositivas.children.length;
  diapositivas.style.transform = `translateX(-${indice * 100}%)`;
}
```

Aquí no hace falta sumar el total antes de `%`, porque solo se avanza y el índice no queda negativo.

### B. Repetir automáticamente

```js
let timer = setInterval(avanzar, 1000);
```

`setInterval` programa ejecuciones repetidas de `avanzar`, aproximadamente cada segundo. La primera ocurre tras la primera espera.

Se pasa `avanzar` **sin paréntesis** para que el temporizador la ejecute después. `avanzar()` la ejecutaría en ese momento.

`timer` guarda el identificador del intervalo, no el tiempo transcurrido.

### C. Alternar el estado con un clic

```js
boton.onclick = () => {
  if (timer !== null) {
    clearInterval(timer);
    timer = null;
    boton.textContent = "Reanudar";
  } else {
    timer = setInterval(avanzar, 1000);
    boton.textContent = "Pausar";
  }
};
```

`onclick` asigna la función que responderá al clic. `if` decide según el estado de `timer`:

- Si es distinto de `null`, hay un intervalo activo: `clearInterval` lo cancela y `timer = null` registra la pausa.
- Si vale `null`, `else` crea un intervalo nuevo y guarda su identificador.
- `textContent` cambia el texto visible del botón para indicar la siguiente acción disponible.

Reanudar inicia una espera nueva de un segundo. El botón detiene futuros avances; si una transición CSS ya estaba en marcha, esa transición termina.

**Para recordar:** identificador = activo; `null` = pausado.

## 5. Slider infinito: animar y reordenar

Archivo: [slider-inf.html](sliders/slider-inf.html).

Su HTML y CSS usan otros nombres: `ventana` oculta el desbordamiento, `pista` es la fila flexible y cada `diapositiva` ocupa el `100%`. La fila tiene `id="pista"` y el botón, `id="pausa"`.

### A. Guardar el estado

```js
const pista = document.getElementById("pista");
const boton = document.getElementById("pausa");
let pausado = false;
let movimiento;
```

`pausado` es un booleano: `false` indica reproducción y `true` indica pausa. `movimiento` guardará el objeto de la animación actual para poder usar sus métodos `pause()` y `play()`.

Este ejemplo no utiliza un índice: cambia el orden de las diapositivas.

### B. Crear el movimiento

Dentro de `avanzar()`:

```js
movimiento = pista.animate(
  [
    { transform: "translateX(0)" },
    { transform: "translateX(-100%)" }
  ],
  { duration: 500, easing: "ease-in-out" }
);
```

`animate` recibe una lista de fotogramas y un objeto de opciones. Los fotogramas indican las posiciones inicial y final. `duration: 500` fija medio segundo; `ease-in-out` suaviza el inicio y el final.

La fila siempre se mueve una posición hacia la izquierda. La animación de JavaScript produce el movimiento, sin necesitar una transición CSS.

### C. Reordenar al terminar

También dentro de `avanzar()`, después de crear la animación:

```js
movimiento.onfinish = () => {
  pista.appendChild(pista.firstElementChild);
  movimiento = null;
};
```

`onfinish` guarda una función que se ejecuta cuando termina la animación. `firstElementChild` obtiene la primera diapositiva y `appendChild` la coloca al final. Como el elemento ya existe, **lo mueve; no lo copia**.

El orden pasa de `[1, 2, 3]` a `[2, 3, 1]`. La animación termina y deja de aplicar su desplazamiento; la segunda diapositiva ya ocupa el primer lugar, así que sigue visible.

`movimiento = null` indica que ya no hay una animación actual que controlar. El siguiente avance empieza desde el nuevo orden.

### D. Programar los avances

```js
let temporizador = setInterval(avanzar, 3000);
```

Cada tres segundos se inicia un movimiento de medio segundo. `3000` indica cada cuánto se avanza; `500` indica cuánto dura el movimiento.

### E. Pausar la espera y la animación

```js
boton.onclick = () => {
  pausado = !pausado;

  if (pausado) {
    clearInterval(temporizador);
    movimiento?.pause();
    boton.textContent = "Reanudar";
  } else {
    movimiento?.play();
    temporizador = setInterval(avanzar, 3000);
    boton.textContent = "Pausar";
  }
};
```

`!` invierte el booleano: cada clic cambia `false` por `true`, o al revés.

Al pausar, `clearInterval` impide futuros avances y `pause()` detiene el movimiento actual. Al reanudar, `play()` continúa ese movimiento y se crea otro intervalo para los siguientes.

`?.` permite llamar al método solo si `movimiento` no es `null` ni `undefined`. Entre animaciones no hay ningún movimiento que pausar; el operador evita intentar llamar a un método sobre un valor ausente.

**Para recordar:** animar una posición → mover la primera al final → repetir.

## 6. Slider solo CSS: animación y estados

Archivo: [slider_css.html](sliders/slider_css.html). Este ejemplo no contiene JavaScript: usa enlaces, una casilla y selectores CSS.

### A. Definir el recorrido

```css
.pista { display: flex; animation: mover 9s infinite; }

@keyframes mover {
  0%, 28%   { transform: translateX(0); }
  33%, 61%  { transform: translateX(-100%); }
  66%, 94%  { transform: translateX(-200%); }
  100%      { transform: translateX(-300%); }
}
```

`mover` es el nombre de la animación, `9s` su duración e `infinite` indica que se repite.

Los porcentajes de los fotogramas representan momentos del ciclo. Entre el `0%` y el `28%` del tiempo se mantiene la primera posición; entre el `28%` y el `33%` se desplaza a la segunda. Los porcentajes de `translateX`, en cambio, indican desplazamiento respecto al ancho de la fila.

Hay una copia de la primera diapositiva al final de la pista. `-300%` muestra esa copia y el reinicio vuelve a la primera real. Al tener el mismo contenido, conserva la apariencia.

### B. Pausar con una casilla

La casilla aparece antes de la ventana; el control aparece después:

```html
<input type="checkbox" id="pausa">
```

```html
<label class="control" for="pausa"></label>
```

`for="pausa"` vincula el control con la casilla. Al pulsarlo, cambia entre marcada y desmarcada, aunque la casilla esté oculta.

```css
#pausa:checked ~ .ventana .pista { animation-play-state: paused; }
.control::after { content: "⏸ Pausar"; }
#pausa:checked ~ .control::after { content: "▶ Reanudar"; }
```

- `:checked` detecta que la casilla está marcada.
- `~` busca hermanos que aparecen después; por eso importa el orden del HTML.
- `.ventana .pista` busca la pista dentro de la ventana.
- `animation-play-state: paused` congela la animación en su posición. Al desmarcar, la regla deja de aplicarse y continúa.
- `::after` y `content` generan el texto del control.

### C. Navegar con enlaces

El destino está antes de la ventana; el enlace está dentro de una diapositiva:

```html
<span class="destino" id="dos"></span>
```

```html
<a href="#dos" aria-label="Siguiente">❯</a>
```

El enlace cambia el fragmento de la URL a `#dos`. `:target` detecta el elemento cuyo identificador coincide:

```css
.destino:target ~ .ventana .pista { animation: none; }
#dos:target ~ .ventana .pista { transform: translateX(-100%); }
#tres:target ~ .ventana .pista { transform: translateX(-200%); }
```

La primera regla desactiva el automático al seleccionar un destino. Las siguientes fijan la segunda o tercera posición. Para la primera, al quitar la animación la fila vuelve a su posición inicial sin un desplazamiento adicional.

Las flechas pasan así al modo manual. `aria-label` da al enlace un nombre comprensible para las tecnologías de asistencia.

### D. Reiniciar el automático

```html
<button class="reiniciar" type="submit" formaction="?">↻ Reiniciar automático</button>
```

El botón pertenece a un formulario. Al pulsarlo, envía el formulario a `?` y vuelve a cargar el ejemplo sin el fragmento seleccionado: la animación empieza de nuevo. Las reglas con `:target` muestran este botón y ocultan el control de pausa durante la navegación manual.

**Para recordar:** `@keyframes` mueve, `:checked` pausa y `:target` selecciona.

## Resumen para memorizar

| Pieza | Función |
|---|---|
| `getElementById` | Buscar un elemento por su identificador |
| `indice` | Guardar la posición desde cero |
| `% total` | Repetir las posiciones del ciclo |
| `style.transform` | Cambiar la posición de la fila |
| `addEventListener` / `onclick` | Responder al clic |
| `setTimeout` | Programar una ejecución |
| `setInterval` | Programar ejecuciones repetidas |
| `clearTimeout` / `clearInterval` | Cancelar el temporizador correspondiente |
| `textContent` | Cambiar el texto de un elemento |
| `animate` / `onfinish` | Crear el movimiento y actuar al terminar |
| `appendChild` | Colocar un elemento al final; si existe, moverlo |

Los temporizadores no garantizan un instante exacto: el navegador puede retrasarlos si está ocupado. Al repasar, sigue el recorrido **qué evento ocurre → qué variable cambia → qué elemento se modifica**.

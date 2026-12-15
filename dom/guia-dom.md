# Guía de repaso del DOM con JavaScript

## Antes de empezar

- Deja `repaso-dom.html`, `repaso-dom.js` y esta guía juntos. Abre el HTML en el navegador. El laboratorio funciona sin instalar npm ni descargar datos externos.
- El **DOM** es el árbol de objetos con el que el navegador representa la página. Un nodo puede ser un elemento, texto o un comentario. JS puede leer ese árbol, cambiarlo y responder a eventos.
- El HTML carga `repaso-dom.js` con `defer`. Así el archivo se ejecuta después de interpretar el HTML. Si lees un ID inexistente, `getElementById` devuelve `null`.
- `"use strict"` ayuda a detectar errores como asignar valores a variables que nunca declaraste. `porId(id)` es un atajo para `document.getElementById(id)`. En ese atajo se escribe `"nombre"`. En `querySelector` se escribe `"#nombre"`.
- Cada número de la guía coincide con una tarjeta del HTML. Los bloques muestran el JavaScript de cada tarjeta. Conserva los ID del HTML si los copias a otro proyecto.

## 01 · Selección

1. `porId("seleccion-lista")` busca un elemento por ID. `lista.querySelector("li")` busca el primer descendiente que coincide con el selector. `querySelectorAll` devuelve un `NodeList` estático. Si agregas un elemento, vuelve a consultar para obtenerlo.
2. `forEach` recibe un elemento y su índice. El segundo argumento de `classList.toggle` fuerza el estado. `indice % 2 === 0` marca las posiciones 0 y 2.
3. La salida lee el texto del primer elemento y la cantidad total de coincidencias. `getElementsByClassName` y `getElementsByTagName` devuelven colecciones vivas. Usa `Array.from(coleccion)` cuando necesites métodos de arreglo.

**Prueba de examen.** Selecciona solo el primer elemento con la clase `marcado`. Luego selecciona todos y elimina esa clase con `classList.remove`.

```js
porId("seleccion-probar").addEventListener("click", () => {
  const lista = porId("seleccion-lista");
  const primero = lista.querySelector("li");
  const elementos = lista.querySelectorAll("li");
  elementos.forEach((elemento, indice) => {
    elemento.classList.toggle("marcado", indice % 2 === 0);
  });
  porId("seleccion-salida").textContent =
    `Primero: ${primero.textContent}. Total: ${elementos.length}.`;
});
```

## 02 · Contenido

1. `value` lee lo escrito en el input. `textContent` lo inserta como texto literal, incluso si contiene etiquetas.
2. `innerHTML` interpreta etiquetas y reemplaza los descendientes previos. Aquí la cadena es fija y conocida. Usa `textContent` para entradas del usuario y respuestas externas.
3. `innerText` toma en cuenta cómo se muestra el texto en la página. `textContent` toma el texto de los nodos, incluso si están ocultos.

**Prueba de examen.** Escribe `<b>Hola</b>`. El botón de texto muestra los signos. El botón de HTML pone en negrita el mensaje fijo.

```js
porId("texto-literal").addEventListener("click", () => {
  porId("texto-salida").textContent = porId("texto-entrada").value;
});
porId("texto-html").addEventListener("click", () => {
  porId("texto-salida").innerHTML = "<strong>HTML fijo del ejemplo</strong>";
});
```

## 03 · Presentación

1. `classList.toggle` alterna una clase y devuelve su estado final. También existen `add`, `remove`, `contains` y `replace`.
2. `style.fontSize` escribe un estilo en línea. La cadena vacía lo elimina. Para leer el valor efectivo usa `getComputedStyle(caja).fontSize`.
3. `hidden` controla la visibilidad. Actualizar el texto del botón y `aria-expanded` mantiene el estado comprensible al interactuar.

```js
const caja = porId("estilo-caja");
porId("estilo-clase").addEventListener("click", (evento) => {
  const activo = caja.classList.toggle("destacado");
  evento.currentTarget.setAttribute("aria-pressed", String(activo));
});
porId("estilo-tamano").addEventListener("click", () => {
  caja.style.fontSize = caja.style.fontSize ? "" : "1.35rem";
});
porId("estilo-ocultar").addEventListener("click", (evento) => {
  caja.hidden = !caja.hidden;
  const boton = evento.currentTarget;
  boton.textContent = caja.hidden ? "Mostrar" : "Ocultar";
  boton.setAttribute("aria-expanded", String(!caja.hidden));
});
```

## 04 · Atributos

1. `getAttribute("href")` devuelve lo escrito en el atributo. La propiedad `enlace.href` devuelve la URL resuelta.
2. `setAttribute` escribe, `hasAttribute` verifica y `removeAttribute` elimina. `dataset.tipo` corresponde a `data-tipo`. Para `data-id-curso`, usa `dataset.idCurso`.
3. En inputs, `value` y `checked` indican el estado actual. La presencia de un atributo booleano como `disabled` lo activa aunque escribas `disabled="false"`. Usa `boton.disabled = false` para habilitarlo.

```js
const enlace = porId("atributo-enlace");

function informarAtributos() {
  porId("atributo-salida").textContent =
    `href del HTML: ${enlace.getAttribute("href")}\nhref resuelto: ${enlace.href}\nTipo: ${enlace.dataset.tipo}\nTiene title: ${enlace.hasAttribute("title")}`;
}

porId("atributo-cambiar").addEventListener("click", () => {
  const irAEventos = enlace.getAttribute("href") === "#fundamentos";
  enlace.setAttribute("href", irAEventos ? "#eventos" : "#fundamentos");
  enlace.textContent = irAEventos ? "Ir a Eventos y formularios" : "Ir a Selección y cambios";
  enlace.dataset.tipo = irAEventos ? "eventos" : "selección";
  informarAtributos();
});
porId("atributo-titulo").addEventListener("click", () => {
  if (enlace.hasAttribute("title")) {
    enlace.removeAttribute("title");
  } else {
    enlace.setAttribute("title", "Salta a un bloque de ejercicios");
  }
  informarAtributos();
});
```

## 05 · Navegación entre elementos

1. `parentElement` sube al padre directo y `children` lee los hijos que sean elementos.
2. `firstElementChild` y `lastElementChild` eligen extremos. `previousElementSibling` y `nextElementSibling` buscan hermanos al mismo nivel. Las variantes `childNodes` y `firstChild` pueden incluir texto de saltos de línea.
3. `closest("ul")` comprueba el elemento actual y luego sube hasta encontrar una coincidencia. `matches(selector)` comprueba únicamente el elemento actual.

```js
porId("familia-leer").addEventListener("click", () => {
  const centro = porId("familia-centro");
  const padre = centro.parentElement;
  porId("familia-salida").textContent = [
    `Padre: ${padre.tagName}. Hijos: ${padre.children.length}.`,
    `Extremos: ${padre.firstElementChild.textContent} y ${padre.lastElementChild.textContent}.`,
    `Vecinos: ${centro.previousElementSibling.textContent} y ${centro.nextElementSibling.textContent}.`,
    `Lista más cercana: ${centro.closest("ul").id}.`
  ].join("\n");
});
```

## 06 · Eventos básicos

1. `addEventListener("click", sumarClic)` registra una función. Escribe su nombre sin paréntesis para ejecutarla al ocurrir el evento.
2. `removeEventListener` necesita el mismo tipo, la misma referencia de función y el mismo modo de captura. `once: true` la ejecuta una sola vez.
3. `keydown` se dispara al pulsar una tecla. `evento.key` permite distinguir `Escape`, `Enter` y las flechas. Para reaccionar al texto escrito o pegado, escucha `input`.

```js
const sumar = porId("eventos-sumar");
const eventosSalida = porId("eventos-salida");
let clics = 0;

function sumarClic() {
  clics += 1;
  eventosSalida.textContent = `Contador: ${clics}`;
}

sumar.addEventListener("click", sumarClic);
porId("eventos-quitar").addEventListener("click", (evento) => {
  sumar.removeEventListener("click", sumarClic);
  sumar.disabled = true;
  evento.currentTarget.disabled = true;
  eventosSalida.textContent = "Evento eliminado.";
});
porId("eventos-una").addEventListener("click", (evento) => {
  evento.currentTarget.disabled = true;
  eventosSalida.textContent = "Este controlador se ejecuta una vez.";
}, { once: true });
porId("eventos-tecla").addEventListener("keydown", (evento) => {
  if (evento.key === "Escape") evento.currentTarget.value = "";
  eventosSalida.textContent = `Tecla: ${evento.key}`;
});
```

## 07 · Propagación

1. El mismo clic recorre el padre en captura, llega al botón y vuelve al padre por burbujeo. El tercer argumento `true` habilita captura.
2. `target` se refiere al origen del evento. Si pulsas el texto interno, puede ser el `span`. `currentTarget` es el elemento que tiene registrado el controlador.
3. `stopPropagation()` detiene el recorrido posterior. La captura del padre ya ocurrió. `preventDefault()` cancela la acción predeterminada, como navegar o enviar el formulario.

```js
const padreEvento = porId("prop-padre");
const registro = porId("prop-registro");

function registrarFase(fase, evento) {
  const linea = document.createElement("li");
  linea.textContent =
    `${fase}. target: ${evento.target.tagName}. currentTarget: ${evento.currentTarget.tagName}.`;
  registro.append(linea);
}

padreEvento.addEventListener("click", (evento) => registrarFase("Captura", evento), true);
porId("prop-hijo").addEventListener("click", (evento) => {
  registrarFase("Botón", evento);
  if (porId("prop-detener").checked) evento.stopPropagation();
});
padreEvento.addEventListener("click", (evento) => registrarFase("Burbujeo", evento));
porId("prop-limpiar").addEventListener("click", () => registro.replaceChildren());
```

## 08 · Formularios

1. `input` responde al editar el nombre. `change` responde al elegir el turno o cambiar la casilla. `trim()` quita los espacios de los extremos.
2. `setCustomValidity("mensaje")` marca un campo como inválido. `setCustomValidity("")` quita ese error personalizado. Si sigue vacío y tiene `required`, el navegador continúa exigiendo un valor.
3. `submit` se escucha en el formulario. Después de pasar las reglas nativas, `preventDefault()` evita la navegación. `new FormData(formulario)` recoge campos por su `name`. Los controles deshabilitados y las casillas desmarcadas se omiten.
4. `reset` restaura los valores iniciales del HTML. Limpiamos por separado el mensaje personalizado y el resultado. Puedes usar `checkValidity()` para consultar si cumple y `reportValidity()` para mostrar el aviso.

```js
const formulario = porId("datos-form");
const nombre = porId("datos-nombre");
const turno = porId("datos-turno");
const datosSalida = porId("datos-salida");

nombre.addEventListener("input", () => {
  const soloEspacios = nombre.value !== "" && nombre.value.trim() === "";
  nombre.setCustomValidity(soloEspacios ? "Escribe un nombre." : "");
  datosSalida.textContent = "";
});
turno.addEventListener("change", () => {
  datosSalida.textContent = turno.value ? `Turno seleccionado: ${turno.value}.` : "";
});
porId("datos-acepto").addEventListener("change", () => {
  datosSalida.textContent = "";
});
formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const datos = new FormData(formulario);
  datosSalida.textContent = `Registro de práctica: ${datos.get("nombre").trim()} — ${datos.get("turno")}.`;
});
formulario.addEventListener("reset", () => {
  nombre.setCustomValidity("");
  datosSalida.textContent = "";
});
```

## 09 · Tareas

1. `crearTarea()` arma el `li`, el texto y tres botones. `createElement` crea los nodos y `append` los inserta. El atributo `data-accion` permite identificar cada botón.
2. El evento `submit` valida texto en blanco y crea la tarea. `focus()` devuelve el cursor al input y `actualizarTotal()` cuenta las filas y las completadas.
3. Un solo controlador se registra en la lista. El clic burbujea desde cualquier botón, incluso si se creó después. `closest("button[data-accion]")` identifica el botón y `contains` comprueba que pertenezca a la lista.
4. El `switch` cambia la clase, edita el texto o elimina la fila. `prompt` devuelve `null` al cancelar, por eso usamos `texto?.trim()`. `remove()` desconecta la fila del DOM.

```js
const tareas = porId("tareas-lista");
const tareaEntrada = porId("tareas-texto");
const tareaFormulario = porId("tareas-form");

function actualizarTotal() {
  const completadas = tareas.querySelectorAll(".hecha").length;
  porId("tareas-total").textContent = `${tareas.children.length} tareas, ${completadas} completadas.`;
}

function crearTarea(texto) {
  const fila = document.createElement("li");
  const etiqueta = document.createElement("span");
  etiqueta.textContent = texto;
  fila.append(etiqueta);
  for (const [accion, titulo] of [
    ["completar", "Completar"], ["editar", "Editar"], ["eliminar", "Eliminar"]
  ]) {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.dataset.accion = accion;
    boton.textContent = titulo;
    if (accion === "completar") boton.setAttribute("aria-pressed", "false");
    fila.append(" ", boton);
  }
  return fila;
}

tareaEntrada.addEventListener("input", () => tareaEntrada.setCustomValidity(""));
tareaFormulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const texto = tareaEntrada.value.trim();
  if (!texto) {
    tareaEntrada.setCustomValidity("Escribe el título de la tarea.");
    tareaEntrada.reportValidity();
    return;
  }
  tareas.append(crearTarea(texto));
  tareaFormulario.reset();
  tareaEntrada.focus();
  actualizarTotal();
});

tareas.addEventListener("click", (evento) => {
  const boton = evento.target.closest("button[data-accion]");
  if (!boton || !tareas.contains(boton)) return;
  const fila = boton.closest("li");
  const etiqueta = fila.querySelector("span");

  switch (boton.dataset.accion) {
    case "completar": {
      const hecha = etiqueta.classList.toggle("hecha");
      boton.setAttribute("aria-pressed", String(hecha));
      break;
    }
    case "editar": {
      const texto = window.prompt("Edita la tarea", etiqueta.textContent);
      if (texto?.trim()) etiqueta.textContent = texto.trim().slice(0, 60);
      break;
    }
    case "eliminar":
      fila.remove();
      tareaEntrada.focus();
      break;
  }
  actualizarTotal();
});
actualizarTotal();
```

## 10 · Mover y clonar

1. `append(primero)` mueve el nodo existente al final. `cloneNode(true)` crea una copia con sus descendientes. `after` coloca la copia al lado del original.
2. La copia mantiene atributos. Si el original tiene ID, cambia o quita ese ID para evitar duplicados. Los controladores registrados con `addEventListener` se mantienen al mover el original. El clon requiere sus propios controladores o delegación.
3. `lastElementChild?.remove()` elimina el último elemento cuando existe. También puedes usar `prepend`, `before` y `replaceWith` para cambiar su posición.

```js
const movLista = porId("mov-lista");
porId("mov-mover").addEventListener("click", () => {
  const primero = movLista.firstElementChild;
  if (primero) movLista.append(primero);
});
porId("mov-clonar").addEventListener("click", () => {
  const primero = movLista.firstElementChild;
  if (primero) primero.after(primero.cloneNode(true));
});
porId("mov-quitar").addEventListener("click", () => movLista.lastElementChild?.remove());
```

## 11 · Tabla

1. Los datos viven en un arreglo. `filter` crea un arreglo nuevo. `sort` ordena ese resultado por nombre o nota sin alterar el arreglo original.
2. `template.content.cloneNode(true)` copia la fila definida en el HTML. Desestructuramos sus celdas y las rellenamos con `textContent`. El `DocumentFragment` junta las filas antes de insertarlas.
3. `replaceChildren(fragmento)` borra las filas antiguas y coloca las nuevas. Se vuelve a dibujar al escribir en el buscador o elegir otro orden.

**Prueba de examen.** Agrega un filtro que muestre solo las notas mayores o iguales a 80.

```js
const estudiantes = [
  { nombre: "Lucía", nota: 82 },
  { nombre: "Ana", nota: 91 },
  { nombre: "Diego", nota: 76 },
  { nombre: "Mateo", nota: 95 }
];
const buscar = porId("tabla-buscar");
const orden = porId("tabla-orden");

function renderizarTabla() {
  const consulta = buscar.value.trim().toLocaleLowerCase("es");
  const visibles = estudiantes.filter(({ nombre }) =>
    nombre.toLocaleLowerCase("es").includes(consulta)
  );
  visibles.sort(orden.value === "nota"
    ? (a, b) => b.nota - a.nota
    : (a, b) => a.nombre.localeCompare(b.nombre, "es"));

  const fragmento = document.createDocumentFragment();
  for (const estudiante of visibles) {
    const fila = porId("tabla-fila").content.cloneNode(true);
    const [nombreCelda, notaCelda] = fila.querySelectorAll("td");
    nombreCelda.textContent = estudiante.nombre;
    notaCelda.textContent = String(estudiante.nota);
    fragmento.append(fila);
  }
  porId("tabla-cuerpo").replaceChildren(fragmento);
  porId("tabla-total").textContent = `${visibles.length} resultados.`;
}

buscar.addEventListener("input", renderizarTabla);
orden.addEventListener("change", renderizarTabla);
renderizarTabla();
```

## 12 · Almacenamiento

1. `localStorage` guarda cadenas asociadas a una clave. `JSON.stringify` convierte el objeto en texto y `JSON.parse` lo reconstruye. `getItem` devuelve `null` si la clave no existe.
2. `removeItem` elimina solo la preferencia de este ejemplo. `try/catch` cubre datos inválidos o almacenamiento bloqueado.
3. `sessionStorage` sirve para una sesión de pestaña. El comportamiento de `localStorage` con archivos abiertos como `file://` depende del navegador. Para probar una recarga con una URL local estable puedes ejecutar `python -m http.server 8000` en la carpeta y abrir `http://localhost:8000/repaso-dom.html`.

```js
const clavePreferencia = "repaso-dom:preferencia";
const preferencia = porId("guardar-nombre");
const guardarSalida = porId("guardar-salida");

try {
  const anterior = JSON.parse(localStorage.getItem(clavePreferencia));
  if (typeof anterior?.nombre === "string") {
    preferencia.value = anterior.nombre;
    guardarSalida.textContent = "Preferencia recuperada.";
  }
} catch {
  guardarSalida.textContent = "No se pudo recuperar la preferencia.";
}

porId("guardar-boton").addEventListener("click", () => {
  const nombreGuardado = preferencia.value.trim();
  if (!nombreGuardado) {
    guardarSalida.textContent = "Escribe un nombre antes de guardar.";
    return;
  }
  try {
    localStorage.setItem(clavePreferencia, JSON.stringify({ nombre: nombreGuardado }));
    guardarSalida.textContent = "Preferencia guardada. Prueba recargar.";
  } catch {
    guardarSalida.textContent = "El navegador bloqueó el almacenamiento.";
  }
});
porId("guardar-borrar").addEventListener("click", () => {
  try {
    localStorage.removeItem(clavePreferencia);
    preferencia.value = "";
    guardarSalida.textContent = "Preferencia borrada.";
  } catch {
    guardarSalida.textContent = "No se pudo borrar la preferencia.";
  }
});
```

## 13 · Modal

1. `showModal()` abre el `dialog` nativo en modo modal. El navegador gestiona el foco dentro del diálogo y permite cerrarlo con Escape.
2. `close()` cierra también desde el botón. El evento `close` actualiza el mensaje y devuelve el foco al botón que abrió el diálogo.

```js
const modal = porId("modal");
const abrirModal = porId("modal-abrir");
abrirModal.addEventListener("click", () => modal.showModal());
porId("modal-cerrar").addEventListener("click", () => modal.close());
modal.addEventListener("close", () => {
  porId("modal-salida").textContent = "Diálogo cerrado.";
  abrirModal.focus();
});
```

## 14 · Slider

1. Las diapositivas están en un arreglo. `posicion` guarda el índice actual. La suma y el resto `%` permiten avanzar de la última a la primera y retroceder de la primera a la última.
2. `moverSlider(0)` dibuja el estado inicial. Los botones pasan `-1` o `1`. Cada movimiento actualiza el DOM a partir del índice.
3. `setInterval` repite la función cada 2 000 ms y devuelve el identificador. `clearInterval` detiene ese intervalo. Para ejecutar una sola vez tras una espera, usa `setTimeout`.

```js
const diapositivas = ["01 · HTML", "02 · CSS", "03 · JavaScript"];
let posicion = 0;
let intervalo = null;

function moverSlider(paso) {
  posicion = (posicion + paso + diapositivas.length) % diapositivas.length;
  porId("slider-salida").textContent = diapositivas[posicion];
}

porId("slider-ant").addEventListener("click", () => moverSlider(-1));
porId("slider-sig").addEventListener("click", () => moverSlider(1));
porId("slider-auto").addEventListener("click", (evento) => {
  const boton = evento.currentTarget;
  if (intervalo === null) {
    intervalo = setInterval(() => moverSlider(1), 2000);
  } else {
    clearInterval(intervalo);
    intervalo = null;
  }
  boton.textContent = intervalo === null ? "Iniciar automático" : "Pausar";
  boton.setAttribute("aria-pressed", String(intervalo !== null));
});
moverSlider(0);
```

## 15 · Vista previa

1. `files[0]` devuelve el primer archivo seleccionado. `accept="image/*"` orienta el selector. El ejemplo revisa el tipo informado y escucha si el navegador logra cargarlo.
2. `URL.createObjectURL` genera una URL temporal y `revokeObjectURL` libera la anterior. El archivo se muestra localmente.
3. El evento `load` muestra la imagen cuando está disponible. `error` informa si el archivo no se puede mostrar.

```js
const imagen = porId("galeria-foto");
const imagenSalida = porId("galeria-salida");
let urlImagen = null;

porId("galeria-archivo").addEventListener("change", (evento) => {
  if (urlImagen) URL.revokeObjectURL(urlImagen);
  urlImagen = null;
  imagen.hidden = true;
  imagen.removeAttribute("src");
  const archivo = evento.currentTarget.files[0];

  if (!archivo) {
    imagenSalida.textContent = "";
    return;
  }
  if (!archivo.type.startsWith("image/")) {
    imagenSalida.textContent = "Selecciona un archivo de imagen.";
    return;
  }
  urlImagen = URL.createObjectURL(archivo);
  imagen.src = urlImagen;
  imagenSalida.textContent = "Cargando vista previa…";
});
imagen.addEventListener("load", () => {
  imagen.hidden = false;
  imagenSalida.textContent = "Imagen cargada.";
});
imagen.addEventListener("error", () => {
  imagen.hidden = true;
  imagenSalida.textContent = "El archivo no se pudo mostrar como imagen.";
});
```

## 16 · Fetch

1. El controlador es `async` porque usa `await`. Primero comunica «Cargando», deshabilita el botón y limpia la lista.
2. `fetch` resuelve una respuesta. Debes revisar `respuesta.ok` porque estados HTTP como 404 también pueden devolver una respuesta. `respuesta.json()` transforma el cuerpo en datos.
3. Cada materia se convierte en un `li`. `catch` muestra el fallo y `finally` rehabilita el botón en cualquier resultado. La URL `data:` permite practicar sin red. En un proyecto, reemplázala por la URL o ruta del recurso.

```js
const cargaBoton = porId("carga-boton");
const cargaEstado = porId("carga-estado");
const cargaLista = porId("carga-lista");

cargaBoton.addEventListener("click", async () => {
  cargaBoton.disabled = true;
  cargaEstado.textContent = "Cargando…";
  cargaLista.replaceChildren();

  const json = porId("carga-fallo").checked
    ? "JSON inválido"
    : JSON.stringify(["HTML", "CSS", "JavaScript"]);

  try {
    const respuesta = await fetch("data:application/json," + encodeURIComponent(json));
    if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`);
    const materias = await respuesta.json();
    for (const materia of materias) {
      const elemento = document.createElement("li");
      elemento.textContent = materia;
      cargaLista.append(elemento);
    }
    cargaEstado.textContent = `${materias.length} materias cargadas.`;
  } catch {
    cargaEstado.textContent = "No se pudieron cargar las materias.";
  } finally {
    cargaBoton.disabled = false;
  }
});
```

## 17 · Arrastrar y soltar

1. `dragstart` guarda el ID del elemento en `dataTransfer`.
2. `dragover` llama a `preventDefault()` para permitir la suelta. `drop` lee el ID y mueve el elemento si corresponde y está fuera de la zona.
3. `moverFicha` reutiliza el mismo botón al moverlo. El evento `click` permite hacer la misma operación con el teclado o en una pantalla táctil.

```js
const ficha = porId("arrastre-ficha");
const zona = porId("arrastre-zona");

function moverFicha() {
  if (zona.contains(ficha)) {
    zona.after(ficha);
    porId("arrastre-salida").textContent = "Elemento fuera de la zona.";
  } else {
    zona.append(ficha);
    porId("arrastre-salida").textContent = "Elemento dentro de la zona.";
  }
  ficha.focus();
}

ficha.addEventListener("dragstart", (evento) => {
  evento.dataTransfer.setData("text/plain", ficha.id);
});
zona.addEventListener("dragover", (evento) => evento.preventDefault());
zona.addEventListener("drop", (evento) => {
  evento.preventDefault();
  if (evento.dataTransfer.getData("text/plain") === ficha.id && !zona.contains(ficha)) {
    moverFicha();
  }
});
ficha.addEventListener("click", moverFicha);
```

## Repaso para el examen

| Si el enunciado pide… | Empieza por… |
| --- | --- |
| Mostrar lo que se está escribiendo | `input`, `evento.currentTarget.value` y `textContent` |
| Cambiar el aspecto sin reconstruir la página | `classList`, `style` o `hidden` |
| Agregar y atender botones de filas nuevas | `createElement`, `append`, un evento en el padre y `closest` |
| Impedir que el formulario recargue | Escuchar `submit` y llamar a `preventDefault()` |
| Leer valores de varios campos | `FormData` y el atributo `name` |
| Mantener datos al recargar | `localStorage` y convertir objetos con JSON |
| Cargar datos y mostrar errores | `async/await`, `fetch`, `response.ok`, `catch` y actualizar el DOM |

**Simulacro.** Haz un registro de estudiantes con nombre y nota. Exige los dos datos y una nota de 0 a 100, muestra una fila por estudiante, permite borrar cada fila, filtra por nombre y guarda el arreglo en `localStorage`. Los ejercicios 08, 09, 11 y 12 aportan las piezas.

## Crear proyectos con npm

**Antes de empezar**, instala Node.js en una versión LTS compatible con el generador que uses. Comprueba las versiones en la terminal:

```bash
node -v
npm -v
```

Abre la terminal en la carpeta donde quieres crear el proyecto y elige uno de los bloques siguientes. La terminal te mostrará la URL local. Pulsa `Ctrl+C` para detener el servidor.

| Comando o archivo | Para qué sirve |
| --- | --- |
| `npm create …` o `npm init …` | Ejecuta un generador que prepara los archivos del proyecto. |
| `npx …` | Ejecuta el comando de un paquete. Puede pedir permiso para descargarlo. |
| `npm install` | Instala dependencias a partir de `package.json`. Si el generador ya las instaló, puedes continuar con el comando de desarrollo. |
| `npm run` | Lista los scripts definidos por el proyecto. |
| `npm run dev` o `npm start` | Ejecuta el script de desarrollo según el proyecto. |
| `npm run build` | Genera la compilación cuando el proyecto incluye el script `build`. |
| `package.json` y `package-lock.json` | Declaran scripts y dependencias, y registran las versiones resueltas. |

Los requisitos de Node cambian según el generador y la versión. Consulta [Vite](https://vite.dev/guide/), [Vue](https://vuejs.org/guide/quick-start.html), [Angular](https://angular.dev/installation) y [SvelteKit](https://svelte.dev/docs/kit/creating-a-project).

### React con Vite

```bash
npm create vite@latest repaso-react -- --template react
cd repaso-react
npm install
npm run dev
```

React es una biblioteca de UI. Vite prepara el proyecto de práctica y el servidor de desarrollo. En la plantilla JavaScript, `src/main.jsx` monta la app y puedes empezar por `src/App.jsx`.

- Un componente es una función que devuelve JSX. Usa `{expresion}` para mostrar datos y `className` para clases.
- Las **props** son datos recibidos del componente padre. `useState` guarda un valor que afecta a la interfaz y devuelve su función de actualización.
- `onClick={funcion}` conecta el evento. Para recorrer usa `map` y una `key` estable por elemento. Para condiciones puedes usar `&&` o un ternario.
- En un input controlado, combina `value` con `onChange`. Para referencias al DOM existe `useRef`.

Ejemplo para `src/App.jsx`:

```jsx
import { useState } from "react";

export default function App() {
  const [contador, setContador] = useState(0);

  return (
    <button onClick={() => setContador(actual => actual + 1)}>
      Clics: {contador}
    </button>
  );
}
```

Documentación oficial de [creación con Vite](https://es.react.dev/learn/build-a-react-app-from-scratch) y [useState](https://react.dev/reference/react/useState).

### Vue 3

```bash
npm create vue@latest
# Escribe repaso-vue como nombre. Puedes dejar sin activar las opciones adicionales.
cd repaso-vue
npm install
npm run dev
```

Empieza en `src/App.vue`. Un componente `.vue` puede reunir lógica en `<script setup>`, plantilla en `<template>` y estilos en `<style>`.

- `ref()` guarda un valor reactivo. En el script se usa `.value`. La plantilla suele desenvolverlo automáticamente.
- Usa `{{ expresion }}` para texto, `@click` para eventos y `:disabled` o `:class` para enlazar valores.
- `v-model` vincula el campo con el estado, `v-if` controla si el elemento se muestra y `v-for` repite elementos con `:key`.
- Las props llegan de un padre y `emit` permite informar eventos al padre. `computed` deriva valores de otras variables reactivas.

Ejemplo para `src/App.vue`:

```vue
<script setup>
import { ref } from "vue";

const contador = ref(0);
function sumar() {
  contador.value++;
}
</script>

<template>
  <button @click="sumar">Clics: {{ contador }}</button>
</template>
```

Documentación oficial de [creación del proyecto](https://vuejs.org/guide/quick-start.html) y [propiedades computadas](https://vuejs.org/guide/essentials/computed.html).

### Angular

```bash
npm init @angular@latest repaso-angular
cd repaso-angular
npm start
```

Angular CLI instala las dependencias durante la creación. Angular usa TypeScript y organiza la interfaz en componentes. Abre el componente raíz en `src/app/`. Si quieres copiar el ejemplo, conserva la ruta y el nombre de clase que importa `src/main.ts`, o actualiza ese import.

- `@Component` declara el selector y la plantilla. Una plantilla también puede vivir en un archivo HTML asociado.
- `{{ expresion }}` muestra valores. `[disabled]` enlaza una propiedad. `(click)` escucha un evento.
- `signal()` guarda estado reactivo. Se lee llamándola como función y se cambia con `.set()` o `.update()`.
- `@if` controla condiciones y `@for` recorre colecciones. Usa `track` con un identificador estable. Los servicios agrupan lógica compartida por varios componentes.

Ejemplo de componente raíz con el nombre `App`:

```ts
import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  template: '<button (click)="sumar()">Clics: {{ contador() }}</button>',
})
export class App {
  readonly contador = signal(0);

  sumar() {
    this.contador.update(actual => actual + 1);
  }
}
```

Documentación oficial de [instalación y comandos](https://angular.dev/installation) y [plantillas](https://angular.dev/essentials/templates).

### Svelte 5 con SvelteKit

```bash
npx sv create repaso-svelte
# Elige una plantilla mínima y npm para instalar las dependencias.
cd repaso-svelte
npm run dev
```

Si omitiste la instalación al crear el proyecto, ejecuta `npm install` antes de iniciar. Svelte compila los componentes y SvelteKit añade la estructura de aplicación y las rutas. En este proyecto, `src/routes/+page.svelte` representa la página inicial.

- En un componente `.svelte`, `$state` crea estado reactivo y `$derived` deriva un valor.
- Usa `{expresion}` para mostrar datos, `onclick` para eventos y `bind:value` para enlazar un campo.
- `{#if}` muestra contenido según una condición. `{#each}` recorre listas. `$props()` recibe datos del padre.

Ejemplo para `src/routes/+page.svelte`:

```svelte
<script>
  let contador = $state(0);
</script>

<button onclick={() => contador++}>Clics: {contador}</button>
```

Documentación oficial de [creación con SvelteKit](https://svelte.dev/docs/kit/creating-a-project), [estado](https://svelte.dev/docs/svelte/$state) y [valores derivados](https://svelte.dev/docs/svelte/$derived).

### El mismo contador en cuatro tecnologías

| Tecnología | Guardar estado | Mostrarlo | Cambiarlo al pulsar |
| --- | --- | --- | --- |
| React | `useState(0)` | `{contador}` | `onClick` y `setContador` |
| Vue | `ref(0)` | `{{ contador }}` | `@click` y `contador.value++` en el script |
| Angular | `signal(0)` | `{{ contador() }}` | `(click)` y `contador.update(...)` |
| Svelte | `$state(0)` | `{contador}` | `onclick` y `contador++` |

En el laboratorio usas `textContent` o `append` para cambiar el DOM. En los cuatro contadores declarativos cambias el estado y la plantilla vuelve a reflejar ese valor.

"use strict";

function porId(id) {
  return document.getElementById(id);
}

// 01 · Selección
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

// 02 · Contenido
porId("texto-literal").addEventListener("click", () => {
  porId("texto-salida").textContent = porId("texto-entrada").value;
});
porId("texto-html").addEventListener("click", () => {
  porId("texto-salida").innerHTML = "<strong>HTML fijo del ejemplo</strong>";
});

// 03 · Presentación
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

// 04 · Atributos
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

// 05 · Navegación entre elementos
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

// 06 · Eventos básicos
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

// 07 · Propagación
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

// 08 · Formularios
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

// 09 · Tareas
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

// 10 · Mover y clonar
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

// 11 · Tabla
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

// 12 · Almacenamiento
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

// 13 · Modal
const modal = porId("modal");
const abrirModal = porId("modal-abrir");
abrirModal.addEventListener("click", () => modal.showModal());
porId("modal-cerrar").addEventListener("click", () => modal.close());
modal.addEventListener("close", () => {
  porId("modal-salida").textContent = "Diálogo cerrado.";
  abrirModal.focus();
});

// 14 · Slider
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

// 15 · Vista previa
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

// 16 · Fetch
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

// 17 · Arrastrar y soltar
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

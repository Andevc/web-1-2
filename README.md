# WebDom

Cuaderno de prácticas de **HTML, CSS y JavaScript** con ejemplos interactivos y guías para estudiar el código paso a paso.

La [portada del proyecto](index.html) reúne todos los ejemplos. Para ejecutarlos, abre esa página en tu navegador local o entra a la portada publicada en GitHub Pages. Los enlaces a archivos HTML dentro del repositorio de GitHub permiten consultar su código.

## Diseño de la interfaz

Las 15 páginas comparten una estética retro con fondo crema, acentos terracota, verde oliva y carbón. La paleta, la tipografía, la navegación y los controles están definidos en [assets/theme.css](assets/theme.css). La práctica de JavaScript añade sus ajustes de distribución en [03_Practica-JS/style.css](03_Practica-JS/style.css).

Las fuentes Anton y DM Sans se incluyen localmente en `assets/fonts/`, junto con sus licencias, para que el diseño también funcione sin conexión. La ilustración de la portada y el favicon están en `assets/`. Conserva esta carpeta al copiar o publicar el proyecto.

## Guías de estudio

Estas son las cuatro guías del proyecto. Puedes leerlas directamente en GitHub:

| Tema | Guía | Ejemplos |
|---|---|---|
| Sliders | [Leer la guía de sliders](guia-sliders.md) | [5 sliders para probar](repaso-sliders.html) |
| Validaciones | [Leer la guía de validaciones](guia-validaciones.md) | [23 casos de validación](repaso-validaciones.html) |
| Práctica de JavaScript | [Leer la guía de la práctica JS](guia-practica-js.md) | [18 ejercicios](03_Practica-JS/index.html) |
| JavaScript y DOM | [Leer la guía del DOM](dom/guia-dom.md) | [17 ejercicios del DOM](dom/repaso-dom.html) |

### 1. Sliders

La [guía de sliders](guia-sliders.md) explica cómo desplazar las diapositivas y conectar los controles con JavaScript.

- Índices, eventos de clic y `translateX`.
- Avance automático con `setTimeout` y `setInterval`.
- Pausa, reanudación y movimiento infinito.
- Animación sin JavaScript con `@keyframes`, `:checked` y `:target`.

### 2. Validaciones

La [guía de validaciones](guia-validaciones.md) explica qué comprueba el navegador y cómo añadir reglas y mensajes propios con JavaScript.

- Atributos como `required`, `pattern`, `min`, `max` y `step`.
- Expresiones regulares, correo y requisitos de contraseña.
- `setCustomValidity`, campos condicionales y comparación de valores.
- Fechas, archivos y cancelación del envío con `preventDefault`.

También puedes consultar el [formulario con varias validaciones](validaciones.html) y el [primer formulario de inicio de sesión](formulario-basico.html).

### 3. Práctica de JavaScript

La [guía de 03_Practica-JS](guia-practica-js.md) explica los algoritmos y cómo se conectan con sus formularios HTML.

- Carga de `script.js`, llamadas con `onclick` y lectura de campos mediante `name`.
- Fibonacci, binarios, factoriales, primos y operaciones con dígitos.
- Cadenas, palíndromos, calculadora y conversión a números romanos.
- Matrices de Pascal y espiral, y presentación de resultados con `innerHTML`.

### 4. JavaScript y DOM

La [guía del DOM](dom/guia-dom.md) explica cómo JavaScript lee y modifica los elementos de una página y responde a sus eventos.

- Selección de elementos, texto, clases, atributos y navegación entre nodos.
- Eventos, propagación y formularios.
- Creación de tareas, clonación de nodos y tablas con búsqueda y ordenación.
- Preferencias, modales, sliders, imágenes, `fetch` y arrastrar y soltar.

## Cómo repasar

1. Abre la [portada](index.html) en el navegador y elige un tema.
2. Prueba un ejemplo con diferentes entradas o acciones.
3. Lee su guía y localiza el fragmento correspondiente en el código.
4. Sigue el recorrido: **evento → entrada → cálculo o cambio → resultado**.
5. Intenta reproducirlo y compara tu resultado con el ejemplo.

## Organización

```text
WebDom/
├── index.html
├── README.md
├── guia-sliders.md
├── guia-validaciones.md
├── guia-practica-js.md
├── repaso-sliders.html
├── repaso-validaciones.html
├── validaciones.html
├── formulario-basico.html
├── sliders/                # Los cinco sliders individuales
├── 03_Practica-JS/         # HTML, JavaScript, CSS y recursos de la práctica
└── dom/
    ├── repaso-dom.html
    ├── repaso-dom.js
    └── guia-dom.md
```

Para conservar el funcionamiento al publicar, mantén los nombres y la estructura de las carpetas: los ejemplos y las guías utilizan rutas relativas.

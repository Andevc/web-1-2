# Guía de 03_Practica-JS: del HTML al JavaScript

Abre [la práctica](03_Practica-JS/index.html) para probar los ejercicios. Esta guía explica los archivos existentes mediante fragmentos esenciales, sin repetir las páginas completas ni cambiar su funcionamiento.

## 1. Qué hace cada archivo

| Archivo | Responsabilidad |
|---|---|
| [index.html](03_Practica-JS/index.html) | Tarjetas, formularios, botones y espacios para los resultados |
| [script.js](03_Practica-JS/script.js) | Funciones que leen datos, calculan y muestran resultados |
| [style.css](03_Practica-JS/style.css) | Distribución, colores, campos y presentación de resultados |
| `img/` e `icons/` | Recursos gráficos del proyecto |

El recorrido habitual es: **clic en HTML → función JS → lectura del campo → cálculo → resultado en HTML**.

## 2. Cómo se carga y se llama al JavaScript

### A. Cargar el archivo externo

Al final de `index.html` aparece:

```html
<script src="script.js"></script>
```

`script` incorpora JavaScript a la página. `src` indica el archivo que debe cargar el navegador; no hace falta copiar sus funciones dentro del HTML.

La ruta se interpreta desde la ubicación del HTML: como `index.html` está dentro de `03_Practica-JS`, `script.js` apunta al archivo de esa misma carpeta. La ubicación de este Markdown en la raíz no cambia esa ruta.

La etiqueta está al final del documento, cuando los formularios ya han sido definidos. Al cargar el script se declaran las funciones; la mayoría de sus cálculos esperan a que pulses un botón.

Este es un script clásico, sin `type="module"`. Sus declaraciones de función de nivel superior, como `fibonacci`, quedan disponibles para las llamadas que hace el HTML.

### B. Llamar una función con onclick

La primera tarjeta contiene estas piezas, dejando fuera los saltos de línea y etiquetas decorativas:

```html
<form method="post" autocomplete="off" name="formE1">
  <input type="text" name="dato" class="entrada" value="">
  <input type="button" value="Enviar" onclick="fibonacci()">
  <p id="resE1" class="respuesta"></p>
</form>
```

`onclick="fibonacci()"` indica: cuando se pulse este botón, ejecutar la función `fibonacci`. Los paréntesis hacen la llamada. El nombre debe coincidir con el declarado en `script.js`, cuya cabecera es `function fibonacci(){`. Su cuerpo contiene las instrucciones del ejercicio.

El botón es `type="button"`: el clic no envía el formulario por sí mismo. `method="post"` no provoca una petición al pulsarlo; el resultado de estos ejercicios se calcula en la página.

### C. Leer el campo mediante name

```js
const n = document.formE1.dato.value;
```

| Parte | Qué representa |
|---|---|
| `document` | La página cargada |
| `formE1` | El formulario con `name="formE1"` |
| `dato` | El control con `name="dato"` dentro de ese formulario |
| `.value` | El texto escrito en el campo |

Todos los formularios pueden tener un campo llamado `dato` porque se accede a él desde su formulario correspondiente. `document.formE2.dato` busca en el segundo, no en el primero.

Las funciones no reciben argumentos desde los botones: buscan directamente los campos que necesitan. Por ejemplo, `serieExpo()` lee `dato` y `dato2` de `formE10`.

### D. Escribir en el elemento identificado con id

```js
document.getElementById('resE1').innerHTML = res;
```

`getElementById` busca el elemento de salida. `innerHTML` reemplaza su contenido por el resultado de la variable `res`.

**Diferencia para memorizar:** aquí `name` permite leer el formulario y sus campos; `id` permite localizar la salida; `class` aplica estilos.

`innerHTML` interpreta etiquetas HTML, algo que el proyecto utiliza para construir las tablas de las matrices. También se usa en resultados de texto: si una cadena contiene etiquetas, pueden interpretarse en lugar de mostrarse literalmente.

### E. Otra forma de responder a un clic

En la calculadora aparece:

```js
document.querySelector('#suma').addEventListener('click', () => {op = "+";});
```

`querySelector('#suma')` encuentra el elemento con `id="suma"`; el `#` forma parte del selector CSS. `addEventListener` registra una función que se ejecutará en un clic posterior. La función flecha cambia `op` a `"+"`.

En `onclick="calculadora()"` el HTML contiene la llamada. En `addEventListener`, JavaScript conecta el evento con la función. El proyecto combina ambas formas en la calculadora, con las particularidades explicadas en su sección.

## 3. Mapa de llamadas de los 18 ejercicios

Cada botón Enviar o Calcular llama a la función de su fila. En la calculadora, la llamada está en el botón `=`.

| Ejercicio | Función llamada | Formulario | Salida |
|---|---|---|---|
| 1. Fibonacci | `fibonacci()` | `formE1` | `resE1` |
| 2. Binarios | `binarios()` | `formE2` | `resE2` |
| 3. Factoriales y suma | `factorial()` | `formE3` | `resE3` |
| 4. Rotar pares | `rotNumPares()` | `formE4` | `resE4` |
| 5. Dígitos repetidos | `digRepetidos()` | `formE5` | `resE5` |
| 6. Capicúo | `numCapicuo()` | `formE6` | `resE6` |
| 7. Comprobar primo | `nesPrimo()` | `formE7` | `resE7` |
| 8. Serie de primos | `nPrimo()` | `formE8` | `resE8` |
| 9. Vector Fibonacci | `vFibonacci()` | `formE9` | `resE9` |
| 10. Serie exponencial | `serieExpo()` | `formE10` | `resE10` |
| 10.2. Potencias | `serieExpo2()` | `formE102` | `resE10.2` |
| 11. Palíndromo | `palindrome()` | `formE11` | `resE11` |
| 12. Invertir cadena | `invCad()` | `formE12` | `resE12` |
| 13. Calculadora | `calculadora()` | `formE13` | `resE13` |
| 14. Romanos | `convR()` | `formE14` | `resE14` |
| 15. Pascal | `matrizPascal()` | `formE15` | `resE15` |
| 16. Expresión | `evExp()` | `formE16` | `resE16` |
| 17. Espiral | `matrizEspiral()` | `formE17` | `resE17` |

`resE10.2` es el identificador literal de esa salida: `getElementById('resE10.2')` lo encuentra incluyendo el punto.

## 4. Operaciones que se repiten en el JS

### Texto y números

Los campos son `type="text"`, por lo que `.value` entrega cadenas. En varias funciones el código se apoya en conversiones automáticas: `%`, división, multiplicación y potencia convierten sus operandos a números. `+`, en cambio, puede concatenar texto.

En la calculadora se convierte explícitamente:

```js
let a = parseInt(document.formE13.dato.value);
let b = parseInt(document.formE13.dato2.value);
```

Así, `a + b` suma números. `parseInt` interpreta la parte entera: una entrada `"2.5"` se convierte en `2`. No comprueba por sí solo que todo el texto sea un entero válido.

### Bucles y acumuladores

`for` repite mientras se cumpla su condición; `while` también repite, pero suele utilizarse aquí cuando se desconoce cuántas iteraciones harán falta.

| Expresión | Uso en la práctica |
|---|---|
| `i++` | Aumentar un contador en uno |
| `s += f` | Sumar `f` al acumulador `s` |
| `res += texto` | Añadir texto al resultado |
| `f *= i` | Multiplicar el acumulador por `i` |
| `n % 10` | Obtener el último dígito de un entero positivo |
| `Math.trunc(n / 10)` | Quitar ese último dígito |
| `n ** x` | Elevar `n` a la potencia `x` |

Por ejemplo, con `n = 123`, `n % 10` obtiene `3` y `Math.trunc(n / 10)` obtiene `12`.

## 5. Ejercicio 1: Fibonacci

Después de leer `n`, el núcleo es:

```js
let a = -1, b = 1, res = "";
for(let i=1; i<=n; i++){
    let d = a + b;
    res += d + " , ";
    a = b; b = d;
}
```

`a` y `b` guardan los dos valores anteriores. `d` calcula el siguiente y se añade a la cadena de salida. Después se desplazan los valores: `a` recibe el antiguo `b` y `b` recibe `d`.

El inicio `-1, 1` hace que el primer resultado sea `0`. Con `n = 5`, se genera `0, 1, 1, 2, 3`. El bucle hace `n` iteraciones para un entero positivo.

## 6. Ejercicio 2: serie de binarios

```js
for( let i = 0; i<=n; i++){
    res += i.toString(2)+" , ";
}
```

`toString(2)` convierte el número `i` a una representación en base dos. Para `i = 5` devuelve `"101"`.

El bucle va de cero a `n` **incluidos**: con `n = 3` muestra `0, 1, 10, 11`. Son cuatro valores, no tres. La función enumera números en binario; no convierte el texto de entrada como si ya fuera una cadena binaria.

## 7. Ejercicio 3: factoriales y suma

```js
let f = 1, s = 0;
for(let i = 1; i <= n; i++){
    f *= i; s += f;
    res += " + "+f;
}
res += " = "+s;
```

`f` acumula el factorial: al pasar por `i = 1, 2, 3`, toma los valores `1`, `2` y `6`. `s` suma esos factoriales y llega a `9`.

Con `n = 3`, calcula `1! + 2! + 3! = 9`. La cadena empieza con un signo `+` porque se añade en todas las iteraciones, incluida la primera. Esa presentación corresponde al código actual.

## 8. Ejercicio 4: rotar los dígitos pares

`rotNumPares()` define dentro una función auxiliar, `rotP(n)`. Primero extrae los dígitos pares y construye otro número con ellos:

```js
d = n%10;
n = Math.trunc(n/10);
if(d % 2 == 0){ y = d*p+y; p = p*10 }
```

`d % 2 == 0` comprueba si el dígito es par. `p` guarda la posición decimal: `1`, `10`, `100`… Como se extraen desde la derecha, multiplicar por `p` permite conservar su orden original al reconstruirlos.

Después rota el último dígito par al principio:

```js
d = y % 10
y = Math.trunc( y / 10)
cd = Math.trunc(Math.log10(y))+1
x = d*(10**cd)+y
```

Para `y = 246`, separa el `6`, deja `24`, cuenta sus dos dígitos y calcula `6 * 100 + 24 = 624`.

La función principal recorre de nuevo el número original. Si un dígito es par, toma el siguiente dígito del número rotado; si es impar, lo mantiene. Así, `123456` se transforma en `163254`: las posiciones impares conservan `1, 3, 5` y las pares pasan de `2, 4, 6` a `6, 2, 4`.

**Detalle del código actual:** contar con `Math.log10(y)` presupone que el resto es positivo. Con un único dígito par, el resto puede ser cero y la rotación falla; por ejemplo, `12` termina en `10`.

## 9. Ejercicio 5: dígitos repetidos

El código declara un contador por dígito, de `c0` a `c9`. Este fragmento representa el inicio de la cadena de condiciones dentro del `while`:

```js
d = n%10;
n = Math.trunc(n / 10)
if( d == 0){c0++;}
else if(d == 1){c1++;}
```

Cada vuelta extrae un dígito y aumenta su contador. Después, fuera del bucle, se muestran solo los que aparecieron más de una vez:

```js
if( c0 > 1){ res += 0+" , ";}
if( c1 > 1){ res += 1+" , ";}
```

Las mismas comprobaciones continúan hasta `9`. Para `122333`, se muestran `2` y `3`, una sola vez cada uno. El resultado está ordenado por el orden de las condiciones, no por el orden de aparición.

## 10. Ejercicio 6: número capicúo

Se convierte la entrada con `parseInt`, se guarda en `x` y se construye su reverso en `y`:

```js
while( x != 0 ){
    d = x % 10;
    x = Math.trunc(x / 10);
    y = y*10+d;
}
```

`y * 10` abre espacio a la derecha y `+ d` añade el último dígito extraído. Para `121`, `y` pasa por `1`, `12` y `121`.

Al final, `if (y == n)` decide si coincide con el original. Se utiliza igualdad no estricta: permite comparar el número `y` con la cadena que contiene `n` mediante conversión de tipos.

## 11. Ejercicio 7: comprobar si es primo

```js
let k = 2, res = "";
while( p%k != 0 && k <= Math.trunc(p/2)){k = k+1;}
if( k > Math.trunc(p/2)){ res = "Es Primo"}
else{ res = "No es Primo"}
```

`k` es un posible divisor. El bucle sigue mientras no divida exactamente a `p` y no haya superado la mitad entera de `p`.

Si encuentra un divisor, se detiene antes de superar ese límite y responde No es Primo. Si supera el límite sin encontrarlo, responde Es Primo. Por ejemplo, con `9` encuentra el divisor `3`; con `7` supera el límite sin encontrar divisores.

**Detalle del código actual:** no descarta los valores menores que dos. Con `1`, devuelve Es Primo, aunque matemáticamente `1` no es primo.

## 12. Ejercicio 8: generar n primos

```js
while (t <= n) {
    if (p % k != 0 && k <= p / 2) { k = k + 1; }
    else {
        if (k > p / 2) {
            res += p+" , ";
            t = t + 1;
        }
        p = p + 1; k = 2;
    }
}
```

`p` empieza en `2` y representa el candidato; `k` empieza en `2` y busca divisores; `t` empieza en `1` y cuenta el próximo primo que se quiere obtener.

Si todavía puede probar otro divisor, aumenta `k`. Si termina la comprobación, añade el candidato solo cuando resultó primo. Después pasa al siguiente candidato y reinicia `k`.

Con `n = 4` muestra `2, 3, 5, 7`. Aquí `n` es la cantidad de primos solicitados, no el valor máximo del candidato.

## 13. Ejercicio 9: vector de Fibonacci

```js
let v = [0,1];
let res=v[0]+" , "+v[1];
for(let i = 2; i < n; i++){
    v[i] = v[i-1] + v[i-2];
    res += " , "+v[i];
}
```

`v` es un arreglo. Cada posición guarda un término y se calcula sumando las dos anteriores. El índice empieza en `2` porque las posiciones `0` y `1` ya están inicializadas.

A diferencia del ejercicio 1, aquí se guardan los términos en un vector, además de construir la cadena de resultado.

**Detalle del código actual:** imprime siempre los dos valores iniciales. Incluso si introduces `1`, muestra `0, 1`.

## 14. Ejercicio 10: serie exponencial

Lee `a` desde `dato` y `b` desde `dato2`. Define dos auxiliares dentro de `serieExpo`: `facto(n)` calcula el factorial y `expo(n,x)` calcula la potencia `n ** x`.

El núcleo del cálculo es:

```js
for(let i = 0 ; i <=lim; i++){
    s = s+(expo(b,i)/facto(i));
    res += " "+s+" + ";
}
```

`lim` se inicializa con `expo(a,b)`, es decir, `a ** b`. En cada vuelta se suma el término `b ** i / i!` al acumulador `s`.

Por ejemplo, con `a = 2` y `b = 2`, el límite es `4` y se recorren los índices de `0` a `4`: los términos son `1`, `2`, `2`, `8/6` y `16/24`.

**Qué muestra realmente:** añade a `res` el acumulado `s` después de cada suma. Imprime sumas parciales, no una lista de los términos individuales. El límite depende de `a ** b`, por lo que una entrada pequeña puede aumentar bastante la cantidad de iteraciones.

La función auxiliar `expo` puede declararse después de la línea que la llama: las declaraciones de función están disponibles dentro de su ámbito antes de llegar a su posición textual.

## 15. Ejercicio 10.2: potencias sucesivas

```js
for(let i = 1; i <= b; i++){
    res += a**i+" , "
}
```

`a` es la base y `b` el último exponente. Para `a = 2` y `b = 4`, muestra `2, 4, 8, 16`.

Aquí no hay factoriales ni suma acumulada. La operación `**` realiza la conversión numérica de la base leída como texto.

## 16. Ejercicio 11: palíndromo

```js
for(let i = 0; i < b.length ; i++){
    if(b[i] != " "){v = b[i]+v; y += b[i]}
}
```

`b.length` indica la longitud del texto y `b[i]` obtiene el carácter de la posición actual. Si no es un espacio literal, se añade al principio de `v` y al final de `y`.

Así, `v` queda invertido y `y` queda en orden original, ambos sin esos espacios. Después se comparan con `if(v == y)`.

`anita lava la tina` coincide con su inverso al quitar los espacios. El código no convierte a minúsculas ni elimina tildes o puntuación: `Ana` no coincide con `anA`.

## 17. Ejercicio 12: invertir una cadena

```js
let v="";
for(let i = 0; i < b.length ; i++){ v = b[i]+v; }
```

Cada carácter se coloca delante de lo que ya estaba guardado. Para `hola`, `v` pasa por `h`, `oh`, `loh` y `aloh`.

La diferencia con `v += b[i]` es la posición de la concatenación: añadir al final conservaría el orden original. Este ejercicio no quita espacios.

## 18. Ejercicio 13: calculadora y manejadores de eventos

### Leer los operandos y elegir la operación

`calculadora()` convierte A y B con `parseInt` y declara `op`, `r` y `res`. Después registra manejadores como estos:

```js
document.querySelector('#suma').addEventListener('click', () => {op = "+";});
document.querySelector('#resta').addEventListener('click', () => {op = "-";});
```

Cada botón guarda un símbolo en `op`. Los otros manejadores usan `*`, `/`, `!` y `^`. Las funciones registradas conservan acceso a las variables de esa ejecución de `calculadora`; esto se llama cierre o *closure*.

### Calcular cuando se pulsa igual

Dentro del manejador de `#calcular` se revisa `op`. Dos ramas representativas son:

```js
if( op == "+"){ r = a+b; res += ""+r+"";}
else if( op == "-"){ r = a-b; res += ""+r+"";}
```

Las siguientes ramas realizan producto, división, potencia con `Math.pow(a,b)` o factorial de A mediante un `for`. Finalmente se escribe `res` en `#resE13`.

`^` es aquí solo el texto que identifica la operación elegida. La potencia se calcula con `Math.pow`; el operador JavaScript `^` por sí solo no es una potencia.

### Particularidades del código existente

El HTML llama a `calculadora()` desde `onclick` del botón `=`, pero esa función es la que registra los manejadores de las operaciones. Antes de ejecutar por primera vez `calculadora`, los botones de operación todavía no tienen esos manejadores.

Además, cada llamada registra nuevas funciones escuchando los mismos clics. Las anteriores conservan los valores de A y B leídos en su momento, y cada manejador añade resultados a su propio `res` mediante `+=`.

Por ello, el código actual no sigue de forma limpia la secuencia habitual de escribir valores, elegir operación y pulsar igual: puede requerir interacción previa y acumular manejadores y resultados. Esto describe la implementación existente; no se ha corregido como parte de la guía.

## 19. Ejercicio 14: convertir a romano

`conv` es un objeto con símbolos y valores, ordenados de mayor a menor: `M:1000`, `CM:900`, `D:500`… hasta `I:1`.

```js
for(i in conv){
    while(n >= conv[i]){
        romano += i;
        n -= conv[i];
    }
}
```

`for...in` recorre las claves del objeto. Si el valor del símbolo cabe en el número pendiente, el `while` añade el símbolo y resta su valor. Puede usarlo varias veces antes de pasar al siguiente.

Para `14`, toma `X`, resta diez y quedan cuatro; luego toma `IV` y termina en `XIV`. Incluir combinaciones como `CM`, `IX` e `IV` permite representar las restas propias de la numeración romana.

## 20. Ejercicio 15: matriz de Pascal

### Crear la estructura y calcular las posiciones

```js
var v = new Array(n);
for (var i=1;i<=n;i++) {  v[i] = new Array(n);  }
```

`v` guarda arreglos que representan filas. El código trabaja con índices desde `1`, por lo que deja sin utilizar la posición cero y amplía el arreglo cuando escribe en la posición `n`.

Los bucles de llenado recorren las filas de `1` a `n` y las columnas de `1` a `i`. Cada posición recibe `pascal(i-1,j-1)`.

```js
function pascal(a,b){ return Math.round(fact(a)/(fact(b)*fact(a-b))) }
```

Esta función aplica el coeficiente binomial: factorial de `a`, dividido por factorial de `b` y factorial de `a-b`. La auxiliar `fact` obtiene cada factorial con un acumulador multiplicativo.

Para tres filas, el resultado es `1`; después `1, 1`; y después `1, 2, 1`.

### Convertir la matriz a HTML

Dentro de `formaMatriz` se construye una cadena con una tabla. Esta es la línea que crea cada celda:

```js
result += "<td width='30' align='center'>"+v[i][j]+"</td>";
```

Los bucles añaden `<tr>` por fila y `<td>` por valor. Después, `innerHTML = formaMatriz(v)` interpreta esa cadena y muestra la tabla.

Aunque se le pasa `v`, la función existente lee la variable `v` del ámbito exterior; no utiliza su parámetro llamado `pascal`.

## 21. Ejercicio 16: evaluar expresión

```js
const x = parseInt(document.formE16.dato.value);
const y = parseInt(document.formE16.dato2.value);
const z = parseInt(document.formE16.dato3.value);
let r = x+y+z;
```

Cada campo se convierte a entero y después se suman los tres. Con `2`, `3` y `4`, devuelve `9`.

El título dice Evaluar Expresión, pero la implementación concreta solo calcula `x + y + z`; no interpreta una expresión matemática escrita por el usuario.

## 22. Ejercicio 17: matriz en espiral

Se crea una matriz `v` de filas y se llama a la auxiliar `espiral(n)`. Sus variables principales son:

| Variable | Papel |
|---|---|
| `c` | Próximo número que se escribe, empezando en uno |
| `li` | Límite inferior de la capa, inicialmente uno |
| `ls` | Límite superior de la capa, inicialmente `n` |
| `i`, `j` | Fila y columna actuales |

Dentro del bucle de capas se recorren cuatro lados:

```js
i = li;
for(j = li; j<=ls;j++){v[i][j] = c; c = c + 1;}
j = ls;
for(i=li+1; i<=ls; i++){v[i][j] = c; c = c + 1;}
i = ls;
for(j = ls-1; j>=li; j--){v[i][j] = c; c = c + 1;}
j = li;
for(i = ls-1; i >= li + 1 ;i--){v[i][j] = c; c = c + 1;}
li = li + 1; ls = ls - 1;
```

El primer recorrido llena arriba hacia la derecha; el segundo baja por la derecha; el tercero vuelve hacia la izquierda por abajo; y el cuarto sube por la izquierda. Los inicios y finales distintos evitan escribir dos veces las esquinas.

Al aumentar `li` y reducir `ls`, la siguiente vuelta trabaja en una capa interior. Si `n` es impar, una condición adicional rellena la celda central.

Para `n = 3`, la matriz queda así:

```text
1 2 3
8 9 4
7 6 5
```

`formaMatriz` recorre las filas y columnas y construye una tabla HTML como en Pascal. La salida se coloca en el elemento `resE17`.

## 23. CSS y navegación que conviene entender

### Cargar los estilos y navegar a una tarjeta

```html
<link rel="stylesheet" href="style.css">
```

La ruta del CSS también es relativa al HTML. Los enlaces como `href="#sFibonacci"` llevan a la tarjeta con `id="sFibonacci"`: el navegador hace esa navegación sin llamar a JavaScript.

### Distribuir el contenido

`main` usa `display: flex` y `flex-direction: row` para colocar el menú, el centro y la columna de iconos en una fila. `.centro` usa una dirección vertical para apilar las tarjetas.

`.card` da tamaño y presentación a cada ejercicio. Cuando un elemento tiene `class="card vDatos"`, recibe las reglas de ambas clases: `.vDatos` aumenta su altura a `600px` para los ejercicios con varios campos.

### Mantener el menú a la vista

Propiedades esenciales de `.ejercicios`:

```css
position: sticky;
top: 100px;
```

`sticky` permite que el menú se mantenga a esa distancia del borde superior durante parte del desplazamiento, dentro de los límites de su contenedor. El encabezado aplica la misma idea con `top: 0`.

### Dar espacio al resultado

Propiedades esenciales de `.respuesta`:

```css
width: 100%;
height: 150px;
overflow: auto;
```

La salida ocupa el ancho disponible y tiene altura limitada. `overflow: auto` permite desplazarse cuando la serie o tabla no cabe; no modifica el cálculo ni recorta los datos guardados por JavaScript.

El selector `input[type=button]` aplica estilos a los botones por su tipo. `:hover` y `:active` cambian su apariencia con el puntero o al pulsarlos; las llamadas a las funciones siguen dependiendo de los eventos del HTML y JS.

## 24. Detalles del código actual para no confundir conceptos

En algunas funciones se asignan variables sin declararlas en ese ámbito, como `d`, `r`, `i` o `j`. En este script clásico sin modo estricto, esas asignaciones pueden crear o reutilizar variables globales y compartir estado entre ejercicios. No equivale a declarar variables locales con `let` o `const`.

`const` impide reasignar una variable; `let` permite reasignarla dentro de su ámbito de bloque. El archivo también usa `var`, cuyo ámbito es la función en la que se declara. Las funciones auxiliares pueden leer variables de la función que las contiene: por eso `formaMatriz` accede a `v` y `n`.

Los campos de entrada no tienen restricciones como `required`, `min` o `pattern`, y los botones son de tipo `button`. Por eso el código no comprueba automáticamente que cada entrada sea un entero positivo apropiado antes del cálculo. Los ejemplos de esta guía usan valores acordes a cada ejercicio.

## Resumen para memorizar

| Necesitas… | En este proyecto se hace con… |
|---|---|
| Cargar el archivo JS | `<script src="script.js"></script>` |
| Ejecutar una función desde HTML | `onclick="fibonacci()"` |
| Leer un campo | `document.formE1.dato.value` |
| Convertir a entero | `parseInt(valor)` |
| Escuchar un clic desde JS | `addEventListener('click', funcion)` |
| Buscar la salida | `getElementById('resE1')` |
| Mostrar el resultado | `.innerHTML = res` |
| Obtener el último dígito | `n % 10` |
| Quitar el último dígito | `Math.trunc(n / 10)` |
| Guardar una serie | Un arreglo como `v` o una cadena como `res` |

Para estudiar una tarjeta, localiza primero su `onclick`, después la función correspondiente y, dentro de ella, **entrada → variables → bucle o condición → salida**.

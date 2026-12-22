# Funciones en JavaScript y Ámbito de una Variable

Este proyecto contiene una guía práctica e interactiva sobre el uso de **funciones en JavaScript** y el **ámbito (*scope*) de las variables**. Combina una página web estilizada con **Bootstrap 5** (`index.html`) y un archivo de lógica (`assets/js/script.js`) cuyos resultados pueden inspeccionarse tanto en la propia interfaz como en la consola del navegador.

---

## Estructura del proyecto

```text

JS-01-Fundamentos-de-Funciones-y-Variables/
|
├── index.html     # Guía visual con explicaciones, bloques de código y consola simulada
|
├── assets/
│   └── js/
│       └── script.js   # Ejemplos ejecutables de funciones y ámbito de variables
|
└── README.md           # Documentación del proyecto
```

> **Nota:** Para ver la ejecución real del código, abre `index.html` en tu navegador y pulsa `F12` o 'Herramientas para Desarrolladores' → pestaña **Consola**.

## Otra opción para ver la página index.html sin descargarse el proyecto entero

1. Entrar en el enlace [HTML PREVIEW GITHUB-> https://htmlpreview.github.io/](https://
htmlpreview.github.io/)
2. Introducir en ese formulario de https://htmlpreview.github.io/? la URL de mi RESPOSITORIO donde está el index.html --> Es decir introducir la URL [https://github.com/PAULADEJUANSEGURA/JavaScript-Bootstrap/blob/master/JS-01-Fundamentos-de-Funciones-y-Variables/index.html](https://github.com/PAULADEJUANSEGURA/JavaScript-Bootstrap/blob/master/JS-01-Fundamentos-de-Funciones-y-Variables/index.html)

3. Si te resulta complicado simplemente haz clic aquí para visualizar el [index.html](https://htmlpreview.github.io/?https://github.com/PAULADEJUANSEGURA/JavaScript-Bootstrap/blob/master/JS-01-Fundamentos-de-Funciones-y-Variables/index.html). Y no te olvides de PULSAR `F12` o en tu Navegador Abrir la Consola en Herramientas para desarrolladores!

---

## Contenido de `index.html`

El archivo `index.html` funciona como un cuaderno de apuntes interactivo diseñado con **Bootstrap 5**:

- **Navegación rápida:** Barra de botones superiores (`<nav>`) para saltar directamente a cada uno de los 7 apartados.
- **Estilo homogéneo:** Fondo azul (`#7ba6d2`), tarjetas limpias (`.card`) con bordes definidos y etiquetas `<code class="bt">` para resaltar código en línea.
- **Bloques de código:** Secciones oscuras (`.code`) que presentan cada fragmento de JavaScript delimitado por ```` ```javascript ```` para facilitar su lectura.
- **Consola simulada (DevTools):** Cada apartado incluye una representación visual (`.dev`) de la consola de Chrome con las salidas exactas y las referencias a las líneas del script.
- **Tabla explicativa en Recursividad:** Desglose paso a paso de las fases de bajada y subida en el cálculo del factorial `factorial(5)` destacando el resultado final.
- **Enlace al script:** Carga `assets/js/script.js` mediante `<script src="assets/js/script.js" defer></script>` para que se ejecute tras cargar el DOM.

---

## Contenido de `assets/js/script.js`

El script está dividido en **7 apartados prácticos**:

### 1. Declaración y llamada de una función
Define la función `saludar()` con la palabra clave `function` y muestra cómo invocarla para ejecutar su bloque de código reutilizable.

### 2. Funciones con parámetros
- `sumar(a, b)`: Recibe dos números y muestra su suma usando *template literals* (`sumar(5, 5)`, `sumar(3, 7)`, `sumar(19, 21)`).
- `presentar(nombre, edad)`: Demuestra que el **orden de los parámetros importa** (`presentar("Julián", 44)` vs. `presentar(44, "Julián")`, además de `presentar("Paula", 39)`).
- `restar(a, b)`: Muestra qué ocurre al pasar menos argumentos (`restar(10)` → `NaN`) o más argumentos de los esperados (`restar(10, 5, 6)` → ignora el tercero y devuelve `5`).

### 3. Valores de retorno
- `sinRetorno()`: Ejemplifica que una función sin sentencia `return` devuelve `undefined` por defecto cuando se almacena su resultado en una variable.

### 4. Funciones flecha (*Arrow Functions*)
Compara la sintaxis tradicional frente a las funciones flecha de ES6+:
- **Forma tradicional vs. flecha:** `cuadradoTradicional(numLado)` y `cuadradoFlecha(numLado)`.
- **Sin parámetros:** `saludarSimple = () => ...`.
- **Con un solo parámetro:** `saludarNombre = nombre => ...` (probada con `"Elena"` y `"Paula"`).
- **Con varias instrucciones:** `calcularAreaRectangulo(base, altura)` utilizando llaves `{}` y `return`.

### 5. Ámbito o alcance de las variables (*Scope*)
Explica dónde existe y dónde es accesible una variable en JavaScript:
- **Variables globales:** Declaradas fuera de cualquier función (como `mensajeGlobal`). Son accesibles tanto fuera como dentro de las funciones.
- **Variables locales:** Declaradas dentro de una función (como `mensajeLocal` en `mostrarMensajes()`). Solo existen dentro de ese bloque; intentar acceder a ellas desde fuera provoca un `ReferenceError`.

### 6. Recursividad
- `factorial(n)`: Función que se llama a sí misma para calcular el factorial de un número (`factorial(5)` = `120`).
- Incluye el **caso base** (`if (n === 0) return 1;`) para detener las llamadas recursivas y evitar un desbordamiento de pila (*Stack Overflow*).
- Traza por consola tanto la **fase de bajada** (llamadas sucesivas hasta `0`) como la **fase de subida** (multiplicaciones pendientes hasta devolver `120`).

### 7. Funciones predefinidas de JavaScript
Ejemplos con métodos nativos del lenguaje:
- **Cadenas de texto (`String`):** `.length`, `.toUpperCase()` y `.toLowerCase()`.
- **Matemáticas (`Math`):** `Math.round()`, `Math.floor()` y `Math.ceil()`.

---

## Cómo usar este proyecto

1. Clona o descarga la carpeta con `index.html` y `assets/js/script.js`.
2. Abre `index.html` en cualquier navegador moderno.
3. Revisa las explicaciones y las salidas simuladas en pantalla, o abre las **Herramientas de desarrollo (`F12`)** en la pestaña **Consola** para ver la ejecución en tiempo real y probar tus propios cambios.
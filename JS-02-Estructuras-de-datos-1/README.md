# JS-02 · Estructuras de datos 1: Arrays en JavaScript

Proyecto sobre cómo funcionan los **arrays** en JavaScript. Incluye un script con ejemplos comentados y una página web hecha con **Bootstrap 5.3.9** que explica cada apartado.

## Estructura de la carpeta

```text

JS-02-Estructuras-de-datos-1/
|
├── index.html          # Explicación visual de los arrays
|
├── assets/
│   └── js/
│       └── script.js   # Ejemplos comentados y lógica del formulario
|
└── README.md
```

## Cómo usarlo

1. Abre `index.html` en el navegador (o con la extensión *Live Server* de VS Code).
2. Pulsa `F12` y entra en la pestaña **Console** para ver las salidas de `script.js`.
3. Al final de la página, escribe una fruta y pulsa **Añadir fruta**.

> Se necesita conexión a internet para cargar Bootstrap desde el CDN.

## Otra opción para ver la página index.html sin descargarse el proyecto entero

1. Entrar en el enlace [HTML PREVIEW GITHUB-> https://htmlpreview.github.io/](https://
htmlpreview.github.io/)
2. Introducir en ese formulario de https://htmlpreview.github.io/ la URL de mi RESPOSITORIO donde está el index.html --> Es decir introducir la URL [https://github.com/PAULADEJUANSEGURA/JavaScript-Bootstrap/blob/master/JS-02-Estructuras-de-datos-1/index.html](https://github.com/PAULADEJUANSEGURA/JavaScript-Bootstrap/blob/master/JS-02-Estructuras-de-datos-1/index.html)

3. Si te resulta complicado simplemente haz clic aquí para visualizar el [index.html](https://htmlpreview.github.io/?https://github.com/PAULADEJUANSEGURA/JavaScript-Bootstrap/blob/master/JS-02-Estructuras-de-datos-1/index.html). Y no te olvides de PULSAR `F12` o en tu Navegador Abrir la Consola en Herramientas para desarrolladores!


## Contenidos

| Tema | Qué se aprende |
|---|---|
| Concepto de array | Varios valores en una sola variable, con índices que empiezan en `0` |
| Creación | Corchetes `[]` y constructor `new Array()` |
| Acceso y modificación | `array[indice]` y propiedad `length` |
| Spread operator `...` | Clonar, combinar y pasar elementos como argumentos |

## Métodos vistos

| Método | Para qué sirve | ¿Modifica el original? |
|---|---|---|
| `push()` | Añade al final | Sí |
| `pop()` | Elimina el último y lo devuelve | Sí |
| `shift()` | Elimina el primero y lo devuelve | Sí |
| `unshift()` | Añade al principio | Sí |
| `splice()` | Elimina, reemplaza o inserta | Sí |
| `sort()` | Ordena | Sí |
| `reverse()` | Invierte el orden | Sí |
| `slice()` | Copia una porción | No |
| `join()` | Une los elementos en un texto | No |
| `indexOf()` | Devuelve la posición de un elemento, o `-1` | No |
| `includes()` | Indica si un elemento existe | No |

## Ejemplo rápido

```javascript
const frutas = ["manzana", "platano"];

frutas.push("kiwi");             // Añade al final
console.log(frutas.length);      // 3
console.log(frutas.join(", "));  // manzana, platano, kiwi

const copia = [...frutas];       // Copia independiente
copia.pop();
console.log(frutas.length);      // 3, el original no cambia
```

## Ordenar números

`sort()` ordena como texto si no recibe una función de comparación:

```javascript
[100, 25, 8].sort();                 // [100, 25, 8]
[100, 25, 8].sort((a, b) => a - b);  // [8, 25, 100]
```

## Formulario interactivo

El formulario usa `addEventListener("submit", ...)` para recoger el texto, añadirlo al array con `push()` y mostrarlo con `join()`. La lista vuelve a su estado inicial al recargar la página.

## Tecnologías

- HTML5
- CSS3
- Bootstrap 5.3.9
- JavaScript
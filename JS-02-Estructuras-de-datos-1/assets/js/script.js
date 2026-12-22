//================================
// ESTRUCTURAS DE DATOS 1
//================================

/* 
1. ¿Qué es un array?

Un array es una estructura de datos que permite almacenar una colección de elementos, o múltiples valores en 'una sola variable', organizados o  accesibles a través de un índice que indica su posición y que comienza en 0.

*/

// Variables que almacena un solo valor
let nombre = "Paula";
let edad = 39;
let activoEnCampus = true;

// Antes usabamos variables para almacenar un solo valor, pero ahora podemos almacenar múltiples valores en una sola variable usando un array.
let nombres = ["Paula", "Juan", "Pedro", "Ana"];
let edades = [39, 36, 50, 31];

// Lo normal es que los Arrays contengan datos del mismo tipo. Pero no es obligatorio, ya que un array puede contener datos de diferentes tipos, como números, strings, booleanos, objetos, etc.

let mezclado =["texto", 39, true, null];
console.log(mezclado);

let datosUsuario = [
    { id: 1, 
      nombre: "Paula", 
      edad: 39 },
    { email: "usuario@ejemplo.com", 
      password: "123456@"},
    { localidad: "Alcalá de Henares", 
      provincia: "Madrid", 
      pais: "España"}
    ];
console.log(datosUsuario);

// Crear Array con Corchetes [ ]

// Se puede crear un Array vacío:
const frutas = [];
console.log("frutas: " + frutas);
console.log("frutas.length: " + frutas.length);
console.log(frutas);

// Se puede crear un Array con valores iniciales
const colores = ["rojo", "verde", "azul"];
const numeros = [ 10, 20, 30, 40, 50];
console.log("colores: " + colores);
console.log(colores);
console.log("numeros: " + numeros);
console.log(numeros);

// Accederemos a un valor por el ÍNDICE del Array
const animales = ["perro", "gato", "pez"];
console.log(animales);
console.log(animales[0]);
console.log(animales[1]);
console.log(animales[2]);

animales[2] = "pájaro";
console.log(animales);

// Otro ejemplo para ver la LONGITUD 
// La propiedad .length del Objeto Array []
const planetas = ["Mercurio", "Venus", "Tierra", "Marte", "Júpiter", "Saturno", "Urano", "Neptuno", "Plutón"];
console.log(planetas.length);
console.log(planetas);


// Crear un Array con un constructor usando la palabra reservada new Array
let letras = new Array("A", "B", "C", "D", "E", "F", "G");
let notasMusicales = new Array("Do", "Re", "Mi", "Fa", "Sol", "La", "Si");

// Un Array es un OBJETO y tiene Métodos y Propiedades
// Objeto Global de JavaScript Array = []

// La propiedad más común es .length
console.log(notasMusicales);
console.log(notasMusicales.length);

console.log(letras);
console.log(letras.length);

/* La propiedad .length es útil para acceder al último elemento de un Array sin saber cuantos elementos tiene */
console.log(notasMusicales[notasMusicales.length - 1]);
console.log(notasMusicales[notasMusicales.length - 2]);
console.log(notasMusicales[notasMusicales.length - 3]);

console.log(letras[letras.length - 1]);
console.log(letras[letras.length - 2]);
console.log(letras[letras.length - 3]);

/*==============================
MÉTODOS FUNDAMENTALES DE LOS ARRAYS
================================*/

// push() -> Añade uno o más elementos al final del Array
const tareas = ["Comprar", "Limpiar", "Estudiar"];
console.log(tareas);
tareas.push("Trabajar", "Comer", "Dormir");
console.log(tareas);

tareas.push("Leer", "Programar", "Escribir")
console.log(tareas)

// pop() -> Elimina el último elemento y lo retorna, lo devuelve.
const tareaEliminada = tareas.pop();
console.log(tareas);
console.log(tareaEliminada);

const tareaEliminada2 = tareas.pop();
console.log(tareas);
console.log(tareaEliminada2);

// shift() -> Elimina el primer elemento del Array y lo puede retornar o devolver.
const tareaEliminada3 = tareas.shift()
console.log(tareas);
console.log(tareaEliminada3);
const tareaEliminada4 = tareas.shift()
console.log(tareas);
console.log(tareaEliminada4);

// unshift() -> Añade uno o más elementos al principio del Array
tareas.unshift("Programar con JavaScript", "Aprender Lenguaje de Marcas y Estilos");
console.log(tareas);

// Otro ejemplo:
const fila = ["Primero", "Segundo", "Tercero"]

const atendido = fila.shift()
console.log(fila);
console.log(atendido);

fila.unshift("Nuevo Primero")
console.log(fila)

// indexOf() -> Devuelve el índice de la primera aparición de un elemento. 
// Si no encuentra el elemento no te puede dar el índice y devuelve -1.
// Esto es útil para saber el índice de un determinado elemento.
const idiomas = ["Inglés", "Español", "Francés", "Alemán"];

console.log(idiomas.indexOf("Inglés")); // 0
console.log(idiomas.indexOf("Francés")); // 2
console.log(idiomas.indexOf("Chino")); // -1

// includes() -> Devuelve true (booleano) si el elemento existe en el Array,
// y devuelve false (booleano) si el elemento no existe.
// Esto es útil para saber si está o no un elemento en el array.

console.log(idiomas.includes("Chino")); // false
console.log(idiomas.includes("Español")); // true


// splice() -> Modifica el Array en su lugar o posición según si queremos:
// Elimiar, Reemplazar, o Insertar elementos en cualquier posición.
// Su sintaxis es: 
// array.splice(inicio del rango, cuántos eliminar, elementos a insertar).
// Si no le pasamos el parámetro o argumento de cuantos insertar, 
// pues solo elimina.

const meses = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];
console.log(meses);
const mesesVerano = meses.splice(5, 3);
console.log(meses);
console.log(mesesVerano);

meses.splice(5, 0, "Junio", "Julio", "Agosto");
console.log(meses); 

// slice -> Devuelve una copia de una porción del Array sin modificar el original.
// Su sintaxis es: array.slice(inicio del rango, fin del rango)
// Si no le dices el final del rango llega hasta el final del Array.

const mesesInvierno = meses.slice(0, 2);
console.log(mesesInvierno);

/* Esto no es necesario porque quita el último elemento del array original de meses y no queremos modificarlo

const ultimoMes = meses.pop()
console.log(ultimoMes) 

Además de modificar el array original meses y dejarlo solamente hasta Noviembre y quitar Diciembre... 
Realmente no usamos ultimoMes a la hora de hacer el unshift("Diciembre")
*/

mesesInvierno.unshift("Diciembre");
console.log(mesesInvierno);
console.log(meses);

/* 
También podría usar slice para crear otra copia a la vez que porción del array original sin modificarlo y sacar solamente el ultimoMes? "Diciembre"
Su sintaxis es: array.slice(inicio del rango, fin del rango)
Para coger Diciembre tengo que decirle el rango del 11 al 12
const ultimoMes = meses.slice(11, 12);
console.log(ultimoMes);
const mesesInvierno2 = meses.slice(0, 2);
console.log(mesesInvierno2);
Al hacer unshift de ultimoMes en realidad introduzco un array de 1 elemento
mesesInvierno2.unshift(ultimoMes);
console.log(mesesInvierno2);
Esta opción no es adecuada
Es mejor la versión previa de mesesInvierno.unshift("Diciembre");
*/


// join() -> Une todos los elementos del array en una cadena de texto.
// Podemos indicar el separador que queremos utilizar.

const palabras = ["JavaScript","es","muy","util"]

console.log(palabras.join(" ")); // Separa con un espacio
console.log(palabras.join("-")); // Separa con un guión
console.log(palabras.join("")); // No separa. Lo pone todo seguido , todo junto.
console.log(palabras.join()); // Por defecto, si no le dices nada, lo separa con comas


// sort() -> ordena los elementos alfabeticamente

const paises = ["México", "Argentina", "Colombia", "España", "Perú", "Inglaterra", "Zimbabue", "Sudáfrica"];
console.log(paises.sort());

// reverse() -> invierte el orden de los elementos del array
console.log(paises.reverse());

/* sort() da un error a la hora de funcionar con números para ordenarlos.
Se ha de utilizar una función de flecha (arrow function) para conseguir hacerlo funcionar con números. */

const cifras =[ 100, 25, 8, 42, 3]

// De menor a mayor
cifras.sort((a , b) => a - b);
console.log(cifras);

// De mayor a menor (equivalente a reverse())
cifras.sort((a ,b ) => b - a);
console.log(cifras)


/* 
===================
SPREAD OPERATOR ... 
===================
El operador ... o spread operator nos permite copiar arrays, combinarlos o pasar sus elementos como argumentos a funciones.
Esto nos ayuda a trabajar de forma más clara y evita modificar el array original por accidente.

===============
Clonar un array
===============
Antes de manipular un array muchas veces necesitamos hacer una copia exacta para no modificar el original.
Con spread operator ... podemos crear esta copia facilmente.
*/

const frutasOriginales = ["manzana", "platano", "naranja"];

// Aquí hacemos uso del spread Operator ... para hacer la copia:

const copiaFrutas = [...frutasOriginales];

// con el Spread Operator evito modificar el array original y hago una copia

// Si hago console.log de ambos arrays tendremos por el momento el mismo resultado
console.log(frutasOriginales);
console.log(copiaFrutas);

// Si luego hago push() para añadir un elemento al final del array copiado
copiaFrutas.push("kiwi");
console.log(frutasOriginales);
console.log(copiaFrutas);


/* 
=================
Combinar un array
=================
Cuando tenemos varios arrays y queremos unirlos en uno solo, 
el operador ... spread operator permite expandir los elmenetos de cada array dentro de uno nuevo:
*/
const frutasBase = ["manzana", "platano", "naranja"];
const frutasTropicales =["mango", "piña"];

const todasFrutas = [...frutasBase , ...frutasTropicales];
console.log(todasFrutas);


/*
=================================================
Pasar elementos como argumentos a una función
=================================================
El spread operator ... también sirve par enviar 
los elementos de una array como argumentos individuales a una función.
*/

const numSuma = [ 5, 10, 15 ];
console.log(numSuma);

function suma(a, b, c){
    return a + b + c
};

console.log(suma(...numSuma))


const lista = ["manzana"];
  const formulario = document.getElementById("formulario");
  const campo = document.getElementById("fruta");
  const resultado = document.getElementById("resultado");

  resultado.textContent = lista.join(", ");

  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault(); // Evita que la página se recargue

    const texto = campo.value.trim(); // Quita espacios sobrantes
    if (texto === "") return;         // No añade textos vacíos

    lista.push(texto);                       // Añade al array
    resultado.textContent = lista.join(", "); // Muestra el array

    campo.value = ""; // Vacía el campo
    campo.focus();    // Deja el cursor listo para escribir

    console.log(lista); // Muestra el array en la consola
  });
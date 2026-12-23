// @ Autora: PAULA DE JUAN SEGURA
// ===============================
// ESTRUCTURAS DE DATOS 2
// ===============================

// ===============================
// 1. RECORRER ARRAYS
// ===============================
/* Podemos recorrer un array con: 
 - un bucle for clásico, 
 - con un bucle while 
 - con un bucle for...of
 - con el método forEach()
 
 El bucle 'for' clásico nos da 
 control total sobre el índice del array.

 Mientras que el bucle for...of 
 es más limpio cuando solo necesitamos el valor de cada elemento.

 Y el método forEach() ejecuta una función 
 para cada elemento del array,
 nos permiten recorrer los elementos 
 directamente sin preocuparnos por los índices. 
 
 El bucle while es útil cuando 
 no sabemos de antemano cuántas veces necesitamos iterar.
 
 */

 const ciudades = ["Madrid", "Barcelona", "Valencia", "Sevilla", "Zaragoza"];

 // Bucle for clásico
 for (let i = 0; i < ciudades.length; i++) {
     console.log(`Índice: ${i}, Ciudad: ${ciudades[i]}`);
    }

// for...of
for (const ciudad of ciudades) {
    console.log(`Ciudad: ${ciudad}`);
} 

// Método forEach()
ciudades.forEach((ciudad, indice) => {
    console.log(`Índice: ${indice +1}. ${ciudad}`);
}); 


// ===============================
// 2. MÉTODOS AVANZADOS DE ARRAYS
// ===============================

/* Los métodos avanzados de arrays nos permiten 
realizar operaciones más complejas y funcionales 
sobre los elementos del array. 

Los métodos avanzados nos permiten transformar, filtrar, 
reducir los arrays y manipular los datos de manera más eficiente y concisa.

Todos reciben una función de callback como argumento,
que se ejecuta para cada elemento del array, 
y pueden devolver un nuevo array o un valor según el método utilizado.  

A diferencia de los bucles tradicionales,
y a diferencia del método forEach(),
la mayoría de los métodos avanzados devuelven un nuevo array o un valor,
sin modificar el original, lo que permite encadenar 
múltiples operaciones de manera más limpia y funcional.


Algunos de los métodos más utilizados son:
- map(): Crea un nuevo array con los resultados de la llamada a la función proporcionada aplicada a cada elemento del array.
- filter(): Crea un nuevo array con todos los elementos que cumplan la condición implementada por la función dada.  


// ===============================
// 2.1. MAP()
// ===============================  

/* El método map() recorre cada elemento del array 
y aplica la función que le pasamos como argumento.
Nos permite transformar los elementos de un array
y crear un nuevo array con los resultados 
de la función que le pasamos como argumento.
El array original no se modifica. 
Es útil cuando queremos transformar los elementos de un array
y obtener un nuevo array con los resultados de esa transformación.
Es útil cuando queremos transformar datos de un array.
*/

const precios = [100, 200, 350, 80];

// Queremos calcular el precio con IVA (21%) para cada precio del array
const preciosConIVA = precios.map((precio) => precio * 1.21);

console.log("Precios originales:", precios); // [100, 200, 350, 80] 

console.log("Precios con IVA:", preciosConIVA); // [121, 242, 423.5, 96.8]

// TRANSFORMAR UN ARRAY DE OBJETOS CON MAP()
const usuarios = [
    { nombre: "Paula", edad: 39 },
    { nombre: "Juan",  edad: 35 },
    { nombre: "María", edad: 30 },
    { nombre: "Pedro", edad: 28 },
];  

const nombresUsuarios = usuarios.map((usuario) => usuario.nombre);

console.log("Nombres de usuarios:", nombresUsuarios); // ["Paula", "Juan", "María", "Pedro"]

console.log("Edades de usuarios:", usuarios.map((usuario) => usuario.edad)); // [39, 35, 30, 28]

// ===============================
// 2.2. FILTER()
// ===============================  

/* El método filter() recorre cada elemento del array
y aplica la función que le pasamos como argumento.
Nos permite filtrar los elementos de un array
filter() recorre el array y devuelve un nuevo array 
con los elementos que cumplen la condición especificada
en la función de callback.
Devuelve un nuevo array con los elementos que cumplen la condición,
es decir, aquellos para los que la función de callback devuelve true.
El array original no se modifica.
Es útil cuando queremos obtener un subconjunto de elementos
de un array que cumplan una determinada condición.

Es como un booleano que nos dice si un elemento cumple o no la condición.
*/

const edadesLista = [18, 25, 30, 15, 40, 50, 52];

const mayoresDeEdad = edadesLista.filter((edad) => edad >= 18);

console.log("Edades originales:", edadesLista); // [18, 25, 30, 15, 40, 50, 52] 

console.log("Mayores de edad:", mayoresDeEdad); // [18, 25, 30, 40, 50, 52]

const productos = [
    { nombre: "Portátil", precio: 800, disponible: true },
    { nombre: "Tablet", precio: 400, disponible: false },
    { nombre: "Smartphone", precio: 600, disponible: false },
    { nombre: "Auriculares", precio: 45, disponible: true },
    { nombre: "Monitor", precio: 200, disponible: true },
    { nombre: "Teclado", precio: 50, disponible: false },
    { nombre: "Ratón", precio: 30, disponible: true },
];

const productosDisponibles = productos.filter((producto) => producto.disponible);

console.log("Productos disponibles:", productosDisponibles); 
// [{ nombre: "Portátil", precio: 800, disponible: true }, 
// { nombre: "Auriculares", precio: 45, disponible: true }, 
// { nombre: "Monitor", precio: 200, disponible: true }, 
// { nombre: "Ratón", precio: 30, disponible: true }]        

const productosNoDisponibles = productos.filter((producto) => !producto.disponible);

console.log("Productos no disponibles:", productosNoDisponibles);   
// [{ nombre: "Tablet", precio: 400, disponible: false }, 
// { nombre: "Smartphone", precio: 600, disponible: false }, 
// { nombre: "Teclado", precio: 50, disponible: false }]        

// ===============================
// 2.3. FIND()
// ===============================

/* El método find() recorre cada elemento del array
y aplica la función que le pasamos como argumento.
Nos permite buscar un elemento en un array 
y devuelve el primer elemento que cumpla la condición especificada.
Es decir, deuvelve el primer elemento que cumpla la condición 
y para el cual la condición es verdadera (true).
Si ningún elemento cumple la condición, devuelve undefined.
Es útil cuando queremos encontrar un elemento específico 
en un array que cumpla una determinada condición.

A diferencia de filter(), que devuelve un array 
con todos los elementos que cumplen la condición,
find() devuelve solo el primer elemento que cumple la condición.
No devuelve un array, sino un elemento, el primero que da true en la condición.
*/

const temperaturas = [18, 20, 25, 30, 35, 40];

const temperaturaMuyAlta = temperaturas.find((temp) => temp > 30);
console.log("Temperatura muy alta:", temperaturaMuyAlta); // 35

const temperaturaMuyBaja = temperaturas.find((temp) => temp < 15);
console.log("Temperatura muy baja:", temperaturaMuyBaja); // undefined  

const temperaturaMedia = temperaturas.find((temp) => temp > 18 && temp <30);
console.log("Temperatura Media:", temperaturaMedia); // 20

// Con un array de objetos
const empleados = [
    {id: 1, nombre: "Paula", departamento: "Developer"},
    {id: 2, nombre: "Álvaro", departamento: "Servicio Técnico"},
    {id: 3, nombre: "Jose Luis", departamento: "Marketing"},   
    {id: 4, nombre: "Julia", departamento: "Ventas"}, 
];

const empreadoIT = empleados.find(empleado => empleado.departamento === "Servicio Técnico");
console.log(empreadoIT.nombre);

// ==========================
// 2.4. REDUCE()
// ==========================

/* El método reduce() recorre 


*/
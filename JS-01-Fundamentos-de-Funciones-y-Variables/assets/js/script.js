// ==========================================
// 1. Declaración y llamada de una función
// (Reconstruido a partir de la salida de consola de las capturas)
// ==========================================
console.log("***** 1. Declaración y llamada de una función *****");

function saludar() {
    console.log("¡Hola! Bienvenid@ a la clase de JavaScript");
}

saludar();


// ==========================================
// 2. Funciones con parámetros
// ==========================================
console.log("");
console.log("******** 2. Funciones con parámetros *****");
/* Definición de la función con parámetros que suma dos números
 y muestra el resultado en consola */

function sumar(a, b) {
    let suma = a + b;
    console.log(`La suma de ${a} y ${b} es ${suma}`);
}
// Llamada a la función con argumentos sumar(a, b) 
sumar(5, 5);
sumar(3, 7);
sumar(19, 21);

// Orden de los parámetros
function presentar(nombre, edad) {
    console.log(`Hola, me llamo ${nombre} y tengo ${edad} años.`);
}

presentar("Julián", 44);


//Pasar los parámetros en orden inverso puede llevar a resultados inesperados.
presentar(44, "Julián");
presentar("Paula", 39);

// Pasar menos parámetros o más parámetros
function restar(a, b) {
    console.log("Resultado:", a - b);
}

// Aquí se pasa solo un parámetro, el segundo será undefined, lo que genera NaN (Not a Number)
restar(10);        // Resultado: NaN

// Aquí se pasan tres parámetros, pero la función solo utiliza los dos primeros
restar(10, 5, 6);  // Resultado: 5


// ==========================================
// 3. Valores de retorno
// (Reconstruido a partir de la salida de consola de las capturas)
// ==========================================
console.log("");
console.log("***** 3. Valores de retorno *****");

function sinRetorno() {
    console.log("Esta función no devuelve nada");
}

let resultadoSinRetorno = sinRetorno();
console.log("Resultado de la funcion:", resultadoSinRetorno);


// ==========================================
// 4. Funciones flecha (arrow functions)
// ==========================================
console.log("");
console.log("***** 4. Funciones flecha *****");

// Forma tradicional
function cuadradoTradicional(numLado) {
    return numLado * numLado;
}
console.log(cuadradoTradicional(5)); // 25

// Arrow function
const cuadradoFlecha = (numLado) => numLado * numLado;
console.log(cuadradoFlecha(6));      // 36

// Sin parámetros
const saludarSimple = () => console.log("Hola desde la función sin parámetros");
saludarSimple();

// Con solo un parámetro
const saludarNombre = nombre => console.log(`Hola, ${nombre} Bienvenid@ desde la función flecha`);
saludarNombre("Elena");
saludarNombre("Paula");

// Con más de una instrucción
const calcularAreaRectangulo = (base, altura) => {
    let area = base * altura;
    return area;
};

console.log("Area:", calcularAreaRectangulo(5, 3));


// ==========================================
// 5. Ámbito o alcance de las variables
// ==========================================
console.log("");
console.log("***** 5. Ámbito o alcance de las variables *****");

/*
El ámbito define dónde existe una variable y dónde no.
- Variables globales: declaradas fuera de cualquier función.
- Variables locales: declaradas dentro de una función.
*/

let mensajeGlobal = "Soy una variable global";

function mostrarMensajes() {
    let mensajeLocal = "Soy una variable local";
    console.log(mensajeGlobal);
    console.log(mensajeLocal);
}

mostrarMensajes();
// console.log(mensajeLocal); // Error: no está definida como global


// ==========================================
// 6. Recursividad
// ==========================================
console.log("");
console.log("********* 6. Recursividad *****");

/*
Ejemplo: calcular el factorial de un número.
El factorial de 5 es: 5 * 4 * 3 * 2 * 1 = 120
*/

function factorial(n) {
    console.log(`Calculando factorial de ${n}`);
    if (n === 0) {
        console.log("Caso base alcanzado: factorial(0) = 1");
        return 1; // Caso base (detiene la recursión)
    } else {
        let resultado = n * factorial(n - 1);
        console.log(`Resultado parcial de factorial(${n}) = ${resultado}`);
        return resultado;
    }
}

console.log("Resultado final del Factorial de 5:", factorial(5));


// ==========================================
// 7. Funciones predefinidas de JavaScript
// ==========================================
console.log("");
console.log("***** 7. Funciones predefinidas *****");

// Funciones de texto
let texto = "JavaScript";
console.log("Longitud del texto:", texto.length);
console.log("En mayúsculas:", texto.toUpperCase());
console.log("En minúsculas:", texto.toLowerCase());

// Funciones numéricas
let numero = 4.7;
console.log("Redondeo normal:", Math.round(numero));
console.log("Redondeo hacia abajo:", Math.floor(numero));
console.log("Redondeo hacia arriba:", Math.ceil(numero));

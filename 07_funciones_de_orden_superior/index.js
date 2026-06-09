/********* BUCLES CON ARREGLOS Y OJETOS **********/

// const array = ["Cin", "Luz", "Tamara", [1,2,3]];

// Conocer la longitud del arreglo

// While
// let posicion = 0;
// while(posicion < array.length){
//     console.log(array[posicion])
//     posicion++;
// }

// For
// for(let i = 0; i < array.length;  i++){
//     console.log(array[i])
// }

// Nuevos bucles (2015)

// const frutas = ["Mora", "Manzana", "Pera", "Uva"]

// const auto = {
//     marca: "Toyota",
//     color: "Rojo",
//     modelo: "Corolla",
//     year: 2019
// }

// For of
// for (const fruta of frutas) {
//     console.log(fruta)
// }

// For in
// for (const propiedad in auto) {
//     console.log(propiedad);
//     console.log(auto[propiedad]);
// }

// const alumnos = [
//   {
//     nombre: "Luffy",
//     materias: ["Matemáticas", "Física", "Química"],
//     notas: [4, 5, 8],
//   },
//   {
//     nombre: "Zoro",
//     materias: ["Matemáticas", "Física", "Química"],
//     notas: [5, 6, 7],
//   },
//   {
//     nombre: "Nami",
//     materias: ["Matemáticas", "Física", "Química"],
//     notas: [3, 4, 5],
//   },
// ];

// Objetivo: Recorrer el arreglo de alumnos e insertar una propiedad
// "promedio" que contenga los promedios de las notas de cada alumno.

// Paso 1 - Recorremos el arreglo
// for (const alumno of alumnos) {
//     // Paso 2 - Recorrer cada objeto
//     for (const propiedad in alumno) {
//         // Paso 3 - Filtrar solo el valor de la propiedad notas
//         if(propiedad === "notas") {
//             // Paso 4 - Recorrer cada arreglo de notas y calcular el promedio
//             let suma = 0;
//             for (const nota of alumno[propiedad]) {
//                 suma += nota;
//             }
//             // Paso 5 - Insertar la propiedad promedio en cada alumno 
//             // con el promedio calculado
//             alumno["promedio"] = suma / alumno.notas.length
//             console.log(alumno);
//         }
//     }
// }

/************** FUNCIONES DE ORDEN SUPERIOR ****************/
/* 
    Son funciones que reciben otras funciones como argumento, es decir, por parametro.

    Cuando se recibe una funcion por parametro, esta se puede ejectuar usando el nombre del parametro.
*/



// function saludar(usuario){
//     return `Hola ${usuario}` // backticks
// }
// function despedir(usuario){
//     return `Adios ${usuario}` // backticks
// }

// function crearSaludo(usuario, saludo){
//     return saludo(usuario)
// }

// console.log(crearSaludo("Jorge", saludar))




// const frutas = ["Mora", "Manazana", "Pera", "Banana"];
// const numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];



// Pretendemos que condicion va a ser una funcion.
// Condicion va a ser una funcion con retorno BOOLEANO.
// const filtrar = (lista, condicion) => {
//     let elementosFiltrados = [];
//     for (const elemento of lista) {
//         // ¿Que pasaria si yo pudiera lograr que la condicion
//         // la pudiese recibir por parametro.
//         // De tal manera que es el usuario el que elije como
//         // filtrar.
//         if(condicion(elemento)){ 
//             elementosFiltrados.push(elemento);
//         }
//     }
//     return elementosFiltrados
// }

// console.log(filtrar(frutas, (elemento) => elemento.length === 4 ))
// console.log(filtrar(frutas, (elemento) => elemento === "Banana")) 
// console.log(filtrar(numeros, (elemento) => elemento > 5)) 




const frutas = ["Mora", "Manazana", "Pera", "Banana"];
// const numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// filter -> Retorna un arreglo con los elementos que cumplan
// la condicion
frutas.filter(fruta => fruta.length > 4)

// find -> Retorna el elemento que cumpla con la condicion
frutas.find(fruta => fruta.length === 4)

// forEach -> Recorre el arreglo. No retorna nada
// numeros.forEach(numero => numero)

const usuarios = [
    {name: "Juan", email: "juan@gmail.com", password: "juan123"},
    {name: "Manuel", email: "manuel@gmail.com", password: "manuel123"},
]

// map -> Recorre el arreglo, retorna un arrego nuevo 
usuarios.map(usuario => {
    return {
        name: usuario.name,
        email: usuario.email
    }
})

// reduce -> Retorna un valor unico a partir de un arreglo
// console.log(numeros.reduce((acumulador, elemento) => acumulador + elemento, 0))

// every -> Retorna true o false dependiendo si todos los elementos cumplen la condicion
// const numerosPares = [2, 4, 6, 8, 10]
// console.log(numerosPares.every(numero => numero % 2 === 0))

// some -> Retorna true o false dependiendo si alguno de los elementos cumple la condicion
// console.log(numerosPares.some(numero => numero % 2 !== 0))

// sort -> Ordena el arreglo
// const numeros = [2, 3, 10, 1, 20, 4, 30, 100]
// const meses = ["Marzo", "Febrero", "Enero", "Diciembre", "Agosto"]
// Orden ascendente
// console.log(numeros.sort((a, b) => a - b))

// Orden descendente
// console.log(numeros.sort((a, b) => b - a))
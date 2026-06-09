////////////// FUNCIONES ////////////

/*
    Para entender el concepto de funcion, primero
    debemos definir el concepto de ALGORITMO.

    Un algoritmo es una secuencia de pasos para resolver
    un problema. Por ejemplo, una receta de cocina.
    Por ejemplo tambien, pasos para lavarte los dientes
    o armar un muñequito en piezas de huevo Kinder.


    Ejemplo:

    Function (literal)
    INICIO
        Agregar 250g de azucar impalpable
        Agregar 100ml de agua
        Agregar 100ml de leche
        Agregar 1 cdita de sal
        Si hay azucar
            agregar 50g de azucar
        sino
            agregar 30g de miel
        Repetir(3) veces{
            calentar al microondas 30 seg
        }

        Devolver -> Una torta
    FIN

    Procedimiento
    INICIO
        Mover 3 pasos a derecha
    FIN


    Primero y principal JavaScript no discrimina
    entre Funciones o Procedimientos, para JS las 2
    se llaman funciones. Pero no en todos los lenguajes
    esto no se discrimina. En algunos si se separan.

    Objetivo de las funciones:
    1- Permitir al lenguaje ejecutar algoritmos
    2- Permitir crear subprogramas
    3- Permitir la reutilizacion de logica

    Los () de una funcion indican que es una estructura
    ejecutable.
*/

// Declaracion de funcion
// function sumar(a, b){
// Dentro del cuerpo de la funcion
// van las instrucciones.
//     return a + b
// }

// Invocacion o llamado de funcion
// console.log(sumar(3, 2) + sumar(5, 6))

// sumar() vale lo que la funcion retorna

// Parametros -> Son las puertas de entrada
// de informacion para una funcion.
// a es un parametro y b es otro parametro.
// a = 3;
// b = 2;

// Asi como las variables a y b se llamas Parametros
// Los valores que le asignamos a y b se llaman Argumentos.


// Disclaimer -> Es siguiente ejemplo es muy muy
// exagerado. Ustedes no necesitan realmente hacer
// lo que voy a hacer para que esto funcione. Es
// a modo de desmostracion.

// Supongamos que queremos hacer una funcion que
// resuelva el teorema de pitagoras.
// raiz(a^2 + b^2) = c

// function sumar(x, y){
//     return x + y
// }

// function potencia(valor, exponente){
//     return valor ** exponente
// }

// function raizCuadrada(numero){
//     return numero ** 1/2
// }

// function teoremaPitagoras(catetoA, catetoB){
//     return raizCuadrada(sumar(potencia(catetoA, 2), potencia(catetoB, 2)))
// }


// console.log("La hipotenusa vale: " + teoremaPitagoras(10, 16))


// Elevacion o Hosting

// 1. Importacion modulos (importar funcionalidad
// desde otros archivos javascript o librerias).
// 2. Declaracion de variables globales.
// 3. Declaracion de funciones.
// 4. Invocacion de funciones.


// Funcion declarada
// function sumar(a, b) {
//     return a + b
// }

// Funcion expresada
// var restar = function (a, b) {
//     return a - b
// }

// // Funcion flecha (2015)
// var sumar = (a, b, c) => {
//     var resultado = a + b

//     return resultado + c
// } 
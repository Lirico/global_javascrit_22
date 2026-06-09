/************* RECURSION ************/
/* 
    Una cursion es el preceso por el cual una funcion se llama
    a si misma una y otra vez hasta que se cumple una condicion 
    de corte.
*/

// function cuentaRegresiva(numero){
//     console.log(numero);

//     if(numero > 0){
//         cuentaRegresiva(numero - 1)
//     }; // Condicion de corte
// }

// cuentaRegresiva(3)


// Secuencia de Fibonacci: 0, 1, 1, 2, 3, 5, 8, 13, 21, 34, ...
// Fn = Fn-1 + Fn-2 para todo n > 1

// function F(n) {
//     // Caso base
//     if(n < 2) return n;

//     return F(n - 1) + F(n - 2)
// }



// console.log(F(0)) // 0
// console.log(F(1)) // 1
// console.log(F(2)) // 1
// console.log(F(3)) // 2
// console.log(F(4))

// console.log(F(45))



// Programar una funcion recursiva que eleve un numero a una potencia
// determinada.

// function potencia(base, exponente) { 
//     // Caso base
//     if(exponente === 0) return 1;

//     return base * potencia(base, exponente - 1)
// } 

// potencia(3, 3)


// return 3 * potencia(3, 3 - 1)
// return 3 * 3 * potencia(3, 2 - 1)
// return 3 * 3 * 3 * potencia(3, 1 - 1)
// return 3 * 3 * 3 * 1
// return 27



// Programar una funcion recursiva que calcule el factorial de
// un numero dado.

// Factorial de 5 (!5) = 5 * 4 * 3 * 2 * 1 = 120

// function factorial(n) { 
//     // Caso base
//     if(n === 0) return 1;

//     return n * factorial(n - 1)
// }

// factorial(5)

// return 5 * factorial(5 - 1)
// return 5 * 4 * factorial(4 - 1)
// return 5 * 4 * 3 * factorial(3 - 1)
// return 5 * 4 * 3 * 2 * factorial(2 - 1)
// return 5 * 4 * 3 * 2 * 1 
// return 120


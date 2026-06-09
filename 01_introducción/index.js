/////////// INTRODUCCION /////////

/*
    JavaScript es un lenguaje de programacion creado allá por 1995 por un
    chaboncito llamado Brendan Eich. En ese momento trabajaba en Netscape
    y queria crear un lenguaje que fuera mas amigable con los programadores
    y que fuera mas facil de usar que el java.

    JavaScript fue concebido como un lenguaje solo para dar interaccion a los
    sitios web. Pero con el tiempo se fue expandiendo y hoy en dia se usa
    para muchas cosas mas.

    En el año 2008 nace un entorno de ejecucion de JavaScript para el lado del
    servidor llamado -> Node.js -> Ryan Dhal.

    ¿Que puedo desarrollar con JavaScript?
        -> Sitios web -> OK
        -> Aplicaciones web -> OK
        -> Aplicaciones moviles
            -> Andriod -> Depende JavaScript -> React Native / Java/Flutter/Kotin
            -> iOS -> Depende JavaScript -> React Native / Swift
        -> Aplicaciones de escritorio -> JavaScript -> Electron / C y C++.
        -> Videojuegos
            -> Javascript -> Phaser.js -> Videjuegos para la web.
            -> C# -> Unity
            -> C++ -> Unreal Engine 5
            -> Lua -> Roblox
        -> Programar hardware
            -> JavaScript -> Johnny-Five
        -> Programar API
        -> Machine Learning
            -> Python -> TensorFlow / PyTorch
        -> Inteligencia Artificial
        -> Blockchain (ojo por que generalmente se usa solidity, por no de decir siempre).
        -> Realidad virtual
        -> Realidad aumentada
        -> Diseño 3D -> Three.js
        -> Diseño 2D


    // El proceso de revisar informacion utilizando el
    // console.log() se denomina depuracion o Debugging.
*/

///////////// TIPOS DE DATOS ////////////////

/*
    PRIMITIVOS -> Aquel tipo de dato al que yo puedo acceder
    a su valor de manera directa.
        - String / Cadena de texto -> "hola", 'hola', `hola`
            -> Es en realidad una coleccion de caracteres
            -> "Hola"
            ->  0123
        - Number / numero -> 1 / 1.2
        - Boolean / booleano -> true / false -> 1 / 0

    COMPUESTOS -> Aquel tipo de dato al que yo puedo acceder a
    su valor via referencia.
*/

// var numero = 1;

// numero = 2;


// console.log(2 + numero + numero)

/*
    OPERADORES

        -> ARITMETICOS
            -> Suma +
            -> Resta -
            -> Multiplicacion *
            -> Divison /
            -> Modulo %
            -> Exponenciacion **
            -> Incremento ++
            -> Decremento --

        -> COMPARATIVOS
            -> Mayor que >
            -> Menor que <
            -> Mayor o igual que >=
            -> Menor o igual que <=
            -> Igualdad (abstracta) ==
            -> Igualdad (estricta) ===
            -> Distinto que !=
            -> Distinto que !==

        -> LOGICOS
            -> AND && -> Para que sea true, ambas deben ser verdaderas.
            -> OR || -> Para que sea true, al menos una debe ser verdadera.
            -> NOT ! -> Para que sea true, debe ser falsa.

*/

// var contador = 1;

// // Repetir(5) veces {
// //     contador++
// // }

// contador = contador + 5;

// console.log(contador);


// console.log(3 == "3"); // Compara solo valor.
// console.log(3 === "3"); // Compara valor y tipo de dato.


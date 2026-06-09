/*********** CIERRES / CLOSURES ***********/

/*
    El cierre en JavaScript es una función que tiene acceso a las variables de su
    ámbito externo, incluso después de que la función externa haya terminado de 
    ejecutarse. Esto se debe a que las funciones en JavaScript forman un cierre 
    sobre el ámbito en el que fueron creadas.
*/


// function saludar(saludo){
//     return function(usuario){
//         return `${saludo} ${usuario}`;
//     }
// }

// const hola = saludar("Hola")
// const adios = saludar("Adios")
// const comoTeVa = saludar("Como te va?")


// console.log(hola("Nico"))
// console.log(hola("Luz"))
// console.log(hola("Cin"))
// console.log(adios("Nico"))
// console.log(adios("Luz"))
// console.log(adios("Cin"))


/************* EL DILEMA DEL CONTADOR ************/


// function incrementar(){
//     var contador = 0;

//     return function(){
//         return contador += 1
//     }
// }

// const innerAdd = incrementar();

// console.log(innerAdd())
// console.log(innerAdd())
// console.log(innerAdd())



// Ejercicio 1
function cambiarValor() {
  // Programar una funcion que recuerde una vinculacion con el valor "inicial".
  // Si recibe un nuevo valor, debe actualizar el valor "inicial" y retornarlo.
  // De lo contrario, debe simplemente retornar el valor.
  // Tu código:
  let valor = "inicial";
  return function(nuevoValor){
    if(nuevoValor){
      valor = nuevoValor;
      return valor;
    }
  }
}

// const ingreseNuevoValor = cambiarValor();

// console.log(ingreseNuevoValor("secundario")) // Devuelve "secundario"
// console.log(ingreseNuevoValor("terciario")) // Devuelve "secundario"


// Ejercicio 2
function elevar(base) {
  // Programar una funcion que recuerde una base y, tras recibir un exponente, retorne la base elevada al exponente.
  // Tu código:
  return function(exponente){
    return Math.pow(base, exponente);
  }
}

const elevarAlCuadrado = elevar(2);
const elevarAlCubo = elevar(3);

elevadoAlCuadrado(3) // Devuelve 8
elevadoAlCuadrado(4) // Devuelve 16
elevarAlCubo(3) // Devuelve 27
elevarAlCubo(4) // Devuelve 64




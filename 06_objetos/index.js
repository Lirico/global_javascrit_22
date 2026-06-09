/*********** OBJETOS ***********/

/* 
    Un objeto es una estructura que busca representar
    un elemento de la realidad o de la ficcion.

    Los objetos puede albergar propiedades y metodos.
    Un metodo es una funcion contenida dentro de un objeto o
    tambien se puede pensar como una funcion asignada a la 
    propiedad de un objeto.

    Una propiedad es una variable interna del objeto.

    Un objeto se compone de un cuerpo constituido por un jueg
    de llaves -> {}.
*/


// const coche = {
//     marca: 'Renault',
//     color: 'Rojo',
//     modelo: 'Clio',
//     anio: 2010,
//     dueños: {
//         primerDueño: 'Juan',
//         segundoDueño: 'Pedro'
//     },
//     frenar: function(){
//         return "Iiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiii"
//     },
//     encender: function(){
//         return "Vroom Vroom"
//     }
// }

// Dotwalking
// console.log(coche.dueños.segundoDueño)

// Bracket notation (muy parecido a como ingresamos a valores de un arreglo).
// Si el valor del bracket es un string, el nombre de la propiedad es literal (estatico)
// Si el valor es una variable, el nombre de la propiedad es dinamico
// function leerPropiedad(objeto, propiedad) {
//     return objeto[propiedad]
// }

// console.log(leerPropiedad(coche, "modelo"))
// console.log(leerPropiedad(coche, "marca"))
// console.log(coche["dueños"]["segundoDueño"])



// const baldur = {
//     clase: 'Guerrero',
//     fuerza: 20,
//     agilidad: 10,
//     inteligencia: 5,
//     danio: 5,
//     saludar: function() {
//         return "Hola, buenos dias!"
//     },
//     opcionA: function() {
//         return "Quiero comprar items"
//     },
//     opcionB: function() {
//         return "Quiero comprar pociones"
//     },
//     opcionC: function() {
//         return "Disculpe, no quiero nada"
//     },
//     atacar: function() {
//         return this.danio
//     }
// }

// const goblin = {
//     vida: 10,
//     recibirDanio: function(danio) {
//         if(this.vida - danio <= 0) {
//             return "El goblin ha muerto"
//         } else {
//             return "El goblin ha recibido " + danio + " de daño"
//         }
//     }
// }

// const comercianteNPC = {
//     clase: 'NPC',
//     saludar: function() {
//         return "Bienvenido forastero, que deseas?"
//     },
//     responder: function(pregunta) {
//         switch (pregunta) {
//             case "Quiero comprar items":
//                 return "Claro, que items necesitas?"
//             case "Quiero comprar pociones":
//                 return "Claro, que pociones necesitas?"
//             case "Disculpe, no quiero nada":
//                 return "Bueno, que tengas un buen dia"
//         }
//     }
// }

// console.log(baldur.saludar())
// console.log(comercianteNPC.saludar())
// console.log(baldur.opcionB())
// console.log(comercianteNPC.responder(baldur.opcionB()))
// console.log(baldur.opcionC())
// console.log(comercianteNPC.responder(baldur.opcionC()))

// console.log(goblin.recibirDanio(baldur.atacar()))



// FORMULARIO
// username -> pepito
// email -> pepito@pepon.com
// password -> pepito123

// function enviarDatos(form){
//     // Capturar los datos del formulario

//     return {
//         username: form.username,
//         email: form.email,
//         password: form.password
//     }
// }

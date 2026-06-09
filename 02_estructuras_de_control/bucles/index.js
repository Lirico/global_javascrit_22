/////////// BUCLES //////////


// while -> mientras 
// Mientras que esta condicion se cumpla, continuar ejecutando.



// var contador = 0;

// while(contador < 5){
//     console.log(contador + " while");
//     contador++;
// }

// // do while -> hacer mientras
// // Por lo menos se ejecuta 1 vez antes de evaluar la condicion.

// do {
//     console.log(contador + " do while");
//     contador++;
// } while (contador < 5);


// for -> para
// Es un enlatado que ya de por si contiene:
// Valor inicial del bucle
// condicion
// incrementador
// for(var contador = 0; contador < 5; contador++ ){
//     console.log(contador)
// }


// Luz se encuentra dentro de un hospital abandonado
// en medio de un apocalipsis zombie.
// El hospital no tiene luces, y luz solo posee como
// items una linterna y una pistola con N balas.
// Conforme recorre el hospital encuentra una habitacion
// que tal vez podria contener mas items utiles o
// comida de refuerzo.
// Sabe que puede ser peligroso pero decide entrar.
// Al abrir la puerta se encuentra con 10 zombies dentro.
// Afortunadamente Luz tiene el cheat para poder matar
// cada zombie de una bala, pero lamentablemente no puede
// matar mas de uno con la misma bala.
// En cada realidad paralela en la que Luz se enfrenta
// a los zombies la canitdad de balas que tiene en la
// pistola se define aleatoriamente. Si la canitdad
// de balas es menor que la cantidad de zombies, le comen
// las patitas y falla la mision. 

// Math -> random() -> 0 - 1 -> 0.32 / 0.89
//      -> round() -> arriba o abajo
//      -> floor() -> abajo
//      -> ceil() -> arriba
// var balas = Math.floor(Math.random() * 20);

// console.log("Cantidad de balas de esta ronda: " + balas)

// for(var zombies = 10; zombies > 0; zombies--){
//     balas--
// }

// if(balas > -1){
//     console.log("You survived, mission complete!")
// } else {
//     console.log("You died, mission failed!")
// }



// console.log(Math.random()) // 0 - 1

// console.log(Math.random() * 10) // 0 - 10

// console.log(Math.floor(Math.random() * 10))
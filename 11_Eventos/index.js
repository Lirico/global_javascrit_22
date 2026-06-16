////////////////// EVENTOS ///////////////////
/* 
    HTML tiene atributos que tienen el único objetivo de desencadenar o invocar una funcion ante
    la interacción de un usuario.

    Por ejemplo cuando el usuario haga click en un elemento, o pase mouse por arriba o haga scroll con la
    ruedita, etc etc etc.

    Nuestro objetivo es programar una funcion con una logica determinada y vincularla a alguno de esos
    atributos.
    
    El desencadenamiento de una funcion de esta forma se lo denomina un evento.

    Tenemos una cantidad enorme de diferentes eventos posibles, vamos a ver los mas populares:
    
    Eventos del mouse:
    - onclick -> al hacer click izquierdo
    - onclose -> al clickear la crucecita de cierre de una ventana
    - onmouseover -> al pasar el mouse por arriba de algo
    - onmouseout -> al quitar el mouse de arriba de algo
    - contextmenu -> al hacer click derecho
    - onscroll -> al hacer girar la ruedita

    Eventos de teclado:
    - onkeypress -> al mantener una tecla presionada
    - onkeydown -> al teclear
    - onkeyup -> al soltar una tecla

    Eventos del DOM:
    - DOMContentLoaded -> al recargar la pagina
    - onload -> al cargar el documento

    Eventos de formulario:
    - onsubmit -> cuando el formulario detecta que clickeaste el boton de enviar (type subtmit)
    - onchange -> cuando se detecta que interactuas con un elemento de formulario
*/


// const $button = document.querySelector('button');

// addEventListener()

// document.addEventListener("DOMContentLoaded", () => console.log("me gusta el pancito"))


/****************** COUNTER STRIKE *****************/
// Los clicks deben ser en el documento
// Debo configurar teclas de teclado para
// moverme y otras acciones

const $btnGo = document.createElement("button");
$btnGo.textContent = "Go Go Go!";
document.body.appendChild($btnGo);

let currentWeapon = "Cuchi"

$btnGo.addEventListener("click", () => {
    const audio = new Audio("/11_Eventos/assets/audios/gogogo.mp3")
    audio.play();
})

document.addEventListener("click", () => {
    console.log("Dispara")
})
document.addEventListener("contextmenu", () => {
    if(currentWeapon === "Cuchi") {
        console.log("Corte transversal")
    } else if(currentWeapon === "Glock"){
        console.log("Amplia mira")
    } else if(currentWeapon === "Magnum") {
        console.log("Amplia mira")
    } else {
        console.log("Cargando...")
        setTimeout(() => {
            console.log("Bomb has been planted!!!")
            const audio = new Audio("/11_Eventos/assets/audios/bombhasbeenplanted.mp3")
            audio.play();
        }, 3000);
    }
})

window.addEventListener("keydown", (event) => {
    switch(event.key){
        case "w":
            console.log("Adelante")
            break;
        case "s":
            console.log("Atras")
            break;
        case "a":
            console.log("Izquierda")
            break;
        case "d":
            console.log("Derecha")
            break;
        case "r":
            console.log("Recarga")
            break;
        case "q":
            if(currentWeapon === "Cuchi"){
                currentWeapon = "Glock"
            } else if(currentWeapon === "Glock"){
                currentWeapon = "Magnum"
            } else if(currentWeapon === "Magnum") {
                currentWeapon = "Bomba"
            } else {
                currentWeapon = "Cuchi"
            }
            console.log(`Arma actual: ${currentWeapon}`)
            break;
        case " ": 
            console.log("Salta")
            break;
    }
})


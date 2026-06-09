//////////////////// DOM ////////////////////

/* 
    DOM significa Document Object Model.

    Por que para JavaScript la estructura HTML es un objeto gigante.

    Y para comunicarnos con cada elemento y atributo vamos a anidar como si estuvieramos
    interactuando con objetos.

    Ejemplo:
    Si quiero comunicarme con un parrafo guardo una referencia de ese parrafo en
    una variable. 

    Como -> const image = <img>

    image.src = "https://www.google.com/images/branding/googlelogo/1x/googlelogo_color_272x92dp.png"
    image.alt = "Google Logo"

    Para comunicarme con elementos del DOM voy a utilizar funciones nativas de la
    API del navegador que me permite conectarme a travez de selectores.
*/

// document es el objeto que hace referencia al DOM

// // Me comunico con la etiqueta Doctype
// console.log(document.doctype)
// // Me comunico con la etiqueta html
// console.log(document.documentElement)
// // Me comunico con la etiqueta head
// console.log(document.head)
// // Me comunico con la etiqueta body
// console.log(document.body)

// ¿Como me comunico con la section?

// getElementsByTagName -> Devuelve una colección de elementos con el mismo nombre de etiqueta
// getElementsByClassName -> Devuelve una colección de elementos con el mismo nombre de clase
// getElementById -> Devuelve un elemento con el mismo id

// querySelector -> Devuelve el primer elemento que coincida con el selector
// querySelectorAll -> Devuelve una colección de elementos que coincidan con el selector

// querySelector funcione para tagname -> document.querySelector("section")
// querySelector funcione para classname -> document.querySelector(".grupo")
// querySelector funcione para id -> document.querySelector("#titulo")

// const sections = document.querySelectorAll("section")

// sections.forEach(section => {
//     section.innerHTML = `<h2>Titulo de seccion</h2>`
// })

// const bgColor = "green"

// const $enlace = document.querySelector("a");

// $enlace.href = "https://www.google.com";
// $enlace.className = "enlace-google";
// $enlace.style.backgroundColor = bgColor;

// Proyecto Pokemon Cards

const pokemons = [
  {
    id: 1,
    name: "Bulbasaur",
    type: "Grass/Poison",
    bgColor: "#78C850",
    img: "https://assets.pokemon.com/assets/cms2/img/pokedex/full/001.png",
  },
  {
    id: 2,
    name: "Ivysaur",
    type: "Grass/Poison",
    bgColor: "#78C850",
    img: "https://assets.pokemon.com/assets/cms2/img/pokedex/full/002.png",
  },
  {
    id: 3,
    name: "Venusaur",
    type: "Grass/Poison",
    bgColor: "#78C850",
    img: "https://assets.pokemon.com/assets/cms2/img/pokedex/full/003.png",
  },
  {
    id: 4,
    name: "Charmander",
    type: "Fire",
    bgColor: "#F08030",
    img: "https://assets.pokemon.com/assets/cms2/img/pokedex/full/004.png",
  },
  {
    id: 5,
    name: "Charmeleon",
    type: "Fire",
    bgColor: "#F08030",
    img: "https://assets.pokemon.com/assets/cms2/img/pokedex/full/005.png",
  },
  {
    id: 6,
    name: "Charizard",
    type: "Fire/Flying",
    bgColor: "#F08030",
    img: "https://assets.pokemon.com/assets/cms2/img/pokedex/full/006.png",
  },
  {
    id: 7,
    name: "Squirtle",
    type: "Water",
    bgColor: "#6890F0",
    img: "https://assets.pokemon.com/assets/cms2/img/pokedex/full/007.png",
  },
  {
    id: 8,
    name: "Wartortle",
    type: "Water",
    bgColor: "#6890F0",
    img: "https://assets.pokemon.com/assets/cms2/img/pokedex/full/008.png",
  },
  {
    id: 9,
    name: "Blastoise",
    type: "Water",
    bgColor: "#6890F0",
    img: "https://assets.pokemon.com/assets/cms2/img/pokedex/full/009.png",
  },
  {
    id: 10,
    name: "Caterpie",
    type: "Bug",
    bgColor: "#A8B820",
    img: "https://assets.pokemon.com/assets/cms2/img/pokedex/full/010.png",
  },
];

const d = document;

const $cards = d.querySelector(".cards");

// Recorro la base de datos de pokemons
pokemons.forEach(pokemon => {
    // Creo la plantilla de la card
   const $card = d.createElement('div');
   // Le pongo una clase
   $card.className = "card";
   // Le inserto la plantilla de elementos y sus valores dinamicos
   $card.innerHTML = `
        <img src=${pokemon.img} alt=${pokemon.name} width="150">
        <h3>${pokemon.name}</h3>
        <h4>${pokemon.type}</h4>
   `
   // Le inserto fondo de color dinamico
   $card.style.backgroundColor = pokemon.bgColor
   // Inserto la card en la seccion
   $cards.appendChild($card);
})
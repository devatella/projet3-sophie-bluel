import { isUserLoggedIn, deleteToken} from "./user.js";
import { modalListener } from "./modal.js";
import { isModalOpen } from "./modal.js";

// Récupération des images depuis l'API Swagger :
let reponse = await fetch("http://localhost:5678/api/works");
const works = await reponse.json();
//console.log(works)

// Récupération de l'élément du DOM qui accueillera les images :
const portfolioSection = document.querySelector(".gallery");

function addWorks(works) {
    for (let i = 0; i < works.length; i++) {

        const figureElement = document.createElement("figure");
        const imageElement = document.createElement("img");
        imageElement.src = works[i].imageUrl;
        const nameElement = document.createElement("figcaption");
        nameElement.innerText = works[i].title;
        figureElement.appendChild(imageElement)
        figureElement.appendChild(nameElement)
        portfolioSection.appendChild(figureElement)
    }
}
addWorks(works) //Appel de la fonction

reponse = await fetch("http://localhost:5678/api/categories");
const categories = await reponse.json();

// Je récupère l'élément du DOM qui accueillera les filtres :
const filtersDiv = document.querySelector(".filters");


// Je teste l'évènement clic (e) :
function myFilterFunction(e) {
    console.log("click") // Ca marche, le texte s'affiche
    // Méthodologie d'écriture de fonction plus moderne :
    // const myFilterFunction = (e) => {
    //     console.log("test click")}

    // 1. Je définie ce qu'est une catégorie :
    const myCategory = e.target.innerText; // correspond à ce que j'obtiens quand je clique sur le bouton d'une catégorie
    console.log(`Ma categorie quand je clique sur le bouton : ${myCategory}`) // Ca marche, le texte s'affiche


    // 2. Je définie les travaux (variable) qui devront être affichés selon leur catégorie :
    let newWorks = works; // if (myCategory === "Tous") {
    // newWorks en blanc car cette variable n'est pas une constante
    if (myCategory !== "Tous") {
        newWorks = works.filter((work)=> work.category.name === myCategory) // La méthode filter applique la fonction sur chaque élément du tableau
    } // en orange : les paramètres de la fonction
    console.log(newWorks) // Ca marche, le texte s'affiche

    // 3. Vider la galerie sur le front-end :
    portfolioSection.innerHTML = ""; // innerHTML permet de sélectionner toutes les balises à l'intérieur de la div

    // 4. Fonction pour ajouter tous les travaux filtrés du tableau :
    addWorks(newWorks); // J'appelle la fonction une deuxième fois

}

function addButtons(categories) {
    let tousButton = document.createElement("button");
    tousButton.classList.add("filter"); // Pour ajouter une classe css depuis js
    tousButton.innerText = "Tous" // sélectionne le texte à l'intérieur de l'élément

    tousButton.addEventListener("click", myFilterFunction); // Je vais décrire ensuite myFilterFunction dans le bloc au-dessus afin de pouvoir l'appeler ici
    // Autrement, avec la fonction fléchée, on écrit :
    // tousButton.addEventListener("click", (e) => { console.log("test click") })

    filtersDiv.appendChild(tousButton);

    for (let i = 0; i < categories.length; i++) {
        const newButton = document.createElement("button");
        newButton.classList.add("filter");
        newButton.innerText = categories[i].name;
        filtersDiv.appendChild(newButton)
    
        newButton.addEventListener("click", myFilterFunction);
    }
}

console.log("lecture réussie")
if (isUserLoggedIn()) {
    // si l'utilisateur est connecté ... 
    console.log("user logged in")
    const ribbonElement = document.querySelector(".black-ribbon");
    ribbonElement.style.display = 'flex';
    const modifyButtonElement = document.querySelector(".invisible-div button");
    modifyButtonElement.style.display = 'flex';
    const loginElement = document.querySelector(".loginButton");
    loginElement.innerText = "logout";
    loginElement.addEventListener("click", (event) => {deleteToken(event)});
    modalListener();
} else {
    addButtons(categories);
} 

function addListenerEditionMode() {
    const editionModeButton = document.querySelector(".black-ribbon button");
    editionModeButton.addEventListener("click", (event) => {
        console.log("modeEditionButton click")
    })
}
addListenerEditionMode();


// To display the gallery of the modal :

// The modal must be open :

// Add the gallery of the modal

const modalGallerySection = document.querySelector(".modal-gallery");

function modalGalleryWorks(works) {
    // Get the DOM that will host the images
for (let i = 0; i < works.length; i++) {
    const figureElement2 = document.createElement("figure");
    figureElement2.classList.add("modal-gallery-figure")
    const imageElement2 = document.createElement("img");
    imageElement2.src = works[i].imageUrl;
    imageElement2.classList.add("modal-gallery-image")
    const nameElement2 = document.createElement("figcaption");
    nameElement2.innerText = works[i].title;
    nameElement2.classList.add("modal-gallery-figcaption")
    figureElement2.appendChild(imageElement2);
    figureElement2.appendChild(nameElement2);
    modalGallerySection.appendChild(figureElement2);
    }
}

const modalFormSection = document.querySelector(".modal-form");
function diplayModalForm() {
    modalFormSection.style.display = "block";
}

if (isModalOpen()) {
modalGalleryWorks(works);
}



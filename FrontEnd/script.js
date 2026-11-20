console.log("hello");

// Récupération des images depuis l'API Swagger
let reponse = await fetch("http://localhost:5678/api/works");
const works = await reponse.json();

// TODO : check errors

console.log(works)

// Récupération de l'élément du DOM qui accueillera les images
const portfolioSection = document.querySelector(".gallery");

function addWorks(works) {
    for (let i = 0; i < works.length; i++) {

        const figureElement = document.createElement("figure");
        // exemple : work[i].imageUrl
        const imageElement = document.createElement("img");
        imageElement.src = works[i].imageUrl;
        const nameElement = document.createElement("figcaption");
        nameElement.innerText = works[i].title;
        figureElement.appendChild(imageElement)
        figureElement.appendChild(nameElement)
        //On rattache le travail à la galerie 
        portfolioSection.appendChild(figureElement)
    }
}
addWorks(works)
/*Appel de la fonction

// ETP 3 : Ajouter des filtres
// 1. Créer les balises pour ajouter les filtres
// section avec classe filtres
// 4 boutons qui doivent avoir la même misen en forme que Envoyer du formulaire
// utiliser flexbox pour aligner les filtres
*/

reponse = await fetch("http://localhost:5678/api/categories");
const categories = await reponse.json();

const filtersDiv = document.querySelector(".filters");
/*console.log(filtersDiv)*/

function addButtons(categories) {
    let tousButton = document.createElement("button");
    tousButton.classList.add("filter");
    tousButton.innerText = "Tous"
    filtersDiv.appendChild(tousButton);

    for (let i = 0; i < categories.length; i++) {
        const newButton = document.createElement("button");
        newButton.classList.add("filter");
        newButton.innerText = categories[i].name;
        filtersDiv.appendChild(newButton)
    }
}
addButtons(categories)

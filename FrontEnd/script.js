console.log("hello");

// Récupération des images depuis l'API Swagger
const reponse = await fetch("http://localhost:5678/api/works");
const works = await reponse.json();

// TODO : check errors

console.log(works)

// Récupération de l'élément du DOM qui accueillera les images
const portfolioSection = document.querySelector(".gallery");

/*
// Ajout d'une image TEST
const imageTest = works[6]
const  imagesTest = document.createElement("img");

// Création d’une balise parent
const figureElement = document.createElement("figure");

// Création des balises enfants
const imageElement = document.createElement("img");
imageElement.src = imageTest.imageUrl;
const nameElement = document.createElement("figcaption");
nameElement.innerText = imageTest.title;

figureElement.appendChild(imageElement)
figureElement.appendChild(nameElement)

portfolioSection.appendChild(figureElement)
*/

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
//Appel de la fonction
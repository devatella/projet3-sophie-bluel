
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
    

// ETP 3 : Ajouter les filtres


    // 1. Créer les balises pour ajouter les filtres

// J'utilise fetch pour récupérer le bon tableau dans l'APISwagger :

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
addButtons(categories)


// ETAPE 4 >> Travail restant, non réalisé :
    // 4 boutons à mettre en forme comme le bouton Envoyer du formulaire

// ETAPE 5.1 >> Intégrer la page de login sans la rendre fonctionnelle

// ETAPE 5.2 >> Rendre le formulaire de connexion fonctionnel càd :

    // Questions à se poser :
        // Quel type de requête me permet d’envoyer les valeurs des entrées de mon formulaire ?
        // Si la combinaison utilisateur - mot de passe est correcte, comment rediriger vers la page d’accueil et s’assurer que la configuration est maintenue ?
        // Si la combinaison est fausse, comment prévenir l’utilisateur ? 
    
    // // Objectifs :
        // Créer une fonction pour rediriger l'utilisateur vers la page d'accueil quand la connexion est confirmée
        // Créer une fonction avec un message d'erreur quand les informations utilisateur / mot de passe ne sont pas corrects


// ETAPE 5.3 >> Afficher la page d'accueil lors d'une connexion :
    // Question à se poser :
        // Comment afficher/cacher des éléments dynamiquement et simplement ?
        // Comment vérifier si une connexion est active ou pas ?

    // Objectifs : Modifier la page d’accueil avec un affichage différent :
        // Le bandeau noir en haut avec la mention « mode édition »
        // Dans le menu de navigation l’item « login » est devenu « logout »
        // La déconnexion est fonctionnelle
        // Les filtres ne s’affichent pas
        // Un bouton de modification est affiché.  


// ETAPE 6 >> Afficher la page d'accueil lors d'une connexion :
    // Questions à se poser sur la maquette :
        // Que doit contenir ma modale ? 
        // Quelles actions dois-je pouvoir entreprendre ? 
        // Quels sont les zones statiques et dynamiques de la modale ? 

    // Objectifs /
        // La fenêtre modale fonctionnelle avec les 2 zones (une pour la gallerie permettant la suppression, l’autre pour le formulaire permettant l’ajout de travaux).
        // La modale doit pouvoir se déclencher au clic sur le bouton Modifier, et se refermer au clic sur la croix ou en dehors de la modale.
        // Lors d’un clic sur le bouton « Ajouter une photo » la zone du formulaire doit s’afficher.
        // Lors d’un clic sur la flèche de retour (en haut à gauche) la modale affiche la zone de la galerie.


// ETAPE 7 >> Supprimer les travaux existants :
    // Questions à se poser :
        // Faites bien attention à la requête.
        // Regardez le document Swagger et demandez-vous : comment construire ma requête fetch pour supprimer un élément ? 

    // Objectif : Créer la possibilité de supprimer un des travaux de l’architecte.


// ETAPE 8.1 >> Ajouter un nouveau projet : envo d'un projet à l'API via le formulaire d'ajout :
    // Questions à se poser :
        // Avant d’envoyer les informations via le fetch, pensez à vérifier : 
        // Est-ce que j’ai bien toutes les informations nécessaires à l’envoi d’une nouvelle entrée ?
        // Est-ce que je vais envoyer les données, via le fetch, dans le bon format ou avec les propriétés attendue par l’API

    // Objectifs :
        // La sélection d’une nouvelle image déclenche une preview.
        // Les catégories sont récupérées dynamiquement de puis les données de l’API 
        // Un message d’erreur si le formulaire n’est pas correctement rempli. 
        // Une réponse de l’API si le formulaire est correctement envoyé.
        // Pour tester, si je recharge la page, le nouveau projet doit s’afficher dans la galerie de la page d’accueil


// ETAPE 8.2 >> Ajouter un nouveau projet : traitement de la réponse de l'API pour afficher dynamiquement la nouvelle image de la modale

    // Objectif : L’ajout dynamique du projet dans la galerie après l’envoi du formulaire


// ETAPE 9 >> Vérifier l'ensemble du projet et le traitement des erreurs dans les formulaires :
    
    // Questions à se poser au moment du test :
        // Comment se comportent mes formulaires si j’entre des données erronées ? 
        // Est-ce que le visuel correspond aux attentes de la maquette ? 
        //Comment la mise à jour de l’interface est-elle gérée quand je dois ajouter ou supprimer des éléments du DOM ?

    // Objectif : un projet testé et validé prêt pour la soutenance



function ajoutListenerModeEdition() {
    const modeEditionButton = document.querySelector(".black-ribbon button");
    modeEditionButton.addEventListener("click", (event) => {
        console.log("modeEditionButton click")
    })
}

ajoutListenerModeEdition();

function isConnected () {
    const connected = true; // check token
    if (connected) {
        const loginElement = document.querySelector(".loginButton")
        loginElement.innerText = "logout";
    }
}

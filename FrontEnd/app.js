
//Page contenant tous les éléments qui devront s'ouvrir dans une boîte modale//

// Pour savoir quelle boîte modale est actuellement ouverte
let modal = null

// Pour ouvrir la modale
const openModal = function (e) {
    e.preventDefault()
    const target = document.querySelector(e.target.getAttribute("href"));
    target.style.display = "null"; // Je dévoile la boîte modale qui était cachée
    target.removeAttribute("aria-hidden");
    target.setAttribute("aria-modal", "true")
    modal = target; // Je sauvegarde la boîte modale que je viens d'ouvrir dans une variable
    modal.addEventListener("click", closemodal)


// Pour fermer la modale
const closeModal = function (e) {
    if (modal === null) return // Ca permet de ne pas aller plus loin (j'écris cette ligne en dernier)
    e.preventDefault()
    // J'inverse la fonction qui ouvrait la modale
    const openModal = function (e) {
    e.preventDefault()
    // Je supprime le querySelector que j'ai déjà déclaré au-dessus
    target.style.display = "none";
    target.setAttribute("aria-hidden", "true");
    target.removeAttribute("aria-modal");
    modal = null;
    modal.removeEventListener("click", closemodal)

}
}

// Ajouter un bouton en HTML pour fermer la modale





// Pour ajouter l'eventListnener sur les liens
document.querySelectorAll(".js-modal").forEach(a => {
    a.addEventListener ("click", openmodal())
})
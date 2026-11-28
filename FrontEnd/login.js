
// MON WORKFLOW :
    // l'utilisateur clique sur Submit pour faire une demande de connexion :
                // Je crée un event listener pour submit
                // J'empêche ma page de se recharger par défaut au moment du Submit
                // Je crée l'objet qui constitue la charge utile de ma requête
                // J'envoie ma requête

                // Fonction 3 : condition if else
                    // - soit l'API accepte
                    // - soit l'API refuse

                // Si les données sont vraies, alors il faut recevoir le token et le stocker dans un répertoire de stockage
                // Si les données sont fausses, il ne faut pas envoyer de token et afficher un message dans la page
                


// ECRITURE DU CODE JS :

// Je déroule les actions à réaliser :

                                    // 2. Traitement de la demande par l'API

function ajoutListenerEnvoyerId() {
   const formulaireId = document.querySelector(".formulaire-id");
   formulaireId.addEventListener("submit", async (event) => {

    // Désactivation du comportement par défaut du formulaire
        event.preventDefault();

    // Création de l’objet des identifiants saisis par l'utilisateur
        const idSaisis = {
            email: "sophie.bluel@test.tld",//parseInt(event.target.querySelector("[name=email]").value),
            password: "S0phie" //event.target.querySelector("[name=password").value,
        };

        // Création de la charge utile au format JSON
        const chargeUtile = JSON.stringify(idSaisis);

        const envoyerIdSaisis = await fetch("http://localhost:5678/api/users/login",
        {
                method : "post",
                headers : {"Content-type" : "application/json"},
                body : chargeUtile
        });


        if (envoyerIdSaisis.ok) {
            const data = await envoyerIdSaisis.json();
            console.log(data);
        } else {
            console.log("req error");
        }

    })
}

ajoutListenerEnvoyerId();





import { storeToken } from "./user.js";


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
            // console.log(data);
            storeToken(data);
            window.location.href = "index.html";

        } else {
            console.log("req error");
        }
    })
}

ajoutListenerEnvoyerId();





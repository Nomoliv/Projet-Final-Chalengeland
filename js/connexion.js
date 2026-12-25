
const formulaire = document.getElementById("formConnexion");
const message = document.getElementById("message");

formulaire.addEventListener("submit", async (event) => {
    event.preventDefault();

    const courriel = document.getElementById("courriel").value.trim();
    const mot_de_passe = document.getElementById("mot_de_passe").value;

    try {
        const reponse = await fetch(
            "http://localhost:3000/api/utilisateurs/connexion",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    courriel,
                    mot_de_passe
                })
            }
        );

        const resultat = await reponse.json();

        message.textContent = resultat.message;

        if (reponse.ok) {
            message.style.color = "green";

            localStorage.setItem(
                "utilisateur",
                JSON.stringify(resultat.utilisateur)
            );

            setTimeout(() => {
                window.location.href = "index.html";
            }, 1500);
        } else {
            message.style.color = "red";
        }

    } catch (erreur) {
        console.error(erreur);
        message.textContent = "Impossible de contacter le serveur.";
        message.style.color = "red";
    }
});


const affichageVies = document.getElementById("vies");
const affichageNumero = document.getElementById("numero-question");
const affichageQuestion = document.getElementById("question");
const choixReponses = document.querySelectorAll(".choix");

const boutonValider = document.getElementById("valider");
const boutonSuivant = document.getElementById("suivant");
const boutonQuitter = document.getElementById("quitter");
const affichageResultat = document.getElementById("resultat");

const banqueQuestions = [
    {
        question: "Combien de races différentes composent Ichigo ?",
        choix: ["3", "4", "5", "6"],
        reponse: "5"
    },
    {
        question: "Qui possède le Bankai Shatatsu Karagara Shigarami no Tsuji ?",
        choix: [
            "Ichibe Hyosube",
            "Oetsu Nimaiya",
            "Senjumaru Shutara",
            "Kirio Hikifune"
        ],
        reponse: "Senjumaru Shutara"
    },
    {
        question: "Qui est considéré comme le capitaine le plus puissant du Gotei 13 ?",
        choix: [
            "Byakuya Kuchiki",
            "Toshiro Hitsugaya",
            "Genryusai Yamamoto",
            "Sajin Komamura"
        ],
        reponse: "Genryusai Yamamoto"
    }
];

let numeroQuestion = 0;
let reponseChoisie = "";
let nombreBonnesReponses = 0;
let dejaValidee = false;
let salleTerminee = false;

let vies = sessionStorage.getItem("vies") !== null
    ? Number(sessionStorage.getItem("vies"))
    : 3;

let score = Number(sessionStorage.getItem("score")) || 0;

if (!Number.isFinite(vies) || vies <= 0) {
    vies = 3;
    score = 0;
}

function sauvegarderStatistiques() {
    sessionStorage.setItem("vies", vies);
    sessionStorage.setItem("score", score);
}

function afficherVies() {
    affichageVies.textContent = vies;
    sauvegarderStatistiques();
}

function afficherQuestion() {
    const questionActuelle = banqueQuestions[numeroQuestion];

    affichageNumero.textContent =
        "Question " + (numeroQuestion + 1) + " sur 3";

    affichageQuestion.textContent = questionActuelle.question;

    reponseChoisie = "";
    dejaValidee = false;

    choixReponses.forEach((bouton, index) => {
        bouton.textContent = questionActuelle.choix[index];
        bouton.disabled = false;
        bouton.hidden = false;
        bouton.classList.remove("selectionne");
    });

    boutonValider.disabled = true;
    boutonValider.hidden = false;
    boutonSuivant.hidden = true;
    boutonQuitter.hidden = true;

    affichageResultat.textContent = "";
}

choixReponses.forEach((bouton) => {
    bouton.addEventListener("click", () => {
        if (dejaValidee || salleTerminee) return;

        choixReponses.forEach((b) => {
            b.classList.remove("selectionne");
        });

        bouton.classList.add("selectionne");
        reponseChoisie = bouton.textContent.trim();

        boutonValider.disabled = false;
    });
});

boutonValider.addEventListener("click", () => {
    if (!reponseChoisie || dejaValidee || salleTerminee) return;

    dejaValidee = true;

    const questionActuelle = banqueQuestions[numeroQuestion];

    choixReponses.forEach((bouton) => {
        bouton.disabled = true;
    });

    boutonValider.disabled = true;

    if (reponseChoisie === questionActuelle.reponse) {
        nombreBonnesReponses++;

        affichageResultat.textContent = "Bonne réponse !";
    } else {
        affichageResultat.textContent =
            "Mauvaise réponse ! La bonne réponse était : " +
            questionActuelle.reponse;

        terminerSalleSecrete(false);
        return;
    }

    boutonSuivant.hidden = false;
});

boutonSuivant.addEventListener("click", () => {
    if (!dejaValidee || salleTerminee) return;

    numeroQuestion++;

    if (numeroQuestion < banqueQuestions.length) {
        afficherQuestion();
    } else {
        terminerSalleSecrete(true);
    }
});

function terminerSalleSecrete(reussite) {
    if (salleTerminee) return;

    salleTerminee = true;

    boutonValider.hidden = true;
    boutonSuivant.hidden = true;

    choixReponses.forEach((bouton) => {
        bouton.hidden = true;
        bouton.disabled = true;
    });

    if (reussite && nombreBonnesReponses === 3) {
        vies += 2;

        affichageResultat.textContent =
            "Félicitations ! Tu as réussi les 3 questions ! " +
            "Tu gagnes 2 vies supplémentaires.";
    } else {
        affichageResultat.textContent =
            "La salle secrète se referme. Tu ne perds aucune vie.";
    }

    afficherVies();

    boutonQuitter.hidden = false;
}

boutonQuitter.addEventListener("click", () => {
    sauvegarderStatistiques();
    window.location.href = "serpent.html";
});

afficherVies();
afficherQuestion();

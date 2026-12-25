
const affichageVies = document.getElementById("vies");
const affichageScore = document.getElementById("score");
const affichageTemps = document.getElementById("temps");

const boutonCommencer = document.getElementById("commencer");
const affichageNumero = document.getElementById("numero-question");
const affichageType = document.getElementById("type-question");
const affichageQuestion = document.getElementById("question");
const choixReponses = document.querySelectorAll(".choix");
const boutonValider = document.getElementById("valider");
const boutonSuivant = document.getElementById("suivant");
const affichageResultat = document.getElementById("resultat");

const choixSalleSecrete = document.getElementById("choixSalleSecrete");
const boutonEntrerSalleSecrete = document.getElementById("entrerSalleSecrete");
const boutonPasserSalleSecrete = document.getElementById("passerSalleSecrete");

const API = "http://localhost:3000/api";
const partieId = sessionStorage.getItem("partieId");

const banqueQuestions = [
    {
        id: 21,
        type: "Énigme",
        question: "Je peux être cassé sans être touché. Qui suis-je ?",
        choix: ["Un verre", "Une promesse", "Un mur", "Un arbre"],
        reponse: "Une promesse"
    },
    {
        id: 22,
        type: "Code secret",
        question: "Avec le code A=1, B=2, C=3, que signifie 3-1-6-5 ?",
        choix: ["CAFE", "FACE", "ACFE", "CEFA"],
        reponse: "CAFE"
    },
    {
        id: 23,
        type: "Message codé",
        question: "Si chaque lettre avance d'une place dans l'alphabet, que devient le mot CHAT ?",
        choix: ["DIBU", "BGZS", "CHBU", "DHAU"],
        reponse: "DIBU"
    },
    {
        id: 24,
        type: "Énigme",
        question: "Plus je grandis, moins tu me vois. Qui suis-je ?",
        choix: ["L'obscurité", "Le soleil", "Une montagne", "Une lampe"],
        reponse: "L'obscurité"
    },
    {
        id: 25,
        type: "Code secret",
        question: "Avec A=1, B=2, C=3, que signifie 2-15-14 ?",
        choix: ["BON", "BOA", "DON", "BOL"],
        reponse: "BON"
    },
    {
        id: 26,
        type: "Message codé",
        question: "Si chaque lettre recule d'une place, que devient le mot DBU ?",
        choix: ["CAT", "EAU", "BAT", "ABC"],
        reponse: "CAT"
    },
    {
        id: 27,
        type: "Énigme",
        question: "J'ai des villes, mais pas de maisons. J'ai des rivières, mais pas d'eau. Qui suis-je ?",
        choix: ["Une carte", "Un livre", "Une forêt", "Une photo"],
        reponse: "Une carte"
    },
    {
        id: 28,
        type: "Code secret",
        question: "Avec A=1, B=2, C=3, que signifie 12-21-14-5 ?",
        choix: ["LUNE", "SOLE", "LAME", "LIRE"],
        reponse: "LUNE"
    }
];

let questions = [];
let numeroQuestion = 0;

let vies = sessionStorage.getItem("vies") !== null
    ? Number(sessionStorage.getItem("vies"))
    : 3;

let score = Number(sessionStorage.getItem("score")) || 0;

let tempsRestant = 300;
let chronometre = null;
let reponseChoisie = "";
let aucuneErreur = true;
let etapeCommencee = false;
let etapeTerminee = false;
let dejaValidee = false;

if (!Number.isFinite(vies) || vies <= 0) {
    vies = 3;
    score = 0;
}

function melangerQuestions(liste) {
    return [...liste].sort(() => Math.random() - 0.5);
}

function choisirQuestions() {
    return melangerQuestions(banqueQuestions).slice(0, 5);
}

function sauvegarderStatistiques() {
    sessionStorage.setItem("vies", vies);
    sessionStorage.setItem("score", score);
}

async function sauvegarderPartie(etape = 2, statut = "en_cours") {
    if (!partieId) {
        console.error("Aucune partie en cours.");
        return;
    }

    try {
        const reponse = await fetch(`${API}/parties/${partieId}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                score: score,
                vies: vies,
                etape_actuelle: etape,
                statut: statut
            })
        });

        if (!reponse.ok) {
            throw new Error("Erreur lors de la sauvegarde de la partie.");
        }
    } catch (erreur) {
        console.error(erreur);
    }
}

async function enregistrerReponse(question, reponse, correcte) {
    if (!partieId) {
        console.error("Aucune partie associée à cette réponse.");
        return;
    }

    try {
        const resultat = await fetch(`${API}/reponses`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                partie_id: Number(partieId),
                question_id: question.id,
                reponse_donnee: reponse,
                est_correcte: correcte,
                points_obtenus: correcte ? 10 : 0
            })
        });

        if (!resultat.ok) {
            throw new Error("Erreur lors de l'enregistrement de la réponse.");
        }
    } catch (erreur) {
        console.error(erreur);
    }
}

function mettreAJourStatistiques() {
    affichageVies.textContent = vies;
    affichageScore.textContent = score;
    sauvegarderStatistiques();
}

function afficherTemps() {
    const minutes = Math.floor(tempsRestant / 60);
    const secondes = tempsRestant % 60;

    affichageTemps.textContent =
        String(minutes).padStart(2, "0") + ":" +
        String(secondes).padStart(2, "0");
}

function afficherQuestion() {
    const questionActuelle = questions[numeroQuestion];

    affichageNumero.textContent =
        "Question " + (numeroQuestion + 1) + " sur " + questions.length;

    affichageType.textContent = "Type : " + questionActuelle.type;
    affichageQuestion.textContent = questionActuelle.question;

    choixReponses.forEach((bouton, index) => {
        bouton.hidden = false;
        bouton.textContent = questionActuelle.choix[index];
        bouton.disabled = false;
        bouton.classList.remove("selectionne");
    });

    reponseChoisie = "";
    dejaValidee = false;

    boutonValider.hidden = false;
    boutonValider.disabled = true;
    boutonSuivant.hidden = true;

    affichageResultat.textContent = "";
}

async function recommencerAventure() {
    clearInterval(chronometre);

    vies = 3;
    score = 0;

    sessionStorage.setItem("vies", 3);
    sessionStorage.setItem("score", 0);

    await sauvegarderPartie(1, "en_cours");

    alert("Tu as perdu toutes tes vies ! Tu recommences l'aventure depuis l'étape 1.");

    window.location.href = "étape1.html";
}

function commencerChronometre() {
    clearInterval(chronometre);

    chronometre = setInterval(async () => {
        if (!etapeCommencee || etapeTerminee) {
            clearInterval(chronometre);
            return;
        }

        tempsRestant--;
        afficherTemps();

        if (tempsRestant <= 0) {
            clearInterval(chronometre);

            vies--;
            aucuneErreur = false;
            etapeCommencee = false;

            mettreAJourStatistiques();

            if (vies <= 0) {
                await recommencerAventure();
                return;
            }

            await sauvegarderPartie(2);

            numeroQuestion = 0;
            tempsRestant = 300;
            afficherTemps();

            boutonCommencer.hidden = false;
            boutonCommencer.textContent = "Recommencer l'étape";

            choixSalleSecrete.hidden = true;

            boutonValider.disabled = true;
            boutonSuivant.hidden = true;

            choixReponses.forEach(bouton => {
                bouton.disabled = true;
            });

            affichageResultat.textContent =
                "Temps écoulé ! Tu as perdu une vie. Recommence l'étape.";
        }
    }, 1000);
}

async function commencerEtape() {
    if (!partieId) {
        alert("Aucune partie en cours. Recommence depuis l'étape 1.");
        window.location.href = "étape1.html";
        return;
    }

    clearInterval(chronometre);

    questions = choisirQuestions();
    numeroQuestion = 0;
    tempsRestant = 300;
    reponseChoisie = "";
    aucuneErreur = true;
    etapeCommencee = true;
    etapeTerminee = false;
    dejaValidee = false;

    boutonCommencer.hidden = true;
    choixSalleSecrete.hidden = true;

    boutonValider.hidden = false;
    boutonSuivant.hidden = true;

    afficherTemps();
    afficherQuestion();
    mettreAJourStatistiques();

    await sauvegarderPartie(2);

    commencerChronometre();
}

async function terminerEtape() {
    if (etapeTerminee) return;

    etapeTerminee = true;
    etapeCommencee = false;

    clearInterval(chronometre);

    if (aucuneErreur) {
        score += 25;
    }

    if (tempsRestant > 60) {
        score += 10;
    }

    mettreAJourStatistiques();

    await sauvegarderPartie(3);

    affichageNumero.textContent = "Étape 2 terminée !";
    affichageType.textContent = "";

    affichageQuestion.textContent =
        "Bravo ! Tu as réussi les défis du Gardien des Codes Secrets.";

    choixReponses.forEach(bouton => {
        bouton.hidden = true;
        bouton.disabled = true;
    });

    boutonValider.hidden = true;
    boutonSuivant.hidden = true;

    affichageResultat.textContent =
        "Ton score final est de " + score + " points.";

    boutonCommencer.hidden = true;
    choixSalleSecrete.hidden = false;
}

choixReponses.forEach((bouton) => {
    bouton.addEventListener("click", () => {
        if (!etapeCommencee || etapeTerminee || dejaValidee) return;

        choixReponses.forEach((b) => {
            b.classList.remove("selectionne");
        });

        bouton.classList.add("selectionne");
        reponseChoisie = bouton.textContent.trim();

        boutonValider.disabled = false;
    });
});

boutonValider.addEventListener("click", async () => {
    if (!reponseChoisie || !etapeCommencee ||
        etapeTerminee || dejaValidee) {
        return;
    }

    const questionActuelle = questions[numeroQuestion];
    const correcte = reponseChoisie === questionActuelle.reponse;

    dejaValidee = true;

    choixReponses.forEach((bouton) => {
        bouton.disabled = true;
    });

    boutonValider.disabled = true;

    await enregistrerReponse(
        questionActuelle,
        reponseChoisie,
        correcte
    );

    if (correcte) {
        score += 10;

        affichageResultat.textContent =
            "Bonne réponse ! +10 points.";
    } else {
        vies--;
        aucuneErreur = false;

        affichageResultat.textContent =
            "Mauvaise réponse ! La bonne réponse était : " +
            questionActuelle.reponse;
    }

    mettreAJourStatistiques();

    if (vies <= 0) {
        await sauvegarderPartie(2);
        await recommencerAventure();
        return;
    }

    await sauvegarderPartie(2);

    boutonSuivant.hidden = false;
});

boutonSuivant.addEventListener("click", async () => {
    if (!etapeCommencee || etapeTerminee || !dejaValidee) {
        return;
    }

    numeroQuestion++;

    if (numeroQuestion < questions.length) {
        afficherQuestion();
    } else {
        await terminerEtape();
    }
});

boutonCommencer.addEventListener("click", commencerEtape);

boutonEntrerSalleSecrete.addEventListener("click", async () => {
    sauvegarderStatistiques();
    await sauvegarderPartie(3);
    window.location.href = "sallesecrete.html";
});

boutonPasserSalleSecrete.addEventListener("click", async () => {
    sauvegarderStatistiques();
    await sauvegarderPartie(3);
    window.location.href = "serpent.html";
});

questions = choisirQuestions();

mettreAJourStatistiques();
afficherTemps();

choixReponses.forEach(bouton => {
    bouton.disabled = true;
});

boutonValider.disabled = true;
boutonSuivant.hidden = true;
choixSalleSecrete.hidden = true;

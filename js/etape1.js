const banqueQuestions = [
    {
        id: 1,
        question: "Je suis jaune et je brille dans le ciel. Qui suis-je ?",
        choix: ["La Lune", "Le Soleil", "Une étoile", "Une lampe"],
        reponse: "Le Soleil",
        type: "devinette"
    },
    {
        id: 2,
        question: "J'ai des dents, mais je ne peux pas manger. Qui suis-je ?",
        choix: ["Un peigne", "Un lion", "Un chien", "Un poisson"],
        reponse: "Un peigne",
        type: "devinette"
    },
    {
        id: 3,
        question: "Mon premier est un animal qui miaule. Mon deuxième est le contraire de tard. Mon tout est une grande demeure.",
        choix: ["Cartable", "Château", "Caméra", "Cahier"],
        reponse: "Château",
        type: "charade"
    },
    {
        id: 4,
        question: "Combien font 8 + 7 ?",
        choix: ["12", "14", "15", "16"],
        reponse: "15",
        type: "calcul"
    },
    {
        id: 5,
        question: "Quel mot peux-tu former avec les lettres C, H, A, T ?",
        choix: ["CHAT", "CHUT", "TACH", "HCTA"],
        reponse: "CHAT",
        type: "mot"
    },
    {
        id: 6,
        question: "Je suis un animal qui aboie. Qui suis-je ?",
        choix: ["Un chat", "Un chien", "Un cheval", "Un poisson"],
        reponse: "Un chien",
        type: "devinette"
    },
    {
        id: 7,
        question: "Plus je sèche, plus je deviens mouillé. Qui suis-je ?",
        choix: ["Une serviette", "Un savon", "Un miroir", "Un livre"],
        reponse: "Une serviette",
        type: "devinette"
    },
    {
        id: 8,
        question: "J'ai des aiguilles, mais je ne pique pas. Qui suis-je ?",
        choix: ["Un cactus", "Une horloge", "Une abeille", "Un sapin"],
        reponse: "Une horloge",
        type: "devinette"
    },
    {
        id: 9,
        question: "Je possède des touches, mais je n'ouvre aucune porte. Qui suis-je ?",
        choix: ["Un clavier", "Une clé", "Une fenêtre", "Une serrure"],
        reponse: "Un clavier",
        type: "devinette"
    },
    {
        id: 10,
        question: "Je suis plein de trous, mais je peux retenir l'eau. Qui suis-je ?",
        choix: ["Une éponge", "Un panier", "Un filet", "Un tamis"],
        reponse: "Une éponge",
        type: "devinette"
    },
    {
        id: 11,
        question: "Je peux faire le tour du monde en restant dans un coin. Qui suis-je ?",
        choix: ["Une carte postale", "Un timbre", "Une valise", "Une boussole"],
        reponse: "Un timbre",
        type: "devinette"
    },
    {
        id: 12,
        question: "J'ai un cou, mais pas de tête. Qui suis-je ?",
        choix: ["Une bouteille", "Un arbre", "Un pantalon", "Une chaise"],
        reponse: "Une bouteille",
        type: "devinette"
    },
    {
        id: 13,
        question: "Mon premier est le contraire de froid. Mon deuxième est un animal qui miaule. Mon tout est un animal.",
        choix: ["Chien", "Chat", "Cheval", "Lapin"],
        reponse: "Chat",
        type: "charade"
    },
    {
        id: 14,
        question: "Combien font 12 + 9 ?",
        choix: ["19", "20", "21", "22"],
        reponse: "21",
        type: "calcul"
    },
    {
        id: 15,
        question: "Combien font 6 × 7 ?",
        choix: ["36", "40", "42", "48"],
        reponse: "42",
        type: "calcul"
    },
    {
        id: 16,
        question: "Combien font 50 - 18 ?",
        choix: ["28", "30", "32", "34"],
        reponse: "32",
        type: "calcul"
    },
    {
        id: 17,
        question: "Quel mot peux-tu former avec les lettres R, O, B, E ?",
        choix: ["ROBE", "BORE", "ORBE", "EROB"],
        reponse: "ROBE",
        type: "mot"
    },
    {
        id: 18,
        question: "Quel mot peux-tu former avec les lettres P, O, M, M, E ?",
        choix: ["POMME", "POMPE", "MOMPE", "POEMM"],
        reponse: "POMME",
        type: "mot"
    },
    {
        id: 19,
        question: "Quel mot peux-tu former avec les lettres L, I, V, R, E ?",
        choix: ["LIVRE", "LIVER", "VIRLE", "RIVEL"],
        reponse: "LIVRE",
        type: "mot"
    },
    {
        id: 20,
        question: "Quel mot peux-tu former avec les lettres T, A, B, L, E ?",
        choix: ["TABLE", "BALTE", "BATAL", "TALBE"],
        reponse: "TABLE",
        type: "mot"
    }
];

function melangerQuestions(liste) {
    return [...liste].sort(() => Math.random() - 0.5);
}

function choisirQuestions() {
    const devinettes = melangerQuestions(
        banqueQuestions.filter(q => q.type === "devinette")
    );

    const charades = melangerQuestions(
        banqueQuestions.filter(q => q.type === "charade")
    );

    const mots = melangerQuestions(
        banqueQuestions.filter(q => q.type === "mot")
    );

    return melangerQuestions([
        ...devinettes.slice(0, 3),
        ...charades.slice(0, 1),
        ...mots.slice(0, 1)
    ]);
}

let vies = sessionStorage.getItem("vies") !== null
    ? Number(sessionStorage.getItem("vies"))
    : 3;

let scoreEtape = Number(sessionStorage.getItem("score")) || 0;

if (!Number.isFinite(vies) || vies <= 0) {
    vies = 3;
    scoreEtape = 0;
}

let questions = choisirQuestions();
let questionActuelle = 0;
let reponseChoisie = null;
let dejaValidee = false;
let aucuneErreur = true;
let tempsRestant = 180;
let chronometre = null;
let etapeCommencee = false;
let etapeTerminee = false;
let partieId = sessionStorage.getItem("partieId");

const affichageVies = document.getElementById("vies");
const affichageScore = document.getElementById("score");
const affichageTemps = document.getElementById("temps");
const affichageQuestion = document.getElementById("question");
const affichageNumero = document.getElementById("numero-question");
const affichageResultat = document.getElementById("resultat");
const affichageType = document.getElementById("type-question");

const boutonChoix = document.querySelectorAll(".choix");
const boutonValider = document.getElementById("valider");
const boutonSuivant = document.getElementById("suivant");
const boutonCommencer = document.getElementById("commencer");
const boutonPasserEtape2 = document.getElementById("passerEtape2");
const zoneChoix = document.getElementById("choix-reponses");

async function creerPartie() {
    const utilisateur = JSON.parse(
        localStorage.getItem("utilisateur")
    );

    if (!utilisateur || !utilisateur.id) {
        alert("Tu dois te connecter avant de jouer !");
        window.location.href = "connexion.html";
        return false;
    }

    try {
        const reponse = await fetch(
            "http://localhost:3000/api/parties",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    utilisateur_id: utilisateur.id
                })
            }
        );

        const resultat = await reponse.json();

        if (!reponse.ok) {
            alert(resultat.message || "Impossible de créer la partie.");
            return false;
        }

        partieId = resultat.id;
        sessionStorage.setItem("partieId", partieId);

        return true;

    } catch (erreur) {
        console.error(erreur);
        alert("Impossible de contacter le serveur.");
        return false;
    }
}

async function enregistrerReponse(question, reponse, correcte) {
    if (!partieId) {
        console.error("Aucune partie trouvée.");
        return false;
    }

    try {
        const resultat = await fetch(
            "http://localhost:3000/api/reponses",
            {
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
            }
        );

        const donnees = await resultat.json();

        if (!resultat.ok) {
            console.error(
                donnees.message || "Erreur lors de l'enregistrement de la réponse."
            );
            return false;
        }

        return true;

    } catch (erreur) {
        console.error("Erreur lors de l'enregistrement :", erreur);
        return false;
    }
}

async function sauvegarderPartie(statut = "en_cours", etape = 1) {
    if (!partieId) return;

    try {
        const reponse = await fetch(
            `http://localhost:3000/api/parties/${partieId}`,
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    score: scoreEtape,
                    vies: vies,
                    etape_actuelle: etape,
                    statut: statut
                })
            }
        );

        if (!reponse.ok) {
            console.error("Erreur lors de la sauvegarde.");
        }

    } catch (erreur) {
        console.error("Erreur API :", erreur);
    }
}

function sauvegarderInformations() {
    sessionStorage.setItem("vies", vies);
    sessionStorage.setItem("score", scoreEtape);
}

function afficherTemps() {
    const minutes = Math.floor(tempsRestant / 60);
    const secondes = tempsRestant % 60;

    affichageTemps.textContent =
        `${String(minutes).padStart(2, "0")}:${String(secondes).padStart(2, "0")}`;
}

function afficherStatistiques() {
    affichageVies.textContent = vies;
    affichageScore.textContent = scoreEtape;
    sauvegarderInformations();
}

function afficherQuestion() {
    const question = questions[questionActuelle];

    reponseChoisie = null;
    dejaValidee = false;

    affichageQuestion.textContent = question.question;
    affichageNumero.textContent =
        `Question ${questionActuelle + 1} sur ${questions.length}`;

    if (question.type === "devinette") {
        affichageType.textContent = "🧩 Devinette";
    } else if (question.type === "charade") {
        affichageType.textContent = "🎭 Charade";
    } else if (question.type === "mot") {
        affichageType.textContent = "🔤 Mot à construire";
    } else {
        affichageType.textContent = "🧮 Calcul mental";
    }

    affichageResultat.textContent = "";

    boutonValider.hidden = false;
    boutonValider.disabled = true;
    boutonSuivant.hidden = true;

    boutonChoix.forEach((bouton, index) => {
        bouton.textContent = question.choix[index];
        bouton.disabled = false;
        bouton.classList.remove("selectionne");
    });
}

async function recommencerAventure() {
    clearInterval(chronometre);

    vies = 3;
    scoreEtape = 0;

    sessionStorage.setItem("vies", 3);
    sessionStorage.setItem("score", 0);

    await sauvegarderPartie("en_cours", 1);

    alert("Tu as perdu toutes tes vies ! Tu recommences l'aventure.");

    window.location.href = "etape1.html";
}

function demarrerChronometre() {
    clearInterval(chronometre);

    chronometre = setInterval(async () => {
        if (!etapeCommencee || etapeTerminee) return;

        tempsRestant--;
        afficherTemps();

        if (tempsRestant <= 0) {
            clearInterval(chronometre);

            vies--;
            aucuneErreur = false;
            afficherStatistiques();

            await sauvegarderPartie("en_cours", 1);

            if (vies <= 0) {
                await recommencerAventure();
                return;
            }

            questionActuelle = 0;
            tempsRestant = 180;
            etapeCommencee = false;

            afficherTemps();
            afficherQuestion();

            boutonChoix.forEach(bouton => {
                bouton.disabled = true;
            });

            boutonCommencer.hidden = false;
            boutonCommencer.disabled = false;
            boutonCommencer.textContent = "Recommencer l'étape";

            affichageResultat.textContent =
                "Temps écoulé ! Tu as perdu une vie. L'étape recommence.";
        }
    }, 1000);
}

async function commencerEtape() {
    clearInterval(chronometre);
    boutonCommencer.disabled = true;

    if (!partieId) {
        const creee = await creerPartie();

        if (!creee) {
            boutonCommencer.disabled = false;
            return;
        }
    }

    questions = choisirQuestions();
    questionActuelle = 0;
    tempsRestant = 180;
    reponseChoisie = null;
    aucuneErreur = true;
    etapeCommencee = true;
    etapeTerminee = false;

    boutonCommencer.hidden = true;
    zoneChoix.hidden = false;

    afficherStatistiques();
    afficherTemps();
    afficherQuestion();

    await sauvegarderPartie("en_cours", 1);

    demarrerChronometre();
}

boutonChoix.forEach(bouton => {
    bouton.addEventListener("click", function() {
        if (!etapeCommencee || etapeTerminee || dejaValidee) {
            return;
        }

        reponseChoisie = this.textContent.trim();

        boutonChoix.forEach(b => {
            b.classList.remove("selectionne");
        });

        this.classList.add("selectionne");
        boutonValider.disabled = false;
    });
});

boutonValider.addEventListener("click", async function() {
    if (!etapeCommencee || etapeTerminee || dejaValidee) {
        return;
    }

    if (reponseChoisie === null) {
        affichageResultat.textContent =
            "Choisis une réponse avant de valider !";
        return;
    }

    dejaValidee = true;

    boutonValider.disabled = true;

    const question = questions[questionActuelle];
    const correcte = reponseChoisie === question.reponse;

    if (correcte) {
        affichageResultat.textContent =
            "Bonne réponse ! +10 points.";
        scoreEtape += 10;

    } else {
        affichageResultat.textContent =
            "Mauvaise réponse ! La bonne réponse était : " + question.reponse;

        aucuneErreur = false;
        vies--;
    }

    await enregistrerReponse(question, reponseChoisie, correcte);

    afficherStatistiques();
    await sauvegarderPartie("en_cours", 1);

    if (vies <= 0) {
        await recommencerAventure();
        return;
    }

    boutonChoix.forEach(bouton => {
        bouton.disabled = true;
    });

    boutonValider.hidden = true;
    boutonSuivant.hidden = false;
});

boutonSuivant.addEventListener("click", function() {
    if (!etapeCommencee || etapeTerminee || !dejaValidee) {
        return;
    }

    if (questionActuelle < questions.length - 1) {
        questionActuelle++;
        afficherQuestion();
    } else {
        terminerEtape();
    }
});

async function terminerEtape() {
    if (etapeTerminee) return;

    etapeTerminee = true;
    etapeCommencee = false;

    clearInterval(chronometre);

    let bonus = 0;

    if (aucuneErreur) {
        bonus += 25;
    }

    if (tempsRestant > 60) {
        bonus += 5;
    }

    scoreEtape += bonus;

    afficherStatistiques();

    await sauvegarderPartie("en_cours", 2);

    affichageQuestion.textContent = "Étape 1 terminée !";
    affichageNumero.textContent = "Résultat final";
    affichageType.textContent = "🏆 Victoire !";

    affichageResultat.textContent =
        `Bonus obtenus : ${bonus} points. Score final : ${scoreEtape} points.`;

    boutonSuivant.hidden = true;
    boutonValider.hidden = true;

    boutonChoix.forEach(bouton => {
        bouton.disabled = true;
    });

    zoneChoix.hidden = true;

    boutonCommencer.hidden = false;
    boutonCommencer.disabled = false;
    boutonCommencer.textContent = "Rejouer l'étape";

    boutonPasserEtape2.hidden = false;
    sauvegarderInformations();
}

afficherTemps();
afficherStatistiques();
afficherQuestion();

boutonChoix.forEach(bouton => {
    bouton.disabled = true;
});

boutonCommencer.addEventListener("click", commencerEtape);

boutonPasserEtape2.addEventListener("click", async () => {
    await sauvegarderPartie("en_cours", 2);
    sauvegarderInformations();
    window.location.href = "étape2.html";
});


const canvas = document.getElementById("plateau");
const ctx = canvas.getContext("2d");

const affichageVies = document.getElementById("vies");
const affichageScore = document.getElementById("score");
const affichageTemps = document.getElementById("temps");
const boutonCommencer = document.getElementById("commencer");
const ecranVictoire = document.getElementById("ecranVictoire");
const affichageScoreFinal = document.getElementById("scoreFinal");
const boutonRejouer = document.getElementById("rejouer");
const affichageJeu = document.getElementById("jeu");

let vies = Number(sessionStorage.getItem("vies"));
let score = Number(sessionStorage.getItem("score")) || 0;

if (!Number.isFinite(vies) || vies <= 0) {
    vies = 3;
}

let tempsRestant = 180;

let chronometre = null;
let mouvementInterval = null;
let miroirInterval = null;

let partieCommencee = false;

let tailleCase = 25;
let direction = "droite";

let serpent = [
    { x: 75, y: 75 },
    { x: 50, y: 75 },
    { x: 25, y: 75 }
];

let serpentMiroir = [
    { x: 425, y: 75 },
    { x: 450, y: 75 },
    { x: 475, y: 75 }
];

let obstacles = [];

let sortie = {
    x: 450,
    y: 450
};

let sortieVisible = false;
let tempsEcoule = 0;
let viePerdue = false;
let coffreOuverture = 0;
let animationCoffre = null;

function sauvegarderStatistiques() {
    sessionStorage.setItem("vies", vies);
    sessionStorage.setItem("score", score);
}

function affichageInformations() {
    affichageVies.textContent = vies;
    affichageScore.textContent = score;

    sauvegarderStatistiques();

    const minutes = Math.floor(tempsRestant / 60);
    const secondes = tempsRestant % 60;

    affichageTemps.textContent =
        String(minutes).padStart(2, "0") + ":" +
        String(secondes).padStart(2, "0");
}

function demarerchronometre() {
    clearInterval(chronometre);

    chronometre = setInterval(function() {
        if (!partieCommencee) return;

        tempsRestant--;
        tempsEcoule++;

        if (tempsEcoule >= 60) {
            sortieVisible = true;
            dessinerPlateau();
        }

        affichageInformations();

        if (tempsRestant <= 0) {
            perdreUneVie();
        }
    }, 1000);
}

function perdreUneVie() {
    if (!partieCommencee) return;

    vies--;
    viePerdue = true;

    affichageInformations();

    if (vies <= 0) {
        terminerPartie();
        score = 0;
        vies = 3;
        sauvegarderStatistiques();
        alert("GAME OVER ! L'aventure recommence avec 3 vies.");
        window.location.href = "etape1.html";
    } else {
        terminerMouvements();
        alert("Tu as perdu une vie !");
        recommencerEtape();
    }
}

function terminerMouvements() {
    clearInterval(chronometre);
    clearInterval(mouvementInterval);
    clearInterval(miroirInterval);
}

function recommencerEtape() {
    tempsRestant = 180;
    tempsEcoule = 0;
    sortieVisible = false;
    coffreOuverture = 0;
    obstacles = [];

    serpent = [
        { x: 75, y: 75 },
        { x: 50, y: 75 },
        { x: 25, y: 75 }
    ];

    serpentMiroir = [
        { x: 425, y: 75 },
        { x: 450, y: 75 },
        { x: 475, y: 75 }
    ];

    direction = "droite";

    affichageInformations();
    dessinerPlateau();
    demarerchronometre();

    mouvementInterval = setInterval(deplacerSerpent, 600);
    miroirInterval = setInterval(deplacerSerpentMiroir, 600);
}

function commencerPartie() {
    if (partieCommencee) return;

    clearInterval(animationCoffre);
    coffreOuverture = 0;

    tempsRestant = 180;
    tempsEcoule = 0;
    sortieVisible = false;
    viePerdue = false;

    serpent = [
        { x: 75, y: 75 },
        { x: 50, y: 75 },
        { x: 25, y: 75 }
    ];

    serpentMiroir = [
        { x: 425, y: 75 },
        { x: 450, y: 75 },
        { x: 475, y: 75 }
    ];

    obstacles = [];
    direction = "droite";
    partieCommencee = true;

    affichageInformations();
    dessinerPlateau();
    demarerchronometre();

    clearInterval(mouvementInterval);
    clearInterval(miroirInterval);

    mouvementInterval = setInterval(deplacerSerpent, 600);
    miroirInterval = setInterval(deplacerSerpentMiroir, 600);
}

function dessinerPlateau() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let x = 0; x < canvas.width; x += tailleCase) {
        for (let y = 0; y < canvas.height; y += tailleCase) {
            ctx.fillStyle = (x / tailleCase + y / tailleCase) % 2 === 0
                ? "#39303b"
                : "#302833";

            ctx.fillRect(x, y, tailleCase, tailleCase);

            ctx.strokeStyle = "#51404a";
            ctx.lineWidth = 1;
            ctx.strokeRect(x, y, tailleCase, tailleCase);
        }
    }

    obstacles.forEach(function(obstacle) {
        ctx.fillStyle = "#756052";
        ctx.fillRect(obstacle.x + 2, obstacle.y + 2, 21, 21);

        ctx.strokeStyle = "#b49a78";
        ctx.lineWidth = 2;
        ctx.strokeRect(obstacle.x + 2, obstacle.y + 2, 21, 21);

        ctx.fillStyle = "#a58b70";
        ctx.fillRect(obstacle.x + 7, obstacle.y + 6, 5, 4);
    });

    if (sortieVisible) {
        ctx.shadowColor = "#ffd700";
        ctx.shadowBlur = 15;

        ctx.fillStyle = "#75451e";
        ctx.fillRect(sortie.x + 2, sortie.y + 10, 21, 11);

        ctx.strokeStyle = "#ffd700";
        ctx.lineWidth = 2;
        ctx.strokeRect(sortie.x + 2, sortie.y + 10, 21, 11);

        ctx.save();

        ctx.translate(sortie.x + 2, sortie.y + 10);
        ctx.rotate(-coffreOuverture * 0.8);

        ctx.fillStyle = "#a66a2c";
        ctx.fillRect(0, -7, 21, 7);

        ctx.strokeStyle = "#ffd700";
        ctx.strokeRect(0, -7, 21, 7);

        ctx.restore();

        ctx.fillStyle = "#ffd700";
        ctx.fillRect(sortie.x + 10, sortie.y + 12, 5, 7);

        ctx.shadowBlur = 0;
    }

    serpent.forEach(function(segment, index) {
        ctx.shadowColor = "#35ff75";
        ctx.shadowBlur = 12;
        ctx.fillStyle = index === 0 ? "#8cff9f" : "#24b85b";
        ctx.fillRect(segment.x + 2, segment.y + 2, 21, 21);
        ctx.shadowBlur = 0;

        ctx.strokeStyle = "#aaffbb";
        ctx.lineWidth = 1;
        ctx.strokeRect(segment.x + 2, segment.y + 2, 21, 21);
    });

    serpentMiroir.forEach(function(segment, index) {
        ctx.shadowColor = "#45d9e8";
        ctx.shadowBlur = 12;
        ctx.fillStyle = index === 0 ? "#a0f5ff" : "#2589bd";
        ctx.fillRect(segment.x + 2, segment.y + 2, 21, 21);
        ctx.shadowBlur = 0;

        ctx.strokeStyle = "#a0f5ff";
        ctx.lineWidth = 1;
        ctx.strokeRect(segment.x + 2, segment.y + 2, 21, 21);
    });
}

document.addEventListener("keydown", function(event) {
    if (!partieCommencee) return;

    if (event.key === "ArrowRight" && direction !== "gauche") {
        direction = "droite";
    }

    if (event.key === "ArrowLeft" && direction !== "droite") {
        direction = "gauche";
    }

    if (event.key === "ArrowUp" && direction !== "bas") {
        direction = "haut";
    }

    if (event.key === "ArrowDown" && direction !== "haut") {
        direction = "bas";
    }
});

function verifierCollision() {
    for (let segmentVert of serpent) {
        for (let segmentBleu of serpentMiroir) {
            if (
                segmentVert.x === segmentBleu.x &&
                segmentVert.y === segmentBleu.y
            ) {
                perdreUneVie();
                return true;
            }
        }
    }

    return false;
}

function verifierSortie() {
    if (
        sortieVisible &&
        serpent[0].x === sortie.x &&
        serpent[0].y === sortie.y
    ) {
        let points = 100;

        if (tempsEcoule < 120 && viePerdue === false) {
            points += 50;
        }

        score += points;

        terminerPartie();
        coffreOuverture = 0;
        affichageInformations();

        clearInterval(animationCoffre);

        animationCoffre = setInterval(function() {
            coffreOuverture += 0.1;

            dessinerPlateau();

            if (coffreOuverture >= 1) {
                coffreOuverture = 1;
                clearInterval(animationCoffre);
                dessinerPlateau();

                alert(
                    "🏆 FÉLICITATIONS ! 🏆\n\n" +
                    "Tu as terminé CHALENGELAND !\n" +
                    "Tu as découvert le Coffre Mythique !\n\n" +
                    "Points remportés : " + points + "\n" +
                    "Score final : " + score
                );

                affichageScoreFinal.textContent = score;
                affichageJeu.hidden = true;
                ecranVictoire.hidden = false;
            }
        }, 80);
    }
}

function terminerPartie() {
    terminerMouvements();
    partieCommencee = false;
}

function verifierLimites(tete) {
    if (
        tete.x < 0 ||
        tete.x >= canvas.width ||
        tete.y < 0 ||
        tete.y >= canvas.height
    ) {
        perdreUneVie();
        return true;
    }

    return false;
}

function changerDirection() {
    const directions = ["droite", "gauche", "haut", "bas"];

    return directions[Math.floor(Math.random() * directions.length)];
}

function deplacerSerpent() {
    if (!partieCommencee) return;

    let tete = { ...serpent[0] };

    if (direction === "droite") tete.x += tailleCase;
    if (direction === "gauche") tete.x -= tailleCase;
    if (direction === "haut") tete.y -= tailleCase;
    if (direction === "bas") tete.y += tailleCase;

    if (verifierLimites(tete)) return;

    if (verifierObstacle(tete)) {
        direction = changerDirection();
        return;
    }

    serpent.unshift(tete);
    serpent.pop();

    if (verifierCollision()) return;

    verifierSortie();

    if (!partieCommencee) return;

    dessinerPlateau();
}

function obtenirDirectionsPossibles(tete) {
    let directions = [
        { x: tailleCase, y: 0 },
        { x: -tailleCase, y: 0 },
        { x: 0, y: tailleCase },
        { x: 0, y: -tailleCase }
    ];

    return directions.filter(function(d) {
        let x = tete.x + d.x;
        let y = tete.y + d.y;

        return (
            x >= 0 &&
            x < canvas.width &&
            y >= 0 &&
            y < canvas.height &&
            !verifierObstacle({ x: x, y: y })
        );
    });
}

function deplacerSerpentMiroir() {
    if (!partieCommencee) return;

    let tete = { ...serpentMiroir[0] };
    let teteVerte = serpent[0];

    let directionsPossibles = obtenirDirectionsPossibles(tete);

    if (directionsPossibles.length === 0) {
        return;
    }

    let meilleureDirection = directionsPossibles[0];
    let meilleureDistance = Infinity;

    directionsPossibles.forEach(function(d) {
        let x = tete.x + d.x;
        let y = tete.y + d.y;

        let distance =
            Math.abs(teteVerte.x - x) +
            Math.abs(teteVerte.y - y);

        if (distance < meilleureDistance) {
            meilleureDistance = distance;
            meilleureDirection = d;
        }
    });

    tete.x += meilleureDirection.x;
    tete.y += meilleureDirection.y;

    if (verifierObstacle(tete)) return;

    serpentMiroir.unshift(tete);
    serpentMiroir.pop();

    if (verifierCollision()) return;

    dessinerPlateau();
}

function verifierObstacle(tete) {
    return obstacles.some(function(obstacle) {
        return (
            tete.x === obstacle.x &&
            tete.y === obstacle.y
        );
    });
}

function verifierCaseOccupee(x, y) {
    for (let segment of serpent) {
        if (segment.x === x && segment.y === y) {
            return true;
        }
    }

    for (let segment of serpentMiroir) {
        if (segment.x === x && segment.y === y) {
            return true;
        }
    }

    return false;
}

boutonCommencer.addEventListener("click", commencerPartie);

canvas.addEventListener("click", function(event) {
    if (!partieCommencee) return;

    const rectangle = canvas.getBoundingClientRect();

    let x = Math.floor(
        (event.clientX - rectangle.left) *
        canvas.width / rectangle.width / tailleCase
    ) * tailleCase;

    let y = Math.floor(
        (event.clientY - rectangle.top) *
        canvas.height / rectangle.height / tailleCase
    ) * tailleCase;

    if (verifierCaseOccupee(x, y)) return;

    if (verifierObstacle({ x: x, y: y })) return;

    if (x === sortie.x && y === sortie.y) return;

    obstacles.push({ x: x, y: y });

    dessinerPlateau();
});

affichageInformations();
dessinerPlateau();

boutonRejouer.addEventListener("click", () => {
    vies = 3;
    score = 0;

    sessionStorage.setItem("vies", vies);
    sessionStorage.setItem("score", score);

    window.location.href = "étape1.html";
});
    commencerPartie();

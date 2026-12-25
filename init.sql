
CREATE DATABASE IF NOT EXISTS chalengeland
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE chalengeland;

CREATE TABLE utilisateurs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(100) NOT NULL,
    courriel VARCHAR(150) NOT NULL UNIQUE,
    mot_de_passe VARCHAR(255) NOT NULL,
    date_creation TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE etapes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(100) NOT NULL,
    difficulte VARCHAR(30) NOT NULL,
    duree INT NOT NULL,
    description TEXT
);

CREATE TABLE parties (
    id INT AUTO_INCREMENT PRIMARY KEY,
    utilisateur_id INT NOT NULL,
    score INT DEFAULT 0,
    vies INT DEFAULT 3,
    etape_actuelle INT DEFAULT 1,
    statut VARCHAR(20) DEFAULT 'en_cours',
    date_debut TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    date_fin TIMESTAMP NULL,
    FOREIGN KEY (utilisateur_id) REFERENCES utilisateurs(id)
);

CREATE TABLE questions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    etape_id INT NOT NULL,
    enonce TEXT NOT NULL,
    reponse_correcte VARCHAR(255) NOT NULL,
    type_question VARCHAR(50) NOT NULL,
    FOREIGN KEY (etape_id) REFERENCES etapes(id)
);

CREATE TABLE reponses (
    id INT AUTO_INCREMENT PRIMARY KEY,
    partie_id INT NOT NULL,
    question_id INT NOT NULL,
    reponse_donnee TEXT,
    est_correcte BOOLEAN NOT NULL,
    points_obtenus INT DEFAULT 0,
    date_reponse TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (partie_id) REFERENCES parties(id),
    FOREIGN KEY (question_id) REFERENCES questions(id)
);

CREATE TABLE partie_questions (
    partie_id INT NOT NULL,
    question_id INT NOT NULL,
    ordre INT NOT NULL,
    PRIMARY KEY (partie_id, question_id),
    FOREIGN KEY (partie_id) REFERENCES parties(id),
    FOREIGN KEY (question_id) REFERENCES questions(id)
);

INSERT INTO etapes (nom, difficulte, duree, description)
VALUES
('Étape 1', 'Facile', 180, 'Devinettes, charades, calculs mentaux et codes directionnels'),
('Étape 2', 'Moyen', 300, 'Codes secrets et messages à déchiffrer'),
('Étape 3', 'Difficile', 180, 'Jeu de réflexion avec un serpent et son reflet');

INSERT INTO questions (etape_id, enonce, reponse_correcte, type_question)
VALUES
(1, 'Je suis plein de trous, mais je peux retenir de l’eau. Qui suis-je ?', 'Une éponge', 'Devinette'),
(1, 'Plus je sèche, plus je deviens mouillé. Qui suis-je ?', 'Une serviette', 'Devinette'),
(1, 'J’ai des dents, mais je ne peux pas manger. Qui suis-je ?', 'Un peigne', 'Devinette'),
(1, 'Je peux faire le tour du monde tout en restant dans un coin. Qui suis-je ?', 'Un timbre', 'Devinette'),
(1, 'Qu’est-ce qui a un cou, mais pas de tête ?', 'Une bouteille', 'Devinette'),
(1, 'Je monte et je descends, mais je ne bouge jamais. Qui suis-je ?', 'Un escalier', 'Devinette'),
(1, 'Qu’est-ce qui appartient à toi, mais que les autres utilisent plus que toi ?', 'Ton prénom', 'Devinette'),
(1, 'Je suis invisible, mais tu peux me sentir. Je peux faire bouger les feuilles et les arbres. Qui suis-je ?', 'Le vent', 'Devinette'),
(1, 'Deux pères et deux fils vont pêcher. Ils attrapent 3 poissons et chacun reçoit un poisson. Comment est-ce possible ?', 'Un grand-père, son fils et son petit-fils', 'Devinette'),
(1, 'Qu’est-ce qui devient plus grand lorsqu’on lui enlève quelque chose ?', 'Un trou', 'Devinette');

INSERT INTO questions (etape_id, enonce, reponse_correcte, type_question)
VALUES
(1, 'Les loups montrent toujours mon premier lorsqu’ils essaient d’effrayer leurs adversaires. Mon second constitue les programmes informatiques. Mon troisième est bordé d’eau. Mon tout est un animal sauvage qui peut rester longtemps sans bouger.', 'Crocodile', 'Charade'),
(1, 'Mon premier est la boisson préférée des bébés. Mon deuxième est un pronom personnel. Mon tout est la nourriture des tortues.', 'Laitue', 'Charade'),
(1, 'Mon premier est un animal très têtu. Mon deuxième constitue les trois dernières lettres du mot nana. Mon troisième est une lettre que vous devez ajouter au pluriel. Mon tout est un fruit acidulé.', 'Ananas', 'Charade'),
(1, 'Mon premier est le contraire de sur. Mon second est l’endroit où les canards passent presque la moitié de leur journée. Mon troisième est un organe qui sécrète l’urine. Mon tout se déplace sous l’eau.', 'Sous-marin', 'Charade');

INSERT INTO questions (etape_id, enonce, reponse_correcte, type_question)
VALUES
(1, 'Combien font 2 + 2 x 5 - 3 ?', '9', 'Calcul mental'),
(1, 'Combien font 10 x 10 - 50 + 3 x (2 + 3) ?', '65', 'Calcul mental'),
(1, 'Combien font 0 x (10 + 10 - 10 + 10 + 10) ?', '0', 'Calcul mental');

INSERT INTO questions (etape_id, enonce, reponse_correcte, type_question)
VALUES
(1, 'Reproduis cette séquence avec les flèches de ton clavier : → ↑ ←', '→↑←', 'Code directionnel'),
(1, 'Reproduis cette séquence avec les flèches de ton clavier : ↓ ↑ ↑ → →', '↓↑↑→→', 'Code directionnel'),
(1, 'Reproduis cette séquence avec les flèches de ton clavier : ← ← ↓ → ← ↑ ↓', '←←↓→←↑↓', 'Code directionnel');

INSERT INTO questions (etape_id, enonce, reponse_correcte, type_question)
VALUES
(2, 'Déchiffre ce code : 3-8-1-20. Chaque nombre représente une lettre de l’alphabet.', 'CHAT', 'Code secret'),
(2, 'Déchiffre ce code : 12-21-14-5. Chaque nombre représente une lettre de l’alphabet.', 'LUNE', 'Code secret'),
(2, 'Déchiffre ce code : 13-1-18-19. Chaque nombre représente une lettre de l’alphabet.', 'MARS', 'Code secret'),
(2, 'Déchiffre ce code : 19-15-12-5-9-12. Chaque nombre représente une lettre de l’alphabet.', 'SOLEIL', 'Code secret');

INSERT INTO questions (etape_id, enonce, reponse_correcte, type_question)
VALUES
(2, 'Un homme regarde une photo et dit : Je n’ai ni frère ni sœur, mais le père de cet homme est le fils de mon père. Qui est sur la photo ?', 'Son fils', 'Devinette complexe'),
(2, 'Je suis un nombre. Si tu me multiplies par 2 et ajoutes 10, tu obtiens 30. Quel nombre suis-je ?', '10', 'Devinette complexe'),
(2, 'Trois personnes sont dans une pièce. Chacune serre la main aux deux autres. Combien de poignées de main sont échangées ?', '3', 'Devinette complexe'),
(2, 'Un train électrique roule vers le nord. Le vent souffle vers le sud. Dans quelle direction va la fumée ?', 'Il n’y a pas de fumée', 'Devinette complexe');

INSERT INTO questions (etape_id, enonce, reponse_correcte, type_question)
VALUES
(2, 'Remets les lettres dans le bon ordre : N O I S A M. Tu obtiendras un endroit où l’on habite.', 'MAISON', 'Message à décoder'),
(2, 'Remets les lettres dans le bon ordre : R E V I L. Tu obtiendras un objet que l’on lit.', 'LIVRE', 'Message à décoder');

SELECT * FROM etapes;

SELECT * FROM questions;

SELECT *
FROM questions
WHERE etape_id = 1;

SELECT *
FROM questions
WHERE etape_id = 2;

(
    SELECT *
    FROM questions
    WHERE etape_id = 1
    AND type_question = 'Devinette'
    ORDER BY RAND()
    LIMIT 3
)
UNION ALL
(
    SELECT *
    FROM questions
    WHERE etape_id = 1
    AND type_question = 'Charade'
    ORDER BY RAND()
    LIMIT 1
)
UNION ALL
(
    SELECT *
    FROM questions
    WHERE etape_id = 1
    AND type_question = 'Code directionnel'
    ORDER BY RAND()
    LIMIT 1
);

(
    SELECT *
    FROM questions
    WHERE etape_id = 2
    AND type_question = 'Code secret'
    ORDER BY RAND()
    LIMIT 2
)
UNION ALL
(
    SELECT *
    FROM questions
    WHERE etape_id = 2
    AND type_question = 'Devinette complexe'
    ORDER BY RAND()
    LIMIT 2
)
UNION ALL
(
    SELECT *
    FROM questions
    WHERE etape_id = 2
    AND type_question = 'Message à décoder'
    ORDER BY RAND()
    LIMIT 1
);

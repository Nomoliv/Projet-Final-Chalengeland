# CHALENGELAND

## Description

- CHALENGELAND est jeu de type web qui constitue a franchir des obstacles et des réflexions dans lequel le joueur, afin d'avancer dans le jeu, doit traverser des checkpoints afin de trouver le légendaire Coffre Mythique.

- Jeu d'obstacle où le joueur, pour réussir a trouver le coffre Mythique, doit répondre des égnimes posée de chaque gardien d'un chekpoint afin d'avancer jusque coffre mytique

- Ces egnimes peuvent etre des devinettes, des calculs mentales, des charades, des connaissances générales

- Aussi d'un Mini jeu de 3 partie de connaissance general sur des oeuvres(films, séries, dessin animé, anime)

### Objectif

- réussir a réssoudre toutes les égnimes afin de valider tous les checkpoints et pour qu'il conserve sa progression jusqu'au coffre mytique

### Déroulement du jeu

Le jeu est composée de 3 grandes étapes avec des difficulté du plus facile aux difficile. Entre la deuxième étape et la dernière, le joueur peut choisir oui ou non s'il veut accéder a une salle secrète pour relever un défi supplémentaire, en sachant qu'il y a une récompence.

- Étape 1- niveau facile

Le joueur doit résoudre des petis défis de réflexion
. Énigmes et charades
. Calculs mentaux
. Construction de mots à partir de lettres proposées
. Chronometre 3:00

- Étape 2- niveau moyen

. Déchiffrer des codes secrets
. Résoudre des énigmes plus complexes
. Décoder des messages
. Chronometre 5:00

- Salle secrete - Le défi d'Aizen(facultatif)

. Répondre à 3 questions sur l'univers de Bleach
. Tester ses connaissances sur les personnages, les pouvoirs et l'histoire
. Réussir les 3 questions pour obtenir une récompense spéciale
. Chronometre 2:00

 Récompense :

. Le joueur qui réussit les 3 questions gagne 2 vies supplémentaires
. En cas d'échec, il ne reçoit aucune vie supplémentaire
. Le joueur peut également choisir de ne pas participer et de poursuivre son aventure.

- Étape 3 - Difficile le serpent du miroir

Le joueur réincarne un serpent qui affronte son double du mirroir

. Le serpent réel cherche à s'échapper
. Son double dans le miroir doit l'empêcher de s'enfuir
. Le joueur doit placer intelligemment des obstacles pour coincer le double du serpent
. Une fois le double bloqué, le serpent réel peut s'échapper et le joueur réussit l'épreuve
. Chronometre 3:00

- Objectif final – Le Coffre Mythique

Après avoir réussi les trois étapes, le joueur pourra accéder au légendaire Coffre Mythique et terminer son aventure

## Fonctionnalités principales

- Création d'un compte joueur.

- Connexion et déconnexion.

- Création et gestion des parties.

- Progression à travers les checkpoints.

- Réponse aux différentes énigmes.

- Calcul automatique du score.

- Consultation de l'historique des parties.

- Classement des joueurs.

## langage de code

- HTML
- CSS
- JavaSript
- MySQL
- Vue.js
- Node.js
- Express.js

#### Systeme de vies et de progression

Règle	                    Fonctionnement
Vies de départ	            3 vies
Mauvaise réponse	        Perte d'une vie
Bonne réponse	            Progression vers le prochain défi
0 vie	                    Fin de la partie
Défi d'Aizen réussi	        Gain de 2 vies
Défi d'Aizen échoué	        Aucune vie supplémentaire
temps écoulé                -1 vie
Coffre Mythique	            Victoire finale

Pour le défi d'Aizen, il faudra réussir les 3 questions pour obtenir les deux vies

#### Systeme de point 

Action	                                Points gagnés
Bonne réponse	                        +10 points
Étape 1 terminée sans faute	            +25 points bonus
Étape 1 terminée en moins de 2 min      +5 point bonus
Étape 2 terminée sans faute             +25 points bonus
Étape 1 terminée en moins de 4 min      +5 points bonus
Étape 3 réussie dans un nombre de temps +50 points bonus
Mauvaise réponse	                    -0 point
Défi d'Aizen réussi	                    +2 vies

Conservation des points :
- Lorsqu'un joueur perd une vie et recommence une étape, il conserve tous les points déjà gagnés.
- Il peut continuer à accumuler des points pendant ses nouvelles tentatives.
- Son score est remis à 0 uniquement lorsqu'il commence une nouvelle partie après un GAME OVER.

## Utilisation de l'IA
- pour le Database
- Le code css
- les questions et réponses
- le plateaux pour le serpent
- des idées pour l'animation du serpents
- la struture du ReadMe

## Auteur
Frantz Olivier Bercy
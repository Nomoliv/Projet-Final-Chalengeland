
const express = require("express");
const router = express.Router();
const connexion = require("../config/database");

router.get("/", async (req, res) => {
    try {
        const [reponses] = await connexion.query(
            "SELECT * FROM reponses"
        );

        res.json(reponses);
    } catch (erreur) {
        console.error(erreur);
        res.status(500).json({
            message: "Erreur lors de la récupération des réponses"
        });
    }
});

router.get("/partie/:partieId", async (req, res) => {
    try {
        const [reponses] = await connexion.query(
            "SELECT * FROM reponses WHERE partie_id = ?",
            [req.params.partieId]
        );

        res.json(reponses);
    } catch (erreur) {
        console.error(erreur);
        res.status(500).json({
            message: "Erreur lors de la récupération des réponses"
        });
    }
});

router.post("/", async (req, res) => {
    try {
        const {
            partie_id,
            question_id,
            reponse_donnee,
            est_correcte,
            points_obtenus
        } = req.body;

        if (
            !partie_id ||
            !question_id ||
            typeof est_correcte !== "boolean"
        ) {
            return res.status(400).json({
                message: "Les informations obligatoires sont manquantes"
            });
        }

        const [resultat] = await connexion.query(
            `INSERT INTO reponses
            (partie_id, question_id, reponse_donnee, est_correcte, points_obtenus)
            VALUES (?, ?, ?, ?, ?)`,
            [
                partie_id,
                question_id,
                reponse_donnee || null,
                est_correcte,
                points_obtenus || 0
            ]
        );

        res.status(201).json({
            message: "Réponse enregistrée avec succès",
            id: resultat.insertId
        });
    } catch (erreur) {
        console.error(erreur);
        res.status(500).json({
            message: "Erreur lors de l'enregistrement de la réponse"
        });
    }
});

module.exports = router;

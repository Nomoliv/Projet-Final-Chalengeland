
const express = require("express");
const router = express.Router();
const connexion = require("../config/database");

router.get("/", async (req, res) => {
    try {
        const [questions] = await connexion.query(
            "SELECT * FROM questions"
        );

        res.json(questions);
    } catch (erreur) {
        console.error(erreur);
        res.status(500).json({
            message: "Erreur lors de la récupération des questions"
        });
    }
});

router.get("/:id", async (req, res) => {
    try {
        const [questions] = await connexion.query(
            "SELECT * FROM questions WHERE id = ?",
            [req.params.id]
        );

        if (questions.length === 0) {
            return res.status(404).json({
                message: "Question introuvable"
            });
        }

        res.json(questions[0]);
    } catch (erreur) {
        console.error(erreur);
        res.status(500).json({
            message: "Erreur lors de la récupération de la question"
        });
    }
});

router.get("/etape/:etapeId", async (req, res) => {
    try {
        const [questions] = await connexion.query(
            "SELECT * FROM questions WHERE etape_id = ?",
            [req.params.etapeId]
        );

        res.json(questions);
    } catch (erreur) {
        console.error(erreur);
        res.status(500).json({
            message: "Erreur lors de la récupération des questions de l'étape"
        });
    }
});

module.exports = router;

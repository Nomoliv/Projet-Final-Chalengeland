
const express = require("express");
const router = express.Router();
const connexion = require("../config/database");

router.get("/", async (req, res) => {
    try {
        const [etapes] = await connexion.query(
            "SELECT * FROM etapes"
        );

        res.json(etapes);
    } catch (erreur) {
        console.error(erreur);
        res.status(500).json({
            message: "Erreur lors de la récupération des étapes"
        });
    }
});

router.get("/:id", async (req, res) => {
    try {
        const [etapes] = await connexion.query(
            "SELECT * FROM etapes WHERE id = ?",
            [req.params.id]
        );

        if (etapes.length === 0) {
            return res.status(404).json({
                message: "Étape introuvable"
            });
        }

        res.json(etapes[0]);
    } catch (erreur) {
        console.error(erreur);
        res.status(500).json({
            message: "Erreur lors de la récupération de l'étape"
        });
    }
});

module.exports = router;

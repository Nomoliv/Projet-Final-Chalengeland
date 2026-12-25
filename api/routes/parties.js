
const express = require("express");
const router = express.Router();
const connexion = require("../config/database");

router.get("/", async (req, res) => {
    try {
        const [parties] = await connexion.query(
            "SELECT * FROM parties"
        );

        res.json(parties);
    } catch (erreur) {
        console.error(erreur);
        res.status(500).json({
            message: "Erreur lors de la récupération des parties"
        });
    }
});

router.get("/:id", async (req, res) => {
    try {
        const [parties] = await connexion.query(
            "SELECT * FROM parties WHERE id = ?",
            [req.params.id]
        );

        if (parties.length === 0) {
            return res.status(404).json({
                message: "Partie introuvable"
            });
        }

        res.json(parties[0]);
    } catch (erreur) {
        console.error(erreur);
        res.status(500).json({
            message: "Erreur lors de la récupération de la partie"
        });
    }
});

router.post("/", async (req, res) => {
    try {
        const { utilisateur_id } = req.body;

        if (!utilisateur_id) {
            return res.status(400).json({
                message: "L'identifiant de l'utilisateur est obligatoire"
            });
        }

        const [resultat] = await connexion.query(
            "INSERT INTO parties (utilisateur_id) VALUES (?)",
            [utilisateur_id]
        );

        res.status(201).json({
            message: "Partie créée avec succès",
            id: resultat.insertId,
            score: 0,
            vies: 3,
            etape_actuelle: 1
        });
    } catch (erreur) {
        console.error(erreur);
        res.status(500).json({
            message: "Erreur lors de la création de la partie"
        });
    }
});

router.put("/:id", async (req, res) => {
    try {
        const { score, vies, etape_actuelle, statut } = req.body;

        const [resultat] = await connexion.query(
            `UPDATE parties
             SET score = ?, vies = ?, etape_actuelle = ?, statut = ?
             WHERE id = ?`,
            [score, vies, etape_actuelle, statut, req.params.id]
        );

        if (resultat.affectedRows === 0) {
            return res.status(404).json({
                message: "Partie introuvable"
            });
        }

        res.json({
            message: "Partie mise à jour avec succès"
        });
    } catch (erreur) {
        console.error(erreur);
        res.status(500).json({
            message: "Erreur lors de la mise à jour de la partie"
        });
    }
});

module.exports = router;

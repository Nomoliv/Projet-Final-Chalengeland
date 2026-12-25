const express = require("express");
const router = express.Router();
const connexion = require("../config/database");
const bcrypt = require("bcrypt");

router.get("/", async (req, res) => {
    try {
        const [utilisateurs] = await connexion.query(
            "SELECT id, nom, courriel, date_creation FROM utilisateurs"
        );

        res.json(utilisateurs);
    } catch (erreur) {
        console.error(erreur);
        res.status(500).json({
            message: "Erreur lors de la récupération des utilisateurs"
        });
    }
});

router.get("/:id", async (req, res) => {
    try {
        const [utilisateurs] = await connexion.query(
            "SELECT id, nom, courriel, date_creation FROM utilisateurs WHERE id = ?",
            [req.params.id]
        );

        if (utilisateurs.length === 0) {
            return res.status(404).json({
                message: "Utilisateur introuvable"
            });
        }

        res.json(utilisateurs[0]);
    } catch (erreur) {
        console.error(erreur);
        res.status(500).json({
            message: "Erreur lors de la récupération de l'utilisateur"
        });
    }
});

router.post("/", async (req, res) => {
    try {
        const { nom, courriel, mot_de_passe } = req.body;

        if (!nom || !courriel || !mot_de_passe) {
            return res.status(400).json({
                message: "Tous les champs sont obligatoires"
            });
        }

        if (mot_de_passe.length < 8) {
            return res.status(400).json({
                message: "Le mot de passe doit contenir au moins 8 caractères"
            });
        }

        const [existant] = await connexion.query(
            "SELECT id FROM utilisateurs WHERE courriel = ?",
            [courriel]
        );

        if (existant.length > 0) {
            return res.status(409).json({
                message: "Cette adresse courriel existe déjà"
            });
        }

        const motDePasseSecurise = await bcrypt.hash(mot_de_passe, 10);

        const [resultat] = await connexion.query(
            "INSERT INTO utilisateurs (nom, courriel, mot_de_passe) VALUES (?, ?, ?)",
            [nom, courriel, motDePasseSecurise]
        );

        res.status(201).json({
            message: "Inscription réussie !",
            id: resultat.insertId
        });

    } catch (erreur) {
        console.error(erreur);
        res.status(500).json({
            message: "Erreur lors de l'inscription"
        });
    }
});


router.post("/connexion", async (req, res) => {
    try {
        const { courriel, mot_de_passe } = req.body;

        if (!courriel || !mot_de_passe) {
            return res.status(400).json({
                message: "Tous les champs sont obligatoires"
            });
        }

        const [utilisateurs] = await connexion.query(
            "SELECT * FROM utilisateurs WHERE courriel = ?",
            [courriel]
        );

        if (utilisateurs.length === 0) {
            return res.status(401).json({
                message: "Courriel ou mot de passe incorrect"
            });
        }

        const utilisateur = utilisateurs[0];

        const motDePasseValide = await bcrypt.compare(
            mot_de_passe,
            utilisateur.mot_de_passe
        );

        if (!motDePasseValide) {
            return res.status(401).json({
                message: "Courriel ou mot de passe incorrect"
            });
        }

        res.status(200).json({
            message: "Connexion réussie !",
            utilisateur: {
                id: utilisateur.id,
                nom: utilisateur.nom,
                courriel: utilisateur.courriel
            }
        });

    } catch (erreur) {
        console.error(erreur);
        res.status(500).json({
            message: "Erreur lors de la connexion"
        });
    }
});

module.exports = router;

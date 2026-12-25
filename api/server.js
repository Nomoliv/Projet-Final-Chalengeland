
const express = require("express");
const connexion = require("./config/database");
const etapesRoutes = require("./routes/etapes");
const questionsRoutes = require("./routes/questions");
const utilisateursRoutes = require("./routes/utilisateurs");
const partiesRoutes = require("./routes/parties");
const reponsesRoutes = require("./routes/reponses");
const cors = require("cors");
const app = express();


app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/api/etapes", etapesRoutes);
app.use("/api/questions", questionsRoutes);
app.use("/api/utilisateurs", utilisateursRoutes);
app.use("/api/parties", partiesRoutes);
app.use("/api/reponses", reponsesRoutes);

app.get("/", (req, res) => {
    res.send("L'API CHALENGELAND fonctionne !");
});

app.get("/api/test", async (req, res) => {
    try {
        const [resultat] = await connexion.query("SELECT * FROM etapes");

        res.json(resultat);
    } catch (erreur) {
        console.error(erreur);
        res.status(500).json({
            message: "Erreur lors de la connexion à MySQL"
        });
    }
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Serveur démarré sur http://localhost:${PORT}`);
});

// ===============================
// IMPORTS
// ===============================
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcrypt");

// ===============================
// APP
// ===============================
const app = express();
app.use(cors());
app.use(express.json()); // OBLIGATOIRE pour lire req.body

// ===============================
// CONNEXION MONGODB
// ===============================
mongoose
  .connect("mongodb://127.0.0.1:27017/chat-app")
  .then(() => console.log("Connexion MongoDB réussie"))
  .catch((err) => console.error("Erreur MongoDB :", err));

// ===============================
// MODELE UTILISATEUR
// ===============================
const userSchema = new mongoose.Schema({
  matricule: {
    type: String,
    required: true,
    unique: true,
    match: /^SI\d{6}$/, // SI + 6 chiffres
  },
  nom: {
    type: String,
    required: true,
  },
  motdepasse: {
    type: String,
    required: true,
  },
});

const User = mongoose.model("User", userSchema);

// ===============================
// ROUTES
// ===============================

// Test serveur
app.get("/", (req, res) => {
  res.send("Serveur OK");
});

// -------------------------------
// ROUTE SIGNUP
// -------------------------------
app.post("/signup", async (req, res) => {
  try {
    const { matricule, nom, motdepasse } = req.body;

    if (!matricule || !nom || !motdepasse) {
      return res.status(400).json({ message: "Champs manquants" });
    }

    if (!/^SI\d{6}$/.test(matricule)) {
      return res
        .status(400)
        .json({ message: "Matricule invalide (ex: SI123456)" });
    }

    const exist = await User.findOne({ matricule });
    if (exist) {
      return res.status(400).json({ message: "Utilisateur déjà existant" });
    }

    // Hash du mot de passe
    const hashedPassword = await bcrypt.hash(motdepasse, 10);

    await User.create({ matricule, nom, motdepasse: hashedPassword });

    res.status(201).json({ message: "Compte créé avec succès" });
  } catch (error) {
    console.error("Erreur signup :", error);
    res.status(500).json({ message: "Erreur du serveur" });
  }
});

// -------------------------------
// ROUTE LOGIN
// -------------------------------
app.post("/login", async (req, res) => {
  try {
    const { matricule, motdepasse } = req.body;

    if (!matricule || !motdepasse) {
      return res.status(400).json({ message: "Champs manquants" });
    }

    const user = await User.findOne({ matricule });
    if (!user) {
      return res.status(400).json({ message: "Utilisateur non trouvé" });
    }

    const isMatch = await bcrypt.compare(motdepasse, user.motdepasse);
    if (!isMatch) {
      return res.status(400).json({ message: "Mot de passe incorrect" });
    }

    res.status(200).json({ 
      message: "Connexion réussie", 
      user: { matricule: user.matricule, nom: user.nom } 
    });
  } catch (error) {
    console.error("Erreur login :", error);
    res.status(500).json({ message: "Erreur du serveur" });
  }
});

// ===============================
// LANCEMENT SERVEUR
// ===============================
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Serveur démarré sur le port ${PORT}`);
});

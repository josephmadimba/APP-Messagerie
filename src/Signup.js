import { useState } from "react";

function Signup() {
  const [matricule, setMatricule] = useState("");
  const [nom, setNom] = useState("");
  const [motdepasse, setMotdepasse] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Tentative d'inscription pour :", nom); // Pour vérifier que ça tourne
    setMessage("⏳ Inscription en cours..."); 

    try {
      // Utilise 127.0.0.1 au lieu de localhost pour éviter les bugs Windows
      const res = await fetch("http://127.0.0.1:5000/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ matricule, nom, motdepasse }),
      });

      const data = await res.json();

      if (res.ok) {
        setMessage("✅ " + (data.message || "Inscription réussie !"));
        setMatricule("");
        setNom("");
        setMotdepasse("");
      } else {
        setMessage("❌ " + (data.message || "Erreur lors de l'inscription"));
      }
    } catch (err) {
      console.error("Erreur frontend signup :", err);
      setMessage("❌ Impossible de contacter le serveur (Vérifiez qu'il est lancé sur le port 5000)");
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Inscription</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '10px' }}>
          <input
            type="text"
            placeholder="Matricule (ex: SI123456)"
            value={matricule}
            onChange={(e) => setMatricule(e.target.value)}
            required
          />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <input
            type="text"
            placeholder="Nom"
            value={nom}
            onChange={(e) => setNom(e.target.value)}
            required
          />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <input
            type="password"
            placeholder="Mot de passe"
            value={motdepasse}
            onChange={(e) => setMotdepasse(e.target.value)}
            required
          />
        </div>
        <button type="submit">Créer un compte</button>
      </form>
      {message && <p style={{ marginTop: '15px', fontWeight: 'bold' }}>{message}</p>}
    </div>
  );
}

export default Signup;
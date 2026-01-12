import { useState } from "react";

function Signup() {
  const [matricule, setMatricule] = useState("");
  const [nom, setNom] = useState("");
  const [motdepasse, setMotdepasse] = useState("");
  const [message, setMessage] = useState(""); // message à afficher

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(""); // reset message

    try {
      const res = await fetch("http://localhost:5000/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ matricule, nom, motdepasse }),
      });

      const data = await res.json();

      if (res.ok) {
        setMessage("✅ " + data.message);
        setMatricule("");
        setNom("");
        setMotdepasse("");
      } else {
        setMessage("❌ " + data.message);
      }
    } catch (err) {
      console.error("Erreur frontend signup :", err);
      setMessage("❌ Impossible de contacter le serveur");
    }
  };

  return (
    <div>
      <h2>Inscription</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Matricule (ex: SI123456)"
          value={matricule}
          onChange={(e) => setMatricule(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Nom"
          value={nom}
          onChange={(e) => setNom(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Mot de passe"
          value={motdepasse}
          onChange={(e) => setMotdepasse(e.target.value)}
          required
        />
        <button type="submit">Créer un compte</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
}

export default Signup;

import { useState } from "react";

function Login({ setUser }) {
  const [matricule, setMatricule] = useState("");
  const [motdepasse, setMotdepasse] = useState("");
  const [message, setMessage] = useState(""); // message succès / erreur

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(""); // reset message

    try {
      const res = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ matricule, motdepasse }),
      });

      const data = await res.json();

      if (res.ok) {
        setMessage("✅ " + data.message);
        setUser(data.user); // <-- ENREGISTRE l’utilisateur connecté dans App.js
        setMatricule("");
        setMotdepasse("");
      } else {
        setMessage("❌ " + data.message);
      }
    } catch (err) {
      console.error("Erreur frontend login :", err);
      setMessage("❌ Impossible de contacter le serveur");
    }
  };

  return (
    <div>
      <h2>Connexion</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Matricule"
          value={matricule}
          onChange={(e) => setMatricule(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Mot de passe"
          value={motdepasse}
          onChange={(e) => setMotdepasse(e.target.value)}
          required
        />
        <button type="submit">Se connecter</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
}

export default Login;

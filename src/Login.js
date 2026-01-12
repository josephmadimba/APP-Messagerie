import { useState } from "react";

function Login() {
  const [matricule, setMatricule] = useState("");
  const [motdepasse, setMotdepasse] = useState("");
  const [message, setMessage] = useState(""); // message succès / erreur
  const [user, setUser] = useState(null); // utilisateur connecté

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
        setUser(data.user); // stocke l'utilisateur connecté
        setMatricule("");
        setMotdepasse("");
      } else {
        setMessage("❌ " + data.message);
        setUser(null);
      }
    } catch (err) {
      console.error("Erreur frontend login :", err);
      setMessage("❌ Impossible de contacter le serveur");
      setUser(null);
    }
  };

  return (
    <div>
      <h2>Connexion</h2>
      {user ? (
        <p>Bienvenue, {user.nom} !</p>
      ) : (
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
      )}
      {message && <p>{message}</p>}
    </div>
  );
}

export default Login;

import React, { useState, useEffect } from 'react';
import io from 'socket.io-client';
import './App.css';

// Connexion au serveur Socket.io (Port 5001)
const socket = io.connect("http://127.0.0.1:5001");

function App() {
  const [form, setForm] = useState({ username: '', email: '', password: '' });
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [currentUser, setCurrentUser] = useState('');
  
  // États pour le chat
  const [message, setMessage] = useState("");
  const [messageList, setMessageList] = useState([]);

  // Écouter les messages entrants
  useEffect(() => {
    socket.on("receive_message", (data) => {
      setMessageList((list) => [...list, data]);
    });
    return () => socket.off("receive_message");
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const endpoint = isLoginMode ? "login" : "register";
    const res = await fetch(`http://127.0.0.1:5001/api/auth/${endpoint}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    if (res.ok) {
      setCurrentUser(data.username || form.username);
      setIsLoggedIn(true);
    }
  };

  const sendMessage = async () => {
    if (message !== "") {
      const messageData = {
        author: currentUser,
        text: message,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      await socket.emit("send_message", messageData);
      setMessage(""); // On vide l'input
    }
  };

  return (
    <div className="App">
      <div className="blob circle-1"></div>
      <div className="blob circle-2"></div>

      {!isLoggedIn ? (
        <div className="auth-card fade-in">
          <h1>Chat<span className="accent">Pro</span></h1>
          <form onSubmit={handleSubmit}>
            {!isLoginMode && <input type="text" name="username" placeholder="Pseudo" onChange={handleChange} required />}
            <input type="email" name="email" placeholder="Email" onChange={handleChange} required />
            <input type="password" name="password" placeholder="Mot de passe" onChange={handleChange} required />
            <button type="submit" className="btn-primary">{isLoginMode ? "Connexion" : "Inscription"}</button>
          </form>
          <button className="btn-switch" onClick={() => setIsLoginMode(!isLoginMode)}>
            {isLoginMode ? "Créer un compte" : "Se connecter"}
          </button>
        </div>
      ) : (
        <div className="chat-interface scale-up">
          <header className="chat-nav">
            <h3>Salon Général 💬</h3>
            <span className="user-tag">@{currentUser}</span>
          </header>
          
          <div className="messages-display">
            {messageList.map((msg, index) => (
              <div key={index} className={`msg-bubble ${msg.author === currentUser ? "me" : "others"}`}>
                <div className="msg-info"><b>{msg.author}</b> • {msg.time}</div>
                <p>{msg.text}</p>
              </div>
            ))}
          </div>

          <div className="chat-input-container">
            <input 
              type="text" 
              value={message}
              placeholder="Écrire ici..." 
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && sendMessage()}
            />
            <button onClick={sendMessage} className="send-btn">➤</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
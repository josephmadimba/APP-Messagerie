import { useState, useEffect } from "react";
import { io } from "socket.io-client";

const socket = io("http://localhost:5000");

function Chat({ user }) {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    socket.on("receiveMessage", (data) => {
      setMessages((prev) => [...prev, data]);
    });
    return () => socket.off("receiveMessage");
  }, []);

  const sendMessage = (e) => {
    e.preventDefault();
    if (!message) return;
    socket.emit("sendMessage", { user: user.nom, text: message });
    setMessage("");
  };

  return (
    <div>
      <h2>Chat en temps réel</h2>
      <div style={{ border: "1px solid #ccc", height: "300px", overflowY: "scroll", marginBottom: "10px", padding: "5px" }}>
        {messages.map((m, i) => (
          <p key={i}><strong>{m.user}:</strong> {m.text}</p>
        ))}
      </div>
      <form onSubmit={sendMessage}>
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Écris un message..."
        />
        <button type="submit">Envoyer</button>
      </form>
    </div>
  );
}

export default Chat;

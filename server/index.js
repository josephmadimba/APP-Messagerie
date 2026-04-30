const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const http = require('http'); 
const { Server } = require('socket.io');

const app = express();
app.use(express.json());
app.use(cors());

// Création du serveur HTTP pour Socket.io
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"]
  }
});

// Connexion MongoDB (chatDB)
mongoose.connect('mongodb://127.0.0.1:27017/chatDB')
  .then(() => console.log('✅ Base de données connectée'))
  .catch(err => console.error('❌ Erreur DB:', err));

const UserSchema = new mongoose.Schema({
  username: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }
});
const User = mongoose.model('User', UserSchema);

// --- ROUTES AUTH ---
app.post('/api/auth/register', async (req, res) => {
  try {
    const newUser = new User(req.body);
    await newUser.save();
    res.status(201).json({ message: "Succès" });
  } catch (err) { res.status(400).json({ message: "Erreur" }); }
});

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (user && user.password === password) {
    res.status(200).json({ username: user.username });
  } else {
    res.status(400).json({ message: "Identifiants invalides" });
  }
});

// --- LOGIQUE TEMPS RÉEL (SOCKET) ---
io.on('connection', (socket) => {
  console.log(`👤 Connecté : ${socket.id}`);

  socket.on('send_message', (data) => {
    // On diffuse le message à tout le monde
    io.emit('receive_message', data);
  });

  socket.on('disconnect', () => console.log('👤 Déconnecté'));
});

server.listen(5001, () => console.log(`🚀 Serveur sur le port 5001`));
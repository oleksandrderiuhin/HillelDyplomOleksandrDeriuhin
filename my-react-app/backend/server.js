import 'dotenv/config';
import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import path from 'path';
import { fileURLToPath } from 'url';
import cors from 'cors';

import connectDB from './config/db.js';
import authRoutes from './routes/auth.js';
import profileRoutes from './routes/profile.js';
import matchRoutes from './routes/matches.js';
import chatRoutes from './routes/chat.js';
import Message from './models/Message.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    methods: ["GET", "POST"]
  }
});


connectDB();


app.use(express.json());
app.use(cors({ origin: process.env.FRONTEND_URL || "http://localhost:5173" }));

const PORT = process.env.PORT || 5001;


app.use('/uploads', express.static(path.join(__dirname, 'uploads')));


app.use('/api/auth', authRoutes);
app.use('/api/profile', profileRoutes);
app.use('/api/matches', matchRoutes);
app.use('/api/chat', chatRoutes);


app.get('/', (req, res) => {
  res.send('Hello from the backend!');
});


io.on('connection', socket => {
  console.log('New WebSocket connection');

  socket.on('joinRoom', ({ userId, matchId }) => {
    const room = [userId, matchId].sort().join('-');
    socket.join(room);
    console.log(`User ${userId} joined room ${room}`);
  });

  socket.on('chatMessage', async ({ senderId, receiverId, message }) => {
    // Save message to DB
    const newMessage = new Message({
      conversationId: [senderId, receiverId].sort().join('-'),
      sender: senderId,
      receiver: receiverId,
      message,
    });
    await newMessage.save();

    console.log(`Message from ${senderId} to ${receiverId}: ${message}`);
    const room = [senderId, receiverId].sort().join('-');
    io.to(room).emit('message', { senderId, receiverId, message, timestamp: new Date() });
  });

  socket.on('disconnect', () => {
    console.log('User had left');
  });
});

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

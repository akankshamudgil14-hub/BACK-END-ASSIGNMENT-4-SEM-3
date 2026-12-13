require('dotenv').config();
const express = require('express');
const http = require('http');
const EventEmitter = require('events');
const { Server } = require('socket.io');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const noteRoutes = require('./routes/noteRoutes');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*',
  },
});

const eventEmitter = new EventEmitter();
app.set('eventEmitter', eventEmitter);

eventEmitter.on('userRegistered', (user) => {
  console.log(`[event] New user registered: ${user.username} (${user.email})`);
});

eventEmitter.on('noteCreated', (data) => {
  console.log(`[event] Note created by user ${data.userId}: "${data.title}"`);
});

connectDB();

app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/notes', noteRoutes);

io.on('connection', (socket) => {
  console.log(`User connected: ${socket.id}`);

  socket.on('joinRoom', (room = 'general') => {
    socket.join(room);
    console.log(`${socket.id} joined room ${room}`);
  });

  socket.on('chatMessage', ({ room = 'general', username = 'Anonymous', message }) => {
    console.log(`[${room}] ${username}: ${message}`);
    io.to(room).emit('message', {
      room,
      username,
      message,
      timestamp: new Date().toISOString(),
    });
  });

  socket.on('disconnect', () => {
    console.log(`User disconnected: ${socket.id}`);
  });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`[server] listening on http://localhost:${PORT}`);
});

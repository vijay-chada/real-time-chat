import 'dotenv/config';
import http from 'http';
import app from './app.js';
import { connectDatabase } from './config/database.js';
import { Server } from 'socket.io';
import { initializeChatSocket } from './sockets/chatSocket.js';

const PORT = process.env.PORT || 5000;

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    methods: ['GET', 'POST'],
  },
});

initializeChatSocket(io);

connectDatabase()
  .then(() => {
    server.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error('Server startup failed:', error.message);
    process.exit(1);
  });


import { saveMessage } from '../services/messageService.js';

const onlineUsers = new Map();

export const initializeChatSocket = (io) => {
  io.on('connection', (socket) => {
    console.log(`Socket connected: ${socket.id}`);

    socket.on('join_chat', (username) => {
      if (!username) return;
      onlineUsers.set(socket.id, username);
      socket.username = username;

      io.emit('user_online', {
        username,
        onlineCount: onlineUsers.size,
        users: Array.from(new Set(onlineUsers.values())),
      });
    });

    socket.on('send_message', async (payload) => {
      try {
        const { username, message } = payload || {};
        if (!username || !message || !message.trim()) {
          socket.emit('message_error', { error: 'Message cannot be empty.' });
          return;
        }

        const savedMessage = await saveMessage({ username, message: message.trim() });
        io.emit('receive_message', savedMessage);
      } catch (error) {
        console.error('Socket message error:', error.message);
        socket.emit('message_error', { error: 'Unable to send message at this time.' });
      }
    });

    socket.on('typing_start', ({ username }) => {
      if (!username) return;
      socket.broadcast.emit('typing_start', { username });
    });

    socket.on('typing_stop', ({ username }) => {
      if (!username) return;
      socket.broadcast.emit('typing_stop', { username });
    });

    socket.on('disconnect', () => {
      console.log(`Socket disconnected: ${socket.id}`);
      const username = onlineUsers.get(socket.id);
      onlineUsers.delete(socket.id);
      if (username) {
        io.emit('user_offline', {
          username,
          onlineCount: onlineUsers.size,
          users: Array.from(new Set(onlineUsers.values())),
        });
      }
    });
  });
};

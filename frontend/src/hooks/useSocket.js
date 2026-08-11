import { useEffect, useState } from 'react';
import socket from '../services/socket.js';

function useSocket({ username }) {
  const [connected, setConnected] = useState(false);
  const [connectionError, setConnectionError] = useState('');

  useEffect(() => {
    if (!username) return undefined;

    if (!socket.connected) {
      socket.connect();
    }

    socket.on('connect', () => {
      setConnected(true);
      setConnectionError('');
      socket.emit('join_chat', username);
    });

    socket.on('disconnect', () => {
      setConnected(false);
    });

    socket.on('connect_error', (error) => {
      setConnectionError(error.message || 'Unable to connect to chat server.');
    });

    return () => {
      socket.off('connect');
      socket.off('disconnect');
      socket.off('connect_error');
      if (socket.connected) {
        socket.disconnect();
      }
    };
  }, [username]);

  return { socket, connected, connectionError };
}

export default useSocket;

import { useEffect, useMemo, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import ChatHeader from '../components/ChatHeader.jsx';
import MessageList from '../components/MessageList.jsx';
import MessageInput from '../components/MessageInput.jsx';
import TypingIndicator from '../components/TypingIndicator.jsx';
import { fetchMessages } from '../services/api.js';
import useSocket from '../hooks/useSocket.js';

function Chat({ username, onLogout }) {
  const navigate = useNavigate();
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [typingUsers, setTypingUsers] = useState([]);
  const [onlineCount, setOnlineCount] = useState(0);
  const [onlineUsers, setOnlineUsers] = useState([]);

  const { socket, connected, connectionError } = useSocket({ username });
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (!username) return;

    fetchMessages()
      .then((data) => {
        setMessages(data || []);
      })
      .catch(() => {
        setError('Unable to load chat history. Please refresh.');
      })
      .finally(() => {
        setLoading(false);
      });
  }, [username]);

  useEffect(() => {
    if (!socket) return;

    const handleReceiveMessage = (message) => {
      setMessages((prev) => {
        const msgId = message._id || message.id;
        if (msgId && prev.some((m) => (m._id || m.id) === msgId)) {
          return prev;
        }
        return [...prev, message];
      });
    };

    const handleUserOnline = (payload) => {
      setOnlineCount(payload.onlineCount);
      setOnlineUsers(payload.users || []);
    };

    const handleUserOffline = (payload) => {
      setOnlineCount(payload.onlineCount);
      setOnlineUsers(payload.users || []);
    };

    const handleTypingStart = ({ username: typingUser }) => {
      if (!typingUser || typingUser === username) return;
      setTypingUsers((existing) => Array.from(new Set([...existing, typingUser])));
    };

    const handleTypingStop = ({ username: typingUser }) => {
      if (!typingUser) return;
      setTypingUsers((existing) => existing.filter((name) => name !== typingUser));
    };

    socket.on('receive_message', handleReceiveMessage);
    socket.on('user_online', handleUserOnline);
    socket.on('user_offline', handleUserOffline);
    socket.on('typing_start', handleTypingStart);
    socket.on('typing_stop', handleTypingStop);
    socket.on('message_error', ({ error: messageError }) => {
      setError(messageError || 'Message failed.');
    });

    return () => {
      socket.off('receive_message', handleReceiveMessage);
      socket.off('user_online', handleUserOnline);
      socket.off('user_offline', handleUserOffline);
      socket.off('typing_start', handleTypingStart);
      socket.off('typing_stop', handleTypingStop);
      socket.off('message_error');
    };
  }, [socket, username]);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  const handleLogout = () => {
    onLogout();
    navigate('/');
  };

  const handleSendMessage = (text) => {
    if (!socket || !connected) {
      setError('Not connected to chat server.');
      return;
    }
    socket.emit('send_message', { username, message: text });
  };

  const typingMessage = useMemo(() => {
    const otherTyping = typingUsers.filter((name) => name !== username);
    if (otherTyping.length === 0) return null;
    if (otherTyping.length === 1) return `${otherTyping[0]} is typing...`;
    return `${otherTyping.join(', ')} are typing...`;
  }, [typingUsers, username]);

  return (
    <div className="page chat-page">
      <div className="chat-shell">
        <ChatHeader
          username={username}
          onlineCount={onlineCount}
          onlineUsers={onlineUsers}
          onLogout={handleLogout}
        />

        <div className="chat-body">
          {connectionError ? (
            <div className="status-message error">{connectionError}</div>
          ) : loading ? (
            <div className="status-message">Loading messages...</div>
          ) : error ? (
            <div className="status-message error">{error}</div>
          ) : (
            <MessageList messages={messages} currentUser={username} />
          )}
        </div>

        <div className="chat-status-bar">
          <span className={connected ? 'status-connected' : 'status-disconnected'}>
            {connected ? 'Connected' : 'Disconnected'}
          </span>
          <span>Users online: {onlineCount}</span>
        </div>

        <TypingIndicator message={typingMessage} />

        <MessageInput onSend={handleSendMessage} socket={socket} />
        <div ref={messagesEndRef} />
      </div>
    </div>
  );
}

export default Chat;

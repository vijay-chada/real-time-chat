import { useEffect, useMemo, useRef, useState } from 'react';

function MessageInput({ onSend, socket }) {
  const [message, setMessage] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (!socket) return;
    const handleDisconnect = () => setError('Disconnected from server.');
    socket.on('disconnect', handleDisconnect);
    socket.on('connect', () => setError(''));
    return () => {
      socket.off('disconnect', handleDisconnect);
      socket.off('connect');
    };
  }, [socket]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const trimmed = message.trim();
    if (!trimmed) {
      setError('Message cannot be empty.');
      return;
    }
    setIsSending(true);

    try {
      onSend(trimmed);
      setMessage('');
      setError('');
      inputRef.current.focus();
    } catch (err) {
      setError('Unable to send message.');
    } finally {
      setIsSending(false);
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      handleSubmit(event);
    }
  };

  const emitTyping = useMemo(() => {
    if (!socket) return null;
    let timeoutId = null;

    return (typing) => {
      const username = localStorage.getItem('username') || localStorage.getItem('chat_username');
      if (!username) return;
      if (typing) {
        socket.emit('typing_start', { username });
      } else {
        socket.emit('typing_stop', { username });
      }
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
      if (typing) {
        timeoutId = setTimeout(() => {
          socket.emit('typing_stop', { username });
        }, 800);
      }
    };
  }, [socket]);

  const handleChange = (event) => {
    setMessage(event.target.value);
    if (socket) {
      emitTyping(event.target.value.trim().length > 0);
    }
  };

  return (
    <div className="message-input-wrapper">
      {error && <p className="form-error">{error}</p>}
      <form onSubmit={handleSubmit} className="message-form">
        <textarea
          ref={inputRef}
          rows="2"
          value={message}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder="Type your message..."
        />
        <button type="submit" className="primary-button" disabled={isSending || !message.trim()}>
          Send
        </button>
      </form>
    </div>
  );
}

export default MessageInput;

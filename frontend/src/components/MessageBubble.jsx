function MessageBubble({ message, isOwn }) {
  const createdAt = new Date(message.createdAt || message.updatedAt || Date.now());
  const timeString = createdAt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return (
    <div className={`message-bubble ${isOwn ? 'own' : 'others'}`}>
      <div className="message-info">
        <span className="message-user">{isOwn ? 'Me' : message.username}</span>
        <span className="message-time">{timeString}</span>
      </div>
      <div className="message-text">{message.message}</div>
    </div>
  );
}

export default MessageBubble;

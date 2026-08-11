import MessageBubble from './MessageBubble.jsx';

function MessageList({ messages, currentUser }) {
  if (!messages || messages.length === 0) {
    return <div className="status-message">No messages yet. Say hello!</div>;
  }

  return (
    <div className="message-list">
      {messages.map((message) => (
        <MessageBubble
          key={message._id || message.id}
          message={message}
          isOwn={message.username === currentUser}
        />
      ))}
    </div>
  );
}

export default MessageList;

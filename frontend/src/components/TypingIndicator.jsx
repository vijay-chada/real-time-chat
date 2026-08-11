function TypingIndicator({ message }) {
  if (!message) return null;

  return <div className="typing-indicator">{message}</div>;
}

export default TypingIndicator;

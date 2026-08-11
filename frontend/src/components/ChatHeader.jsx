function ChatHeader({ username, onlineCount, onlineUsers, onLogout }) {
  return (
    <header className="chat-header">
      <div>
        <p className="chat-title">Assignment Chat Room</p>
        <p className="chat-subtitle">Logged in as <strong>{username}</strong></p>
        <p className="chat-status">{onlineCount} user{onlineCount === 1 ? '' : 's'} online</p>
        {onlineUsers && onlineUsers.length > 0 && (
          <p className="chat-users">Active: {onlineUsers.join(', ')}</p>
        )}
      </div>
      <button className="secondary-button" onClick={onLogout}>
        Logout
      </button>
    </header>
  );
}

export default ChatHeader;

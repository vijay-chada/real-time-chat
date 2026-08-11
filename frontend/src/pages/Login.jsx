import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Login({ onLogin }) {
  const [username, setUsername] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmed = username.trim();
    if (!trimmed) {
      setError('Please enter a username.');
      return;
    }
    onLogin(trimmed);
    navigate('/chat');
  };

  return (
    <div className="page login-page">
      <div className="card login-card">
        <h1>Welcome to Chat</h1>
        <p>Enter a username to join the room instantly.</p>
        <form onSubmit={handleSubmit}>
          <label htmlFor="username">Username</label>
          <input
            id="username"
            type="text"
            autoFocus
            value={username}
            onChange={(e) => {
              setError('');
              setUsername(e.target.value);
            }}
            placeholder="Enter your username"
          />
          {error && <p className="form-error">{error}</p>}
          <button type="submit" className="primary-button">
            Continue
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;

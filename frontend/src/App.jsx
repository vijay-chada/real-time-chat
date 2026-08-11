import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login.jsx';
import Chat from './pages/Chat.jsx';

function App() {
  const [username, setUsername] = useState(() => {
    return localStorage.getItem('username') || localStorage.getItem('chat_username') || '';
  });

  const handleLogin = (name) => {
    localStorage.setItem('username', name);
    setUsername(name);
  };

  const handleLogout = () => {
    localStorage.removeItem('username');
    localStorage.removeItem('chat_username');
    setUsername('');
  };

  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={username ? <Navigate to="/chat" replace /> : <Login onLogin={handleLogin} />}
        />
        <Route
          path="/chat"
          element={username ? <Chat username={username} onLogout={handleLogout} /> : <Navigate to="/" replace />}
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;

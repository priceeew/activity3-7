import React, { useState } from 'react';

function Login() {
  const HARDCODED_USERNAME = 'admin';
  const HARDCODED_PASSWORD = '12345';

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [message, setMessage] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();

    if (username.trim() === '' && password.trim() === '') {
      setMessage('Please enter username and password.');
    } 
    else if (username === HARDCODED_USERNAME && password === HARDCODED_PASSWORD) {
      setMessage('Login successful!');
      setIsLoggedIn(true);
    } 
    else {
      setMessage('Invalid username or password.');
      setIsLoggedIn(false);
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUsername('');
    setPassword('');
    setMessage('');
  };

  return (
    <div className="card">
      <h2 className="page-title">Login Authentication</h2>

      {!isLoggedIn && message && (
        <div className="alert alert-danger">
          {message}
        </div>
      )}

      {!isLoggedIn ? (
        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label htmlFor="username">Username:</label>
            <input
              type="text"
              id="username"
              className="form-input"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter username (Default: admin)"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password:</label>
            <input
              type="password"
              id="password"
              className="form-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password (Default: 12345)"
            />
          </div>

          <div className="button-group">
            <button type="submit" className="btn btn-full btn-primary">
              Login
            </button>
          </div>
        </form>
      ) : (
        <div style={{ textAlign: 'center', paddingTop: '0.5rem' }}>
          <div style={{
            width: '64px',
            height: '64px',
            borderRadius: '50%',
            backgroundColor: '#dcfce7',
            color: '#16a34a',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 1.25rem auto',
            fontSize: '2rem',
            fontWeight: 'bold'
          }}>
            ✓
          </div>

          <div className="alert alert-success" style={{ textAlign: 'center', marginBottom: '1.25rem' }}>
            Login successful!
          </div>

          <div style={{
            backgroundColor: '#f8fafc',
            border: '1px solid #e2e8f0',
            borderRadius: '12px',
            padding: '1.25rem',
            marginBottom: '1.5rem',
            textAlign: 'center'
          }}>
            <p style={{ margin: 0, color: '#64748b', fontSize: '0.95rem' }}>Welcome back,</p>
            <h3 style={{ margin: '0.25rem 0 0 0', color: '#0f172a', fontSize: '1.5rem', fontWeight: '800' }}>
              {username}
            </h3>
          </div>

          <button onClick={handleLogout} className="btn btn-full btn-danger" style={{ backgroundColor: '#dc2626', color: '#ffffff' }}>
            Logout
          </button>
        </div>
      )}
    </div>
  );
}

export default Login;

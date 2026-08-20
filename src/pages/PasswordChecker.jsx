import React, { useState } from 'react';

function PasswordChecker() {
  const [password, setPassword] = useState('');

  const [result, setResult] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');

  const handleCheckPassword = (e) => {
    e.preventDefault();

    setErrorMessage('');
    setResult(null);

    if (password === '') {
      setErrorMessage('Please enter a password.');
      return;
    }

    const length = password.length;
    let strength = '';
    let statusMessage = '';
    let strengthClass = '';

    if (length < 6) {
      strength = 'Weak Password';
      statusMessage = 'Status: Weak – Create a stronger password.';
      strengthClass = 'strength-weak';
    } else if (length >= 6 && length <= 9) {
      strength = 'Medium Password';
      statusMessage = 'Status: Weak – Create a stronger password.';
      strengthClass = 'strength-medium';
    } else {
      strength = 'Strong Password';
      statusMessage = 'Status: Strong – You can use this password.';
      strengthClass = 'strength-strong';
    }

    setResult({
      strength: strength,
      statusMessage: statusMessage,
      strengthClass: strengthClass
    });
  };

  const handleClear = () => {
    setPassword('');
    setResult(null);
    setErrorMessage('');
  };

  return (
    <div className="card">
      <h2 className="page-title">Password Strength Checker</h2>

      {errorMessage && <div className="alert alert-danger">{errorMessage}</div>}

      <form onSubmit={handleCheckPassword}>
        <div className="form-group">
          <label htmlFor="passwordInput">Password:</label>
          <input
            type="password"
            id="passwordInput"
            className="form-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
          />
        </div>

        <div className="button-group">
          <button type="submit" className="btn btn-primary">
            Check Password
          </button>
          <button type="button" onClick={handleClear} className="btn btn-secondary">
            Clear
          </button>
        </div>
      </form>

      {result && (
        <div className="result-panel">
          <h3>Password Analysis</h3>
          <div className="result-item">
            <span className="result-label">Password Status:</span>
            <span className="result-value">{result.strength}</span>
          </div>

          <div className="result-item">
            <span className="result-label">Message:</span>
            <span className="result-value" style={{ fontSize: '0.95rem' }}>
              {result.statusMessage}
            </span>
          </div>

          <div className="strength-indicator-container">
            <span className="result-label">Visual Indicator:</span>
            <div className="strength-bar-bg">
              <div className={`strength-bar-fill ${result.strengthClass}`}></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default PasswordChecker;

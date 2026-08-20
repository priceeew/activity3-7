import React, { useState } from 'react';

function GradeEvaluation() {
  const [studentName, setStudentName] = useState('');
  const [score, setScore] = useState('');

  const [result, setResult] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');

  const handleEvaluate = (e) => {
    e.preventDefault();

    setErrorMessage('');
    setResult(null);

    if (studentName.trim() === '' || score.trim() === '') {
      setErrorMessage('Please enter both student name and score.');
      return;
    }

    const numericScore = parseFloat(score);

    if (isNaN(numericScore) || numericScore < 0 || numericScore > 100) {
      setErrorMessage('Invalid score');
    } else if (numericScore >= 90 && numericScore <= 100) {
      setResult({
        name: studentName,
        score: numericScore,
        remarks: 'Excellent',
        statusClass: 'badge-success'
      });
    } else if (numericScore >= 85 && numericScore <= 89) {
      setResult({
        name: studentName,
        score: numericScore,
        remarks: 'Very Good',
        statusClass: 'badge-success'
      });
    } else if (numericScore >= 80 && numericScore <= 84) {
      setResult({
        name: studentName,
        score: numericScore,
        remarks: 'Good',
        statusClass: 'badge-info'
      });
    } else if (numericScore >= 75 && numericScore <= 79) {
      setResult({
        name: studentName,
        score: numericScore,
        remarks: 'Passed',
        statusClass: 'badge-warning'
      });
    } else {
      setResult({
        name: studentName,
        score: numericScore,
        remarks: 'Failed',
        statusClass: 'badge-danger'
      });
    }
  };

  const handleClear = () => {
    setStudentName('');
    setScore('');
    setResult(null);
    setErrorMessage('');
  };

  return (
    <div className="card">
      <h2 className="page-title">Student Grade Evaluation</h2>

      {errorMessage && <div className="alert alert-danger">{errorMessage}</div>}

      <form onSubmit={handleEvaluate}>
        <div className="form-group">
          <label htmlFor="studentName">Student Name:</label>
          <input
            type="text"
            id="studentName"
            className="form-input"
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
            placeholder="Enter student name"
          />
        </div>

        <div className="form-group">
          <label htmlFor="score">Score (0 - 100):</label>
          <input
            type="number"
            id="score"
            className="form-input"
            value={score}
            onChange={(e) => setScore(e.target.value)}
            placeholder="Enter score"
          />
        </div>

        <div className="button-group">
          <button type="submit" className="btn btn-primary">
            Evaluate
          </button>
          <button type="button" onClick={handleClear} className="btn btn-secondary">
            Clear
          </button>
        </div>
      </form>

      {result && (
        <div className="result-panel">
          <h3>Evaluation Result</h3>
          <div className="result-item">
            <span className="result-label">Student Name:</span>
            <span className="result-value">{result.name}</span>
          </div>
          <div className="result-item">
            <span className="result-label">Score:</span>
            <span className="result-value">{result.score}</span>
          </div>
          <div className="result-item">
            <span className="result-label">Remarks:</span>
            <span className={`badge ${result.statusClass}`}>{result.remarks}</span>
          </div>
        </div>
      )}
    </div>
  );
}

export default GradeEvaluation;

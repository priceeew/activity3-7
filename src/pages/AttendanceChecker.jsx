import React, { useState } from 'react';

function AttendanceChecker() {
  const [employeeName, setEmployeeName] = useState('');
  const [timeIn, setTimeIn] = useState('');

  const [result, setResult] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');

  const handleCheckAttendance = (e) => {
    e.preventDefault();

    setErrorMessage('');
    setResult(null);

    if (employeeName.trim() === '' || timeIn.trim() === '') {
      setErrorMessage('Please enter both employee name and time in.');
      return;
    }

    const timeParts = timeIn.trim().split(':');
    const hours = parseFloat(timeParts[0]);
    const minutes = timeParts[1] ? parseFloat(timeParts[1]) : 0;

    if (isNaN(hours) || isNaN(minutes) || hours < 0 || hours > 24 || minutes < 0 || minutes >= 60) {
      setErrorMessage('Please enter a valid time (e.g., 8:30 or 7:00).');
      return;
    }

    const totalHours = hours + (minutes / 60);

    let status = '';
    let followUpMessage = '';
    let statusClass = '';

    if (totalHours <= 7) {
      status = 'On Time';
      followUpMessage = 'Status: On Time – Good job!';
      statusClass = 'badge-success';
    }
    else if (totalHours > 7 && totalHours <= 8) {
      status = 'Late';
      followUpMessage = 'Status: Late – Please be on time tomorrow.';
      statusClass = 'badge-warning';
    }
    else {
      status = 'Very Late';
      followUpMessage = 'Status: Very Late – Report to your supervisor.';
      statusClass = 'badge-danger';
    }

    const formatTimeDisplay = (timeInput) => {
      let totalHours = 0;
      if (typeof timeInput === 'string' && timeInput.includes(':')) {
        const parts = timeInput.trim().split(':');
        const h = parseFloat(parts[0]) || 0;
        const m = parseFloat(parts[1]) || 0;
        totalHours = h + (m / 60);
      } else {
        totalHours = parseFloat(timeInput) || 0;
      }

      let h = Math.floor(totalHours);
      let m = Math.round((totalHours - h) * 60);
      if (m >= 60) {
        h += 1;
        m = 0;
      }
      const period = h >= 12 ? 'PM' : 'AM';
      const displayH = h % 12 === 0 ? 12 : h % 12;
      const displayM = m < 10 ? `0${m}` : m;
      return `${displayH}:${displayM} ${period}`;
    };

    setResult({
      name: employeeName,
      timeIn: formatTimeDisplay(timeIn),
      status: status,
      message: followUpMessage,
      statusClass: statusClass
    });
  };

  const handleReset = () => {
    setEmployeeName('');
    setTimeIn('');
    setResult(null);
    setErrorMessage('');
  };

  return (
    <div className="card">
      <h2 className="page-title">Employee Attendance Checker</h2>

      {errorMessage && <div className="alert alert-danger">{errorMessage}</div>}

      <form onSubmit={handleCheckAttendance}>
        <div className="form-group">
          <label htmlFor="employeeName">Employee Name:</label>
          <input
            type="text"
            id="employeeName"
            className="form-input"
            value={employeeName}
            onChange={(e) => setEmployeeName(e.target.value)}
            placeholder="Enter employee name"
          />
        </div>

        <div className="form-group">
          <label htmlFor="timeIn">Time In:</label>
          <input
            type="number"
            id="timeIn"
            className="form-input"
            value={timeIn}
            onChange={(e) => setTimeIn(e.target.value)}
            placeholder="e.g. 8.5 = 8:30 AM"
            step="any"
            min="0"
            max="24"
          />
        </div>

        <div className="button-group">
          <button type="submit" className="btn btn-primary">
            Check Attendance
          </button>
          <button type="button" onClick={handleReset} className="btn btn-secondary">
            Reset
          </button>
        </div>
      </form>

      {result && (
        <div className="result-panel">
          <h3>Attendance Report</h3>
          <div className="result-item">
            <span className="result-label">Employee Name:</span>
            <span className="result-value">{result.name}</span>
          </div>

          <div className="result-item">
            <span className="result-label">Time In:</span>
            <span className="result-value">{result.timeIn}</span>
          </div>

          <div className="result-item">
            <span className="result-label">Attendance Status:</span>
            <span className={`badge ${result.statusClass}`}>{result.status}</span>
          </div>

          <div className="result-item">
            <span className="result-label">Message:</span>
            <span className="result-value" style={{ fontSize: '0.95rem' }}>
              {result.message}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

export default AttendanceChecker;

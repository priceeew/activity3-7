import React, { useState } from 'react';

function ElectricityBill() {
  const [customerName, setCustomerName] = useState('');
  const [consumption, setConsumption] = useState('');

  const [result, setResult] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');

  const handleCalculate = (e) => {
    e.preventDefault();

    setErrorMessage('');
    setResult(null);

    if (customerName.trim() === '' || consumption.trim() === '') {
      setErrorMessage('Please enter both customer name and consumption.');
      return;
    }

    const numericConsumption = parseFloat(consumption);

    if (isNaN(numericConsumption) || numericConsumption < 0) {
      setErrorMessage('Please enter a valid non-negative consumption value.');
      return;
    }

    let rate = 0;

    if (numericConsumption >= 0 && numericConsumption <= 100) {
      rate = 10;
    } else if (numericConsumption >= 101 && numericConsumption <= 200) {
      rate = 12;
    } else if (numericConsumption >= 201 && numericConsumption <= 300) {
      rate = 15;
    } else {
      rate = 18;
    }

    const totalBill = numericConsumption * rate;

    let usageStatus = '';
    let statusClass = '';

    if (totalBill >= 5000) {
      usageStatus = 'High Electricity Usage';
      statusClass = 'badge-danger';
    } else {
      usageStatus = 'Normal Electricity Usage';
      statusClass = 'badge-success';
    }

    setResult({
      name: customerName,
      consumption: numericConsumption,
      rate: rate,
      totalBill: totalBill,
      usageStatus: usageStatus,
      statusClass: statusClass
    });
  };

  const handleClear = () => {
    setCustomerName('');
    setConsumption('');
    setResult(null);
    setErrorMessage('');
  };

  return (
    <div className="card">
      <h2 className="page-title">Electricity Bill Calculator</h2>

      {errorMessage && <div className="alert alert-danger">{errorMessage}</div>}

      <form onSubmit={handleCalculate}>
        <div className="form-group">
          <label htmlFor="customerName">Customer Name:</label>
          <input
            type="text"
            id="customerName"
            className="form-input"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder="Enter customer name"
          />
        </div>

        <div className="form-group">
          <label htmlFor="consumption">Consumption (kWh):</label>
          <input
            type="number"
            id="consumption"
            className="form-input"
            value={consumption}
            onChange={(e) => setConsumption(e.target.value)}
            placeholder="Enter consumption in kWh"
            min="0"
            step="any"
          />
        </div>

        <div className="button-group">
          <button type="submit" className="btn btn-primary">
            Calculate Bill
          </button>
          <button type="button" onClick={handleClear} className="btn btn-secondary">
            Clear
          </button>
        </div>
      </form>

      {result && (
        <div className="result-panel">
          <h3>Electricity Bill Summary</h3>
          <div className="result-item">
            <span className="result-label">Customer Name:</span>
            <span className="result-value">{result.name}</span>
          </div>

          <div className="result-item">
            <span className="result-label">Consumption:</span>
            <span className="result-value">{result.consumption} kWh</span>
          </div>

          <div className="result-item">
            <span className="result-label">Rate Applied:</span>
            <span className="result-value">₱{result.rate} per kWh</span>
          </div>

          <div className="result-item">
            <span className="result-label">Total Bill:</span>
            <span className="result-value-highlight">
              ₱{result.totalBill.toLocaleString('en-PH', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
          </div>

          <div className="result-item">
            <span className="result-label">Usage Status:</span>
            <span className={`badge ${result.statusClass}`}>{result.usageStatus}</span>
          </div>
        </div>
      )}
    </div>
  );
}

export default ElectricityBill;

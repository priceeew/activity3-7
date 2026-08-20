import React from 'react';

function Home({ setActivePage }) {
  return (
    <div className="home-container">
      <div className="home-hero">
        <h1 className="home-title">React Activity Portal</h1>
        <p className="home-subtitle">
          Five interactive React activities demonstrating state, events, conditional logic, validation, and calculations.
        </p>
      </div>

      <div className="home-activities-grid">
        <div className="activity-card" onClick={() => setActivePage('activity1')}>
          <div>
            <div className="card-badge">1</div>
            <h3 className="card-title">Login Authentication</h3>
            <p className="card-desc">
              Validate a username and password against sample credentials and manage login/logout state.
            </p>
          </div>
          <button className="btn btn-full">Open Activity</button>
        </div>

        <div className="activity-card" onClick={() => setActivePage('activity2')}>
          <div>
            <div className="card-badge">2</div>
            <h3 className="card-title">Student Grade Evaluation</h3>
            <p className="card-desc">
              Enter a student's score and get an automatic remark based on grade ranges.
            </p>
          </div>
          <button className="btn btn-full">Open Activity</button>
        </div>

        <div className="activity-card" onClick={() => setActivePage('activity3')}>
          <div>
            <div className="card-badge">3</div>
            <h3 className="card-title">Password Strength Checker</h3>
            <p className="card-desc">
              Check password length and receive live feedback on how strong it is.
            </p>
          </div>
          <button className="btn btn-full">Open Activity</button>
        </div>

        <div className="activity-card" onClick={() => setActivePage('activity4')}>
          <div>
            <div className="card-badge">4</div>
            <h3 className="card-title">Electricity Bill Calculator</h3>
            <p className="card-desc">
              Calculate a customer's electricity bill based on kWh consumption and tiered rates.
            </p>
          </div>
          <button className="btn btn-full">Open Activity</button>
        </div>

        <div className="activity-card" onClick={() => setActivePage('activity5')}>
          <div>
            <div className="card-badge">5</div>
            <h3 className="card-title">Employee Attendance Checker</h3>
            <p className="card-desc">
              Check an employee's time-in and determine whether they are on time, late, or very late.
            </p>
          </div>
          <button className="btn btn-full">Open Activity</button>
        </div>
      </div>
    </div>
  );
}

export default Home;

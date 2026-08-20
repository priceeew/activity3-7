import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import GradeEvaluation from './pages/GradeEvaluation';
import PasswordChecker from './pages/PasswordChecker';
import ElectricityBill from './pages/ElectricityBill';
import AttendanceChecker from './pages/AttendanceChecker';
import './index.css';

function App() {
  const [activePage, setActivePage] = useState('home');

  const renderCurrentPage = () => {
    if (activePage === 'activity1') {
      return <Login />;
    } else if (activePage === 'activity2') {
      return <GradeEvaluation />;
    } else if (activePage === 'activity3') {
      return <PasswordChecker />;
    } else if (activePage === 'activity4') {
      return <ElectricityBill />;
    } else if (activePage === 'activity5') {
      return <AttendanceChecker />;
    } else {
      return <Home setActivePage={setActivePage} />;
    }
  };

  return (
    <div className="app-container">
      <Navbar activePage={activePage} setActivePage={setActivePage} />

      <main className="main-content">
        {renderCurrentPage()}
      </main>
    </div>
  );
}

export default App;

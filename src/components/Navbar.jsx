import React from 'react';

function Navbar({ activePage, setActivePage }) {
  return (
    <nav className="navbar">
      <div className="navbar-brand-container" onClick={() => setActivePage('home')} style={{ cursor: 'pointer' }}>
        <div className="navbar-logo-badge">R</div>
        <span className="navbar-brand">React Activity Portal</span>
      </div>

      <div className="navbar-links">
        <button
          className={activePage === 'home' ? 'nav-button active' : 'nav-button'}
          onClick={() => setActivePage('home')}
        >
          Home
        </button>

        <button
          className={activePage === 'activity1' ? 'nav-button active' : 'nav-button'}
          onClick={() => setActivePage('activity1')}
        >
          Activity 1
        </button>

        <button
          className={activePage === 'activity2' ? 'nav-button active' : 'nav-button'}
          onClick={() => setActivePage('activity2')}
        >
          Activity 2
        </button>

        <button
          className={activePage === 'activity3' ? 'nav-button active' : 'nav-button'}
          onClick={() => setActivePage('activity3')}
        >
          Activity 3
        </button>

        <button
          className={activePage === 'activity4' ? 'nav-button active' : 'nav-button'}
          onClick={() => setActivePage('activity4')}
        >
          Activity 4
        </button>

        <button
          className={activePage === 'activity5' ? 'nav-button active' : 'nav-button'}
          onClick={() => setActivePage('activity5')}
        >
          Activity 5
        </button>
      </div>
    </nav>
  );
}

export default Navbar;

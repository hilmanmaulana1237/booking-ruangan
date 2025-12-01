import React from 'react';
import './Header.css';

function Header({ currentPage, setCurrentPage }) {
  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <h1>RoomBook FST</h1>
          <p className="subtitle">Sistem Booking Ruangan</p>
        </div>
        <nav className="navigation">
          <button 
            className={`nav-btn ${currentPage === 'dashboard' ? 'active' : ''}`}
            onClick={() => setCurrentPage('dashboard')}
          >
            Dashboard
          </button>
          <button 
            className={`nav-btn ${currentPage === 'booking' ? 'active' : ''}`}
            onClick={() => setCurrentPage('booking')}
          >
            Booking Ruangan
          </button>
          <button 
            className={`nav-btn ${currentPage === 'history' ? 'active' : ''}`}
            onClick={() => setCurrentPage('history')}
          >
            Riwayat Booking
          </button>
        </nav>
      </div>
    </header>
  );
}

export default Header;

import React from 'react';
import './Dashboard.css';

function Dashboard({ rooms, onBookRoom }) {
  const getStatusClass = (status) => {
    switch (status) {
      case 'Tersedia':
        return 'status-available';
      case 'Terisi':
        return 'status-occupied';
      case 'Maintenance':
        return 'status-maintenance';
      default:
        return '';
    }
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h2>Ketersediaan Ruangan Real-Time</h2>
        <p className="last-update">Terakhir diperbarui: {new Date().toLocaleString('id-ID')}</p>
      </div>

      <div className="room-grid">
        {rooms.map((room) => (
          <div key={room.id} className="room-card">
            <div className="room-header">
              <h3>{room.name}</h3>
              <span className={`status-badge ${getStatusClass(room.status)}`}>
                {room.status}
              </span>
            </div>
            
            <div className="room-info">
              <div className="info-item">
                <span className="icon">📍</span>
                <span>Gedung {room.building}</span>
              </div>
              <div className="info-item">
                <span className="icon">👥</span>
                <span>Kapasitas: {room.capacity} orang</span>
              </div>
              <div className="info-item">
                <span className="icon">🛠️</span>
                <span>{room.facilities}</span>
              </div>
            </div>

            {room.status === 'Tersedia' ? (
              <div className="room-schedule">
                <p className="schedule-title">Tersedia hingga:</p>
                <p className="schedule-time">{room.availableUntil}</p>
              </div>
            ) : room.status === 'Terisi' ? (
              <div className="room-schedule occupied">
                <p className="schedule-title">Terisi oleh:</p>
                <p className="schedule-time">{room.occupiedBy}</p>
              </div>
            ) : (
              <div className="room-schedule maintenance">
                <p className="schedule-title">Dalam pemeliharaan</p>
              </div>
            )}

            <button
              className="book-btn"
              disabled={room.status !== 'Tersedia'}
              onClick={() => onBookRoom(room)}
            >
              {room.status === 'Tersedia' ? 'Booking Sekarang' : 'Tidak Tersedia'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;

import React, { useState } from 'react';
import './BookingHistory.css';

function BookingHistory({ bookings, onCancelBooking }) {
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [showNotification, setShowNotification] = useState(false);

  const handleCancelClick = (booking) => {
    setSelectedBooking(booking);
    setShowCancelModal(true);
  };

  const confirmCancel = () => {
    if (selectedBooking) {
      onCancelBooking(selectedBooking.id);
      setShowCancelModal(false);
      setShowNotification(true);
      
      setTimeout(() => {
        setShowNotification(false);
      }, 3000);
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case 'Aktif':
        return 'status-active';
      case 'Dibatalkan':
        return 'status-cancelled';
      case 'Selesai':
        return 'status-completed';
      default:
        return '';
    }
  };

  return (
    <div className="booking-history">
      <div className="history-header">
        <h2>Riwayat Booking Ruangan</h2>
        <p className="total-bookings">Total: {bookings.length} booking</p>
      </div>

      {bookings.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📅</div>
          <h3>Belum Ada Riwayat Booking</h3>
          <p>Booking ruangan akan muncul di sini</p>
        </div>
      ) : (
        <div className="bookings-list">
          {bookings.map((booking) => (
            <div key={booking.id} className="booking-card">
              <div className="booking-header">
                <div>
                  <h3>{booking.room.name}</h3>
                  <p className="booking-date">Dibooking pada: {booking.bookingDate}</p>
                </div>
                <span className={`status-badge ${getStatusClass(booking.status)}`}>
                  {booking.status}
                </span>
              </div>

              <div className="booking-details">
                <div className="detail-row">
                  <span className="label">Nama:</span>
                  <span className="value">{booking.name}</span>
                </div>
                <div className="detail-row">
                  <span className="label">NIM/NIP:</span>
                  <span className="value">{booking.nim}</span>
                </div>
                <div className="detail-row">
                  <span className="label">Tanggal:</span>
                  <span className="value">{new Date(booking.date).toLocaleDateString('id-ID', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}</span>
                </div>
                <div className="detail-row">
                  <span className="label">Waktu:</span>
                  <span className="value">{booking.startTime} - {booking.endTime}</span>
                </div>
                {booking.purpose && (
                  <div className="detail-row">
                    <span className="label">Keperluan:</span>
                    <span className="value">{booking.purpose}</span>
                  </div>
                )}
                {booking.participants && (
                  <div className="detail-row">
                    <span className="label">Jumlah Peserta:</span>
                    <span className="value">{booking.participants} orang</span>
                  </div>
                )}
                <div className="detail-row">
                  <span className="label">Gedung:</span>
                  <span className="value">Gedung {booking.room.building}</span>
                </div>
              </div>

              {booking.status === 'Aktif' && (
                <div className="booking-actions">
                  <button 
                    className="cancel-booking-btn"
                    onClick={() => handleCancelClick(booking)}
                  >
                    Batalkan Booking
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {showCancelModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>Konfirmasi Pembatalan</h3>
            </div>
            <div className="modal-body">
              <p>Apakah Anda yakin ingin membatalkan booking untuk:</p>
              <div className="confirm-details">
                <p><strong>{selectedBooking?.room.name}</strong></p>
                <p>{new Date(selectedBooking?.date).toLocaleDateString('id-ID')}</p>
                <p>{selectedBooking?.startTime} - {selectedBooking?.endTime}</p>
              </div>
            </div>
            <div className="modal-actions">
              <button 
                className="btn-back"
                onClick={() => setShowCancelModal(false)}
              >
                Kembali
              </button>
              <button 
                className="btn-confirm-cancel"
                onClick={confirmCancel}
              >
                Ya, Batalkan
              </button>
            </div>
          </div>
        </div>
      )}

      {showNotification && (
        <div className="notification warning">
          <div className="notification-icon">!</div>
          <div className="notification-content">
            <h4>Booking Dibatalkan</h4>
            <p>Booking Anda telah berhasil dibatalkan</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default BookingHistory;

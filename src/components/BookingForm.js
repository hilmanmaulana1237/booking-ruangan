import React, { useState } from 'react';
import './BookingForm.css';

function BookingForm({ selectedRoom, onSubmitBooking, onCancel }) {
  const [formData, setFormData] = useState({
    name: '',
    nim: '',
    purpose: '',
    date: '',
    startTime: '',
    endTime: '',
    participants: ''
  });

  const [showNotification, setShowNotification] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validasi form
    if (!formData.name || !formData.nim || !formData.date || !formData.startTime || !formData.endTime) {
      alert('Mohon lengkapi semua field yang wajib diisi');
      return;
    }

    // Validasi waktu
    if (formData.startTime >= formData.endTime) {
      alert('Waktu selesai harus lebih besar dari waktu mulai');
      return;
    }

    const booking = {
      id: Date.now(),
      room: selectedRoom,
      ...formData,
      status: 'Aktif',
      bookingDate: new Date().toLocaleString('id-ID')
    };

    setShowNotification(true);
    
    setTimeout(() => {
      onSubmitBooking(booking);
    }, 1500);
  };

  return (
    <div className="booking-form-overlay">
      <div className="booking-form-container">
        <div className="form-header">
          <h2>Form Booking Ruangan</h2>
          <button className="close-btn" onClick={onCancel}>✕</button>
        </div>

        {selectedRoom && (
          <div className="selected-room-info">
            <h3>{selectedRoom.name}</h3>
            <p>Gedung {selectedRoom.building} | Kapasitas: {selectedRoom.capacity} orang</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="booking-form">
          <div className="form-group">
            <label htmlFor="name">Nama Lengkap *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Masukkan nama lengkap"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="nim">NIM/NIP *</label>
            <input
              type="text"
              id="nim"
              name="nim"
              value={formData.nim}
              onChange={handleChange}
              placeholder="Masukkan NIM atau NIP"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="purpose">Keperluan</label>
            <textarea
              id="purpose"
              name="purpose"
              value={formData.purpose}
              onChange={handleChange}
              placeholder="Jelaskan keperluan penggunaan ruangan"
              rows="3"
            />
          </div>

          <div className="form-group">
            <label htmlFor="date">Tanggal *</label>
            <input
              type="date"
              id="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              min={new Date().toISOString().split('T')[0]}
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="startTime">Waktu Mulai *</label>
              <input
                type="time"
                id="startTime"
                name="startTime"
                value={formData.startTime}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="endTime">Waktu Selesai *</label>
              <input
                type="time"
                id="endTime"
                name="endTime"
                value={formData.endTime}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="participants">Jumlah Peserta</label>
            <input
              type="number"
              id="participants"
              name="participants"
              value={formData.participants}
              onChange={handleChange}
              placeholder="Jumlah peserta"
              min="1"
              max={selectedRoom?.capacity}
            />
          </div>

          <div className="form-actions">
            <button type="button" className="btn-cancel" onClick={onCancel}>
              Batal
            </button>
            <button type="submit" className="btn-submit">
              Konfirmasi Booking
            </button>
          </div>
        </form>

        {showNotification && (
          <div className="notification success">
            <div className="notification-icon">✓</div>
            <div className="notification-content">
              <h4>Booking Berhasil!</h4>
              <p>Ruangan {selectedRoom.name} telah berhasil dibooking</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default BookingForm;

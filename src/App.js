import React, { useState } from 'react';
import './App.css';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import BookingForm from './components/BookingForm';
import BookingHistory from './components/BookingHistory';

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState(null);
  
  // Sample booking data untuk demonstrasi
  const [bookings, setBookings] = useState([
    {
      id: 1,
      room: {
        id: 3,
        name: 'Ruang Kelas 301',
        building: 'B',
        capacity: 50
      },
      name: 'Ahmad Fauzi',
      nim: '1237050001',
      purpose: 'Presentasi Tugas Akhir',
      date: '2025-11-28',
      startTime: '10:00',
      endTime: '12:00',
      participants: '30',
      status: 'Aktif',
      bookingDate: '26/11/2025, 10:30:00'
    },
    {
      id: 2,
      room: {
        id: 1,
        name: 'Lab Komputer A',
        building: 'A',
        capacity: 40
      },
      name: 'Siti Nurhaliza',
      nim: '1237050045',
      purpose: 'Praktikum Web Programming',
      date: '2025-11-27',
      startTime: '13:00',
      endTime: '15:00',
      participants: '25',
      status: 'Aktif',
      bookingDate: '25/11/2025, 14:20:00'
    }
  ]);

  // Data ruangan (simulasi real-time data)
  const [rooms] = useState([
    {
      id: 1,
      name: 'Lab Komputer A',
      building: 'A',
      capacity: 40,
      facilities: 'Proyektor, AC, WiFi',
      status: 'Tersedia',
      availableUntil: '17:00 WIB'
    },
    {
      id: 2,
      name: 'Lab Komputer B',
      building: 'A',
      capacity: 35,
      facilities: 'Proyektor, AC, WiFi',
      status: 'Terisi',
      occupiedBy: 'Praktikum Web - Kelas B'
    },
    {
      id: 3,
      name: 'Ruang Kelas 301',
      building: 'B',
      capacity: 50,
      facilities: 'Proyektor, AC, Sound System',
      status: 'Tersedia',
      availableUntil: '15:00 WIB'
    },
    {
      id: 4,
      name: 'Ruang Kelas 302',
      building: 'B',
      capacity: 45,
      facilities: 'Proyektor, AC',
      status: 'Tersedia',
      availableUntil: '16:00 WIB'
    },
    {
      id: 5,
      name: 'Lab Multimedia',
      building: 'C',
      capacity: 30,
      facilities: 'iMac, Proyektor, AC, WiFi',
      status: 'Maintenance',
      occupiedBy: ''
    },
    {
      id: 6,
      name: 'Ruang Seminar',
      building: 'D',
      capacity: 100,
      facilities: 'Proyektor, AC, Sound System, Podium',
      status: 'Tersedia',
      availableUntil: '18:00 WIB'
    }
  ]);

  const handleBookRoom = (room) => {
    setSelectedRoom(room);
    setShowBookingForm(true);
  };

  const handleSubmitBooking = (booking) => {
    setBookings([booking, ...bookings]);
    setShowBookingForm(false);
    setCurrentPage('history');
  };

  const handleCancelBooking = (bookingId) => {
    setBookings(bookings.map(booking => 
      booking.id === bookingId 
        ? { ...booking, status: 'Dibatalkan' }
        : booking
    ));
  };

  const handleCloseBookingForm = () => {
    setShowBookingForm(false);
    setSelectedRoom(null);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard rooms={rooms} onBookRoom={handleBookRoom} />;
      case 'booking':
        return <Dashboard rooms={rooms} onBookRoom={handleBookRoom} />;
      case 'history':
        return <BookingHistory bookings={bookings} onCancelBooking={handleCancelBooking} />;
      default:
        return <Dashboard rooms={rooms} onBookRoom={handleBookRoom} />;
    }
  };

  return (
    <div className="App">
      <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main className="main-content">
        {renderPage()}
      </main>
      
      {showBookingForm && selectedRoom && (
        <BookingForm
          selectedRoom={selectedRoom}
          onSubmitBooking={handleSubmitBooking}
          onCancel={handleCloseBookingForm}
        />
      )}
    </div>
  );
}

export default App;

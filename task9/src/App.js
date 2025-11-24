/*
 * BUS BOOKING APPLICATION - COMPLETE FEATURE IMPLEMENTATION
 *
 * 🎯 IMPLEMENTED FEATURES:
 *
 * 1. ✅ JSX SYNTAX ERROR FIX
 *    - Fixed "Unterminated JSX contents" error in Home.js
 *    - Application now compiles and runs without syntax issues
 *
 * 2. ✅ CURRENCY UPDATE TO INDIAN RUPEES (₹)
 *    - Updated all price displays from $ to ₹ across:
 *      - SeatSelection.js (prices, tooltips, totals)
 *      - BookingConfirm.js (booking summary)
 *      - Invoice.js (final amounts)
 *    - Consistent ₹ currency throughout booking flow
 *
 * 3. ✅ EMAIL & PHONE VALIDATION SYSTEM
 *    - BookingConfirm.js: Added contact collection with validation
 *      - Email regex validation
 *      - 10-digit Indian phone number validation (6-9 prefix)
 *      - Real-time error display with visual feedback
 *    - App.js: Stores contact data in booking state
 *    - EmailTicket.js: Pre-populates contact information
 *    - Seamless data flow through booking process
 *
 * 4. ✅ HEADER LOGO UPDATE
 *    - Replaced React logo image with animated bus emoji (🚌)
 *    - Added bounce animation and enhanced styling
 *    - Better represents bus booking brand
 *
 * 5. ✅ REVIEWS & FEEDBACK SYSTEM
 *    - Dashboard.js: Tabbed interface with:
 *      - 📋 My Bookings: View all bookings with status
 *      - ⭐ My Reviews: Display submitted reviews with ratings
 *      - 💬 Give Feedback: Interactive feedback form
 *    - Interactive feedback form with:
 *      - Booking selection dropdown
 *      - Service type categories (Bus, Booking, Customer Service)
 *      - 5-star rating system
 *      - Comment field with validation
 *    - Enhanced booking cards with "Write Review" buttons
 *    - Responsive design and modern UI
 *
 * 🚀 APPLICATION FEATURES:
 * - Error-free compilation and execution
 * - Indian Rupee currency display
 * - Email and phone validation for bookings
 * - Professional animated logo
 * - Complete user feedback and review system
 * - Modern, responsive UI design
 * - Seamless user experience throughout booking flow
 *
 * 🛠️ TECHNICAL STACK:
 * - React.js for UI components
 * - CSS3 for styling and animations
 * - Local state management
 * - Responsive design principles
 */

// src/App.js (updated version)
import React, { useState } from 'react';
import './App.css';
import Header from './components/Header';
import Login from './components/Login';
import Register from './components/Register';
import Home from './components/Home';
import Dashboard from './components/Dashboard';
import SeatSelection from './components/SeatSelection';
import BookingConfirm from './components/BookingConfirm';
import PaymentMethod from './components/PaymentMethod';
import Invoice from './components/Invoice';
import Profile from './components/Profile';
import TravelDetails from './components/TravelDetails';
import SafetyPrecautions from './components/SafetyPrecautions';
import BusTracking from './components/BusTracking';
import EmailTicket from './components/EmailTicket';

function App() {
  const [currentPage, setCurrentPage] = useState('login');
  const [user, setUser] = useState(null);
  const [bookingData, setBookingData] = useState(null);

  const handleLogin = (userData) => {
    setUser(userData);
    setCurrentPage('home');
  };

  const handleRegister = (userData) => {
    setUser(userData);
    setCurrentPage('login');
  };

  const handleLogout = () => {
    setUser(null);
    setBookingData(null);
    setCurrentPage('login');
  };

  const handleBooking = (data) => {
    setBookingData(data);
    setCurrentPage('seatSelection');
  };

  const handleSeatSelection = (seats) => {
    setBookingData(prev => ({ ...prev, seats }));
    setCurrentPage('bookingConfirm');
  };

  const handleBookingConfirm = (contactData) => {
    setBookingData(prev => ({ ...prev, contact: contactData }));
    setCurrentPage('paymentMethod');
  };

  const handlePayment = (paymentData) => {
    setBookingData(prev => ({ ...prev, payment: paymentData }));
    setCurrentPage('invoice');
  };

  const handleNavigate = (page) => {
    setCurrentPage(page);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'login':
        return <Login onLogin={handleLogin} onNavigate={handleNavigate} />;
      case 'register':
        return <Register onRegister={handleRegister} onNavigate={handleNavigate} />;
      case 'home':
        return <Home onBooking={handleBooking} onNavigate={handleNavigate} />;
      case 'dashboard':
        return <Dashboard onNavigate={handleNavigate} />;
      case 'seatSelection':
        return <SeatSelection bookingData={bookingData} onSeatSelect={handleSeatSelection} onNavigate={handleNavigate} />;
      case 'bookingConfirm':
        return <BookingConfirm bookingData={bookingData} onConfirm={handleBookingConfirm} onNavigate={handleNavigate} />;
      case 'paymentMethod':
        return <PaymentMethod bookingData={bookingData} onPayment={handlePayment} onNavigate={handleNavigate} />;
      case 'invoice':
        return <Invoice bookingData={bookingData} onNavigate={handleNavigate} />;
      case 'profile':
        return <Profile user={user} onNavigate={handleNavigate} />;
      case 'travelDetails':
        return <TravelDetails bookingData={bookingData} />;
      case 'safety':
        return <SafetyPrecautions />;
      case 'tracking':
        return <BusTracking bookingData={bookingData} />;
      case 'emailTicket':
        return <EmailTicket bookingData={bookingData} />;
      default:
        return <Home onBooking={handleBooking} onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="App">
      {currentPage !== 'login' && currentPage !== 'register' && (
        <Header 
          user={user} 
          currentPage={currentPage} 
          onNavigate={handleNavigate}
          onLogout={handleLogout}
        />
      )}
      <main className="main-content">
        {renderPage()}
      </main>
    </div>
  );
}

export default App;
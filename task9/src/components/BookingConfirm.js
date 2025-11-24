// src/components/BookingConfirm.js
import React, { useState } from 'react';

const BookingConfirm = ({ bookingData, onConfirm, onNavigate }) => {
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [emailError, setEmailError] = useState('');
  const [phoneError, setPhoneError] = useState('');

  const totalAmount = bookingData.seats.length * bookingData.bus.price;

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePhone = (phone) => {
    const phoneRegex = /^[6-9]\d{9}$/;
    return phoneRegex.test(phone);
  };

  const handleConfirm = () => {
    let isValid = true;

    if (!email.trim()) {
      setEmailError('Email is required');
      isValid = false;
    } else if (!validateEmail(email)) {
      setEmailError('Please enter a valid email address');
      isValid = false;
    } else {
      setEmailError('');
    }

    if (!phone.trim()) {
      setPhoneError('Phone number is required');
      isValid = false;
    } else if (!validatePhone(phone)) {
      setPhoneError('Please enter a valid 10-digit phone number');
      isValid = false;
    } else {
      setPhoneError('');
    }

    if (isValid) {
      // Pass email and phone data to the parent
      onConfirm({ email, phone });
    }
  };

  return (
    <div className="container">
      <h2 className="text-center">Confirm Your Booking</h2>

      <div className="card">
        <h3>Journey Details</h3>
        <p><strong>Bus:</strong> {bookingData.bus.name}</p>
        <p><strong>Route:</strong> {bookingData.bus.from} → {bookingData.bus.to}</p>
        <p><strong>Date:</strong> {bookingData.searchData.date}</p>
        <p><strong>Time:</strong> {bookingData.bus.time}</p>
        <p><strong>Duration:</strong> {bookingData.bus.duration}</p>
      </div>

      <div className="card">
        <h3>Passenger Details</h3>
        <p><strong>Seats Selected:</strong> {bookingData.seats.join(', ')}</p>
        <p><strong>Number of Passengers:</strong> {bookingData.searchData.passengers}</p>
      </div>

      <div className="card">
        <h3>Contact Information</h3>
        <div className="form-group">
          <label>Email Address:</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email address"
            required
            style={{ borderColor: emailError ? '#dc3545' : '#ddd' }}
          />
          {emailError && <span style={{ color: '#dc3545', fontSize: '14px' }}>{emailError}</span>}
        </div>

        <div className="form-group">
          <label>Phone Number:</label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Enter your 10-digit phone number"
            required
            maxLength="10"
            style={{ borderColor: phoneError ? '#dc3545' : '#ddd' }}
          />
          {phoneError && <span style={{ color: '#dc3545', fontSize: '14px' }}>{phoneError}</span>}
        </div>
      </div>

      <div className="card">
        <h3>Fare Details</h3>
        <p><strong>Ticket Price per seat:</strong> ₹{bookingData.bus.price}</p>
        <p><strong>Number of Seats:</strong> {bookingData.seats.length}</p>
        <p><strong>Total Amount:</strong> ₹{totalAmount}</p>
      </div>

      <div className="actions" style={{display: 'flex', gap: '10px', marginTop: '20px'}}>
        <button
          onClick={() => onNavigate('seatSelection')}
          className="btn btn-secondary"
          style={{flex: 1}}
        >
          Back
        </button>
        <button
          onClick={handleConfirm}
          className="btn btn-primary"
          style={{flex: 1}}
        >
          Confirm Booking
        </button>
      </div>
    </div>
  );
};

export default BookingConfirm;
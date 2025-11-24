// src/components/Dashboard.js
import React, { useState } from 'react';

const Dashboard = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState('bookings');
  const [feedbackForm, setFeedbackForm] = useState({
    bookingId: '',
    rating: 5,
    comment: '',
    serviceType: 'bus'
  });

  const bookings = [
    { id: 1, bus: 'Express Bus', from: 'Mumbai', to: 'Delhi', date: '2024-01-15', seats: ['A1', 'A2'], status: 'Confirmed', price: 1200 },
    { id: 2, bus: 'Luxury Coach', from: 'Delhi', to: 'Mumbai', date: '2024-01-20', seats: ['B3'], status: 'Completed', price: 1800 }
  ];

  const reviews = [
    {
      id: 1,
      bookingId: 2,
      bus: 'Luxury Coach',
      rating: 5,
      comment: 'Excellent service! The bus was clean and comfortable. Driver was very professional.',
      date: '2024-01-21',
      serviceType: 'bus'
    },
    {
      id: 2,
      bookingId: 1,
      bus: 'Express Bus',
      rating: 4,
      comment: 'Good experience overall. AC was working well and seats were comfortable.',
      date: '2024-01-16',
      serviceType: 'bus'
    }
  ];

  const handleFeedbackSubmit = (e) => {
    e.preventDefault();
    // In a real app, this would send to backend
    alert('Thank you for your feedback!');
    setFeedbackForm({ bookingId: '', rating: 5, comment: '', serviceType: 'bus' });
  };

  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <span key={i} style={{ color: i < rating ? '#ffd700' : '#ddd', fontSize: '18px' }}>
        ★
      </span>
    ));
  };

  return (
    <div className="dashboard">
      <h2>My Dashboard</h2>

      {/* Tab Navigation */}
      <div className="dashboard-tabs">
        <button
          className={`tab-btn ${activeTab === 'bookings' ? 'active' : ''}`}
          onClick={() => setActiveTab('bookings')}
        >
          📋 My Bookings
        </button>
        <button
          className={`tab-btn ${activeTab === 'reviews' ? 'active' : ''}`}
          onClick={() => setActiveTab('reviews')}
        >
          ⭐ My Reviews
        </button>
        <button
          className={`tab-btn ${activeTab === 'feedback' ? 'active' : ''}`}
          onClick={() => setActiveTab('feedback')}
        >
          💬 Give Feedback
        </button>
      </div>

      {activeTab === 'bookings' && (
        <>
          <div className="stats-cards">
            <div className="card">
              <h3>Total Bookings</h3>
              <p className="stat-number">5</p>
            </div>
            <div className="card">
              <h3>Upcoming Trips</h3>
              <p className="stat-number">2</p>
            </div>
            <div className="card">
              <h3>Loyalty Points</h3>
              <p className="stat-number">1,250</p>
            </div>
          </div>

          <div className="recent-bookings">
            <h3>Recent Bookings</h3>
            {bookings.map(booking => (
              <div key={booking.id} className="card booking-card">
                <div className="booking-header">
                  <h4>{booking.bus}</h4>
                  <span className={`status ${booking.status.toLowerCase()}`}>
                    {booking.status}
                  </span>
                </div>
                <p>{booking.from} → {booking.to}</p>
                <p>Date: {booking.date} | Seats: {booking.seats.join(', ')} | ₹{booking.price}</p>
                <div className="booking-actions">
                  <button
                    onClick={() => onNavigate('invoice')}
                    className="btn btn-primary"
                  >
                    View Invoice
                  </button>
                  {booking.status === 'Completed' && (
                    <button
                      onClick={() => {
                        setActiveTab('feedback');
                        setFeedbackForm(prev => ({ ...prev, bookingId: booking.id }));
                      }}
                      className="btn btn-secondary"
                    >
                      Write Review
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {activeTab === 'reviews' && (
        <div className="reviews-section">
          <h3>My Reviews & Feedback</h3>
          {reviews.length === 0 ? (
            <div className="no-reviews">
              <p>You haven't written any reviews yet.</p>
              <button
                onClick={() => setActiveTab('feedback')}
                className="btn btn-primary"
              >
                Write Your First Review
              </button>
            </div>
          ) : (
            <div className="reviews-list">
              {reviews.map(review => (
                <div key={review.id} className="card review-card">
                  <div className="review-header">
                    <h4>{review.bus}</h4>
                    <div className="rating">
                      {renderStars(review.rating)}
                      <span className="rating-text">({review.rating}/5)</span>
                    </div>
                  </div>
                  <p className="review-comment">"{review.comment}"</p>
                  <p className="review-date">Reviewed on {review.date}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === 'feedback' && (
        <div className="feedback-section">
          <h3>Share Your Experience</h3>
          <form onSubmit={handleFeedbackSubmit} className="feedback-form">
            <div className="form-group">
              <label>Select Booking:</label>
              <select
                value={feedbackForm.bookingId}
                onChange={(e) => setFeedbackForm(prev => ({ ...prev, bookingId: e.target.value }))}
                required
              >
                <option value="">Choose a completed booking</option>
                {bookings.filter(b => b.status === 'Completed').map(booking => (
                  <option key={booking.id} value={booking.id}>
                    {booking.bus} - {booking.from} → {booking.to} ({booking.date})
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Service Type:</label>
              <select
                value={feedbackForm.serviceType}
                onChange={(e) => setFeedbackForm(prev => ({ ...prev, serviceType: e.target.value }))}
              >
                <option value="bus">Bus Service</option>
                <option value="booking">Booking Process</option>
                <option value="customer-service">Customer Service</option>
              </select>
            </div>

            <div className="form-group">
              <label>Rating:</label>
              <div className="rating-input">
                {[1, 2, 3, 4, 5].map(num => (
                  <button
                    key={num}
                    type="button"
                    className={`star-btn ${feedbackForm.rating >= num ? 'active' : ''}`}
                    onClick={() => setFeedbackForm(prev => ({ ...prev, rating: num }))}
                  >
                    ★
                  </button>
                ))}
                <span className="rating-text">({feedbackForm.rating}/5)</span>
              </div>
            </div>

            <div className="form-group">
              <label>Your Feedback:</label>
              <textarea
                value={feedbackForm.comment}
                onChange={(e) => setFeedbackForm(prev => ({ ...prev, comment: e.target.value }))}
                placeholder="Tell us about your experience..."
                rows="4"
                required
              />
            </div>

            <button type="submit" className="btn btn-primary submit-feedback">
              Submit Feedback
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
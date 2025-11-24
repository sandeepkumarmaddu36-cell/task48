// src/components/EmailTicket.js
import React, { useState } from 'react';

const EmailTicket = ({ bookingData }) => {
  const [email, setEmail] = useState(bookingData?.contact?.email || '');
  const [phone, setPhone] = useState(bookingData?.contact?.phone || '');
  const [isSent, setIsSent] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [sendMethod, setSendMethod] = useState('email'); // 'email' or 'phone'

  const handleSendTicket = async (e) => {
    e.preventDefault();
    setIsSending(true);

    // Simulate API call
    setTimeout(() => {
      setIsSending(false);
      setIsSent(true);

      // Reset after 3 seconds
      setTimeout(() => setIsSent(false), 3000);
    }, 2000);
  };

  return (
    <div className="container">
      <h2 className="text-center">📧 Send Ticket to Email</h2>
      
      <div className="card">
        <h3>Email Your E-Ticket</h3>
        
        {!isSent ? (
          <form onSubmit={handleSendTicket}>
            <div className="form-group">
              <label>Email Address:</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                required
              />
            </div>
            
            <div style={{ 
              background: '#e7f3ff', 
              padding: '15px', 
              borderRadius: '8px',
              marginBottom: '20px',
              border: '1px solid #b3d9ff'
            }}>
              <h4 style={{ margin: '0 0 10px 0', color: '#0066cc' }}>What you'll receive:</h4>
              <ul style={{ margin: 0, paddingLeft: '20px', color: '#0066cc' }}>
                <li>E-Ticket with QR code</li>
                <li>Boarding pass details</li>
                <li>Bus and driver information</li>
                <li>Safety guidelines</li>
                <li>Emergency contact numbers</li>
              </ul>
            </div>

            <button 
              type="submit" 
              className="btn btn-primary"
              disabled={isSending}
              style={{ width: '100%' }}
            >
              {isSending ? 'Sending...' : 'Send Ticket to Email'}
            </button>
          </form>
        ) : (
          <div style={{ textAlign: 'center', padding: '30px' }}>
            <div style={{ fontSize: '48px', color: '#28a745', marginBottom: '20px' }}>✓</div>
            <h4 style={{ color: '#28a745', marginBottom: '10px' }}>Ticket Sent Successfully!</h4>
            <p style={{ color: '#666' }}>
              Your e-ticket has been sent to <strong>{email}</strong>
            </p>
            <p style={{ fontSize: '14px', color: '#999' }}>
              Please check your inbox and spam folder
            </p>
          </div>
        )}
      </div>

      <div className="card">
        <h4>📱 Alternative Methods</h4>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginTop: '15px' }}>
          <button className="btn btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '8px', justifyContent: 'center' }}>
            <span>💾</span>
            Download PDF
          </button>
          <button className="btn btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '8px', justifyContent: 'center' }}>
            <span>📲</span>
            Send to Phone
          </button>
        </div>
      </div>
    </div>
  );
};

export default EmailTicket;
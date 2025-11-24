// src/components/Invoice.js
import React, { useRef } from 'react';
import html2pdf from 'html2pdf.js';

const Invoice = ({ bookingData, onNavigate }) => {
  const invoiceRef = useRef();

  const downloadPDF = () => {
    const element = invoiceRef.current;
    const opt = {
      margin: 1,
      filename: `invoice-${Date.now()}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
    };
    html2pdf().set(opt).from(element).save();
  };

  const sendToPhone = () => {
    // In a real app, this would integrate with SMS/WhatsApp API
    const phoneNumber = bookingData.contact?.phone || '';
    const message = `Your Bus Booking Invoice: Ticket ID TKT${Date.now()}, Amount: ₹${bookingData.seats.length * bookingData.bus.price}`;
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };
  // Early return if no data
  if (!bookingData) {
    return (
      <div className="container">
        <div className="card text-center">
          <h2>No Booking Data</h2>
          <p>Please complete your booking first.</p>
          <button 
            onClick={() => onNavigate('home')}
            className="btn btn-primary"
            style={{marginTop: '20px'}}
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  // Early return if seats are missing
  if (!bookingData.seats || !Array.isArray(bookingData.seats) || bookingData.seats.length === 0) {
    return (
      <div className="container">
        <div className="card text-center">
          <h2>Invalid Booking Data</h2>
          <p>No seats selected. Please complete your booking first.</p>
          <button 
            onClick={() => onNavigate('home')}
            className="btn btn-primary"
            style={{marginTop: '20px'}}
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  // Early return if bus data is missing
  if (!bookingData.bus) {
    return (
      <div className="container">
        <div className="card text-center">
          <h2>Invalid Booking Data</h2>
          <p>Bus information is missing. Please complete your booking first.</p>
          <button 
            onClick={() => onNavigate('home')}
            className="btn btn-primary"
            style={{marginTop: '20px'}}
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  // Early return if payment data is missing
  if (!bookingData.payment) {
    return (
      <div className="container">
        <div className="card text-center">
          <h2>Invalid Booking Data</h2>
          <p>Payment information is missing. Please complete your booking first.</p>
          <button 
            onClick={() => onNavigate('home')}
            className="btn btn-primary"
            style={{marginTop: '20px'}}
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  // Early return if search data is missing
  if (!bookingData.searchData) {
    return (
      <div className="container">
        <div className="card text-center">
          <h2>Invalid Booking Data</h2>
          <p>Search information is missing. Please complete your booking first.</p>
          <button 
            onClick={() => onNavigate('home')}
            className="btn btn-primary"
            style={{marginTop: '20px'}}
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  const totalAmount = bookingData.seats.length * bookingData.bus.price;

  return (
    <div className="container">
      <div className="card text-center">
        <div style={{color: '#28a745', fontSize: '48px', marginBottom: '20px'}}>✓</div>
        <h2>Booking Confirmed!</h2>
        <p>Your ticket has been booked successfully.</p>
      </div>

      <div className="card" ref={invoiceRef}>
        <h3 className="text-center">📄 Invoice & E-Ticket</h3>

        <div style={{border: '2px dashed #007bff', padding: '20px', borderRadius: '10px', marginBottom: '20px'}}>
          <p><strong>Ticket ID:</strong> TKT{Date.now()}</p>
          <p><strong>Transaction ID:</strong> {bookingData.payment.transactionId}</p>
          <p><strong>Invoice Date:</strong> {new Date().toLocaleDateString()}</p>
        </div>

        <div className="invoice-details">
          <div className="detail-row">
            <span>Bus Name:</span>
            <span>{bookingData.bus.name}</span>
          </div>
          <div className="detail-row">
            <span>Operator:</span>
            <span>{bookingData.bus.operator}</span>
          </div>
          <div className="detail-row">
            <span>Route:</span>
            <span>{bookingData.bus.from} → {bookingData.bus.to}</span>
          </div>
          <div className="detail-row">
            <span>Date & Time:</span>
            <span>{bookingData.searchData.date} at {bookingData.bus.time}</span>
          </div>
          <div className="detail-row">
            <span>Seats:</span>
            <span>{Array.isArray(bookingData.seats) ? bookingData.seats.join(', ') : bookingData.seats}</span>
          </div>
          <div className="detail-row">
            <span>Passengers:</span>
            <span>{bookingData.searchData.passengers}</span>
          </div>
          <div className="detail-row">
            <span>Duration:</span>
            <span>{bookingData.bus.duration}</span>
          </div>
          <div className="detail-row">
            <span>Bus Type:</span>
            <span>{bookingData.bus.type}</span>
          </div>
          <hr />
          <div className="detail-row">
            <span><strong>Price per Seat:</strong></span>
            <span><strong>₹{bookingData.bus.price}</strong></span>
          </div>
          <div className="detail-row">
            <span><strong>Number of Seats:</strong></span>
            <span><strong>{bookingData.seats.length}</strong></span>
          </div>
          <div className="detail-row">
            <span><strong>Total Amount:</strong></span>
            <span><strong>₹{totalAmount}</strong></span>
          </div>
          <div className="detail-row">
            <span>Payment Method:</span>
            <span>{bookingData.payment.method}</span>
          </div>
          <div className="detail-row">
            <span>Status:</span>
            <span style={{color: '#28a745', fontWeight: 'bold'}}>Confirmed</span>
          </div>
        </div>
      </div>

      <div className="actions" style={{display: 'flex', gap: '5px', marginTop: '15px', flexWrap: 'wrap'}}>
        <button
          onClick={() => window.print()}
          className="btn btn-secondary btn-sm"
          style={{flex: '1 1 auto', minWidth: '120px'}}
        >
          🖨️ Print
        </button>
        <button
          onClick={downloadPDF}
          className="btn btn-success btn-sm"
          style={{flex: '1 1 auto', minWidth: '120px'}}
        >
          💾 PDF
        </button>
        <button
          onClick={sendToPhone}
          className="btn btn-warning btn-sm"
          style={{flex: '1 1 auto', minWidth: '120px'}}
        >
          📱 Phone
        </button>
        <button
          onClick={() => onNavigate('emailTicket')}
          className="btn btn-info btn-sm"
          style={{flex: '1 1 auto', minWidth: '120px'}}
        >
          📧 Email
        </button>
        <button
          onClick={() => onNavigate('home')}
          className="btn btn-primary btn-sm"
          style={{flex: '1 1 auto', minWidth: '120px'}}
        >
          🏠 Home
        </button>
      </div>
    </div>
  );
};

export default Invoice;
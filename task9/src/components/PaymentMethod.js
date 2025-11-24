// src/components/PaymentMethod.js
import React, { useState } from 'react';

const PaymentMethod = ({ bookingData, onPayment, onNavigate }) => {
  const [paymentMethod, setPaymentMethod] = useState('creditCard');
  const [cardData, setCardData] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    nameOnCard: ''
  });

  const totalAmount = bookingData.seats.length * bookingData.bus.price;

  const handleCardChange = (e) => {
    setCardData({
      ...cardData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onPayment({
      method: paymentMethod,
      amount: totalAmount,
      transactionId: 'TXN' + Date.now()
    });
  };

  return (
    <div className="container">
      <h2 className="text-center">Payment Method</h2>
      
      <div className="card">
        <h3>Payment Summary</h3>
        <p><strong>Total Amount:</strong> ₹{totalAmount}</p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Select Payment Method:</label>
          <select 
            value={paymentMethod} 
            onChange={(e) => setPaymentMethod(e.target.value)}
            className="form-group input"
          >
            <option value="creditCard">Credit Card</option>
            <option value="debitCard">Debit Card</option>
            <option value="phonepe">PhonePe</option>
            <option value="googlepay">Google Pay</option>
            <option value="paytm">Paytm</option>
            <option value="cod">Cash on Delivery</option>
          </select>
        </div>

        {paymentMethod === 'creditCard' || paymentMethod === 'debitCard' ? (
          <>
            <div className="form-group">
              <label>Card Number:</label>
              <input
                type="text"
                name="cardNumber"
                value={cardData.cardNumber}
                onChange={handleCardChange}
                placeholder="1234 5678 9012 3456"
                required
              />
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label>Expiry Date:</label>
                <input
                  type="text"
                  name="expiryDate"
                  value={cardData.expiryDate}
                  onChange={handleCardChange}
                  placeholder="MM/YY"
                  required
                />
              </div>
              
              <div className="form-group">
                <label>CVV:</label>
                <input
                  type="text"
                  name="cvv"
                  value={cardData.cvv}
                  onChange={handleCardChange}
                  placeholder="123"
                  required
                />
              </div>
            </div>
            
            <div className="form-group">
              <label>Name on Card:</label>
              <input
                type="text"
                name="nameOnCard"
                value={cardData.nameOnCard}
                onChange={handleCardChange}
                required
              />
            </div>
          </>
        ) : (
          <div className="form-group">
            <p>You will be redirected to {paymentMethod} for payment completion.</p>
          </div>
        )}

        <div className="actions" style={{display: 'flex', gap: '10px', marginTop: '20px'}}>
          <button 
            type="button"
            onClick={() => onNavigate('bookingConfirm')}
            className="btn btn-secondary"
            style={{flex: 1}}
          >
            Back
          </button>
          <button 
            type="submit"
            className="btn btn-primary"
            style={{flex: 1}}
          >
            Pay ₹{totalAmount * 75}
          </button>
        </div>
      </form>
    </div>
  );
};

export default PaymentMethod;

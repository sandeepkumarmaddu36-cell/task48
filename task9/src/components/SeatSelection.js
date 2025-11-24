// src/components/SeatSelection.js
import React, { useState, useEffect } from 'react';

const SeatSelection = ({ bookingData, onSeatSelect, onNavigate }) => {
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [seatLayout, setSeatLayout] = useState([]);

  useEffect(() => {
    generateSeatLayout();
  }, [bookingData]);

  const calculateSeatPrice = (seatType, busType, basePrice) => {
    const multipliers = {
      'AC Sleeper': {
        standard: 1.0,    // Base price
        premium: 1.5,     // +50%
        sleeper: 2.0      // +100%
      },
      'Luxury': {
        standard: 1.0,    // Base price
        premium: 1.75,    // +75%
        sleeper: 2.25     // +125%
      },
      'Non-AC': {
        standard: 1.0,    // Base price
        premium: 1.25,    // +25%
        sleeper: 1.5      // +50%
      },
      'Semi-Sleeper': {
        standard: 1.0,    // Base price
        premium: 1.4,     // +40%
        sleeper: 1.8      // +80%
      }
    };

    const busMultiplier = multipliers[busType] || multipliers['AC Sleeper'];
    return Math.round(basePrice * busMultiplier[seatType]);
  };

  const generateSeatLayout = () => {
    const rows = 10;
    const seatsPerRow = 4;
    const layout = [];
    const busType = bookingData.bus.type;
    const basePrice = bookingData.bus.price;

    for (let row = 1; row <= rows; row++) {
      const rowSeats = [];
      for (let position = 1; position <= seatsPerRow; position++) {
        const seatNumber = (row - 1) * seatsPerRow + position;
        let type = 'standard';

        // First row is premium
        if (row === 1) {
          type = 'premium';
        }
        // Last two rows are sleeper
        else if (row >= 9) {
          type = 'sleeper';
        }

        const price = calculateSeatPrice(type, busType, basePrice);

        rowSeats.push({
          number: seatNumber,
          type: type,
          price: price,
          available: Math.random() > 0.3,
          row: row,
          position: position,
          features: getSeatFeatures(type)
        });
      }
      layout.push(rowSeats);
    }
    setSeatLayout(layout);
  };

  const getSeatFeatures = (type) => {
    switch (type) {
      case 'premium':
        return ['Extra legroom', 'Priority boarding', 'Welcome kit'];
      case 'sleeper':
        return ['Flat bed', 'Privacy curtain', 'Bedding kit'];
      default:
        return ['Standard comfort', 'Reading light'];
    }
  };

  const toggleSeat = (seat) => {
    if (selectedSeats.find(s => s.number === seat.number)) {
      setSelectedSeats(selectedSeats.filter(s => s.number !== seat.number));
    } else {
      if (selectedSeats.length < bookingData.searchData.passengers) {
        setSelectedSeats([...selectedSeats, seat]);
      }
    }
  };

  const handleConfirm = () => {
    if (selectedSeats.length === bookingData.searchData.passengers) {
      onSeatSelect(selectedSeats);
    }
  };

  const totalAmount = selectedSeats.reduce((sum, seat) => sum + seat.price, 0);
  const standardSeats = selectedSeats.filter(seat => seat.type === 'standard');
  const baseFare = standardSeats.reduce((sum, seat) => sum + seat.price, 0);
  const extraCharges = totalAmount - baseFare;

  const getSeatColor = (seat) => {
    if (!seat.available) return '#dc3545';
    if (selectedSeats.find(s => s.number === seat.number)) return '#007bff';
    
    switch (seat.type) {
      case 'premium': return '#ffc107';
      case 'sleeper': return '#28a745';
      default: return '#6c757d';
    }
  };

  const getSeatTypeIcon = (type) => {
    switch (type) {
      case 'premium': return '⭐';
      case 'sleeper': return '🛌';
      default: return '💺';
    }
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px 0' }}>
      <h2 style={{ marginBottom: '10px', color: '#333' }}>Select Your Seats</h2>
      <p style={{ color: '#666', marginBottom: '30px' }}>Choose {bookingData.searchData.passengers} seat(s) for your journey</p>
      
      {/* Booking Summary */}
      <div style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        padding: '25px',
        borderRadius: '15px',
        marginBottom: '30px',
        boxShadow: '0 8px 25px rgba(0,0,0,0.15)'
      }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
          <div>
            <h3 style={{ margin: '0 0 10px 0', fontSize: '22px' }}>{bookingData.bus.name}</h3>
            <div style={{ fontSize: '14px', opacity: 0.9 }}>{bookingData.bus.operator}</div>
          </div>
          <div>
            <div style={{ fontWeight: 'bold', fontSize: '16px' }}>{bookingData.bus.from} → {bookingData.bus.to}</div>
            <div style={{ fontSize: '14px', opacity: 0.9 }}>{bookingData.searchData.date} | {bookingData.bus.time}</div>
          </div>
          <div>
            <div style={{ fontSize: '14px', opacity: 0.9 }}>Duration</div>
            <div style={{ fontWeight: 'bold', fontSize: '16px' }}>{bookingData.bus.duration}</div>
          </div>
          <div>
            <div style={{ fontSize: '14px', opacity: 0.9 }}>Passengers</div>
            <div style={{ fontWeight: 'bold', fontSize: '16px' }}>{bookingData.searchData.passengers}</div>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 400px', gap: '40px', alignItems: 'start' }}>
        {/* Bus Layout */}
        <div>
          <div style={{
            background: '#f8f9fa',
            padding: '30px',
            borderRadius: '15px',
            marginBottom: '20px',
            border: '2px solid #e9ecef'
          }}>
            {/* Driver Section */}
            <div style={{ 
              textAlign: 'center', 
              marginBottom: '30px', 
              padding: '15px',
              background: '#343a40',
              color: 'white',
              borderRadius: '10px',
              fontSize: '18px',
              fontWeight: 'bold'
            }}>
              🚗 Driver's Cabin
            </div>
            
            {/* Seat Grid */}
            <div style={{ marginBottom: '30px' }}>
              {seatLayout.map((row, rowIndex) => (
                <div key={rowIndex} style={{ 
                  display: 'flex', 
                  justifyContent: 'center', 
                  gap: '15px', 
                  marginBottom: '15px',
                  alignItems: 'center'
                }}>
                  <div style={{ 
                    width: '30px', 
                    textAlign: 'center', 
                    fontWeight: 'bold', 
                    color: '#666',
                    fontSize: '14px'
                  }}>
                    Row {rowIndex + 1}
                  </div>
                  {row.map(seat => (
                    <button
                      key={seat.number}
                      style={{
                        width: '70px',
                        height: '70px',
                        border: `3px solid ${getSeatColor(seat)}`,
                        borderRadius: '10px',
                        background: getSeatColor(seat),
                        color: 'white',
                        cursor: seat.available ? 'pointer' : 'not-allowed',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 'bold',
                        fontSize: '12px',
                        transition: 'all 0.3s ease',
                        position: 'relative',
                        opacity: seat.available ? 1 : 0.6
                      }}
                      onClick={() => seat.available && toggleSeat(seat)}
                      disabled={!seat.available}
                      title={`Seat ${seat.number} - ${seat.type} - ₹${seat.price}`}
                      onMouseEnter={(e) => {
                        if (seat.available) {
                          e.target.style.transform = 'scale(1.1)';
                          e.target.style.boxShadow = '0 5px 15px rgba(0,0,0,0.2)';
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (seat.available) {
                          e.target.style.transform = 'scale(1)';
                          e.target.style.boxShadow = 'none';
                        }
                      }}
                    >
                      <div style={{ fontSize: '16px' }}>{getSeatTypeIcon(seat.type)}</div>
                      <div style={{ fontSize: '11px', marginTop: '2px' }}>₹{seat.price}</div>
                      {!seat.available && (
                        <div style={{
                          position: 'absolute',
                          top: '50%',
                          left: '50%',
                          transform: 'translate(-50%, -50%) rotate(-45deg)',
                          width: '100%',
                          height: '2px',
                          background: '#fff',
                          opacity: 0.8
                        }}></div>
                      )}
                    </button>
                  ))}
                  <div style={{ 
                    width: '30px', 
                    textAlign: 'center',
                    color: 'transparent'
                  }}>
                    •
                  </div>
                </div>
              ))}
            </div>
            
            {/* Entrance */}
            <div style={{ 
              textAlign: 'center', 
              fontSize: '18px', 
              fontWeight: 'bold',
              color: '#495057',
              padding: '15px',
              background: '#e9ecef',
              borderRadius: '10px'
            }}>
              🚪 Entrance & Exit
            </div>
          </div>

          {/* Legend */}
          <div style={{
            background: 'white',
            padding: '20px',
            borderRadius: '10px',
            boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
          }}>
            <h4 style={{ marginBottom: '15px', color: '#333' }}>Seat Legend</h4>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '15px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ width: '20px', height: '20px', background: '#6c757d', borderRadius: '5px' }}></div>
                <div>
                  <div style={{ fontWeight: 'bold', fontSize: '14px' }}>Standard</div>
                  <div style={{ fontSize: '12px', color: '#666' }}>Base fare</div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ width: '20px', height: '20px', background: '#ffc107', borderRadius: '5px' }}></div>
                <div>
                  <div style={{ fontWeight: 'bold', fontSize: '14px' }}>Premium</div>
                  <div style={{ fontSize: '12px', color: '#666' }}>+50% extra</div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ width: '20px', height: '20px', background: '#28a745', borderRadius: '5px' }}></div>
                <div>
                  <div style={{ fontWeight: 'bold', fontSize: '14px' }}>Sleeper</div>
                  <div style={{ fontSize: '12px', color: '#666' }}>+100% extra</div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ width: '20px', height: '20px', background: '#dc3545', borderRadius: '5px', opacity: 0.6 }}></div>
                <div>
                  <div style={{ fontWeight: 'bold', fontSize: '14px' }}>Occupied</div>
                  <div style={{ fontSize: '12px', color: '#666' }}>Not available</div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ width: '20px', height: '20px', background: '#007bff', borderRadius: '5px' }}></div>
                <div>
                  <div style={{ fontWeight: 'bold', fontSize: '14px' }}>Selected</div>
                  <div style={{ fontSize: '12px', color: '#666' }}>Your choice</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Selection Summary - Sticky */}
        <div style={{ position: 'sticky', top: '20px' }}>
          <div style={{
            background: 'white',
            padding: '25px',
            borderRadius: '15px',
            boxShadow: '0 8px 25px rgba(0,0,0,0.15)',
            border: '1px solid #e9ecef'
          }}>
            <h3 style={{ marginBottom: '20px', color: '#333', textAlign: 'center' }}>Your Selection</h3>
            
            {/* Selected Seats */}
            <div style={{ marginBottom: '25px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                <strong style={{ color: '#495057' }}>Selected Seats:</strong>
                <span style={{ 
                  background: selectedSeats.length > 0 ? '#28a745' : '#6c757d',
                  color: 'white',
                  padding: '2px 8px',
                  borderRadius: '10px',
                  fontSize: '12px',
                  fontWeight: 'bold'
                }}>
                  {selectedSeats.length}/{bookingData.searchData.passengers}
                </span>
              </div>
              
              {selectedSeats.length === 0 ? (
                <div style={{ 
                  textAlign: 'center', 
                  padding: '20px', 
                  background: '#f8f9fa', 
                  borderRadius: '8px',
                  color: '#666',
                  fontStyle: 'italic'
                }}>
                  No seats selected yet
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {selectedSeats.map(seat => (
                    <div key={seat.number} style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '12px',
                      background: '#f8f9fa',
                      borderRadius: '8px',
                      border: '1px solid #e9ecef'
                    }}>
                      <div>
                        <div style={{ fontWeight: 'bold', fontSize: '14px' }}>
                          {getSeatTypeIcon(seat.type)} Seat {seat.number} ({seat.type})
                        </div>
                        <div style={{ fontSize: '11px', color: '#666', marginTop: '2px' }}>
                          {seat.features[0]}
                        </div>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                      <div style={{ fontWeight: 'bold', color: '#28a745' }}>₹{seat.price}</div>
                        <div style={{ fontSize: '10px', color: '#999' }}>
                          {seat.type !== 'standard' && `+${((seat.price / bookingData.bus.price) - 1) * 100}%`}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Price Breakdown */}
            <div style={{ borderTop: '2px solid #e9ecef', paddingTop: '20px' }}>
              <h4 style={{ marginBottom: '15px', color: '#333' }}>Price Breakdown</h4>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '15px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
                  <span>Base Fare ({selectedSeats.length} seats):</span>
                  <span>₹{baseFare}</span>
                </div>
                
                {extraCharges > 0 && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', color: '#666' }}>
                    <span>Seat Upgrade Charges:</span>
                    <span style={{ color: '#ffc107' }}>+₹{extraCharges}</span>
                  </div>
                )}
                
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', color: '#666' }}>
                  <span>Taxes & Fees:</span>
                  <span>Included</span>
                </div>

                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  fontWeight: 'bold', 
                  fontSize: '18px', 
                  marginTop: '10px', 
                  paddingTop: '10px', 
                  borderTop: '1px solid #dee2e6',
                  color: '#28a745'
                }}>
                  <span>Total Amount:</span>
                  <span>₹{totalAmount}</span>
                </div>
              </div>

              {/* Features Summary */}
              {selectedSeats.length > 0 && (
                <div style={{ 
                  background: '#e7f3ff',
                  padding: '15px',
                  borderRadius: '8px',
                  border: '1px solid #b3d9ff',
                  marginTop: '15px'
                }}>
                  <div style={{ fontWeight: 'bold', fontSize: '14px', color: '#0066cc', marginBottom: '8px' }}>
                    🎁 Included Features:
                  </div>
                  <div style={{ fontSize: '12px', color: '#0066cc' }}>
                    {Array.from(new Set(selectedSeats.flatMap(seat => seat.features))).join(' • ')}
                  </div>
                </div>
              )}
            </div>

            {/* Progress Indicator */}
            <div style={{ marginTop: '20px', marginBottom: '20px' }}>
              <div style={{ 
                background: '#e9ecef',
                height: '6px',
                borderRadius: '3px',
                overflow: 'hidden'
              }}>
                <div style={{
                  background: '#28a745',
                  height: '100%',
                  width: `${(selectedSeats.length / bookingData.searchData.passengers) * 100}%`,
                  transition: 'width 0.3s ease',
                  borderRadius: '3px'
                }}></div>
              </div>
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                fontSize: '12px', 
                color: '#666',
                marginTop: '5px'
              }}>
                <span>Seat Selection</span>
                <span>{selectedSeats.length}/{bookingData.searchData.passengers}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'flex', gap: '12px' }}>
              <button 
                onClick={() => onNavigate('home')}
                className="btn btn-secondary"
                style={{ flex: 1 }}
              >
                ← Back
              </button>
              <button 
                onClick={handleConfirm}
                disabled={selectedSeats.length !== bookingData.searchData.passengers}
                className="btn btn-primary"
                style={{ flex: 1 }}
              >
                {selectedSeats.length === bookingData.searchData.passengers 
                  ? `Continue with ${selectedSeats.length} Seat${selectedSeats.length > 1 ? 's' : ''}`
                  : `Select ${bookingData.searchData.passengers - selectedSeats.length} More`
                }
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SeatSelection;
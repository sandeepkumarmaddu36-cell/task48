// src/components/BusTracking.js
import React, { useState, useEffect } from 'react';

const BusTracking = ({ bookingData }) => {
  const [busLocation, setBusLocation] = useState({
    latitude: 19.0760,
    longitude: 72.8777,
    speed: '65 km/h',
    nextStop: 'Pune',
    eta: '2 hours 15 mins',
    lastUpdated: new Date().toLocaleTimeString()
  });

  const [isTracking, setIsTracking] = useState(false);

  useEffect(() => {
    let interval;
    if (isTracking) {
      interval = setInterval(() => {
        // Simulate bus movement
        setBusLocation(prev => ({
          ...prev,
          latitude: prev.latitude + 0.001,
          longitude: prev.longitude + 0.001,
          lastUpdated: new Date().toLocaleTimeString()
        }));
      }, 5000);
    }
    return () => clearInterval(interval);
  }, [isTracking]);

  const routeStops = [
    { name: 'Mumbai', passed: true, time: '08:00 AM' },
    { name: 'Thane', passed: true, time: '08:45 AM' },
    { name: 'Pune', passed: false, time: '11:00 AM' },
    { name: 'Ahmednagar', passed: false, time: '01:30 PM' },
    { name: 'Aurangabad', passed: false, time: '04:00 PM' },
    { name: 'Jalna', passed: false, time: '06:00 PM' },
    { name: 'Delhi', passed: false, time: '08:00 PM' }
  ];

  return (
    <div className="container">
      <h2 className="text-center">🚍 Bus Live Tracking</h2>
      
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h3>Real-time Bus Location</h3>
          <button 
            onClick={() => setIsTracking(!isTracking)}
            className={isTracking ? 'btn btn-secondary' : 'btn btn-primary'}
          >
            {isTracking ? 'Stop Tracking' : 'Start Live Tracking'}
          </button>
        </div>

        <div style={{ 
          background: '#f8f9fa', 
          padding: '20px', 
          borderRadius: '10px',
          marginBottom: '20px',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '24px', marginBottom: '10px' }}>📍</div>
          <div style={{ fontWeight: 'bold', fontSize: '18px' }}>Current Location</div>
          <div style={{ color: '#666', marginBottom: '10px' }}>
            Lat: {busLocation.latitude.toFixed(4)}, Lng: {busLocation.longitude.toFixed(4)}
          </div>
          <div className="detail-row">
            <span>Speed:</span>
            <span>{busLocation.speed}</span>
          </div>
          <div className="detail-row">
            <span>Next Stop:</span>
            <span style={{ fontWeight: 'bold' }}>{busLocation.nextStop}</span>
          </div>
          <div className="detail-row">
            <span>ETA:</span>
            <span style={{ color: '#28a745', fontWeight: 'bold' }}>{busLocation.eta}</span>
          </div>
          <div className="detail-row">
            <span>Last Updated:</span>
            <span style={{ fontSize: '12px', color: '#666' }}>{busLocation.lastUpdated}</span>
          </div>
        </div>

        {/* Route Progress */}
        <h4>Route Progress</h4>
        <div style={{ marginBottom: '20px' }}>
          {routeStops.map((stop, index) => (
            <div key={stop.name} style={{
              display: 'flex',
              alignItems: 'center',
              marginBottom: '15px',
              padding: '10px',
              background: stop.passed ? '#d4edda' : '#f8f9fa',
              borderRadius: '8px',
              border: stop.passed ? '1px solid #c3e6cb' : '1px solid #e9ecef'
            }}>
              <div style={{
                width: '20px',
                height: '20px',
                borderRadius: '50%',
                background: stop.passed ? '#28a745' : '#6c757d',
                marginRight: '15px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: '12px',
                fontWeight: 'bold'
              }}>
                {index + 1}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 'bold' }}>{stop.name}</div>
                <div style={{ fontSize: '12px', color: '#666' }}>{stop.time}</div>
              </div>
              <div style={{
                padding: '4px 8px',
                background: stop.passed ? '#28a745' : '#6c757d',
                color: 'white',
                borderRadius: '12px',
                fontSize: '11px',
                fontWeight: 'bold'
              }}>
                {stop.passed ? 'Passed' : 'Upcoming'}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BusTracking;
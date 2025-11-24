// src/components/SafetyPrecautions.js
import React from 'react';

const SafetyPrecautions = () => {
  const safetyMeasures = [
    '✅ Regular sanitization of buses',
    '✅ Temperature checks for all passengers',
    '✅ Mandatory mask wearing throughout journey',
    '✅ Hand sanitizers available at all seats',
    '✅ Social distancing during boarding',
    '✅ Contactless ticket verification',
    '✅ Emergency medical kit onboard',
    '✅ Trained staff for emergency situations'
  ];

  const fireSafety = [
    '🔥 Fire extinguishers at front and rear',
    '🔥 Emergency exit windows clearly marked',
    '🔥 Smoke detectors installed',
    '🔥 Fire blankets available',
    '🔥 Emergency hammer at each window',
    '🔥 Regular fire safety drills',
    '🔥 No smoking policy strictly enforced',
    '🔥 Electrical system safety certified'
  ];

  return (
    <div className="container">
      <h2 className="text-center">Safety Precautions</h2>
      
      <div className="card">
        <h3>🛡️ COVID-19 Safety Measures</h3>
        <div style={{ padding: '15px' }}>
          {safetyMeasures.map((measure, index) => (
            <div key={index} style={{ 
              padding: '8px 0', 
              borderBottom: index < safetyMeasures.length - 1 ? '1px solid #f0f0f0' : 'none' 
            }}>
              {measure}
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <h3>🚒 Fire Safety Precautions</h3>
        <div style={{ padding: '15px' }}>
          {fireSafety.map((measure, index) => (
            <div key={index} style={{ 
              padding: '8px 0', 
              borderBottom: index < fireSafety.length - 1 ? '1px solid #f0f0f0' : 'none' 
            }}>
              {measure}
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <h3>📞 Emergency Contacts</h3>
        <div style={{ padding: '15px' }}>
          <div className="detail-row">
            <span>Emergency Helpline:</span>
            <span style={{ color: '#dc3545', fontWeight: 'bold' }}>1073</span>
          </div>
          <div className="detail-row">
            <span>Fire Department:</span>
            <span style={{ color: '#dc3545', fontWeight: 'bold' }}>101</span>
          </div>
          <div className="detail-row">
            <span>Ambulance:</span>
            <span style={{ color: '#dc3545', fontWeight: 'bold' }}>108</span>
          </div>
          <div className="detail-row">
            <span>Police:</span>
            <span style={{ color: '#dc3545', fontWeight: 'bold' }}>100</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SafetyPrecautions;
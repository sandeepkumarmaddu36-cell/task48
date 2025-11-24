// src/components/TravelDetails.js
import React from 'react';

const TravelDetails = ({ bookingData }) => {
  const driverDetails = {
    name: 'Rajesh Kumar',
    experience: '8 years',
    license: 'DL042019003456',
    contact: '+91-9876543210',
    rating: 4.8,
    totalTrips: 1250,
    languages: ['Hindi', 'English', 'Tamil']
  };

  const travelDetails = {
    busNumber: 'MH01AB1234',
    busModel: 'Volvo 9400 XL',
    year: 2022,
    capacity: '40 Seats',
    features: ['GPS Tracking', 'CCTV', 'Emergency Exits', 'First Aid Kit'],
    maintenance: 'Last serviced: 15 days ago'
  };

  return (
    <div className="container">
      <h2 className="text-center">Travel & Driver Details</h2>
      
      <div className="card">
        <h3>🚗 Driver Information</h3>
        <div className="detail-row">
          <span>Driver Name:</span>
          <span>{driverDetails.name}</span>
        </div>
        <div className="detail-row">
          <span>Experience:</span>
          <span>{driverDetails.experience}</span>
        </div>
        <div className="detail-row">
          <span>License Number:</span>
          <span>{driverDetails.license}</span>
        </div>
        <div className="detail-row">
          <span>Contact:</span>
          <span>{driverDetails.contact}</span>
        </div>
        <div className="detail-row">
          <span>Rating:</span>
          <span>⭐ {driverDetails.rating}/5</span>
        </div>
        <div className="detail-row">
          <span>Total Trips:</span>
          <span>{driverDetails.totalTrips}+</span>
        </div>
        <div className="detail-row">
          <span>Languages:</span>
          <span>{driverDetails.languages.join(', ')}</span>
        </div>
      </div>

      <div className="card">
        <h3>🚌 Bus Details</h3>
        <div className="detail-row">
          <span>Bus Number:</span>
          <span>{travelDetails.busNumber}</span>
        </div>
        <div className="detail-row">
          <span>Bus Model:</span>
          <span>{travelDetails.busModel}</span>
        </div>
        <div className="detail-row">
          <span>Manufacturing Year:</span>
          <span>{travelDetails.year}</span>
        </div>
        <div className="detail-row">
          <span>Capacity:</span>
          <span>{travelDetails.capacity}</span>
        </div>
        <div className="detail-row">
          <span>Features:</span>
          <span>{travelDetails.features.join(', ')}</span>
        </div>
        <div className="detail-row">
          <span>Maintenance:</span>
          <span>{travelDetails.maintenance}</span>
        </div>
      </div>
    </div>
  );
};

export default TravelDetails;
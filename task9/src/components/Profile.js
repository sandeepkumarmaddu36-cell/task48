// src/components/Profile.js
import React, { useState } from 'react';

const Profile = ({ user, onNavigate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    name: user?.name || 'John Doe',
    email: user?.email || 'john@example.com',
    phone: '+1 234 567 8900',
    address: '123 Main St, New York, NY',
    emergencyContact: '+1 987 654 3210'
  });

  const handleChange = (e) => {
    setProfileData({
      ...profileData,
      [e.target.name]: e.target.value
    });
  };

  const handleSave = () => {
    setIsEditing(false);
    // Save profile data
  };

  return (
    <div className="container">
      <h3 className="text-center">My Profile</h3>
      
      <div className="card">
        <div className="profile-header">
          <h3>Personal Information</h3>
          <button 
            onClick={() => setIsEditing(!isEditing)}
            className="btn btn-primary"
          >
            {isEditing ? 'Cancel' : 'Edit Profile'}
          </button>
        </div>

        <form>
          <div className="form-group">
            <label>Full Name:</label>
            <input
              type="text"
              name="name"
              value={profileData.name}
              onChange={handleChange}
              disabled={!isEditing}
            />
          </div>
          
          <div className="form-group">
            <label>Email:</label>
            <input
              type="email"
              name="email"
              value={profileData.email}
              onChange={handleChange}
              disabled={!isEditing}
            />
          </div>
          
          <div className="form-group">
            <label>Phone:</label>
            <input
              type="tel"
              name="phone"
              value={profileData.phone}
              onChange={handleChange}
              disabled={!isEditing}
            />
          </div>
          
          <div className="form-group">
            <label>Address:</label>
            <input
              type="text"
              name="address"
              value={profileData.address}
              onChange={handleChange}
              disabled={!isEditing}
            />
          </div>
          
          <div className="form-group">
            <label>Emergency Contact:</label>
            <input
              type="tel"
              name="emergencyContact"
              value={profileData.emergencyContact}
              onChange={handleChange}
              disabled={!isEditing}
            />
          </div>

          {isEditing && (
            <button 
              type="button"
              onClick={handleSave}
              className="btn btn-success"
              style={{width: '100%'}}
            >
              Save Changes
            </button>
          )}
        </form>
      </div>

      <div className="card">
        <h3>Account Settings</h3>
        <div className="settings-list" style={{display: 'flex', flexWrap: 'wrap', gap: '10px'}}>
          <button className="setting-item" style={{flex: '1 1 auto', minWidth: '200px'}} onClick={() => alert('Personal Information settings')}>
            Personal Information
          </button>
          <button className="setting-item" style={{flex: '1 1 auto', minWidth: '200px'}} onClick={() => alert('Personal Information settings')}>
            Personal Information
          </button>
          <button className="setting-item" style={{flex: '1 1 auto', minWidth: '200px'}} onClick={() => alert('Change Password settings')}>
            Change Password
          </button>
          <button className="setting-item" style={{flex: '1 1 auto', minWidth: '200px'}} onClick={() => alert('Notification Preferences settings')}>
            Notification Preferences
          </button>
          <button className="setting-item" style={{flex: '1 1 auto', minWidth: '200px'}} onClick={() => alert('Notification Preferences settings')}>
            Notification Preferences
          </button>
          <button className="setting-item" style={{flex: '1 1 auto', minWidth: '200px'}} onClick={() => alert('Privacy Settings')}>
            Privacy Settings
          </button>
          <button className="setting-item" style={{color: '#dc3545', flex: '1 1 auto', minWidth: '200px'}} onClick={() => alert('Delete Account - This action cannot be undone!')}>
            Delete Account
          </button>
          </div>
      </div>
    </div>
  );
};

export default Profile;
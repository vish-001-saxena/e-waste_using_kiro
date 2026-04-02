import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import BookingForm from './BookingForm';
import StatusTracker from './StatusTracker';

function CustomerDashboard() {
  const [pickups, setPickups] = useState([]);
  const [showBookingForm, setShowBookingForm] = useState(false);
  const userId = localStorage.getItem('userId');
  const token = localStorage.getItem('token');
  const navigate = useNavigate();

  useEffect(() => {
    fetchPickups();
  }, []);

  const fetchPickups = async () => {
    try {
      const response = await axios.get(`http://localhost:5001/api/pickups/customer/${userId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setPickups(response.data.pickups);
    } catch (error) {
      console.error('Error fetching pickups:', error);
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', padding: '20px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ 
          background: 'white', 
          borderRadius: '16px', 
          padding: '30px',
          marginBottom: '20px',
          boxShadow: '0 8px 32px rgba(0,0,0,0.1)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h1 style={{ fontSize: '32px', fontWeight: '700', color: '#333', marginBottom: '8px' }}>
                👤 Customer Dashboard
              </h1>
              <p style={{ color: '#666', fontSize: '14px' }}>Manage your e-waste pickups</p>
            </div>
            <button 
              onClick={handleLogout}
              style={{
                padding: '10px 20px',
                background: '#f44336',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: '600'
              }}
            >
              Logout
            </button>
          </div>
        </div>

        <div style={{ 
          background: 'white', 
          borderRadius: '16px', 
          padding: '30px',
          marginBottom: '20px',
          boxShadow: '0 8px 32px rgba(0,0,0,0.1)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h2 style={{ fontSize: '24px', fontWeight: '600', color: '#333' }}>📦 Book New Pickup</h2>
            <button
              onClick={() => setShowBookingForm(!showBookingForm)}
              style={{
                padding: '10px 20px',
                background: showBookingForm ? '#ccc' : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: '600'
              }}
            >
              {showBookingForm ? 'Hide Form' : '+ New Booking'}
            </button>
          </div>
          {showBookingForm && <BookingForm onBookingSuccess={() => { fetchPickups(); setShowBookingForm(false); }} />}
        </div>

        <div style={{ 
          background: 'white', 
          borderRadius: '16px', 
          padding: '30px',
          boxShadow: '0 8px 32px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{ fontSize: '24px', fontWeight: '600', color: '#333', marginBottom: '20px' }}>
            📋 My Pickups ({pickups.length})
          </h2>
          {pickups.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px', color: '#999' }}>
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>📭</div>
              <p>No pickups yet. Book your first pickup above!</p>
            </div>
          ) : (
            pickups.map(pickup => (
              <StatusTracker key={pickup._id} pickupId={pickup._id} />
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default CustomerDashboard;

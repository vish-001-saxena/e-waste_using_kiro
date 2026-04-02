import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function CollectorDashboard() {
  const [pickups, setPickups] = useState([]);
  const userId = localStorage.getItem('userId');
  const token = localStorage.getItem('token');
  const navigate = useNavigate();

  useEffect(() => {
    fetchPickups();
    const interval = setInterval(fetchPickups, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchPickups = async () => {
    try {
      const response = await axios.get(`http://localhost:5001/api/pickups/collector/${userId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setPickups(response.data.pickups);
    } catch (error) {
      console.error('Error fetching pickups:', error);
    }
  };

  const updateStatus = async (pickupId, status) => {
    try {
      const collectorLocation = status === 'Out for Pickup' ? {
        latitude: 40.7128,
        longitude: -74.0060
      } : null;

      await axios.patch(`http://localhost:5001/api/pickups/${pickupId}/status`, {
        status,
        collectorLocation
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      // analyzeDeviceWithAI();
      
      fetchPickups();
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  // function analyzeDeviceWithAI() {
  //   // Future: Analyze device condition and value using AI
  // }

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  const today = new Date().toDateString();
  const todayPickups = pickups.filter(p => new Date(p.scheduledTime).toDateString() === today);
  const upcomingPickups = pickups.filter(p => new Date(p.scheduledTime).toDateString() !== today);

  const statusColors = {
    'Collector Assigned': '#FFA726',
    'Out for Pickup': '#42A5F5',
    'Collected': '#66BB6A'
  };

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', padding: '20px' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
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
                🚚 Collector Dashboard
              </h1>
              <p style={{ color: '#666', fontSize: '14px' }}>Manage your collection routes</p>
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

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '20px', marginBottom: '20px' }}>
          <div style={{ 
            background: 'white', 
            borderRadius: '12px', 
            padding: '24px',
            boxShadow: '0 4px 16px rgba(0,0,0,0.1)',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '36px', marginBottom: '8px' }}>📦</div>
            <div style={{ fontSize: '32px', fontWeight: '700', color: '#667eea' }}>{todayPickups.length}</div>
            <div style={{ color: '#666', fontSize: '14px' }}>Today's Pickups</div>
          </div>
          
          <div style={{ 
            background: 'white', 
            borderRadius: '12px', 
            padding: '24px',
            boxShadow: '0 4px 16px rgba(0,0,0,0.1)',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '36px', marginBottom: '8px' }}>✅</div>
            <div style={{ fontSize: '32px', fontWeight: '700', color: '#66BB6A' }}>
              {pickups.filter(p => p.status === 'Collected').length}
            </div>
            <div style={{ color: '#666', fontSize: '14px' }}>Collected</div>
          </div>
          
          <div style={{ 
            background: 'white', 
            borderRadius: '12px', 
            padding: '24px',
            boxShadow: '0 4px 16px rgba(0,0,0,0.1)',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '36px', marginBottom: '8px' }}>🚗</div>
            <div style={{ fontSize: '32px', fontWeight: '700', color: '#42A5F5' }}>
              {pickups.filter(p => p.status === 'Out for Pickup').length}
            </div>
            <div style={{ color: '#666', fontSize: '14px' }}>In Progress</div>
          </div>
        </div>

        <div style={{ 
          background: 'white', 
          borderRadius: '16px', 
          padding: '30px',
          boxShadow: '0 8px 32px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{ fontSize: '24px', fontWeight: '600', color: '#333', marginBottom: '20px' }}>
            🗺️ Today's Route ({todayPickups.length} stops)
          </h2>
          
          {todayPickups.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px', color: '#999' }}>
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>🎉</div>
              <p>No pickups scheduled for today!</p>
            </div>
          ) : (
            <div style={{ display: 'grid', gap: '16px' }}>
              {todayPickups.map((pickup, index) => (
                <div key={pickup._id} style={{ 
                  border: '2px solid #e0e0e0',
                  borderRadius: '12px',
                  padding: '20px',
                  background: '#fafafa',
                  transition: 'all 0.3s ease'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                        <div style={{ 
                          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                          color: 'white',
                          width: '32px',
                          height: '32px',
                          borderRadius: '50%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontWeight: '700'
                        }}>
                          {index + 1}
                        </div>
                        <div>
                          <div style={{ fontWeight: '600', fontSize: '16px', color: '#333' }}>
                            {pickup.category}
                          </div>
                          <div style={{ fontSize: '12px', color: '#666' }}>
                            {new Date(pickup.scheduledTime).toLocaleString()}
                          </div>
                        </div>
                      </div>
                      
                      <div style={{ marginLeft: '44px' }}>
                        <div style={{ marginBottom: '8px' }}>
                          <span style={{ color: '#666', fontSize: '14px' }}>📍 </span>
                          <span style={{ color: '#333', fontSize: '14px' }}>{pickup.address}</span>
                        </div>
                        <div style={{ marginBottom: '8px' }}>
                          <span style={{ color: '#666', fontSize: '14px' }}>⚖️ </span>
                          <span style={{ color: '#333', fontSize: '14px' }}>{pickup.estimatedWeight} kg</span>
                        </div>
                        <div>
                          <span style={{ 
                            padding: '4px 12px',
                            borderRadius: '12px',
                            fontSize: '12px',
                            fontWeight: '600',
                            background: statusColors[pickup.status] || '#ccc',
                            color: 'white'
                          }}>
                            {pickup.status}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <div style={{ display: 'flex', gap: '8px', flexDirection: 'column' }}>
                      {pickup.status === 'Collector Assigned' && (
                        <button 
                          onClick={() => updateStatus(pickup._id, 'Out for Pickup')}
                          style={{
                            padding: '10px 20px',
                            background: '#42A5F5',
                            color: 'white',
                            border: 'none',
                            borderRadius: '8px',
                            cursor: 'pointer',
                            fontWeight: '600',
                            fontSize: '14px'
                          }}
                        >
                          🚗 Start Pickup
                        </button>
                      )}
                      {pickup.status === 'Out for Pickup' && (
                        <button 
                          onClick={() => updateStatus(pickup._id, 'Collected')}
                          style={{
                            padding: '10px 20px',
                            background: '#66BB6A',
                            color: 'white',
                            border: 'none',
                            borderRadius: '8px',
                            cursor: 'pointer',
                            fontWeight: '600',
                            fontSize: '14px'
                          }}
                        >
                          ✓ Mark Collected
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {upcomingPickups.length > 0 && (
          <div style={{ 
            background: 'white', 
            borderRadius: '16px', 
            padding: '30px',
            marginTop: '20px',
            boxShadow: '0 8px 32px rgba(0,0,0,0.1)'
          }}>
            <h2 style={{ fontSize: '24px', fontWeight: '600', color: '#333', marginBottom: '20px' }}>
              📅 Upcoming Pickups ({upcomingPickups.length})
            </h2>
            <div style={{ display: 'grid', gap: '12px' }}>
              {upcomingPickups.map(pickup => (
                <div key={pickup._id} style={{ 
                  padding: '16px',
                  border: '1px solid #e0e0e0',
                  borderRadius: '8px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}>
                  <div>
                    <div style={{ fontWeight: '600', color: '#333' }}>{pickup.category}</div>
                    <div style={{ fontSize: '12px', color: '#666' }}>
                      {new Date(pickup.scheduledTime).toLocaleDateString()} - {pickup.address}
                    </div>
                  </div>
                  <div style={{ fontSize: '12px', color: '#999' }}>
                    {pickup.estimatedWeight} kg
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default CollectorDashboard;

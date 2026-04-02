import React, { useState, useEffect } from 'react';
import axios from 'axios';

function StatusTracker({ pickupId }) {
  const [pickup, setPickup] = useState(null);
  const token = localStorage.getItem('token');

  useEffect(() => {
    fetchPickup();
    const interval = setInterval(fetchPickup, 5000);
    return () => clearInterval(interval);
  }, [pickupId]);

  const fetchPickup = async () => {
    try {
      const response = await axios.get(`http://localhost:5001/api/pickups/${pickupId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setPickup(response.data);
    } catch (error) {
      console.error('Error fetching pickup:', error);
    }
  };

  if (!pickup) return <div style={{ padding: '20px', textAlign: 'center', color: '#999' }}>Loading...</div>;

  const statuses = ['Appointment Booked', 'Collector Assigned', 'Out for Pickup', 'Collected', 'Dispatched'];
  const currentIndex = statuses.indexOf(pickup.status);
  
  const statusIcons = {
    'Appointment Booked': '📅',
    'Collector Assigned': '👤',
    'Out for Pickup': '🚗',
    'Collected': '✅',
    'Dispatched': '💰'
  };

  const categoryIcons = {
    'Laptops': '💻',
    'Phones': '📱',
    'Tablets': '📱',
    'Monitors': '🖥️',
    'Keyboards': '⌨️',
    'Mice': '🖱️',
    'Printers': '🖨️',
    'Other Electronics': '🔌'
  };

  return (
    <div style={{ 
      border: '2px solid #e0e0e0', 
      borderRadius: '12px', 
      padding: '24px', 
      marginBottom: '16px',
      background: '#fafafa'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '20px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
            <div style={{ fontSize: '32px' }}>{categoryIcons[pickup.category]}</div>
            <div>
              <h3 style={{ fontSize: '20px', fontWeight: '600', color: '#333', margin: 0 }}>
                {pickup.category}
              </h3>
              <p style={{ fontSize: '12px', color: '#666', margin: '4px 0 0 0' }}>
                ID: {pickup._id.slice(-8)} • {new Date(pickup.scheduledTime).toLocaleDateString()}
              </p>
            </div>
          </div>
        </div>
        <div style={{ 
          padding: '8px 16px',
          borderRadius: '20px',
          background: currentIndex === statuses.length - 1 ? '#66BB6A' : '#667eea',
          color: 'white',
          fontSize: '14px',
          fontWeight: '600'
        }}>
          {statusIcons[pickup.status]} {pickup.status}
        </div>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
          {statuses.map((status, index) => (
            <div key={status} style={{ 
              flex: 1,
              textAlign: 'center',
              position: 'relative'
            }}>
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: index <= currentIndex ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : '#e0e0e0',
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto',
                fontSize: '20px',
                fontWeight: 'bold',
                boxShadow: index <= currentIndex ? '0 4px 12px rgba(102, 126, 234, 0.3)' : 'none',
                transition: 'all 0.3s ease'
              }}>
                {index < currentIndex ? '✓' : statusIcons[status]}
              </div>
              {index < statuses.length - 1 && (
                <div style={{
                  position: 'absolute',
                  top: '20px',
                  left: '50%',
                  width: '100%',
                  height: '3px',
                  background: index < currentIndex ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : '#e0e0e0',
                  zIndex: -1,
                  transition: 'all 0.3s ease'
                }} />
              )}
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '8px' }}>
          {statuses.map((status, index) => (
            <div key={status} style={{ 
              flex: 1,
              textAlign: 'center',
              fontSize: '11px',
              color: index <= currentIndex ? '#667eea' : '#999',
              fontWeight: index === currentIndex ? '600' : '400',
              padding: '0 4px'
            }}>
              {status}
            </div>
          ))}
        </div>
      </div>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: '1fr 1fr 1fr', 
        gap: '16px',
        padding: '16px',
        background: 'white',
        borderRadius: '8px'
      }}>
        <div>
          <div style={{ fontSize: '12px', color: '#666', marginBottom: '4px' }}>Weight</div>
          <div style={{ fontSize: '16px', fontWeight: '600', color: '#333' }}>
            {pickup.estimatedWeight} kg
          </div>
        </div>
        <div>
          <div style={{ fontSize: '12px', color: '#666', marginBottom: '4px' }}>Address</div>
          <div style={{ fontSize: '14px', fontWeight: '500', color: '#333' }}>
            {pickup.address.substring(0, 20)}...
          </div>
        </div>
        <div>
          <div style={{ fontSize: '12px', color: '#666', marginBottom: '4px' }}>Payment</div>
          <div style={{ fontSize: '16px', fontWeight: '600', color: pickup.paymentStatus === 'Paid' ? '#66BB6A' : '#FFA726' }}>
            {pickup.payout ? `$${pickup.payout.toFixed(2)}` : 'Pending'}
          </div>
        </div>
      </div>

      {pickup.status === 'Out for Pickup' && pickup.collectorLocation && (
        <div style={{ 
          marginTop: '16px',
          padding: '16px',
          background: 'white',
          borderRadius: '8px',
          border: '2px solid #42A5F5'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
            <span style={{ fontSize: '20px' }}>📍</span>
            <span style={{ fontWeight: '600', color: '#42A5F5' }}>Collector Location</span>
          </div>
          <div style={{ fontSize: '14px', color: '#666' }}>
            Lat: {pickup.collectorLocation.latitude.toFixed(4)}, 
            Lng: {pickup.collectorLocation.longitude.toFixed(4)}
          </div>
          <div style={{ 
            marginTop: '12px',
            padding: '40px',
            background: '#f0f0f0',
            borderRadius: '8px',
            textAlign: 'center',
            color: '#999'
          }}>
            🗺️ Map View (Placeholder)
          </div>
        </div>
      )}
    </div>
  );
}

export default StatusTracker;

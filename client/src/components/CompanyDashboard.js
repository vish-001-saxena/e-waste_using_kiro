import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function CompanyDashboard() {
  const [collectedPickups, setCollectedPickups] = useState([]);
  const [rates, setRates] = useState([]);
  const [editingRate, setEditingRate] = useState(null);
  const token = localStorage.getItem('token');
  const navigate = useNavigate();

  useEffect(() => {
    fetchCollectedPickups();
    fetchRates();
    const interval = setInterval(fetchCollectedPickups, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchCollectedPickups = async () => {
    try {
      const response = await axios.get('http://localhost:5001/api/pickups/collected/all', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setCollectedPickups(response.data.pickups);
    } catch (error) {
      console.error('Error fetching pickups:', error);
    }
  };

  const fetchRates = async () => {
    try {
      const response = await axios.get('http://localhost:5001/api/rates', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setRates(response.data.rates);
    } catch (error) {
      console.error('Error fetching rates:', error);
    }
  };

  const updateRate = async (category, ratePerKg) => {
    try {
      await axios.put(`http://localhost:5001/api/rates/${category}`, { ratePerKg }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchRates();
      setEditingRate(null);
    } catch (error) {
      console.error('Error updating rate:', error);
    }
  };

  const dispatch = async (pickupId, actualWeight) => {
    try {
      await axios.post(`http://localhost:5001/api/pickups/${pickupId}/dispatch`, { actualWeight }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchCollectedPickups();
    } catch (error) {
      console.error('Error dispatching:', error);
      alert(error.response?.data?.message || 'Dispatch failed');
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  const categories = ['Laptops', 'Phones', 'Tablets', 'Monitors', 'Keyboards', 'Mice', 'Printers', 'Other Electronics'];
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
                🏢 Company Dashboard
              </h1>
              <p style={{ color: '#666', fontSize: '14px' }}>Manage rates and dispatch operations</p>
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
            <div style={{ fontSize: '32px', fontWeight: '700', color: '#FFA726' }}>{collectedPickups.length}</div>
            <div style={{ color: '#666', fontSize: '14px' }}>Ready to Dispatch</div>
          </div>
          
          <div style={{ 
            background: 'white', 
            borderRadius: '12px', 
            padding: '24px',
            boxShadow: '0 4px 16px rgba(0,0,0,0.1)',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '36px', marginBottom: '8px' }}>💰</div>
            <div style={{ fontSize: '32px', fontWeight: '700', color: '#66BB6A' }}>
              ${collectedPickups.reduce((sum, p) => {
                const rate = rates.find(r => r.category === p.category);
                return sum + (rate ? rate.ratePerKg * p.estimatedWeight : 0);
              }, 0).toFixed(2)}
            </div>
            <div style={{ color: '#666', fontSize: '14px' }}>Estimated Payout</div>
          </div>
          
          <div style={{ 
            background: 'white', 
            borderRadius: '12px', 
            padding: '24px',
            boxShadow: '0 4px 16px rgba(0,0,0,0.1)',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '36px', marginBottom: '8px' }}>📊</div>
            <div style={{ fontSize: '32px', fontWeight: '700', color: '#42A5F5' }}>{rates.length}</div>
            <div style={{ color: '#666', fontSize: '14px' }}>Active Rates</div>
          </div>
        </div>

        <div style={{ 
          background: 'white', 
          borderRadius: '16px', 
          padding: '30px',
          marginBottom: '20px',
          boxShadow: '0 8px 32px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{ fontSize: '24px', fontWeight: '600', color: '#333', marginBottom: '20px' }}>
            💵 Rate Management
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '16px' }}>
            {categories.map(category => {
              const rate = rates.find(r => r.category === category);
              const isEditing = editingRate === category;
              
              return (
                <div key={category} style={{ 
                  border: '2px solid #e0e0e0',
                  borderRadius: '12px',
                  padding: '20px',
                  background: '#fafafa'
                }}>
                  <div style={{ fontSize: '32px', textAlign: 'center', marginBottom: '12px' }}>
                    {categoryIcons[category]}
                  </div>
                  <div style={{ fontWeight: '600', fontSize: '16px', color: '#333', textAlign: 'center', marginBottom: '12px' }}>
                    {category}
                  </div>
                  {isEditing ? (
                    <div>
                      <input
                        type="number"
                        step="0.01"
                        defaultValue={rate?.ratePerKg || 0}
                        id={`rate-${category}`}
                        style={{ 
                          width: '100%',
                          padding: '8px',
                          border: '2px solid #667eea',
                          borderRadius: '6px',
                          marginBottom: '8px',
                          fontSize: '14px'
                        }}
                      />
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button
                          onClick={() => {
                            const newRate = parseFloat(document.getElementById(`rate-${category}`).value);
                            updateRate(category, newRate);
                          }}
                          style={{
                            flex: 1,
                            padding: '8px',
                            background: '#66BB6A',
                            color: 'white',
                            border: 'none',
                            borderRadius: '6px',
                            cursor: 'pointer',
                            fontSize: '12px',
                            fontWeight: '600'
                          }}
                        >
                          Save
                        </button>
                        <button
                          onClick={() => setEditingRate(null)}
                          style={{
                            flex: 1,
                            padding: '8px',
                            background: '#ccc',
                            color: '#333',
                            border: 'none',
                            borderRadius: '6px',
                            cursor: 'pointer',
                            fontSize: '12px',
                            fontWeight: '600'
                          }}
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div>
                      <div style={{ 
                        fontSize: '24px',
                        fontWeight: '700',
                        color: '#667eea',
                        textAlign: 'center',
                        marginBottom: '12px'
                      }}>
                        ${rate?.ratePerKg?.toFixed(2) || '0.00'}/kg
                      </div>
                      <button
                        onClick={() => setEditingRate(category)}
                        style={{
                          width: '100%',
                          padding: '8px',
                          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                          color: 'white',
                          border: 'none',
                          borderRadius: '6px',
                          cursor: 'pointer',
                          fontSize: '12px',
                          fontWeight: '600'
                        }}
                      >
                        Edit Rate
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div style={{ 
          background: 'white', 
          borderRadius: '16px', 
          padding: '30px',
          boxShadow: '0 8px 32px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{ fontSize: '24px', fontWeight: '600', color: '#333', marginBottom: '20px' }}>
            🚀 Dispatch Control ({collectedPickups.length} items)
          </h2>
          {collectedPickups.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px', color: '#999' }}>
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>📭</div>
              <p>No items ready for dispatch</p>
            </div>
          ) : (
            <div style={{ display: 'grid', gap: '16px' }}>
              {collectedPickups.map(pickup => {
                const rate = rates.find(r => r.category === pickup.category);
                const estimatedPayout = rate ? rate.ratePerKg * pickup.estimatedWeight : 0;
                
                return (
                  <div key={pickup._id} style={{ 
                    border: '2px solid #e0e0e0',
                    borderRadius: '12px',
                    padding: '20px',
                    background: '#fafafa'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                      <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                          <div style={{ fontSize: '32px' }}>{categoryIcons[pickup.category]}</div>
                          <div>
                            <div style={{ fontWeight: '600', fontSize: '18px', color: '#333' }}>
                              {pickup.category}
                            </div>
                            <div style={{ fontSize: '12px', color: '#666' }}>
                              ID: {pickup._id.slice(-8)}
                            </div>
                          </div>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px', marginTop: '16px' }}>
                          <div>
                            <div style={{ fontSize: '12px', color: '#666' }}>Estimated Weight</div>
                            <div style={{ fontSize: '16px', fontWeight: '600', color: '#333' }}>
                              {pickup.estimatedWeight} kg
                            </div>
                          </div>
                          <div>
                            <div style={{ fontSize: '12px', color: '#666' }}>Rate</div>
                            <div style={{ fontSize: '16px', fontWeight: '600', color: '#667eea' }}>
                              ${rate?.ratePerKg?.toFixed(2) || '0.00'}/kg
                            </div>
                          </div>
                          <div>
                            <div style={{ fontSize: '12px', color: '#666' }}>Est. Payout</div>
                            <div style={{ fontSize: '16px', fontWeight: '600', color: '#66BB6A' }}>
                              ${estimatedPayout.toFixed(2)}
                            </div>
                          </div>
                        </div>
                      </div>
                      <div style={{ marginLeft: '20px' }}>
                        <input
                          type="number"
                          step="0.1"
                          placeholder="Actual weight"
                          id={`weight-${pickup._id}`}
                          defaultValue={pickup.estimatedWeight}
                          style={{
                            width: '120px',
                            padding: '8px',
                            border: '2px solid #e0e0e0',
                            borderRadius: '6px',
                            marginBottom: '8px',
                            fontSize: '14px'
                          }}
                        />
                        <button 
                          onClick={() => {
                            const actualWeight = parseFloat(document.getElementById(`weight-${pickup._id}`).value);
                            if (actualWeight > 0) {
                              dispatch(pickup._id, actualWeight);
                            } else {
                              alert('Please enter a valid weight');
                            }
                          }}
                          style={{
                            width: '120px',
                            padding: '10px',
                            background: 'linear-gradient(135deg, #66BB6A 0%, #43A047 100%)',
                            color: 'white',
                            border: 'none',
                            borderRadius: '6px',
                            cursor: 'pointer',
                            fontWeight: '600',
                            fontSize: '14px'
                          }}
                        >
                          🚀 Dispatch
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default CompanyDashboard;

import React, { useState } from 'react';
import axios from 'axios';

function BookingForm({ onBookingSuccess }) {
  const [formData, setFormData] = useState({
    category: 'Laptops',
    estimatedWeight: '',
    scheduledTime: '',
    address: ''
  });
  const [error, setError] = useState('');
  const token = localStorage.getItem('token');

  const categories = ['Laptops', 'Phones', 'Tablets', 'Monitors', 'Keyboards', 'Mice', 'Printers', 'Other Electronics'];

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5001/api/pickups', formData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setFormData({ category: 'Laptops', estimatedWeight: '', scheduledTime: '', address: '' });
      setError('');
      onBookingSuccess();
    } catch (err) {
      setError(err.response?.data?.message || 'Booking failed');
    }
  };

  return (
    <div>
      <h3>Book a Pickup</h3>
      <form onSubmit={handleSubmit}>
        <select
          value={formData.category}
          onChange={(e) => setFormData({...formData, category: e.target.value})}
        >
          {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
        </select>
        <input
          type="number"
          placeholder="Estimated Weight (kg)"
          value={formData.estimatedWeight}
          onChange={(e) => setFormData({...formData, estimatedWeight: e.target.value})}
          required
        />
        <input
          type="datetime-local"
          value={formData.scheduledTime}
          onChange={(e) => setFormData({...formData, scheduledTime: e.target.value})}
          required
        />
        <input
          type="text"
          placeholder="Address"
          value={formData.address}
          onChange={(e) => setFormData({...formData, address: e.target.value})}
          required
        />
        <button type="submit">Book Pickup</button>
      </form>
      {error && <p>{error}</p>}
    </div>
  );
}

export default BookingForm;

const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    index: true
  },
  password: {
    type: String,
    required: true
  },
  role: {
    type: String,
    required: true,
    enum: ['Customer', 'Collector', 'Company'],
    index: true
  },
  name: {
    type: String,
    required: true
  },
  address: {
    type: String
  },
  currentLocation: {
    latitude: Number,
    longitude: Number,
    lastUpdated: Date
  }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);

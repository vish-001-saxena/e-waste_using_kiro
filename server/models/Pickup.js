const mongoose = require('mongoose');

const pickupSchema = new mongoose.Schema({
  customerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  collectorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    index: true
  },
  category: {
    type: String,
    required: true
  },
  estimatedWeight: {
    type: Number,
    required: true,
    min: 0
  },
  actualWeight: {
    type: Number,
    min: 0
  },
  scheduledTime: {
    type: Date,
    required: true,
    index: true
  },
  address: {
    type: String,
    required: true
  },
  status: {
    type: String,
    required: true,
    enum: ['Appointment Booked', 'Collector Assigned', 'Out for Pickup', 'Collected', 'Dispatched'],
    default: 'Appointment Booked',
    index: true
  },
  collectorLocation: {
    latitude: Number,
    longitude: Number,
    lastUpdated: Date
  },
  payout: {
    type: Number,
    min: 0
  },
  paymentStatus: {
    type: String,
    enum: ['Pending', 'Paid'],
    default: 'Pending'
  }
}, { timestamps: true });

module.exports = mongoose.model('Pickup', pickupSchema);

const mongoose = require('mongoose');

const rateSchema = new mongoose.Schema({
  category: {
    type: String,
    required: true,
    unique: true,
    index: true
  },
  ratePerKg: {
    type: Number,
    required: true,
    min: 0
  },
  updatedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, { timestamps: true });

module.exports = mongoose.model('Rate', rateSchema);

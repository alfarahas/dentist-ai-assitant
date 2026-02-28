// backend/models/User.js
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
  phone: {
    type: String,
    required: true
  },
  dateOfBirth: Date,
  address: String,
  medicalHistory: [{
    condition: String,
    diagnosedDate: Date,
    medications: String
  }],
  dentalHistory: [{
    procedure: String,
    date: Date,
    dentist: String,
    notes: String
  }],
  role: {
    type: String,
    enum: ['patient', 'admin', 'dentist'],
    default: 'patient'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('User', userSchema);
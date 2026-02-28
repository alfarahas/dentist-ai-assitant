// backend/models/Appointment.js
const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
  patientId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User',
    required: false 
  },
  patientName: { 
    type: String, 
    required: true 
  },
  patientEmail: { 
    type: String, 
    required: true 
  },
  patientPhone: { 
    type: String, 
    required: true 
  },
  date: { 
    type: Date, 
    required: true 
  },
  time: { 
    type: String, 
    required: true 
  },
  duration: { 
    type: Number, 
    default: 60 
  },
  type: {
    type: String,
    enum: ['Checkup', 'Cleaning', 'Filling', 'Root Canal', 'Extraction', 'Emergency', 'Consultation', 'Regular Checkup', 'Teeth Cleaning', 'Dental Implant'],
    required: true
  },
  dentist: { 
    type: String, 
    default: 'Dr. Smith' 
  },
  status: {
    type: String,
    enum: ['Scheduled', 'Confirmed', 'Completed', 'Cancelled', 'No-Show'],
    default: 'Scheduled'
  },
  notes: String,
  insurance: String,
  insuranceProvider: String,
  insuranceId: String,
  emergencyContact: String,
  emergencyPhone: String,
  receiveReminders: {
    type: Boolean,
    default: true
  },
  consentSMS: {
    type: Boolean,
    default: false
  },
  reminders: [{
    type: { type: String, enum: ['email', 'sms'] },
    sentAt: Date,
    status: String
  }],
  createdAt: { 
    type: Date, 
    default: Date.now 
  }
});

module.exports = mongoose.model('Appointment', appointmentSchema);
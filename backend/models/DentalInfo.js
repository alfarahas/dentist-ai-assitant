// backend/models/DentalInfo.js
const mongoose = require('mongoose');

const dentalInfoSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  content: {
    type: String,
    required: true
  },
  category: {
    type: String,
    enum: [
      'Procedures',
      'Oral Hygiene',
      'Conditions',
      'Prevention',
      'Pediatric',
      'Emergency',
      'Cosmetic',
      'Insurance'
    ],
    required: true
  },
  tags: [String],
  imageUrl: String,
  videoUrl: String,
  faqs: [{
    question: String,
    answer: String
  }],
  relatedProcedures: [String],
  estimatedDuration: String,
  estimatedCost: String,
  recoveryTime: String,
  risks: [String],
  benefits: [String],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Create text index for search
dentalInfoSchema.index({ title: 'text', content: 'text', tags: 'text' });

module.exports = mongoose.model('DentalInfo', dentalInfoSchema);
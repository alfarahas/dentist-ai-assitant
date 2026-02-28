const express = require('express');
const router = express.Router();
const Appointment = require('../models/Appointment');
const User = require('../models/User');
const auth = require('../middleware/auth');

// @route   GET api/appointments
// @desc    Get all appointments (admin only)
// @access  Private/Admin
router.get('/', auth, async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Access denied' });
    }
    const appointments = await Appointment.find().sort({ date: -1 });
    res.json(appointments);
  } catch (err) {
    console.error('Error fetching appointments:', err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET api/appointments/my-appointments
// @desc    Get current user's appointments
// @access  Private
router.get('/my-appointments', auth, async (req, res) => {
  try {
    const appointments = await Appointment.find({ patientId: req.user.id }).sort({ date: -1 });
    res.json(appointments);
  } catch (err) {
    console.error('Error fetching user appointments:', err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET api/appointments/user/:userId
// @desc    Get user appointments (admin only)
// @access  Private/Admin
router.get('/user/:userId', auth, async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Access denied' });
    }
    const appointments = await Appointment.find({ patientId: req.params.userId }).sort({ date: 1 });
    res.json(appointments);
  } catch (err) {
    console.error('Error fetching user appointments:', err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST api/appointments
// @desc    Create appointment
// @access  Public or Private
router.post('/', async (req, res) => {
  try {
    const { 
      patientName, 
      patientEmail, 
      patientPhone, 
      date, 
      time, 
      service,
      type,
      dentist, 
      notes,
      insurance,
      insuranceProvider,
      insuranceId,
      emergencyContact,
      emergencyPhone,
      receiveReminders,
      consentSMS,
      patientId
    } = req.body;

    // Validate required fields
    if (!patientName || !patientEmail || !patientPhone || !date || !time || !service) {
      return res.status(400).json({ 
        message: 'Missing required fields',
        required: ['patientName', 'patientEmail', 'patientPhone', 'date', 'time', 'service']
      });
    }

    // Create appointment object
    const appointmentData = {
      patientName,
      patientEmail,
      patientPhone,
      date: new Date(date),
      time,
      type: service || type, // Use service if type not provided
      dentist: dentist || 'Dr. Smith',
      notes: notes || '',
      insurance: insurance || '',
      insuranceProvider: insuranceProvider || '',
      insuranceId: insuranceId || '',
      emergencyContact: emergencyContact || '',
      emergencyPhone: emergencyPhone || '',
      receiveReminders: receiveReminders !== undefined ? receiveReminders : true,
      consentSMS: consentSMS || false,
      status: 'Scheduled',
      createdAt: new Date()
    };

    // Add patientId if provided and valid
    if (patientId) {
      // Check if user exists
      const userExists = await User.findById(patientId);
      if (userExists) {
        appointmentData.patientId = patientId;
      }
    }

    const appointment = new Appointment(appointmentData);
    await appointment.save();

    console.log('Appointment created successfully:', appointment._id);
    res.status(201).json(appointment);
  } catch (err) {
    console.error('Error creating appointment:', err);
    
    // Handle validation errors
    if (err.name === 'ValidationError') {
      const messages = Object.values(err.errors).map(e => e.message);
      return res.status(400).json({ message: 'Validation error', errors: messages });
    }
    
    res.status(500).json({ message: 'Server error while creating appointment' });
  }
});

// @route   PUT api/appointments/:id
// @desc    Update appointment
// @access  Private
router.put('/:id', auth, async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);
    
    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' });
    }

    // Check if user owns the appointment or is admin
    if (appointment.patientId && appointment.patientId.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Access denied' });
    }

    const updatedAppointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    );
    
    res.json(updatedAppointment);
  } catch (err) {
    console.error('Error updating appointment:', err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   DELETE api/appointments/:id
// @desc    Cancel/Delete appointment
// @access  Private
router.delete('/:id', auth, async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);
    
    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' });
    }

    // Check if user owns the appointment or is admin
    if (appointment.patientId && appointment.patientId.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Access denied' });
    }

    await Appointment.findByIdAndDelete(req.params.id);
    res.json({ message: 'Appointment cancelled successfully' });
  } catch (err) {
    console.error('Error deleting appointment:', err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET api/appointments/available-slots/:date
// @desc    Get available slots for a date
// @access  Public
router.get('/available-slots/:date', async (req, res) => {
  try {
    const dateParam = req.params.date;
    
    // Parse date (expects YYYY-MM-DD format)
    const dateParts = dateParam.split('-');
    if (dateParts.length !== 3) {
      return res.status(400).json({ message: 'Invalid date format. Use YYYY-MM-DD' });
    }
    
    const year = parseInt(dateParts[0]);
    const month = parseInt(dateParts[1]) - 1; // Month is 0-indexed
    const day = parseInt(dateParts[2]);
    
    const startOfDay = new Date(year, month, day, 0, 0, 0, 0);
    const endOfDay = new Date(year, month, day, 23, 59, 59, 999);

    const appointments = await Appointment.find({
      date: {
        $gte: startOfDay,
        $lte: endOfDay
      }
    });

    const allSlots = [
      '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
      '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM', '4:00 PM'
    ];

    const bookedSlots = appointments.map(apt => apt.time);
    const availableSlots = allSlots.filter(slot => !bookedSlots.includes(slot));

    res.json(availableSlots);
  } catch (err) {
    console.error('Error fetching available slots:', err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
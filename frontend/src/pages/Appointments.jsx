// frontend/src/pages/Appointments.jsx
import React, { useState, useEffect } from 'react';
import {
  Container,
  Paper,
  Typography,
  Grid,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Stepper,
  Step,
  StepLabel,
  Box,
  Chip,
  Avatar,
  Divider,
  Card,
  CardContent,
  Alert,
  LinearProgress,
  Tooltip,
  useTheme,
  useMediaQuery
} from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import { toast } from 'react-toastify';
import {
  CalendarToday,
  AccessTime,
  Person,
  CheckCircle,
  ArrowBack,
  ArrowForward,
  Schedule,
  Payment,
  Email,
  Phone,
  Notes,
  Warning,
  EventAvailable,
  Timer,
  AttachMoney,
  Star,
  HelpOutline,
  MedicalServices as MedicalIcon
} from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const steps = [
  {
    label: 'Service',
    icon: <Schedule sx={{ fontSize: 16 }} />,
  },
  {
    label: 'Date & Time',
    icon: <CalendarToday sx={{ fontSize: 16 }} />,
  },
  {
    label: 'Information',
    icon: <Person sx={{ fontSize: 16 }} />,
  },
  {
    label: 'Confirm',
    icon: <CheckCircle sx={{ fontSize: 16 }} />,
  }
];

const services = [
  { 
    name: 'Regular Checkup', 
    duration: 30, 
    price: 100,
    description: 'Comprehensive oral exam & cleaning',
    popular: true,
    icon: <MedicalIcon sx={{ fontSize: 20 }} />
  },
  { 
    name: 'Teeth Cleaning', 
    duration: 45, 
    price: 150,
    description: 'Deep cleaning & polishing',
    icon: <MedicalIcon sx={{ fontSize: 20 }} />
  },
  { 
    name: 'Filling', 
    duration: 60, 
    price: 200,
    description: 'Tooth-colored fillings',
    icon: <MedicalIcon sx={{ fontSize: 20 }} />
  },
  { 
    name: 'Root Canal', 
    duration: 90, 
    price: 800,
    description: 'Save infected tooth',
    icon: <MedicalIcon sx={{ fontSize: 20 }} />
  },
  { 
    name: 'Dental Implant', 
    duration: 120, 
    price: 3000,
    description: 'Permanent tooth replacement',
    icon: <MedicalIcon sx={{ fontSize: 20 }} />
  },
  { 
    name: 'Emergency Care', 
    duration: 60, 
    price: 300,
    description: 'Immediate pain relief',
    urgent: true,
    icon: <Warning sx={{ fontSize: 20 }} />
  }
];

const timeSlots = [
  '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
  '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM', '4:00 PM'
];

const insuranceProviders = [
  'Delta Dental',
  'Cigna',
  'Aetna',
  'MetLife',
  'Blue Cross Blue Shield',
  'UnitedHealthcare',
  'Humana',
  'Other',
  'No Insurance'
];

const Appointments = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const { user, token } = useAuth();
  
  const [activeStep, setActiveStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [availableSlots, setAvailableSlots] = useState(timeSlots);
  const [bookingProgress, setBookingProgress] = useState(0);
  
  const [appointmentData, setAppointmentData] = useState({
    service: '',
    date: null,
    time: '',
    patientName: user?.name || '',
    patientEmail: user?.email || '',
    patientPhone: user?.phone || '',
    notes: '',
    insurance: '',
    insuranceProvider: '',
    insuranceId: '',
    emergencyContact: '',
    emergencyPhone: '',
    receiveReminders: true,
    consentSMS: false
  });

  const [errors, setErrors] = useState({});

  // Update form with user data when available
  useEffect(() => {
    if (user) {
      setAppointmentData(prev => ({
        ...prev,
        patientName: user.name || '',
        patientEmail: user.email || '',
        patientPhone: user.phone || ''
      }));
    }
  }, [user]);

  // Calculate booking progress
  useEffect(() => {
    const progress = ((activeStep + 1) / steps.length) * 100;
    setBookingProgress(progress);
  }, [activeStep]);

  const validateStep = (step) => {
    const newErrors = {};
    
    switch (step) {
      case 0:
        if (!appointmentData.service) newErrors.service = 'Please select a service';
        break;
      case 1:
        if (!appointmentData.date) newErrors.date = 'Please select a date';
        if (!appointmentData.time) newErrors.time = 'Please select a time';
        break;
      case 2:
        if (!appointmentData.patientName) newErrors.patientName = 'Name is required';
        if (!appointmentData.patientEmail) {
          newErrors.patientEmail = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(appointmentData.patientEmail)) {
          newErrors.patientEmail = 'Invalid email format';
        }
        if (!appointmentData.patientPhone) newErrors.patientPhone = 'Phone is required';
        break;
      default:
        break;
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(activeStep)) {
      if (activeStep === steps.length - 1) {
        handleSubmit();
      } else {
        setActiveStep((prevStep) => prevStep + 1);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } else {
      toast.error('Please fill in all required fields');
    }
  };

  const handleBack = () => {
    setActiveStep((prevStep) => prevStep - 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDateChange = async (date) => {
    setAppointmentData({ ...appointmentData, date, time: '' });
    
    if (date) {
      setLoading(true);
      try {
        const formattedDate = date.toISOString().split('T')[0];
        // Fetch available slots from backend
        const response = await axios.get(`${API_URL}/appointments/available-slots/${formattedDate}`);
        setAvailableSlots(response.data);
      } catch (error) {
        console.error('Error fetching slots:', error);
        // Fallback to mock data if API fails
        const mockAvailable = timeSlots.filter(() => Math.random() > 0.3);
        setAvailableSlots(mockAvailable);
      } finally {
        setLoading(false);
      }
    }
  };

 const handleSubmit = async () => {
  setLoading(true);
  try {
    const selectedService = getSelectedService();
    
    const appointmentPayload = {
      patientName: appointmentData.patientName,
      patientEmail: appointmentData.patientEmail,
      patientPhone: appointmentData.patientPhone,
      date: appointmentData.date.toISOString().split('T')[0], // Send as YYYY-MM-DD
      time: appointmentData.time,
      service: appointmentData.service, // Use service field
      type: appointmentData.service, // Also set type for compatibility
      dentist: 'Dr. Smith',
      notes: appointmentData.notes || '',
      insurance: appointmentData.insurance || '',
      insuranceProvider: appointmentData.insuranceProvider || '',
      insuranceId: appointmentData.insuranceId || '',
      emergencyContact: appointmentData.emergencyContact || '',
      emergencyPhone: appointmentData.emergencyPhone || '',
      receiveReminders: appointmentData.receiveReminders,
      consentSMS: appointmentData.consentSMS,
      patientId: user?.id || null
    };

    console.log('Sending appointment data:', appointmentPayload);

    const response = await axios.post(`${API_URL}/appointments`, appointmentPayload, {
      headers: token ? { 'x-auth-token': token } : {}
    });

    if (response.data) {
      toast.success(
        <div>
          <strong>Appointment booked successfully!</strong>
          <br />
          Confirmation sent to {appointmentData.patientEmail}
          <br />
          <small>Appointment ID: {response.data._id?.slice(-6).toUpperCase()}</small>
        </div>,
        {
          icon: '✅',
          autoClose: 6000
        }
      );
      
      // Reset form
      setActiveStep(0);
      setAppointmentData({
        service: '',
        date: null,
        time: '',
        patientName: user?.name || '',
        patientEmail: user?.email || '',
        patientPhone: user?.phone || '',
        notes: '',
        insurance: '',
        insuranceProvider: '',
        insuranceId: '',
        emergencyContact: '',
        emergencyPhone: '',
        receiveReminders: true,
        consentSMS: false
      });
      
      // If user is logged in, redirect to my appointments
      if (user) {
        setTimeout(() => {
          navigate('/my-appointments');
        }, 2000);
      }
    }
  } catch (error) {
    console.error('Booking error:', error);
    
    // Show more detailed error message
    const errorMessage = error.response?.data?.message || 'Failed to book appointment. Please try again.';
    const errorDetails = error.response?.data?.errors ? 
      '\n' + error.response.data.errors.join('\n') : '';
    
    toast.error(errorMessage + errorDetails);
  } finally {
    setLoading(false);
  }
};

  const getSelectedService = () => {
    return services.find(s => s.name === appointmentData.service);
  };

  const renderStepContent = (step) => {
    switch (step) {
      case 0:
        return (
          <Box>
            <Grid container spacing={1.5}>
              {services.map((service, index) => (
                <Grid item xs={12} sm={6} key={index}>
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Card
                      sx={{
                        cursor: 'pointer',
                        border: appointmentData.service === service.name ? 2 : 1,
                        borderColor: appointmentData.service === service.name ? '#0052a5' : '#e0e0e0',
                        borderRadius: 1.5,
                        transition: 'all 0.2s',
                        '&:hover': { borderColor: '#0052a5', boxShadow: 1 }
                      }}
                      onClick={() => setAppointmentData({ ...appointmentData, service: service.name })}
                    >
                      <CardContent sx={{ p: 1.5, '&:last-child': { pb: 1.5 } }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                          <Avatar sx={{ width: 32, height: 32, bgcolor: service.urgent ? '#f44336' : '#0052a5' }}>
                            {service.icon}
                          </Avatar>
                          <Box>
                            <Typography variant="subtitle2" sx={{ fontSize: '0.85rem', fontWeight: 600 }}>
                              {service.name}
                              {service.popular && <Star sx={{ fontSize: 12, color: '#ffd700', ml: 0.5 }} />}
                            </Typography>
                            <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.65rem' }}>
                              {service.description}
                            </Typography>
                          </Box>
                        </Box>
                        <Box sx={{ display: 'flex', gap: 1, mt: 0.5 }}>
                          <Chip
                            icon={<Timer sx={{ fontSize: 12 }} />}
                            label={`${service.duration}min`}
                            size="small"
                            sx={{ height: 20, fontSize: '0.6rem' }}
                          />
                          <Chip
                            icon={<AttachMoney sx={{ fontSize: 12 }} />}
                            label={`$${service.price}`}
                            size="small"
                            sx={{ height: 20, fontSize: '0.6rem', bgcolor: '#e3f2fd' }}
                          />
                        </Box>
                      </CardContent>
                    </Card>
                  </motion.div>
                </Grid>
              ))}
            </Grid>
            {errors.service && (
              <Alert severity="error" sx={{ mt: 1, py: 0, fontSize: '0.75rem' }}>
                {errors.service}
              </Alert>
            )}
          </Box>
        );

      case 1:
        return (
          <LocalizationProvider dateAdapter={AdapterDateFns}>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6} width={350}>
                <DatePicker
                  label="Select Date"
                  value={appointmentData.date}
                  onChange={handleDateChange}
                  slotProps={{
                    textField: {
                      fullWidth: true,
                      size: 'small',
                      error: !!errors.date,
                      helperText: errors.date
                    }
                  }}
                  minDate={new Date()}
                  disablePast
                />
              </Grid>
              
              <Grid item xs={12} sm={6} width={350}>
                <FormControl fullWidth size="small" error={!!errors.time}>
                  <InputLabel>Select Time</InputLabel>
                  <Select
                    value={appointmentData.time}
                    onChange={(e) => setAppointmentData({ ...appointmentData, time: e.target.value })}
                    disabled={!appointmentData.date || loading}
                    label="Select Time"
                  >
                    {loading ? (
                      <MenuItem disabled>Loading available slots...</MenuItem>
                    ) : (
                      availableSlots.map((time) => (
                        <MenuItem key={time} value={time}>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <AccessTime sx={{ fontSize: 14 }} />
                            <Typography variant="body2" sx={{ fontSize: '0.8rem' }}>{time}</Typography>
                          </Box>
                        </MenuItem>
                      ))
                    )}
                  </Select>
                </FormControl>
              </Grid>

              {appointmentData.date && appointmentData.time && (
                <Grid item xs={12}>
                  <Alert severity="success" sx={{ py: 0.5, fontSize: '0.75rem' }}>
                    <EventAvailable sx={{ fontSize: 14, mr: 0.5 }} />
                    Selected: {appointmentData.date.toLocaleDateString()} at {appointmentData.time}
                  </Alert>
                </Grid>
              )}
            </Grid>
          </LocalizationProvider>
        );

      case 2:
        return (
          <Grid container spacing={1.5}>
            <Grid item xs={12} width={260}>
              <TextField
                fullWidth
                size="small"
                label="Full Name *"
                value={appointmentData.patientName}
                onChange={(e) => setAppointmentData({ ...appointmentData, patientName: e.target.value })}
                error={!!errors.patientName}
                helperText={errors.patientName}
                InputProps={{
                  startAdornment: <Person sx={{ fontSize: 16, mr: 1, color: '#0052a5' }} />
                }}
              />
            </Grid>
            
            <Grid item xs={12} sm={6} width={260}>
              <TextField
                fullWidth
                size="small"
                label="Email *"
                type="email"
                value={appointmentData.patientEmail}
                onChange={(e) => setAppointmentData({ ...appointmentData, patientEmail: e.target.value })}
                error={!!errors.patientEmail}
                helperText={errors.patientEmail}
                InputProps={{
                  startAdornment: <Email sx={{ fontSize: 16, mr: 1, color: '#0052a5' }} />
                }}
              />
            </Grid>
            
            <Grid item xs={12} sm={6} width={260}>
              <TextField
                fullWidth
                size="small"
                label="Phone *"
                value={appointmentData.patientPhone}
                onChange={(e) => setAppointmentData({ ...appointmentData, patientPhone: e.target.value })}
                error={!!errors.patientPhone}
                helperText={errors.patientPhone}
                InputProps={{
                  startAdornment: <Phone sx={{ fontSize: 16, mr: 1, color: '#0052a5' }} />
                }}
              />
            </Grid>

            <Grid item xs={12} width={900}>
              <Divider sx={{ my: 1 }}>
                <Chip label="Insurance Information" size="small" sx={{ fontSize: '0.65rem' }} />
              </Divider>
            </Grid>

            <Grid item xs={12} sm={6} width={800}>
              <FormControl fullWidth size="small">
                <InputLabel>Do you have insurance?</InputLabel>
                <Select
                  value={appointmentData.insurance}
                  onChange={(e) => setAppointmentData({ ...appointmentData, insurance: e.target.value })}
                  label="Do you have insurance?"
                >
                  <MenuItem value="Yes">Yes, I have insurance</MenuItem>
                  <MenuItem value="No">No insurance</MenuItem>
                </Select>
              </FormControl>
            </Grid>

            {appointmentData.insurance === 'Yes' && (
              <>
                <Grid item xs={12} sm={6} width={300}>
                  <FormControl fullWidth size="small">
                    <InputLabel>Insurance Provider</InputLabel>
                    <Select
                      value={appointmentData.insuranceProvider}
                      onChange={(e) => setAppointmentData({ ...appointmentData, insuranceProvider: e.target.value })}
                      label="Insurance Provider"
                    >
                      {insuranceProviders.map((provider) => (
                        <MenuItem key={provider} value={provider}>{provider}</MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
                
                <Grid item xs={12} width={300}>
                  <TextField
                    fullWidth
                    size="small"
                    label="Insurance ID / Member Number"
                    value={appointmentData.insuranceId}
                    onChange={(e) => setAppointmentData({ ...appointmentData, insuranceId: e.target.value })}
                  />
                </Grid>
              </>
            )}

            <Grid item xs={12} width={900}>
              <Divider sx={{ my: 1 }}>
                <Chip label="Emergency Contact" size="small" sx={{ fontSize: '0.65rem' }} />
              </Divider>
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                size="small"
                label="Emergency Contact Name"
                value={appointmentData.emergencyContact}
                onChange={(e) => setAppointmentData({ ...appointmentData, emergencyContact: e.target.value })}
              />
            </Grid>
            
            <Grid item xs={12} sm={6} width={260}>
              <TextField
                fullWidth
                size="small"
                label="Emergency Contact Phone"
                value={appointmentData.emergencyPhone}
                onChange={(e) => setAppointmentData({ ...appointmentData, emergencyPhone: e.target.value })}
              />
            </Grid>

            <Grid item xs={12} width={260}>
              <TextField
                fullWidth
                size="small"
                label="Additional Notes"
                multiline
                rows={2}
                value={appointmentData.notes}
                onChange={(e) => setAppointmentData({ ...appointmentData, notes: e.target.value })}
                placeholder="Any specific concerns, allergies, or questions?"
                InputProps={{
                  startAdornment: <Notes sx={{ fontSize: 16, mr: 1, color: '#0052a5', alignSelf: 'flex-start', mt: 1 }} />
                }}
              />
            </Grid>

            <Grid item xs={12} width={260}>
              <Paper variant="outlined" sx={{ p: 1.5, bgcolor: '#f8faff' }}>
                <Typography variant="caption" sx={{ fontSize: '0.7rem', fontWeight: 600, display: 'block', mb: 1 }}>
                  Notification Preferences
                </Typography>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <Chip
                    label="Email Reminders"
                    onClick={() => setAppointmentData({ ...appointmentData, receiveReminders: !appointmentData.receiveReminders })}
                    color={appointmentData.receiveReminders ? 'primary' : 'default'}
                    size="small"
                    sx={{ height: 24, fontSize: '0.65rem' }}
                  />
                  <Chip
                    label="SMS Updates"
                    onClick={() => setAppointmentData({ ...appointmentData, consentSMS: !appointmentData.consentSMS })}
                    color={appointmentData.consentSMS ? 'primary' : 'default'}
                    size="small"
                    sx={{ height: 24, fontSize: '0.65rem' }}
                  />
                </Box>
              </Paper>
            </Grid>
          </Grid>
        );

      case 3:
        const selectedService = getSelectedService();
        return (
          <Box>
            <Paper variant="outlined" sx={{ p: 1.5, mb: 1.5, bgcolor: '#f8faff' }}>
              <Grid container spacing={1}>
                <Grid item xs={4}>
                  <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.65rem' }}>Service:</Typography>
                </Grid>
                <Grid item xs={8}>
                  <Typography variant="body2" sx={{ fontSize: '0.8rem', fontWeight: 500 }}>
                    {appointmentData.service}
                  </Typography>
                </Grid>
                
                <Grid item xs={4}>
                  <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.65rem' }}>Date:</Typography>
                </Grid>
                <Grid item xs={8}>
                  <Typography variant="body2" sx={{ fontSize: '0.8rem' }}>
                    {appointmentData.date?.toLocaleDateString('en-US', { 
                      weekday: 'short', 
                      month: 'short', 
                      day: 'numeric' 
                    })}
                  </Typography>
                </Grid>
                
                <Grid item xs={4}>
                  <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.65rem' }}>Time:</Typography>
                </Grid>
                <Grid item xs={8}>
                  <Typography variant="body2" sx={{ fontSize: '0.8rem' }}>
                    {appointmentData.time}
                  </Typography>
                </Grid>
                
                <Grid item xs={4}>
                  <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.65rem' }}>Patient:</Typography>
                </Grid>
                <Grid item xs={8}>
                  <Typography variant="body2" sx={{ fontSize: '0.8rem' }}>
                    {appointmentData.patientName}
                  </Typography>
                </Grid>
                
                <Grid item xs={4}>
                  <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.65rem' }}>Contact:</Typography>
                </Grid>
                <Grid item xs={8}>
                  <Typography variant="body2" sx={{ fontSize: '0.8rem' }}>
                    {appointmentData.patientEmail}
                  </Typography>
                </Grid>
              </Grid>
            </Paper>

            <Card sx={{ bgcolor: '#0052a5', color: 'white' }}>
              <CardContent sx={{ p: 1.5, '&:last-child': { pb: 1.5 } }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography variant="subtitle2" sx={{ fontSize: '0.8rem' }}>Total Amount:</Typography>
                  <Typography variant="h6" sx={{ fontWeight: 700, fontSize: '1.1rem' }}>${selectedService?.price}</Typography>
                </Box>
                <Typography variant="caption" sx={{ opacity: 0.8, display: 'block', fontSize: '0.65rem' }}>
                  Payment at clinic • Insurance accepted
                </Typography>
              </CardContent>
            </Card>

            {appointmentData.notes && (
              <Alert severity="info" icon={<Notes />} sx={{ mt: 1.5, py: 0.5, fontSize: '0.7rem' }}>
                <Typography variant="caption" sx={{ fontSize: '0.7rem' }}>Note: {appointmentData.notes}</Typography>
              </Alert>
            )}
          </Box>
        );

      default:
        return null;
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', bgcolor: '#f8faff' }}>
      <Navbar />
      
      <Box component="main" sx={{ flex: 1, py: 3 }}>
        <Container maxWidth="md">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Paper elevation={3} sx={{ p: 2.5, borderRadius: 2 }}>
              {/* Header */}
              <Box sx={{ textAlign: 'center', mb: 2 }}>
                <Typography variant="h6" sx={{ fontWeight: 600, color: '#0052a5', fontSize: '1.1rem' }}>
                  Book Appointment
                </Typography>
                <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.7rem' }}>
                  Complete the steps below to schedule your visit
                </Typography>
              </Box>

              {/* Progress Bar */}
              <Box sx={{ mb: 2 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                  <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.65rem' }}>
                    Progress
                  </Typography>
                  <Typography variant="caption" color="primary" sx={{ fontWeight: 600, fontSize: '0.65rem' }}>
                    {Math.round(bookingProgress)}%
                  </Typography>
                </Box>
                <LinearProgress 
                  variant="determinate" 
                  value={bookingProgress} 
                  sx={{ height: 4, borderRadius: 2 }}
                />
              </Box>

              {/* Stepper */}
              <Stepper 
                activeStep={activeStep} 
                sx={{ 
                  mb: 2.5,
                  '& .MuiStepConnector-line': { display: 'none' }
                }}
              >
                {steps.map((step, index) => (
                  <Step key={step.label}>
                    <StepLabel
                      StepIconComponent={() => (
                        <Avatar
                          sx={{
                            width: 28,
                            height: 28,
                            bgcolor: activeStep >= index ? '#0052a5' : '#e0e0e0',
                            color: activeStep >= index ? 'white' : '#9e9e9e',
                            fontSize: 14
                          }}
                        >
                          {step.icon}
                        </Avatar>
                      )}
                    >
                      <Typography variant="caption" sx={{ fontSize: '0.6rem', fontWeight: 500 }}>
                        {step.label}
                      </Typography>
                    </StepLabel>
                  </Step>
                ))}
              </Stepper>

              {/* Step Content */}
              <Box sx={{ minHeight: 320, mb: 2 }}>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStep}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.2 }}
                  >
                    {renderStepContent(activeStep)}
                  </motion.div>
                </AnimatePresence>
              </Box>

              {/* Navigation */}
              <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 1 }}>
                <Button
                  variant="outlined"
                  onClick={handleBack}
                  disabled={activeStep === 0 || loading}
                  size="small"
                  sx={{ 
                    minWidth: 80, 
                    fontSize: '0.75rem',
                    borderColor: '#0052a5',
                    color: '#0052a5'
                  }}
                >
                  Back
                </Button>

                <Button
                  variant="contained"
                  onClick={handleNext}
                  disabled={loading}
                  size="small"
                  sx={{ 
                    minWidth: 100, 
                    fontSize: '0.75rem',
                    bgcolor: activeStep === steps.length - 1 ? '#4caf50' : '#0052a5',
                    '&:hover': {
                      bgcolor: activeStep === steps.length - 1 ? '#388e3c' : '#003d7a'
                    }
                  }}
                >
                  {loading ? 'Processing...' : 
                   activeStep === steps.length - 1 ? 'Confirm Booking' : 'Next'}
                </Button>
              </Box>

              {/* Login Prompt for Guests */}
              {!user && activeStep === 2 && (
                <Alert severity="info" sx={{ mt: 2, py: 0.5, fontSize: '0.7rem' }}>
                  <Typography variant="caption" sx={{ fontSize: '0.7rem' }}>
                    Already have an account? <a href="/login" style={{ color: '#0052a5', fontWeight: 600 }}>Sign in</a> for faster booking.
                  </Typography>
                </Alert>
              )}
            </Paper>
          </motion.div>
        </Container>
      </Box>
    </Box>
  );
};

export default Appointments;
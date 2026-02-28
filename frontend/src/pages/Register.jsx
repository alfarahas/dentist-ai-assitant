// frontend/src/pages/Register.jsx
import React, { useState, useEffect } from 'react';
import {
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Box,
  Link,
  InputAdornment,
  IconButton,
  Stepper,
  Step,
  StepLabel,
  Grid,
  Alert,
  Divider,
  Chip,
  Avatar,
  Fade,
  useTheme,
  useMediaQuery
} from '@mui/material';
import {
  Person as PersonIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  Lock as LockIcon,
  Visibility,
  VisibilityOff,
  ArrowBack,
  ArrowForward,
  CheckCircle,
  Security as SecurityIcon,
  Badge as BadgeIcon,
  Cake as CakeIcon,
  Home as HomeIcon,
  CheckCircleOutline as CheckIcon,
  LocalHospital as HospitalIcon,
  MedicalServices as MedicalIcon,
  Healing as HealingIcon
} from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';

// Custom Medical Cross Icon
const MedicalCrossIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
    <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-3 10h-4v4h-2v-4H8v-2h4V7h2v4h4v2z"/>
  </svg>
);

const steps = [
  {
    label: 'Account',
    icon: <SecurityIcon sx={{ fontSize: 18 }} />,
  },
  {
    label: 'Personal',
    icon: <BadgeIcon sx={{ fontSize: 18 }} />,
  },
  {
    label: 'Review',
    icon: <CheckIcon sx={{ fontSize: 18 }} />,
  }
];

const Register = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const navigate = useNavigate();
  const { register } = useAuth();

  const [activeStep, setActiveStep] = useState(0);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [passwordStrength, setPasswordStrength] = useState(0);
  const [registrationComplete, setRegistrationComplete] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    dateOfBirth: null,
    address: '',
    agreeToTerms: false
  });

  // Calculate password strength
  useEffect(() => {
    const password = formData.password;
    let strength = 0;
    
    if (password.length >= 8) strength += 25;
    if (password.match(/[a-z]+/)) strength += 25;
    if (password.match(/[A-Z]+/)) strength += 25;
    if (password.match(/[0-9]+/)) strength += 25;
    if (password.match(/[$@#&!]+/)) strength += 25;
    
    setPasswordStrength(Math.min(strength, 100));
  }, [formData.password]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    if (errors[e.target.name]) {
      setErrors({
        ...errors,
        [e.target.name]: ''
      });
    }
  };

  const validateStep = () => {
    const newErrors = {};

    if (activeStep === 0) {
      if (!formData.name) newErrors.name = 'Name is required';
      if (!formData.email) {
        newErrors.email = 'Email is required';
      } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
        newErrors.email = 'Invalid email';
      }
      if (!formData.password) {
        newErrors.password = 'Password is required';
      } else if (formData.password.length < 6) {
        newErrors.password = 'Min 6 characters';
      }
      if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match';
      }
    } else if (activeStep === 1) {
      if (!formData.phone) {
        newErrors.phone = 'Phone is required';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep()) {
      setActiveStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    setActiveStep((prev) => prev - 1);
  };

  const handleSubmit = async () => {
    setLoading(true);
    const result = await register({
      name: formData.name,
      email: formData.email,
      password: formData.password,
      phone: formData.phone.replace(/\D/g, ''),
      dateOfBirth: formData.dateOfBirth,
      address: formData.address
    });
    setLoading(false);

    if (result.success) {
      setRegistrationComplete(true);
      // Redirect to login after 2 seconds
      setTimeout(() => {
        navigate('/login');
      }, 2000);
    }
  };

  const renderStepContent = (step) => {
    switch (step) {
      case 0:
        return (
          <Box sx={{ width: '100%' }}>
            <TextField
              fullWidth
              label="Full Name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              error={!!errors.name}
              helperText={errors.name}
              size="small"
              sx={{ mb: 1.5 }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <PersonIcon sx={{ fontSize: 18, color: '#0052a5' }} />
                  </InputAdornment>
                )
              }}
            />

            <TextField
              fullWidth
              label="Email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              error={!!errors.email}
              helperText={errors.email}
              size="small"
              sx={{ mb: 1.5 }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <EmailIcon sx={{ fontSize: 18, color: '#0052a5' }} />
                  </InputAdornment>
                )
              }}
            />

            <TextField
              fullWidth
              label="Password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              value={formData.password}
              onChange={handleChange}
              error={!!errors.password}
              helperText={errors.password}
              size="small"
              sx={{ mb: 0.5 }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <LockIcon sx={{ fontSize: 18, color: '#0052a5' }} />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowPassword(!showPassword)}
                      edge="end"
                      size="small"
                    >
                      {showPassword ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                    </IconButton>
                  </InputAdornment>
                )
              }}
            />

            {formData.password && (
              <Box sx={{ mb: 1 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.25 }}>
                  <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.7rem' }}>
                    Password Strength:
                  </Typography>
                  <Chip
                    label={`${passwordStrength}%`}
                    size="small"
                    color={passwordStrength < 50 ? 'error' : passwordStrength < 75 ? 'warning' : 'success'}
                    sx={{ height: 16, fontSize: '0.6rem', '& .MuiChip-label': { px: 1 } }}
                  />
                </Box>
                <Box sx={{ 
                  width: '100%', 
                  height: 3, 
                  bgcolor: '#e3f2fd',
                  borderRadius: 1,
                  overflow: 'hidden'
                }}>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${passwordStrength}%` }}
                    transition={{ duration: 0.3 }}
                    style={{
                      height: '100%',
                      backgroundColor: 
                        passwordStrength < 50 ? '#f44336' :
                        passwordStrength < 75 ? '#ff9800' : '#4caf50',
                    }}
                  />
                </Box>
              </Box>
            )}

            <TextField
              fullWidth
              label="Confirm Password"
              name="confirmPassword"
              type={showConfirmPassword ? 'text' : 'password'}
              value={formData.confirmPassword}
              onChange={handleChange}
              error={!!errors.confirmPassword}
              helperText={errors.confirmPassword}
              size="small"
              sx={{ mb: 0 }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <LockIcon sx={{ fontSize: 18, color: '#0052a5' }} />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      edge="end"
                      size="small"
                    >
                      {showConfirmPassword ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                    </IconButton>
                  </InputAdornment>
                )
              }}
            />
          </Box>
        );

      case 1:
        return (
          <LocalizationProvider dateAdapter={AdapterDateFns}>
            <Box sx={{ width: '100%' }}>
              <TextField
                fullWidth
                label="Phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                error={!!errors.phone}
                helperText={errors.phone}
                size="small"
                sx={{ mb: 1.5 }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <PhoneIcon sx={{ fontSize: 18, color: '#0052a5' }} />
                    </InputAdornment>
                  )
                }}
              />

              <DatePicker
                label="Date of Birth"
                value={formData.dateOfBirth}
                onChange={(date) => setFormData({ ...formData, dateOfBirth: date })}
                slotProps={{
                  textField: {
                    fullWidth: true,
                    size: 'small',
                    sx: { mb: 1.5 },
                    InputProps: {
                      startAdornment: (
                        <InputAdornment position="start">
                          <CakeIcon sx={{ fontSize: 18, color: '#0052a5' }} />
                        </InputAdornment>
                      )
                    }
                  }
                }}
              />

              <TextField
                fullWidth
                label="Address"
                name="address"
                multiline
                rows={2}
                value={formData.address}
                onChange={handleChange}
                size="small"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <HomeIcon sx={{ fontSize: 18, color: '#0052a5' }} />
                    </InputAdornment>
                  )
                }}
              />
            </Box>
          </LocalizationProvider>
        );

      case 2:
        return (
          <Box sx={{ width: '100%' }}>
            {registrationComplete ? (
              <Alert 
                severity="success" 
                sx={{ 
                  p: 2,
                  textAlign: 'center',
                  bgcolor: '#e8f5e9',
                  '& .MuiAlert-message': { width: '100%' }
                }}
                icon={<CheckCircle sx={{ fontSize: 24 }} />}
              >
                <Typography variant="body2" sx={{ fontWeight: 600, mb: 1 }}>
                  Registration Successful!
                </Typography>
                <Typography variant="caption" display="block">
                  Redirecting to login page...
                </Typography>
              </Alert>
            ) : (
              <>
                <Paper 
                  variant="outlined" 
                  sx={{ 
                    p: 1.5, 
                    mb: 1.5,
                    borderRadius: 1,
                    bgcolor: '#f8faff',
                    border: '1px solid #e3f2fd'
                  }}
                >
                  <Grid container spacing={1}>
                    <Grid item xs={12}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <PersonIcon sx={{ fontSize: 16, color: '#0052a5' }} />
                        <Typography variant="caption" color="text.secondary" sx={{ minWidth: 50, fontSize: '0.7rem' }}>
                          Name:
                        </Typography>
                        <Typography variant="caption" sx={{ fontWeight: 500, fontSize: '0.7rem' }}>
                          {formData.name || '—'}
                        </Typography>
                      </Box>
                    </Grid>

                    <Grid item xs={12}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <EmailIcon sx={{ fontSize: 16, color: '#0052a5' }} />
                        <Typography variant="caption" color="text.secondary" sx={{ minWidth: 50, fontSize: '0.7rem' }}>
                          Email:
                        </Typography>
                        <Typography variant="caption" sx={{ fontWeight: 500, fontSize: '0.7rem' }}>
                          {formData.email || '—'}
                        </Typography>
                      </Box>
                    </Grid>

                    <Grid item xs={12}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <PhoneIcon sx={{ fontSize: 16, color: '#0052a5' }} />
                        <Typography variant="caption" color="text.secondary" sx={{ minWidth: 50, fontSize: '0.7rem' }}>
                          Phone:
                        </Typography>
                        <Typography variant="caption" sx={{ fontWeight: 500, fontSize: '0.7rem' }}>
                          {formData.phone || '—'}
                        </Typography>
                      </Box>
                    </Grid>

                    {formData.dateOfBirth && (
                      <Grid item xs={12}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <CakeIcon sx={{ fontSize: 16, color: '#0052a5' }} />
                          <Typography variant="caption" color="text.secondary" sx={{ minWidth: 50, fontSize: '0.7rem' }}>
                            DOB:
                          </Typography>
                          <Typography variant="caption" sx={{ fontWeight: 500, fontSize: '0.7rem' }}>
                            {formData.dateOfBirth.toLocaleDateString()}
                          </Typography>
                        </Box>
                      </Grid>
                    )}

                    {formData.address && (
                      <Grid item xs={12}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <HomeIcon sx={{ fontSize: 16, color: '#0052a5' }} />
                          <Typography variant="caption" color="text.secondary" sx={{ minWidth: 50, fontSize: '0.7rem' }}>
                            Address:
                          </Typography>
                          <Typography variant="caption" sx={{ fontWeight: 500, fontSize: '0.7rem' }}>
                            {formData.address}
                          </Typography>
                        </Box>
                      </Grid>
                    )}
                  </Grid>
                </Paper>

                <Alert 
                  severity="info" 
                  sx={{ 
                    p: 1,
                    bgcolor: '#e3f2fd',
                    '& .MuiAlert-message': { fontSize: '0.7rem', p: 0, color: '#0052a5' },
                    '& .MuiAlert-icon': { color: '#0052a5', fontSize: '1rem' }
                  }}
                  icon={<MedicalIcon sx={{ fontSize: 16 }} />}
                >
                  By creating an account, you agree to our Terms of Service
                </Alert>
              </>
            )}
          </Box>
        );

      default:
        return null;
    }
  };

  return (
    <Box sx={{ 
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      p: 1,
      background: 'linear-gradient(145deg, #f8faff 0%, #e8f0fe 100%)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Medical Pattern Background */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          opacity: 0.03,
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 5L55 30L30 55L5 30L30 5Z' fill='%230052a5' fill-opacity='0.3'/%3E%3C/svg%3E")`,
          backgroundSize: '40px 40px',
        }}
      />

      <Container maxWidth="xs" disableGutters sx={{ position: 'relative', zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <Paper 
            elevation={6} 
            sx={{ 
              p: 2.5,
              borderRadius: 2,
              width: '100%',
              bgcolor: 'rgba(255, 255, 255, 0.98)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(0, 82, 165, 0.1)',
              boxShadow: '0 8px 32px rgba(0, 82, 165, 0.08)'
            }}
          >
            {/* Header with Hospital Style */}
            <Box sx={{ textAlign: 'center', mb: 2 }}>
              
              <Typography 
                variant="h6" 
                sx={{ 
                  fontWeight: 600, 
                  fontSize: '1.2rem',
                  color: '#0052a5',
                  letterSpacing: '-0.5px'
                }}
              >
                DentalCare Medical
              </Typography>
              <Typography 
                variant="caption" 
                sx={{ 
                  fontSize: '0.7rem',
                  color: '#0096c7',
                  fontWeight: 500
                }}
              >
                Patient Registration Portal
              </Typography>
            </Box>

            {/* Stepper - Hide when registration complete */}
            {!registrationComplete && (
              <Stepper 
                activeStep={activeStep} 
                sx={{ 
                  mb: 2,
                  '& .MuiStepConnector-line': { 
                    borderColor: '#e3f2fd',
                    borderWidth: '2px'
                  }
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
                            bgcolor: activeStep >= index ? '#0052a5' : '#e3f2fd',
                            color: activeStep >= index ? 'white' : '#0096c7',
                            fontSize: 14,
                            border: activeStep >= index ? '2px solid #b3e5fc' : 'none'
                          }}
                        >
                          {step.icon}
                        </Avatar>
                      )}
                    >
                      <Typography 
                        variant="caption" 
                        sx={{ 
                          fontSize: '0.65rem', 
                          fontWeight: 600,
                          color: activeStep >= index ? '#0052a5' : '#78909c'
                        }}
                      >
                        {step.label}
                      </Typography>
                    </StepLabel>
                  </Step>
                ))}
              </Stepper>
            )}

            {/* Step Content */}
            <Box sx={{ minHeight: 220 }}>
              <AnimatePresence mode="wait">
                <Fade key={registrationComplete ? 'complete' : activeStep} in={true} timeout={300}>
                  <Box>
                    {renderStepContent(activeStep)}
                  </Box>
                </Fade>
              </AnimatePresence>
            </Box>

            {/* Navigation - Hide when registration complete */}
            {!registrationComplete && (
              <>
                <Box sx={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  mt: 2,
                  gap: 1
                }}>
                  <Button
                    variant="outlined"
                    onClick={handleBack}
                    disabled={activeStep === 0 || loading}
                    size="small"
                    sx={{ 
                      minWidth: 80, 
                      fontSize: '0.75rem',
                      borderColor: '#0052a5',
                      color: '#0052a5',
                      '&:hover': {
                        borderColor: '#0096c7',
                        backgroundColor: '#f8faff'
                      }
                    }}
                  >
                    Back
                  </Button>

                  {activeStep === steps.length - 1 ? (
                    <Button
                      variant="contained"
                      onClick={handleSubmit}
                      disabled={loading}
                      size="small"
                      sx={{ 
                        minWidth: 100, 
                        fontSize: '0.75rem',
                        bgcolor: '#0052a5',
                        '&:hover': {
                          bgcolor: '#003d7a'
                        }
                      }}
                    >
                      {loading ? 'Creating...' : 'Register'}
                    </Button>
                  ) : (
                    <Button
                      variant="contained"
                      onClick={handleNext}
                      size="small"
                      sx={{ 
                        minWidth: 80, 
                        fontSize: '0.75rem',
                        bgcolor: '#0052a5',
                        '&:hover': {
                          bgcolor: '#003d7a'
                        }
                      }}
                    >
                      Next
                    </Button>
                  )}
                </Box>

                <Divider sx={{ my: 1.5 }}>
                  <Chip 
                    label="SECURE REGISTRATION" 
                    size="small" 
                    sx={{ 
                      fontSize: '0.6rem',
                      height: 20,
                      bgcolor: '#e3f2fd',
                      color: '#0052a5',
                      fontWeight: 600,
                      '& .MuiChip-label': { px: 1 }
                    }} 
                  />
                </Divider>

                {/* Login Link */}
                <Box sx={{ textAlign: 'center' }}>
                  <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.65rem' }}>
                    Already have an account?{' '}
                    <Link
                      component={RouterLink}
                      to="/login"
                      sx={{ 
                        fontSize: '0.65rem',
                        fontWeight: 600,
                        color: '#0052a5',
                        textDecoration: 'none',
                        '&:hover': {
                          textDecoration: 'underline',
                          color: '#0096c7'
                        }
                      }}
                    >
                      Sign In
                    </Link>
                  </Typography>
                </Box>
              </>
            )}

            {/* Show login button after registration */}
            {registrationComplete && (
              <Box sx={{ textAlign: 'center', mt: 2 }}>
                <Button
                  variant="contained"
                  onClick={() => navigate('/login')}
                  size="small"
                  sx={{ 
                    minWidth: 120,
                    bgcolor: '#0052a5',
                    '&:hover': {
                      bgcolor: '#003d7a'
                    }
                  }}
                >
                  Go to Login
                </Button>
              </Box>
            )}
          </Paper>
        </motion.div>
      </Container>
    </Box>
  );
};

export default Register;
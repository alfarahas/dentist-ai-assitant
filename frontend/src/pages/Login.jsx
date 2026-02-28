// frontend/src/pages/Login.jsx
import React, { useState } from 'react';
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
  Divider,
  Chip,
  Avatar,
  useTheme,
  useMediaQuery,
  Alert,
  Stepper,
  Step,
  StepLabel
} from '@mui/material';
import {
  Email as EmailIcon,
  Lock as LockIcon,
  Visibility,
  VisibilityOff,
  Login as LoginIcon
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Custom Medical Cross Icon
const MedicalCrossIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
    <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-3 10h-4v4h-2v-4H8v-2h4V7h2v4h4v2z"/>
  </svg>
);

const steps = [
  {
    label: 'Login',
    icon: <LoginIcon sx={{ fontSize: 16 }} />,
  }
];

const Login = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [loginError, setLoginError] = useState('');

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
    setLoginError('');
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setLoading(true);
    setLoginError('');
    const result = await login(formData.email, formData.password);
    setLoading(false);
    
    if (result.success) {
      navigate('/');
    } else {
      setLoginError('Invalid email or password');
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
              p: { xs: 2, sm: 2.5 },
              borderRadius: 3, // Increased border radius
              width: '100%',
              bgcolor: 'rgba(255, 255, 255, 0.98)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(0, 82, 165, 0.1)',
              boxShadow: '0 8px 32px rgba(0, 82, 165, 0.08)',
              position: 'relative',
              overflow: 'hidden'
            }}
          >
            {/* Top border gradient */}
            <Box
              sx={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '4px',
                background: 'linear-gradient(90deg, #0052a5 0%, #0096c7 50%, #0052a5 100%)',
                borderTopLeftRadius: 3,
                borderTopRightRadius: 3,
              }}
            />

            <Box sx={{ position: 'relative', zIndex: 1 }}>
              {/* Header - Reduced spacing */}
              <Box sx={{ textAlign: 'center', mb: 1.5 }}>
                <Box
                  sx={{
                    width: 48,
                    height: 48,
                    borderRadius: '50%',
                    bgcolor: '#f8faff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto',
                    mb: 0.5,
                    border: '2px solid #0052a5',
                  }}
                >
                  <MedicalCrossIcon />
                </Box>
                <Typography 
                  variant="subtitle1" 
                  sx={{ 
                    fontWeight: 600, 
                    fontSize: '1rem',
                    color: '#0052a5',
                    letterSpacing: '-0.3px',
                    lineHeight: 1.2
                  }}
                >
                  DentalCare Medical
                </Typography>
                <Typography 
                  variant="caption" 
                  sx={{ 
                    fontSize: '0.65rem',
                    color: '#0096c7',
                    fontWeight: 500,
                    display: 'block'
                  }}
                >
                  Patient Portal Login
                </Typography>
              </Box>

              {/* Step Indicator - Reduced margin */}
              <Stepper 
                activeStep={0} 
                sx={{ 
                  mb: 1.5,
                  '& .MuiStepConnector-line': { display: 'none' }
                }}
              >
                {steps.map((step) => (
                  <Step key={step.label}>
                    <StepLabel
                      StepIconComponent={() => (
                        <Avatar
                          sx={{
                            width: 24,
                            height: 24,
                            bgcolor: '#0052a5',
                            color: 'white',
                            fontSize: 12
                          }}
                        >
                          {step.icon}
                        </Avatar>
                      )}
                    >
                      <Typography 
                        variant="caption" 
                        sx={{ 
                          fontSize: '0.6rem', 
                          fontWeight: 600,
                          color: '#0052a5'
                        }}
                      >
                        {step.label}
                      </Typography>
                    </StepLabel>
                  </Step>
                ))}
              </Stepper>

              {/* Error Alert - Compact */}
              {loginError && (
                <Alert 
                  severity="error" 
                  sx={{ 
                    mb: 1.5,
                    p: '4px 8px',
                    fontSize: '0.7rem',
                    '& .MuiAlert-message': { fontSize: '0.7rem', p: 0 },
                    '& .MuiAlert-icon': { fontSize: '1rem', p: 0, mr: 1 }
                  }}
                >
                  {loginError}
                </Alert>
              )}

              {/* Form - Compact spacing */}
              <Box>
                <form onSubmit={handleSubmit}>
                  <TextField
                    fullWidth
                    label="Email Address"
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
                          <EmailIcon sx={{ fontSize: 16, color: '#0052a5' }} />
                        </InputAdornment>
                      )
                    }}
                    placeholder="doctor@hospital.com"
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
                          <LockIcon sx={{ fontSize: 16, color: '#0052a5' }} />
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
                    placeholder="••••••••"
                  />

                  <Box sx={{ textAlign: 'right', mb: 1 }}>
                    <Link 
                      component={RouterLink} 
                      to="/forgot-password"
                      sx={{ 
                        fontSize: '0.65rem',
                        color: '#0096c7',
                        textDecoration: 'none',
                        fontWeight: 500,
                        '&:hover': { textDecoration: 'underline', color: '#0052a5' }
                      }}
                    >
                      Forgot password?
                    </Link>
                  </Box>

                  {/* Sign In Button - Compact */}
                  <Button
                    fullWidth
                    type="submit"
                    variant="contained"
                    onClick={handleSubmit}
                    disabled={loading}
                    size="small"
                    sx={{ 
                      py: 1,
                      mb: 1.5,
                      fontSize: '0.8rem',
                      bgcolor: '#0052a5',
                      '&:hover': { bgcolor: '#003d7a' },
                      borderRadius: 2
                    }}
                  >
                    {loading ? 'Signing in...' : 'Sign In to Portal'}
                  </Button>
                </form>
              </Box>

              {/* Divider with Chip - Compact */}
              <Divider sx={{ my: 1 }}>
                <Chip 
                  label="SECURE LOGIN" 
                  size="small" 
                  sx={{ 
                    fontSize: '0.55rem',
                    height: 18,
                    bgcolor: '#e3f2fd',
                    color: '#0052a5',
                    fontWeight: 600,
                    '& .MuiChip-label': { px: 0.8 }
                  }} 
                />
              </Divider>

              {/* Register Link - Compact */}
              <Box sx={{ textAlign: 'center', mt: 1 }}>
                <Typography variant="caption" sx={{ color: '#546e7a', fontSize: '0.6rem', display: 'block', mb: 0.5 }}>
                  New patient?
                </Typography>
                <Button
                  component={RouterLink}
                  to="/register"
                  variant="outlined"
                  size="small"
                  sx={{ 
                    minWidth: 130,
                    py: 0.5,
                    fontSize: '0.7rem',
                    borderColor: '#0052a5',
                    color: '#0052a5',
                    '&:hover': { borderColor: '#0096c7', bgcolor: '#f8faff' },
                    borderRadius: 2
                  }}
                >
                  Create New Account
                </Button>
              </Box>

              {/* Security Info - Compact */}
              <Box sx={{ mt: 1, textAlign: 'center' }}>
                <Typography variant="caption" sx={{ color: '#90a4ae', fontSize: '0.55rem' }}>
                  HIPAA Compliant • 256-bit Encryption
                </Typography>
              </Box>
            </Box>
          </Paper>

          {/* Footer - Compact */}
          <Box sx={{ textAlign: 'center', mt: 1 }}>
            <Typography variant="caption" sx={{ color: '#78909c', fontSize: '0.55rem' }}>
              © 2024 DentalCare Medical Group
            </Typography>
            <Box sx={{ mt: 0.3, display: 'flex', justifyContent: 'center', gap: 1 }}>
              <Link href="#" sx={{ color: '#0096c7', fontSize: '0.55rem', textDecoration: 'none' }}>
                Privacy
              </Link>
              <Link href="#" sx={{ color: '#0096c7', fontSize: '0.55rem', textDecoration: 'none' }}>
                Terms
              </Link>
              <Link href="#" sx={{ color: '#0096c7', fontSize: '0.55rem', textDecoration: 'none' }}>
                HIPAA
              </Link>
            </Box>
          </Box>
        </motion.div>
      </Container>
    </Box>
  );
};

export default Login;
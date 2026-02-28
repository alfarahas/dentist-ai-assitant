// frontend/src/pages/Home.jsx
import React from 'react';
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Box,
  Avatar,
  Chip,
  Fab,
  useTheme,
  useMediaQuery,
  Paper,
  Rating,
  Zoom
} from '@mui/material';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  CalendarToday,
  Chat,
  LocalHospital,
  ArrowForward,
  ChevronRight,
  Star,
  Phone,
  LocationOn,
  AccessTime,
  MedicalServices as MedicalIcon,
  HealthAndSafety as HealthIcon,
  Person as PersonIcon,
  Schedule as ScheduleIcon,
  Emergency as EmergencyIcon
} from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';

// Custom Tooth Icon Component
const ToothIcon = () => (
  <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C8 2 4 4 4 8c0 6 8 14 8 14s8-8 8-14c0-4-4-6-8-6z" />
  </svg>
);

const Home = () => {
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const { user } = useAuth();
  
  const features = [
    {
      title: 'Smart Booking',
      description: 'AI-powered scheduling',
      icon: <ScheduleIcon sx={{ fontSize: 28 }} />,
      path: '/appointments',
      color: '#0052a5',
      stats: '2min avg'
    },
    {
      title: '24/7 Assistant',
      description: 'Instant dental answers',
      icon: <Chat sx={{ fontSize: 28 }} />,
      path: '/chat',
      color: '#0096c7',
      stats: '24/7'
    },
    {
      title: 'Emergency Care',
      description: 'Priority support',
      icon: <EmergencyIcon sx={{ fontSize: 28 }} />,
      path: '/emergency',
      color: '#f44336',
      stats: '15min'
    }
  ];

  const stats = [
    { value: '1.2k+', label: 'Patients' },
    { value: '3.4k+', label: 'Appointments' },
    { value: '98%', label: 'Satisfied' }
  ];

  const testimonials = [
    {
      name: 'Sarah J.',
      rating: 5,
      comment: 'AI booking saved me time!',
      avatar: 'SJ',
      role: '2023'
    },
    {
      name: 'Michael C.',
      rating: 5,
      comment: '24/7 chat at 2 AM - amazing!',
      avatar: 'MC',
      role: '2022'
    },
    {
      name: 'Emily R.',
      rating: 5,
      comment: 'Emergency care was prompt',
      avatar: 'ER',
      role: '2024'
    }
  ];

  return (
    <Box sx={{ 
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      bgcolor: '#f8faff'
    }}>
      <Navbar />
      
      <Box component="main" sx={{ flex: 1 }}>
        {/* Mobile FAB */}
        {isMobile && (
          <Zoom in={true}>
            <Fab
              color="primary"
              size="small"
              sx={{ 
                position: 'fixed', 
                bottom: 16, 
                right: 16, 
                zIndex: 1000,
                bgcolor: '#0052a5',
                '&:hover': { bgcolor: '#003d7a' }
              }}
              onClick={() => navigate('/appointments')}
            >
              <CalendarToday />
            </Fab>
          </Zoom>
        )}

       {/* Hero Section - Centered */}
<Box
  sx={{
    background: 'linear-gradient(145deg, #0052a5 0%, #0096c7 100%)',
    color: 'white',
    py: { xs: 4, md: 6 },
    mb: { xs: 3, md: 4 },
    position: 'relative',
    overflow: 'hidden',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center'
  }}
>
  <Container maxWidth="md" sx={{ position: 'relative', zIndex: 2 }}>
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      style={{ textAlign: 'center' }}
    >
      <Chip
        icon={<MedicalIcon sx={{ fontSize: 14 }} />}
        label="AI-Powered Care"
        size="small"
        sx={{ 
          mb: 2, 
          bgcolor: 'rgba(255,255,255,0.2)', 
          color: 'white',
          height: 24,
          mx: 'auto',
          '& .MuiChip-icon': { color: 'white', fontSize: 14 }
        }}
      />
      
      <Typography 
        variant="h4" 
        sx={{ 
          fontWeight: 700,
          fontSize: { xs: '1.8rem', md: '2.2rem' },
          lineHeight: 1.2,
          mb: 1
        }}
      >
        Your Smile,
        <Box component="span" sx={{ color: '#ffd700', display: 'inline', ml: 1 }}>
          Our Priority
        </Box>
      </Typography>
      
      <Typography 
        variant="body1" 
        sx={{ mb: 3, opacity: 0.9, fontSize: '1rem' }}
      >
        Smart dental care, available 24/7
      </Typography>
      
      {/* Quick Stats - Centered */}
      <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}>
        <Grid container spacing={3} sx={{ maxWidth: 500 }}>
          <Grid item xs={4}>
            <Box sx={{ textAlign: 'center' }}>
              <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#ffd700', fontSize: '1.3rem' }}>
                1.2k+
              </Typography>
              <Typography variant="caption" sx={{ opacity: 0.9, fontSize: '0.7rem' }}>
                Patients
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={4}>
            <Box sx={{ textAlign: 'center' }}>
              <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#ffd700', fontSize: '1.3rem' }}>
                3.4k+
              </Typography>
              <Typography variant="caption" sx={{ opacity: 0.9, fontSize: '0.7rem' }}>
                Appointments
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={4}>
            <Box sx={{ textAlign: 'center' }}>
              <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#ffd700', fontSize: '1.3rem' }}>
                98%
              </Typography>
              <Typography variant="caption" sx={{ opacity: 0.9, fontSize: '0.7rem' }}>
                Satisfied
              </Typography>
            </Box>
          </Grid>
        </Grid>
      </Box>

      {/* Buttons - Centered */}
      <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2 }}>
        <Button
          variant="contained"
          size="small"
          onClick={() => navigate('/appointments')}
          sx={{ 
            px: 3, 
            py: 1,
            fontSize: '0.85rem',
            bgcolor: '#ffd700',
            color: '#0052a5',
            '&:hover': { bgcolor: '#ffed4a' }
          }}
        >
          Book Now
        </Button>
        <Button
          variant="outlined"
          size="small"
          onClick={() => navigate('/dental-info')}
          sx={{ 
            px: 3, 
            py: 1,
            fontSize: '0.85rem',
            borderColor: 'white',
            color: 'white',
            '&:hover': { borderColor: '#ffd700', color: '#ffd700' }
          }}
        >
          Learn More
        </Button>
      </Box>
    </motion.div>
  </Container>
</Box>

        {/* Features Section - Centered Cards */}
<Container maxWidth="lg" sx={{ mb: 4 }}>
  <Typography 
    variant="h5" 
    align="center" 
    sx={{ 
      fontWeight: 600,
      mb: 3,
      fontSize: '1.3rem',
      color: '#0052a5'
    }}
  >
    Our Services
  </Typography>

  <Box sx={{ display: 'flex', justifyContent: 'center' }}>
    <Grid container spacing={2} sx={{ maxWidth: '1000px' }}>
      {features.map((feature, index) => (
        <Grid item xs={12} sm={6} md={4} key={feature.title}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ y: -5 }}
          >
            <Card
              sx={{
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                borderRadius: 2,
                height: '100%',
                '&:hover': { boxShadow: '0 4px 20px rgba(0,82,165,0.15)' }
              }}
              onClick={() => navigate(feature.path)}
            >
              <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1 }}>
                  <Avatar
                    sx={{
                      width: 40,
                      height: 40,
                      bgcolor: feature.color,
                      color: 'white'
                    }}
                  >
                    {feature.icon}
                  </Avatar>
                  <Box>
                    <Typography variant="subtitle1" sx={{ fontWeight: 600, fontSize: '0.95rem' }}>
                      {feature.title}
                    </Typography>
                    <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.7rem' }}>
                      {feature.description}
                    </Typography>
                  </Box>
                </Box>
                <Chip 
                  label={feature.stats} 
                  size="small" 
                  sx={{ 
                    mt: 0.5,
                    height: 20,
                    fontSize: '0.65rem',
                    bgcolor: `${feature.color}10`,
                    color: feature.color,
                    fontWeight: 500
                  }} 
                />
              </CardContent>
            </Card>
          </motion.div>
        </Grid>
      ))}
    </Grid>
  </Box>
</Container>

{/* Testimonials Section - Centered Cards */}
<Container maxWidth="lg" sx={{ mb: 4 }}>
  <Typography 
    variant="h5" 
    align="center" 
    sx={{ 
      fontWeight: 600,
      mb: 3,
      fontSize: '1.3rem',
      color: '#0052a5'
    }}
  >
    Patient Stories
  </Typography>

  <Box sx={{ display: 'flex', justifyContent: 'center' }}>
    <Grid container spacing={2} sx={{ maxWidth: '1000px' }}>
      {testimonials.map((testimonial, index) => (
        <Grid item xs={12} md={4} key={index}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
          >
            <Card sx={{ borderRadius: 2, height: '100%' }}>
              <CardContent sx={{ p: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1 }}>
                  <Avatar sx={{ bgcolor: '#0052a5', width: 32, height: 32, fontSize: '0.8rem' }}>
                    {testimonial.avatar}
                  </Avatar>
                  <Box>
                    <Typography variant="subtitle2" sx={{ fontWeight: 600, fontSize: '0.85rem' }}>
                      {testimonial.name}
                    </Typography>
                    <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.6rem' }}>
                      Patient since {testimonial.role}
                    </Typography>
                  </Box>
                </Box>
                <Rating value={testimonial.rating} readOnly size="small" sx={{ mb: 0.5, fontSize: '0.8rem' }} />
                <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.7rem', display: 'block' }}>
                  "{testimonial.comment}"
                </Typography>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>
      ))}
    </Grid>
  </Box>
</Container>

        {/* Call to Action - Compact */}
        <Box 
          sx={{ 
            background: 'linear-gradient(145deg, #0052a5 0%, #0096c7 100%)',
            color: 'white',
            py: 4
          }}
        >
          <Container maxWidth="md">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <Typography 
                variant="h5" 
                align="center" 
                sx={{ fontWeight: 600, fontSize: '1.3rem', mb: 1 }}
              >
                Ready for a healthier smile?
              </Typography>
              <Typography 
                variant="body2" 
                align="center" 
                sx={{ mb: 2, opacity: 0.9, fontSize: '0.85rem' }}
              >
                Join thousands of happy patients
              </Typography>
              
              <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1, mb: 2 }}>
                <Button
                  variant="contained"
                  size="small"
                  onClick={() => navigate('/appointments')}
                  sx={{ 
                    px: 3, 
                    py: 0.8,
                    fontSize: '0.85rem',
                    bgcolor: '#ffd700',
                    color: '#0052a5',
                    '&:hover': { bgcolor: '#ffed4a' }
                  }}
                >
                  Book Now
                </Button>
              </Box>

              <Grid container spacing={1} sx={{ justifyContent: 'center' }}>
                <Grid item xs={4}>
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0.5 }}>
                    <Phone sx={{ fontSize: 12 }} />
                    <Typography variant="caption" sx={{ fontSize: '0.65rem' }}>1-800-SMILE</Typography>
                  </Box>
                </Grid>
                <Grid item xs={4}>
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0.5 }}>
                    <LocationOn sx={{ fontSize: 12 }} />
                    <Typography variant="caption" sx={{ fontSize: '0.65rem' }}>123 Dental Ave</Typography>
                  </Box>
                </Grid>
                <Grid item xs={4}>
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0.5 }}>
                    <AccessTime sx={{ fontSize: 12 }} />
                    <Typography variant="caption" sx={{ fontSize: '0.65rem' }}>24/7 Care</Typography>
                  </Box>
                </Grid>
              </Grid>
            </motion.div>
          </Container>
        </Box>
      </Box>
    </Box>
  );
};

export default Home;
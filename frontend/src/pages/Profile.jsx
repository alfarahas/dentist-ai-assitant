import React, { useState } from 'react';
import {
  Container,
  Paper,
  Typography,
  Grid,
  TextField,
  Button,
  Avatar,
  Box,
  Divider,
  Chip,
  IconButton,
  Alert,
  Card,
  CardContent,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Tab,
  Tabs
} from '@mui/material';
import {
  Person,
  Email,
  Phone,
  Cake,
  LocationOn,
  Edit,
  Save,
  Cancel,
  History,
  Settings,
  Security,
  Notifications,
  MedicalServices
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { toast } from 'react-toastify';

const Profile = () => {
  const { user, updateProfile } = useAuth();
  const [editing, setEditing] = useState(false);
  const [tabValue, setTabValue] = useState(0);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    dateOfBirth: user?.dateOfBirth ? new Date(user.dateOfBirth) : null,
    address: user?.address || '',
    medicalHistory: user?.medicalHistory || []
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSave = async () => {
    const result = await updateProfile(formData);
    if (result.success) {
      setEditing(false);
    }
  };

  const handleCancel = () => {
    setFormData({
      name: user?.name || '',
      phone: user?.phone || '',
      dateOfBirth: user?.dateOfBirth ? new Date(user.dateOfBirth) : null,
      address: user?.address || '',
      medicalHistory: user?.medicalHistory || []
    });
    setEditing(false);
  };

  const getInitials = (name) => {
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase();
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Profile Header */}
        <Paper 
          elevation={3} 
          sx={{ 
            p: 4, 
            mb: 4,
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white'
          }}
        >
          <Grid container spacing={3} alignItems="center">
            <Grid item>
              <Avatar
                sx={{
                  width: 100,
                  height: 100,
                  bgcolor: 'white',
                  color: 'primary.main',
                  fontSize: 40,
                  fontWeight: 'bold'
                }}
              >
                {getInitials(user?.name || 'User')}
              </Avatar>
            </Grid>
            <Grid item xs>
              <Typography variant="h4" gutterBottom>
                {user?.name}
              </Typography>
              <Typography variant="body1" sx={{ opacity: 0.9 }}>
                {user?.email}
              </Typography>
              <Box sx={{ mt: 2, display: 'flex', gap: 1 }}>
                <Chip 
                  label={user?.role || 'Patient'} 
                  size="small" 
                  sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white' }}
                />
                <Chip 
                  label="Member since 2024" 
                  size="small" 
                  sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white' }}
                />
              </Box>
            </Grid>
            <Grid item>
              {!editing ? (
                <Button
                  variant="contained"
                  color="secondary"
                  startIcon={<Edit />}
                  onClick={() => setEditing(true)}
                  sx={{ bgcolor: 'white', color: 'primary.main' }}
                >
                  Edit Profile
                </Button>
              ) : (
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <Button
                    variant="contained"
                    color="success"
                    startIcon={<Save />}
                    onClick={handleSave}
                  >
                    Save
                  </Button>
                  <Button
                    variant="outlined"
                    color="error"
                    startIcon={<Cancel />}
                    onClick={handleCancel}
                    sx={{ borderColor: 'white', color: 'white' }}
                  >
                    Cancel
                  </Button>
                </Box>
              )}
            </Grid>
          </Grid>
        </Paper>

        {/* Tabs */}
        <Tabs 
          value={tabValue} 
          onChange={(e, v) => setTabValue(v)}
          sx={{ mb: 3 }}
        >
          <Tab icon={<Person />} label="Personal Info" />
          <Tab icon={<MedicalServices />} label="Medical History" />
          <Tab icon={<History />} label="Appointments" />
          <Tab icon={<Settings />} label="Settings" />
        </Tabs>

        {/* Personal Info Tab */}
        {tabValue === 0 && (
          <Paper elevation={2} sx={{ p: 4 }}>
            <Typography variant="h6" gutterBottom>
              Personal Information
            </Typography>
            <Divider sx={{ mb: 3 }} />

            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Full Name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  disabled={!editing}
                  InputProps={{
                    startAdornment: <Person sx={{ mr: 1, color: 'action.active' }} />
                  }}
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Email"
                  value={user?.email}
                  disabled
                  InputProps={{
                    startAdornment: <Email sx={{ mr: 1, color: 'action.active' }} />
                  }}
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Phone Number"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  disabled={!editing}
                  InputProps={{
                    startAdornment: <Phone sx={{ mr: 1, color: 'action.active' }} />
                  }}
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <LocalizationProvider dateAdapter={AdapterDateFns}>
                  <DatePicker
                    label="Date of Birth"
                    value={formData.dateOfBirth}
                    onChange={(date) => setFormData({ ...formData, dateOfBirth: date })}
                    disabled={!editing}
                    slotProps={{
                      textField: {
                        fullWidth: true,
                        InputProps: {
                          startAdornment: <Cake sx={{ mr: 1, color: 'action.active' }} />
                        }
                      }
                    }}
                  />
                </LocalizationProvider>
              </Grid>

              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Address"
                  name="address"
                  multiline
                  rows={3}
                  value={formData.address}
                  onChange={handleChange}
                  disabled={!editing}
                  InputProps={{
                    startAdornment: <LocationOn sx={{ mr: 1, color: 'action.active', alignSelf: 'flex-start', mt: 1 }} />
                  }}
                />
              </Grid>
            </Grid>

            {!editing && (
              <Alert severity="info" sx={{ mt: 3 }}>
                Click the Edit Profile button to update your information
              </Alert>
            )}
          </Paper>
        )}

        {/* Medical History Tab */}
        {tabValue === 1 && (
          <Paper elevation={2} sx={{ p: 4 }}>
            <Typography variant="h6" gutterBottom>
              Medical History
            </Typography>
            <Divider sx={{ mb: 3 }} />

            {formData.medicalHistory?.length === 0 ? (
              <Alert severity="info">
                No medical history recorded. This helps us provide better care.
              </Alert>
            ) : (
              <List>
                {formData.medicalHistory?.map((item, index) => (
                  <ListItem key={index}>
                    <ListItemIcon>
                      <MedicalServices />
                    </ListItemIcon>
                    <ListItemText
                      primary={item.condition}
                      secondary={`Diagnosed: ${item.diagnosedDate} - Medications: ${item.medications}`}
                    />
                  </ListItem>
                ))}
              </List>
            )}
          </Paper>
        )}

        {/* Appointments Tab */}
        {tabValue === 2 && (
          <Paper elevation={2} sx={{ p: 4 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h6">Appointment History</Typography>
              <Button 
                variant="contained" 
                href="/my-appointments"
                color="primary"
              >
                View All Appointments
              </Button>
            </Box>
            <Divider />
            <Box sx={{ mt: 3, textAlign: 'center' }}>
              <Typography color="text.secondary">
                Go to My Appointments page to view your complete appointment history
              </Typography>
            </Box>
          </Paper>
        )}

        {/* Settings Tab */}
        {tabValue === 3 && (
          <Paper elevation={2} sx={{ p: 4 }}>
            <Typography variant="h6" gutterBottom>
              Account Settings
            </Typography>
            <Divider sx={{ mb: 3 }} />

            <List>
              <ListItem>
                <ListItemIcon>
                  <Notifications />
                </ListItemIcon>
                <ListItemText 
                  primary="Notification Preferences" 
                  secondary="Manage email and SMS notifications"
                />
                <Button size="small">Configure</Button>
              </ListItem>

              <ListItem>
                <ListItemIcon>
                  <Security />
                </ListItemIcon>
                <ListItemText 
                  primary="Security" 
                  secondary="Change password and security settings"
                />
                <Button size="small">Update</Button>
              </ListItem>

              <ListItem>
                <ListItemIcon>
                  <History />
                </ListItemIcon>
                <ListItemText 
                  primary="Privacy" 
                  secondary="Manage your data and privacy preferences"
                />
                <Button size="small">Manage</Button>
              </ListItem>
            </List>
          </Paper>
        )}
      </motion.div>
    </Container>
  );
};

export default Profile;
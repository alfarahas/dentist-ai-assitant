import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Button,
  Box,
  IconButton,
  Card,
  CardContent,
  Grid,
  Tabs,
  Tab,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Alert,
  useTheme,
  useMediaQuery
} from '@mui/material';
import {
  CalendarToday,
  AccessTime,
  Person,
  Cancel,
  Edit,
  Visibility,
  EventBusy,
  CheckCircle,
  Schedule,
  Refresh
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';
import { format, isPast, isToday, isFuture } from 'date-fns';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const MyAppointments = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const { user, token } = useAuth();

  const [appointments, setAppointments] = useState([]);
  const [filteredAppointments, setFilteredAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tabValue, setTabValue] = useState(0);
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [cancelDialogOpen, setCancelDialogOpen] = useState(false);
  const [cancelReason, setCancelReason] = useState('');

  useEffect(() => {
    fetchAppointments();
  }, []);

  useEffect(() => {
    filterAppointments();
  }, [appointments, tabValue]);

  const fetchAppointments = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/appointments/my-appointments`, {
        headers: { 'x-auth-token': token }
      });
      setAppointments(response.data);
    } catch (error) {
      console.error('Error fetching appointments:', error);
      toast.error('Failed to load appointments');
    } finally {
      setLoading(false);
    }
  };

  const filterAppointments = () => {
    const now = new Date();
    let filtered;

    switch (tabValue) {
      case 0: // Upcoming
        filtered = appointments.filter(apt => 
          new Date(apt.date) >= now && apt.status !== 'Cancelled' && apt.status !== 'Completed'
        );
        break;
      case 1: // Past
        filtered = appointments.filter(apt => 
          new Date(apt.date) < now || apt.status === 'Completed' || apt.status === 'No-Show'
        );
        break;
      case 2: // Cancelled
        filtered = appointments.filter(apt => apt.status === 'Cancelled');
        break;
      default:
        filtered = appointments;
    }

    setFilteredAppointments(filtered);
  };

  const handleCancelAppointment = async () => {
    try {
      await axios.put(
        `${API_URL}/appointments/${selectedAppointment._id}`,
        { status: 'Cancelled', cancellationReason: cancelReason },
        { headers: { 'x-auth-token': token } }
      );
      
      toast.success('Appointment cancelled successfully');
      fetchAppointments();
      handleCloseCancelDialog();
    } catch (error) {
      console.error('Error cancelling appointment:', error);
      toast.error('Failed to cancel appointment');
    }
  };

  const handleCloseCancelDialog = () => {
    setCancelDialogOpen(false);
    setSelectedAppointment(null);
    setCancelReason('');
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Scheduled': return 'info';
      case 'Confirmed': return 'success';
      case 'Completed': return 'primary';
      case 'Cancelled': return 'error';
      case 'No-Show': return 'warning';
      default: return 'default';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Scheduled': return <Schedule />;
      case 'Confirmed': return <CheckCircle />;
      case 'Completed': return <CheckCircle />;
      case 'Cancelled': return <EventBusy />;
      default: return null;
    }
  };

  const canCancel = (appointment) => {
    const appointmentDate = new Date(appointment.date);
    const hoursUntilAppointment = (appointmentDate - new Date()) / (1000 * 60 * 60);
    return hoursUntilAppointment > 24 && 
           appointment.status !== 'Cancelled' && 
           appointment.status !== 'Completed';
  };

  if (loading) {
    return (
      <Container sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
        <Typography>Loading appointments...</Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Header */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
          <Box>
            <Typography variant="h4" gutterBottom sx={{ fontWeight: 700 }}>
              My Appointments
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Manage and track all your dental appointments
            </Typography>
          </Box>
          <Button
            variant="outlined"
            startIcon={<Refresh />}
            onClick={fetchAppointments}
          >
            Refresh
          </Button>
        </Box>

        {/* Tabs */}
        <Tabs 
          value={tabValue} 
          onChange={(e, v) => setTabValue(v)}
          sx={{ mb: 3 }}
          variant={isMobile ? 'scrollable' : 'standard'}
          scrollButtons="auto"
        >
          <Tab label="Upcoming" />
          <Tab label="Past" />
          <Tab label="Cancelled" />
          <Tab label="All" />
        </Tabs>

        {/* Appointments List */}
        {filteredAppointments.length === 0 ? (
          <Paper sx={{ p: 6, textAlign: 'center' }}>
            <EventBusy sx={{ fontSize: 60, color: 'text.secondary', mb: 2 }} />
            <Typography variant="h6" gutterBottom>
              No appointments found
            </Typography>
            <Typography variant="body2" color="text.secondary" paragraph>
              {tabValue === 0 ? "You don't have any upcoming appointments" :
               tabValue === 1 ? "No past appointments found" :
               "No cancelled appointments found"}
            </Typography>
            <Button
              variant="contained"
              href="/appointments"
              startIcon={<CalendarToday />}
            >
              Book an Appointment
            </Button>
          </Paper>
        ) : (
          <Grid container spacing={3}>
            {filteredAppointments.map((appointment) => (
              <Grid item xs={12} key={appointment._id}>
                <Card elevation={2}>
                  <CardContent>
                    <Grid container spacing={2} alignItems="center">
                      <Grid item xs={12} md={3}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <CalendarToday color="action" />
                          <Box>
                            <Typography variant="body2" color="text.secondary">
                              Date
                            </Typography>
                            <Typography variant="subtitle2">
                              {format(new Date(appointment.date), 'MMMM dd, yyyy')}
                            </Typography>
                          </Box>
                        </Box>
                      </Grid>

                      <Grid item xs={12} md={2}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <AccessTime color="action" />
                          <Box>
                            <Typography variant="body2" color="text.secondary">
                              Time
                            </Typography>
                            <Typography variant="subtitle2">
                              {appointment.time}
                            </Typography>
                          </Box>
                        </Box>
                      </Grid>

                      <Grid item xs={12} md={2}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Person color="action" />
                          <Box>
                            <Typography variant="body2" color="text.secondary">
                              Dentist
                            </Typography>
                            <Typography variant="subtitle2">
                              {appointment.dentist}
                            </Typography>
                          </Box>
                        </Box>
                      </Grid>

                      <Grid item xs={12} md={2}>
                        <Chip
                          label={appointment.status}
                          color={getStatusColor(appointment.status)}
                          size="small"
                          icon={getStatusIcon(appointment.status)}
                        />
                      </Grid>

                      <Grid item xs={12} md={3}>
                        <Box sx={{ display: 'flex', gap: 1, justifyContent: 'flex-end' }}>
                          <Button
                            size="small"
                            startIcon={<Visibility />}
                            onClick={() => setSelectedAppointment(appointment)}
                          >
                            Details
                          </Button>
                          {canCancel(appointment) && (
                            <Button
                              size="small"
                              color="error"
                              startIcon={<Cancel />}
                              onClick={() => {
                                setSelectedAppointment(appointment);
                                setCancelDialogOpen(true);
                              }}
                            >
                              Cancel
                            </Button>
                          )}
                        </Box>
                      </Grid>
                    </Grid>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}

        {/* Cancel Appointment Dialog */}
        <Dialog 
          open={cancelDialogOpen} 
          onClose={handleCloseCancelDialog}
          maxWidth="sm"
          fullWidth
        >
          <DialogTitle>Cancel Appointment</DialogTitle>
          <DialogContent>
            <Alert severity="warning" sx={{ mb: 2 }}>
              Cancellations within 24 hours may incur a fee.
            </Alert>
            <TextField
              fullWidth
              multiline
              rows={3}
              label="Reason for cancellation (optional)"
              value={cancelReason}
              onChange={(e) => setCancelReason(e.target.value)}
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={handleCloseCancelDialog}>No, Keep It</Button>
            <Button 
              onClick={handleCancelAppointment} 
              color="error" 
              variant="contained"
            >
              Yes, Cancel Appointment
            </Button>
          </DialogActions>
        </Dialog>

        {/* Appointment Details Dialog */}
        <Dialog
          open={!!selectedAppointment && !cancelDialogOpen}
          onClose={() => setSelectedAppointment(null)}
          maxWidth="sm"
          fullWidth
        >
          {selectedAppointment && (
            <>
              <DialogTitle>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  Appointment Details
                  <Chip
                    label={selectedAppointment.status}
                    color={getStatusColor(selectedAppointment.status)}
                    size="small"
                    sx={{ ml: 1 }}
                  />
                </Box>
              </DialogTitle>
              <DialogContent dividers>
                <Grid container spacing={2}>
                  <Grid item xs={4}>
                    <Typography variant="body2" color="text.secondary">Service:</Typography>
                  </Grid>
                  <Grid item xs={8}>
                    <Typography variant="body2">{selectedAppointment.type}</Typography>
                  </Grid>

                  <Grid item xs={4}>
                    <Typography variant="body2" color="text.secondary">Date:</Typography>
                  </Grid>
                  <Grid item xs={8}>
                    <Typography variant="body2">
                      {format(new Date(selectedAppointment.date), 'EEEE, MMMM dd, yyyy')}
                    </Typography>
                  </Grid>

                  <Grid item xs={4}>
                    <Typography variant="body2" color="text.secondary">Time:</Typography>
                  </Grid>
                  <Grid item xs={8}>
                    <Typography variant="body2">{selectedAppointment.time}</Typography>
                  </Grid>

                  <Grid item xs={4}>
                    <Typography variant="body2" color="text.secondary">Duration:</Typography>
                  </Grid>
                  <Grid item xs={8}>
                    <Typography variant="body2">{selectedAppointment.duration || 60} minutes</Typography>
                  </Grid>

                  <Grid item xs={4}>
                    <Typography variant="body2" color="text.secondary">Dentist:</Typography>
                  </Grid>
                  <Grid item xs={8}>
                    <Typography variant="body2">{selectedAppointment.dentist}</Typography>
                  </Grid>

                  {selectedAppointment.notes && (
                    <>
                      <Grid item xs={4}>
                        <Typography variant="body2" color="text.secondary">Notes:</Typography>
                      </Grid>
                      <Grid item xs={8}>
                        <Typography variant="body2">{selectedAppointment.notes}</Typography>
                      </Grid>
                    </>
                  )}

                  {selectedAppointment.cancellationReason && (
                    <>
                      <Grid item xs={4}>
                        <Typography variant="body2" color="text.secondary">Cancel Reason:</Typography>
                      </Grid>
                      <Grid item xs={8}>
                        <Typography variant="body2" color="error">
                          {selectedAppointment.cancellationReason}
                        </Typography>
                      </Grid>
                    </>
                  )}
                </Grid>
              </DialogContent>
              <DialogActions>
                <Button onClick={() => setSelectedAppointment(null)}>Close</Button>
              </DialogActions>
            </>
          )}
        </Dialog>
      </motion.div>
    </Container>
  );
};

export default MyAppointments;
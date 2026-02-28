// frontend/src/components/Navbar.jsx
import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  ListItemIcon,
  Box,
  useMediaQuery,
  useTheme,
  Avatar,
  Badge,
  Menu,
  MenuItem,
  Divider,
  Tooltip,
  Container,
  Slide,
  useScrollTrigger,
  Fab,
  Zoom,
  Chip,
  alpha
} from '@mui/material';
import {
  Menu as MenuIcon,
  Home as HomeIcon,
  CalendarToday as CalendarIcon,
  Info as InfoIcon,
  Chat as ChatIcon,
  Close as CloseIcon,
  Person as PersonIcon,
  Settings as SettingsIcon,
  Logout as LogoutIcon,
  Login as LoginIcon,
  Notifications as NotificationsIcon,
  History as HistoryIcon,
  Dashboard as DashboardIcon,
  MedicalServices as MedicalServicesIcon,
  ArrowUpward as ArrowUpwardIcon
} from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

// Custom Medical Cross Icon
const MedicalCrossIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
    <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-3 10h-4v4h-2v-4H8v-2h4V7h2v4h4v2z"/>
  </svg>
);

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const [showScrollTop, setShowScrollTop] = useState(false);
  
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const navigate = useNavigate();
  const location = useLocation();
  
  const trigger = useScrollTrigger({
    target: window,
    disableHysteresis: true,
    threshold: 100
  });

  React.useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { text: 'Home', icon: <HomeIcon />, path: '/', description: 'Dashboard' },
    { text: 'Appointments', icon: <CalendarIcon />, path: '/appointments', description: 'Schedule visit' },
    { text: 'Dental Info', icon: <InfoIcon />, path: '/dental-info', description: 'Learn' },
    { text: 'Chat', icon: <ChatIcon />, path: '/chat', description: 'Ask questions' }
  ];

  const userMenuItems = [
    { text: 'Profile', icon: <PersonIcon />, path: '/profile' },
    { text: 'My Appointments', icon: <HistoryIcon />, path: '/my-appointments' },
    { text: 'Dashboard', icon: <DashboardIcon />, path: '/dashboard' },
    { text: 'Settings', icon: <SettingsIcon />, path: '/settings' }
  ];

  const handleProfileMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleProfileMenuClose = () => {
    setAnchorEl(null);
  };

  const handleNavigation = (path) => {
    navigate(path);
    setMobileOpen(false);
    handleProfileMenuClose();
  };

  const handleLogout = () => {
    logout();
    handleProfileMenuClose();
    navigate('/login');
  };

  const getInitials = (name) => {
    if (!name) return 'U';
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  const drawer = (
    <Box sx={{ width: 280, bgcolor: 'background.paper', height: '100%' }}>
      <Box sx={{ 
        p: 2, 
        bgcolor: '#0052a5', 
        color: 'white',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <MedicalCrossIcon />
          <Typography variant="h6" sx={{ fontSize: '1rem' }}>DentalCare</Typography>
        </Box>
        <IconButton onClick={() => setMobileOpen(false)} sx={{ color: 'white' }}>
          <CloseIcon />
        </IconButton>
      </Box>

      {isAuthenticated && user && (
        <Box sx={{ p: 2, bgcolor: '#f8faff', borderBottom: '1px solid #e3f2fd' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Avatar sx={{ bgcolor: '#0052a5', width: 40, height: 40 }}>
              {getInitials(user.name)}
            </Avatar>
            <Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 600, fontSize: '0.9rem' }}>
                {user.name}
              </Typography>
              <Typography variant="caption" sx={{ color: '#0096c7', fontSize: '0.7rem' }}>
                {user.email}
              </Typography>
            </Box>
          </Box>
        </Box>
      )}

      <List sx={{ pt: 1 }}>
        {menuItems.map((item) => (
          <ListItem key={item.text} disablePadding>
            <ListItemButton
              onClick={() => handleNavigation(item.path)}
              selected={location.pathname === item.path}
              sx={{
                py: 1,
                px: 2,
                '&.Mui-selected': {
                  bgcolor: '#e3f2fd',
                  borderLeft: '3px solid #0052a5',
                  '& .MuiListItemIcon-root': { color: '#0052a5' }
                }
              }}
            >
              <ListItemIcon sx={{ minWidth: 40, color: '#78909c' }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText 
                primary={item.text}
                secondary={item.description}
                primaryTypographyProps={{ fontSize: '0.9rem', fontWeight: 500 }}
                secondaryTypographyProps={{ fontSize: '0.7rem' }}
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>

      {!isAuthenticated && (
        <Box sx={{ p: 2, mt: 'auto' }}>
          <Button
            fullWidth
            variant="contained"
            onClick={() => handleNavigation('/login')}
            startIcon={<LoginIcon />}
            sx={{ 
              mb: 1,
              bgcolor: '#0052a5',
              '&:hover': { bgcolor: '#003d7a' }
            }}
          >
            Login
          </Button>
          <Button
            fullWidth
            variant="outlined"
            onClick={() => handleNavigation('/register')}
            sx={{ 
              borderColor: '#0052a5',
              color: '#0052a5',
              '&:hover': { borderColor: '#0096c7', bgcolor: '#f8faff' }
            }}
          >
            Register
          </Button>
        </Box>
      )}
    </Box>
  );

  return (
    <>
      <Slide appear={false} direction="down" in={!trigger}>
        <AppBar 
          position="sticky" 
          elevation={trigger ? 4 : 0}
          sx={{
            bgcolor: 'white',
            color: '#2c3e50',
            backdropFilter: 'blur(10px)',
            backgroundColor: 'rgba(255,255,255,0.95)',
            borderBottom: '1px solid #e3f2fd'
          }}
        >
          <Container maxWidth="xl">
            <Toolbar disableGutters sx={{ minHeight: { xs: 56, sm: 64 } }}>
              {/* Mobile Menu */}
              {isMobile && (
                <IconButton
                  onClick={() => setMobileOpen(true)}
                  sx={{ mr: 1, color: '#0052a5' }}
                >
                  <MenuIcon />
                </IconButton>
              )}

              {/* Logo */}
              <Box
                onClick={() => navigate('/')}
                sx={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: 1,
                  cursor: 'pointer',
                  flexGrow: { xs: 1, md: 0 }
                }}
              >
                <Box sx={{ color: '#0052a5' }}>
                  <MedicalCrossIcon />
                </Box>
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 600,
                    fontSize: { xs: '1rem', sm: '1.1rem' },
                    color: '#0052a5',
                    display: { xs: 'none', sm: 'block' }
                  }}
                >
                  DentalCare
                </Typography>
              </Box>

              {/* Desktop Menu */}
              {!isMobile && (
                <Box sx={{ display: 'flex', gap: 1, ml: 4 }}>
                  {menuItems.map((item) => (
                    <Button
                      key={item.text}
                      onClick={() => navigate(item.path)}
                      sx={{
                        color: location.pathname === item.path ? '#0052a5' : '#546e7a',
                        fontSize: '0.9rem',
                        fontWeight: 500,
                        '&:hover': { color: '#0096c7', bgcolor: '#f8faff' }
                      }}
                      startIcon={item.icon}
                    >
                      {item.text}
                    </Button>
                  ))}
                </Box>
              )}

              {/* Right Side */}
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, ml: 'auto' }}>
                {isAuthenticated ? (
                  <>
                    <Tooltip title="Notifications">
                      <IconButton sx={{ color: '#546e7a' }}>
                        <Badge badgeContent={3} color="error">
                          <NotificationsIcon />
                        </Badge>
                      </IconButton>
                    </Tooltip>

                    <Tooltip title="Account">
                      <IconButton
                        onClick={handleProfileMenuOpen}
                        size="small"
                      >
                        <Avatar sx={{ width: 32, height: 32, bgcolor: '#0052a5' }}>
                          {user && getInitials(user.name)}
                        </Avatar>
                      </IconButton>
                    </Tooltip>
                  </>
                ) : (
                  !isMobile && (
                    <Box sx={{ display: 'flex', gap: 1 }}>
                      <Button
                        variant="outlined"
                        onClick={() => navigate('/login')}
                        sx={{ 
                          borderColor: '#0052a5',
                          color: '#0052a5',
                          fontSize: '0.85rem',
                          '&:hover': { borderColor: '#0096c7', bgcolor: '#f8faff' }
                        }}
                      >
                        Login
                      </Button>
                      <Button
                        variant="contained"
                        onClick={() => navigate('/register')}
                        sx={{ 
                          bgcolor: '#0052a5',
                          fontSize: '0.85rem',
                          '&:hover': { bgcolor: '#003d7a' }
                        }}
                      >
                        Register
                      </Button>
                    </Box>
                  )
                )}
              </Box>
            </Toolbar>
          </Container>
        </AppBar>
      </Slide>

      {/* User Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleProfileMenuClose}
        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
        PaperProps={{ sx: { width: 200, mt: 1 } }}
      >
        {user && (
          <Box sx={{ px: 2, py: 1, bgcolor: '#f8faff' }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 600, fontSize: '0.9rem' }}>
              {user.name}
            </Typography>
            <Typography variant="caption" sx={{ color: '#0096c7', fontSize: '0.7rem' }}>
              {user.email}
            </Typography>
          </Box>
        )}
        <Divider />
        {userMenuItems.map((item) => (
          <MenuItem 
            key={item.text} 
            onClick={() => handleNavigation(item.path)}
            sx={{ py: 1, fontSize: '0.9rem' }}
          >
            <ListItemIcon sx={{ minWidth: 32, color: '#546e7a' }}>
              {item.icon}
            </ListItemIcon>
            {item.text}
          </MenuItem>
        ))}
        <Divider />
        <MenuItem 
          onClick={handleLogout}
          sx={{ py: 1, color: '#f44336', fontSize: '0.9rem' }}
        >
          <ListItemIcon sx={{ minWidth: 32, color: '#f44336' }}>
            <LogoutIcon />
          </ListItemIcon>
          Logout
        </MenuItem>
      </Menu>

      {/* Mobile Drawer */}
      <Drawer
        anchor="left"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        PaperProps={{ sx: { width: 280 } }}
      >
        {drawer}
      </Drawer>

      {/* Scroll to top */}
      <Zoom in={showScrollTop}>
        <Box sx={{ position: 'fixed', bottom: 24, right: 24, zIndex: 1000 }}>
          <Fab
            size="small"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            sx={{ bgcolor: '#0052a5', color: 'white', '&:hover': { bgcolor: '#003d7a' } }}
          >
            <ArrowUpwardIcon />
          </Fab>
        </Box>
      </Zoom>
    </>
  );
};

export default Navbar;
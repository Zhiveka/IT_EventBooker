import React from 'react';
import { AppBar, Toolbar, Button, Typography, Box, Container } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <AppBar position="static" sx={{ backgroundColor: '#1976d2', mb: 3 }}>
      <Container maxWidth="lg">
        <Toolbar disableGutters>
          {/* Logo / Brand Name */}
          <Typography 
            variant="h6" 
            sx={{ flexGrow: 1, fontWeight: 'bold', cursor: 'pointer' }} 
            onClick={() => navigate('/dashboard')}
          >
            EventBooker
          </Typography>

          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            {/* Main Navigation Buttons */}
            <Button color="inherit" onClick={() => navigate('/dashboard')}>
              Events
            </Button>
            
            <Button color="inherit" onClick={() => navigate('/my-bookings')}>
              My Bookings
            </Button>
            
            {/* Admin Button - Styled slightly different to stand out */}
            <Button 
              color="inherit" 
              sx={{ ml: 1, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: '4px' }} 
              onClick={() => navigate('/admin')}
            >
              Admin
            </Button>

            {/* Logout Button */}
            <Button 
              color="inherit" 
              sx={{ ml: 2, border: '1px solid white' }} 
              onClick={() => navigate('/login')}
            >
              Logout
            </Button>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Navbar;
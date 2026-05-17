import React, { useState, useEffect } from 'react';
import { Container, Typography, Card, CardContent, Grid, Box, Paper } from '@mui/material';
import axios from 'axios';

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/bookings')
      .then(res => setBookings(res.data))
      .catch(err => console.error("Error fetching bookings:", err));
  }, []);

  return (
    <Container maxWidth="md" sx={{ mt: 5, mb: 5 }}>
      <Typography variant="h4" sx={{ mb: 4, fontWeight: 'bold', color: '#1976d2' }}>
        My Bookings
      </Typography>

      {bookings.length === 0 ? (
        <Paper elevation={1} sx={{ p: 4, textAlign: 'center', backgroundColor: '#f5f5f5', borderRadius: 2 }}>
          <Typography variant="h6" color="textSecondary">
            You haven't booked any events yet! 
          </Typography>
          <Typography variant="body2" color="textSecondary" sx={{ mt: 1 }}>
            Go back to the Events Dashboard to find and book your next session.
          </Typography>
        </Paper>
      ) : (
        <Grid container spacing={3}>
          {bookings.map((booking) => (
            <Grid item xs={12} sm={6} key={booking.id}>
              <Card elevation={3} sx={{ borderRadius: 2, height: '100%', borderLeft: '5px solid #1976d2' }}>
                <CardContent sx={{ p: 3, '&:last-child': { pb: 3 } }}>
                  
                  {/* Title Section */}
                  <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 1, color: '#333' }}>
                    {booking.title}
                  </Typography>

                  {/* Location Section */}
                  <Typography variant="body1" color="textSecondary" sx={{ mb: 3, display: 'flex', alignItems: 'center' }}>
                    📍 {booking.location}
                  </Typography>

                  {/* Date Section: Fully fluid responsive layout to prevent text squishing */}
                  <Box sx={{ 
                    display: 'flex', 
                    flexDirection: { xs: 'column', sm: 'row' }, 
                    justifyContent: 'space-between', 
                    alignItems: { xs: 'flex-start', sm: 'center' }, 
                    gap: 1, 
                    pt: 2.5, 
                    borderTop: '1px solid #f0f0f0' 
                  }}>
                    <Typography variant="caption" sx={{ textTransform: 'uppercase', letterSpacing: 1, color: '#888', fontWeight: 'bold' }}>
                      Scheduled Date
                    </Typography>
                    <Typography variant="body1" sx={{ fontWeight: 'bold', color: '#555' }}>
                      {booking.date}
                    </Typography>
                  </Box>

                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
};

export default MyBookings;
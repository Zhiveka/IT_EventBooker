import React, { useState, useEffect } from 'react';
import { Container, Grid, Card, CardContent, Typography, Button, Box } from '@mui/material';
import axios from 'axios';

const Dashboard = () => {
  const [events, setEvents] = useState([]);

  // Function to load events from db.json
  const fetchEvents = () => {
    axios.get('http://localhost:5000/events')
      .then(res => setEvents(res.data))
      .catch(err => console.error("Error loading events:", err));
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const handleBook = (event) => {
    // Safety check: Prevent booking if no seats are left
    if (event.seats <= 0) {
      alert("Sorry, this event is fully booked!");
      return;
    }

    // 1. Create the data structure for the new booking
    const newBooking = {
      eventId: event.id,
      title: event.title,
      date: event.date,
      location: event.location
    };

    // 2. Step One: Save to 'bookings' list
    axios.post('http://localhost:5000/bookings', newBooking)
      .then(() => {
        // 3. Step Two: Calculate new seat count
        const updatedSeats = Number(event.seats) - 1;

        // 4. Step Three: Send a PUT request to update that specific event's seats
        return axios.put(`http://localhost:5000/events/${event.id}`, {
          ...event,
          seats: updatedSeats
        });
      })
      .then(() => {
        alert(`Successfully booked: ${event.title}! Seats have been updated.`);
        fetchEvents(); // 5. Step Four: Refresh dashboard to show the new number!
      })
      .catch(err => {
        console.error("Booking transaction failed:", err);
        alert("Something went wrong with the booking update.");
      });
    };

  return (
    <Container maxWidth="lg">
      <Typography variant="h4" sx={{ mb: 4, fontWeight: 'bold' }}>Available Events</Typography>
      <Grid container spacing={3}>
        {events.map((event) => (
          <Grid item xs={12} sm={6} md={4} key={event.id}>
            <Card elevation={3}>
              <CardContent>
                <Typography variant="h6" color="primary" gutterBottom>{event.title}</Typography>
                <Typography variant="body2" color="textSecondary">{event.date} | {event.location}</Typography>
                
                <Typography variant="body1" sx={{ mt: 2, mb: 2, fontStyle: 'italic', color: '#555' }}>
                  {event.description}
                </Typography>

                <Typography sx={{ mt: 1, fontWeight: 'bold', color: event.seats > 0 ? 'text.primary' : 'error.main' }}>
                  Seats remaining: {event.seats}
                </Typography>
                <Box sx={{ mt: 2 }}>
                  <Button 
                    variant="contained" 
                    fullWidth 
                    onClick={() => handleBook(event)}
                    disabled={event.seats <= 0} // Disables button if full!
                  >
                    {event.seats > 0 ? "Book Now" : "Fully Booked"}
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default Dashboard;
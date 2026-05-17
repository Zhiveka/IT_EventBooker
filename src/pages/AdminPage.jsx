import React, { useState, useEffect } from 'react';
import { Container, TextField, Button, Typography, Paper, Box, List, ListItem, ListItemText, IconButton, Divider } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import axios from 'axios';

const AdminPage = () => {
  const [eventData, setEventData] = useState({ title: '', location: '', date: '', description: '', seats: 50 });
  const [events, setEvents] = useState([]);

  // Load events so we can see what to delete
  const fetchEvents = () => {
    axios.get('http://localhost:5000/events').then(res => setEvents(res.data));
  };

  useEffect(() => { fetchEvents(); }, []);

  const handleChange = (e) => {
    setEventData({ ...eventData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post('http://localhost:5000/events', eventData).then(() => {
      alert("Event Created!");
      setEventData({ title: '', location: '', date: '', description: '', seats: 50 });
      fetchEvents(); // Refresh the list
    });
  };

  const deleteEvent = (id) => {
    if(window.confirm("Are you sure you want to delete this event?")) {
      axios.delete(`http://localhost:5000/events/${id}`).then(() => fetchEvents());
    }
  };

  return (
    <Container maxWidth="md" sx={{ mt: 5, mb: 5 }}>
      <Box sx={{ display: 'grid', gridTemplateColumns: { md: '1fr 1fr' }, gap: 4 }}>
        {/* LEFT SIDE: THE FORM */}
        <Paper elevation={3} sx={{ p: 4 }}>
          <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold' }}>Add New Event</Typography>
          <Box component="form" onSubmit={handleSubmit}>
            <TextField fullWidth label="Event Title" name="title" value={eventData.title} onChange={handleChange} margin="normal" required size="small" />
            <TextField fullWidth label="Location" name="location" value={eventData.location} onChange={handleChange} margin="normal" required size="small" />
            <TextField fullWidth name="date" type="date" value={eventData.date} onChange={handleChange} margin="normal" required size="small" />
            <TextField fullWidth label="Seats" name="seats" type="number" value={eventData.seats} onChange={handleChange} margin="normal" required size="small" />
            <Button type="submit" variant="contained" fullWidth sx={{ mt: 2 }}>Create</Button>
          </Box>
        </Paper>

        {/* RIGHT SIDE: THE LIST */}
        <Paper elevation={3} sx={{ p: 4 }}>
          <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold' }}>Existing Events</Typography>
          <List>
            {events.map((event) => (
              <React.Fragment key={event.id}>
                <ListItem secondaryAction={
                  <IconButton edge="end" onClick={() => deleteEvent(event.id)} color="error"><DeleteIcon /></IconButton>
                }>
                  <ListItemText primary={event.title} secondary={`${event.date} | ${event.location}`} />
                </ListItem>
                <Divider />
              </React.Fragment>
            ))}
          </List>
        </Paper>
      </Box>
    </Container>
  );
};

export default AdminPage;
const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3001;

// Middleware
app.use(cors()); 
app.use(express.json());

// Path to booking-details.json
const bookingFilePath = path.join(__dirname, '../src/assets/booking-details.json');

// Helper functions
function readBookings() {
  try {
    const data = fs.readFileSync(bookingFilePath, 'utf8');
    return data.trim() ? JSON.parse(data) : [];
  } catch (error) {
    console.log('No existing bookings found, starting with empty array');
    return [];
  }
}

function writeBookings(bookings) {
  try {
    fs.writeFileSync(bookingFilePath, JSON.stringify(bookings, null, 2));
    return true;
  } catch (error) {
    console.error('Error writing bookings:', error);
    return false;
  }
}

// API Routes
app.get('/api/bookings', (req, res) => {
  try {
    const bookings = readBookings();
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ error: 'Failed to read bookings' });
  }
});

app.post('/api/bookings', (req, res) => {
  try {
    const bookings = readBookings();
    const newBooking = {
      ...req.body,
      bookingDate: new Date().toISOString(),
      id: `BK${Date.now()}${Math.random().toString(36).substr(2, 5).toUpperCase()}`
    };
    
    bookings.push(newBooking); 
    
    if (writeBookings(bookings)) {
      res.json({ success: true, booking: newBooking });
    } else {
      res.status(500).json({ error: 'Failed to save booking' }); 
    }
  } catch (error) {
    res.status(500).json({ error: 'Failed to add booking' });
  }
});

app.delete('/api/bookings/:id', (req, res) => {
  try {
    const bookings = readBookings();
    const filteredBookings = bookings.filter(booking => booking.id !== req.params.id);
    
    if (writeBookings(filteredBookings)) {
      res.json({ success: true });
    } else {
      res.status(500).json({ error: 'Failed to delete booking' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete booking' });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Booking API server running on http://localhost:${PORT}`);
}); 
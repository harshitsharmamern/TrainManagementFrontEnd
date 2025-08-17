const fs = require('fs');
const path = require('path');

// Path to the booking-details.json file
const bookingFilePath = path.join(__dirname, '../src/assets/booking-details.json');

// Function to read existing bookings
function readBookings() {
  try {
    const data = fs.readFileSync(bookingFilePath, 'utf8');
    return data.trim() ? JSON.parse(data) : [];
  } catch (error) {
    console.log('No existing bookings found, starting with empty array');
    return [];
  }
}

// Function to write bookings to file
function writeBookings(bookings) {
  try {
    fs.writeFileSync(bookingFilePath, JSON.stringify(bookings, null, 2));
    console.log('Bookings saved successfully!');
  } catch (error) {
    console.error('Error writing bookings:', error);
  }
}

// Function to add a new booking
function addBooking(bookingData) {
  const bookings = readBookings();
  
  // Add timestamp and unique ID if not present
  const bookingWithMetadata = {
    ...bookingData,
    bookingDate: bookingData.bookingDate || new Date().toISOString(),
    id: bookingData.id || `BK${Date.now()}${Math.random().toString(36).substr(2, 5).toUpperCase()}`
  };
  
  bookings.push(bookingWithMetadata);
  writeBookings(bookings);
  
  return bookingWithMetadata;
}

// Export functions for use
module.exports = {
  readBookings,
  writeBookings,
  addBooking
};

// If run directly, show usage
if (require.main === module) {
  console.log('Booking JSON Update Utility');
  console.log('Usage: node update-booking-json.js');
  console.log('This script can be used to manually update booking-details.json');
} 
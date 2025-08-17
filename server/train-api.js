const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors()); 
app.use(express.json());

// Path to train-data.json
const trainDataPath = path.join(__dirname, '../src/assets/train-data.json');

// Helper function to read train data
function readTrainData() {
  try {
    const data = fs.readFileSync(trainDataPath, 'utf8');
    const trainData = JSON.parse(data);
    return trainData.trains || [];
  } catch (error) {
    console.error('Error reading train data:', error);
    return [];
  }
}

// Helper function to write train data
function writeTrainData(trains) {
  try {
    const trainData = { trains };
    fs.writeFileSync(trainDataPath, JSON.stringify(trainData, null, 2));
    return true;
  } catch (error) {
    console.error('Error writing train data:', error);
    return false;
  }
}

// Helper function to update seat availability
function updateSeatAvailability(trainId, travelClass, numberOfSeats) {
  try {
    const trains = readTrainData();
    const trainIndex = trains.findIndex(train => train.id === trainId);
    
    if (trainIndex === -1) {
      return { success: false, error: 'Train not found' };
    }
    
    const train = trains[trainIndex];
    const currentSeats = train.classes[travelClass]?.seatsAvailable || 0;
    
    if (currentSeats < numberOfSeats) {
      return { success: false, error: 'Insufficient seats available' };
    }
    
    // Update seat count
    train.classes[travelClass].seatsAvailable = currentSeats - numberOfSeats;
    
    // Write updated data back to file
    if (writeTrainData(trains)) {
      return { 
        success: true, 
        updatedSeats: train.classes[travelClass].seatsAvailable,
        message: `Successfully updated ${travelClass} seats for train ${trainId}`
      };
    } else {
      return { success: false, error: 'Failed to write updated data' };
    }
  } catch (error) {
    console.error('Error updating seat availability:', error);
    return { success: false, error: 'Internal server error' };
  }
}

// API Routes
app.get('/trains', (req, res) => {
  try {
    const trains = readTrainData();
    res.json(trains);
  } catch (error) {
    res.status(500).json({ error: 'Failed to read train data' });
  }
});

// New endpoint to update seat availability
app.post('/trains/:trainId/update-seats', (req, res) => {
  try {
    const { trainId } = req.params;
    const { travelClass, numberOfSeats } = req.body;
    
    if (!travelClass || !numberOfSeats || numberOfSeats <= 0) {
      return res.status(400).json({ 
        success: false, 
        error: 'Invalid request: travelClass and numberOfSeats are required' 
      });
    }
    
    const result = updateSeatAvailability(trainId, travelClass, numberOfSeats);
    
    if (result.success) {
      res.json(result);
    } else {
      res.status(400).json(result);
    }
  } catch (error) {
    console.error('Error in update-seats endpoint:', error);
    res.status(500).json({ success: false, error: 'Internal server error' });
  }
});

// New endpoint to get specific train details
app.get('/trains/:trainId', (req, res) => {
  try {
    const { trainId } = req.params;
    const trains = readTrainData();
    const train = trains.find(t => t.id === trainId);
    
    if (!train) {
      return res.status(404).json({ error: 'Train not found' });
    }
    
    res.json(train);
  } catch (error) {
    res.status(500).json({ error: 'Failed to read train data' });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Train API server running on http://localhost:${PORT}`);
}); 
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const authRoutes = require('./routes/auth');
const destRoutes = require('./routes/destinations');
const listingRoutes = require('./routes/listings');
const itineraryRoutes = require('./routes/itinerary');
const chatRoutes = require('./routes/chat'); // This path is crucial

const app = express();


app.use(cors());
app.use(express.json());

// Log to check if the route is loaded
console.log('Chat routes loaded:', chatRoutes ? 'Yes' : 'No');

// routes
app.use('/api/auth', authRoutes);
app.use('/api/destinations', destRoutes);
app.use('/api/listings', listingRoutes);
app.use('/api/itinerary', itineraryRoutes);
app.use('/api/chat', chatRoutes); // This line maps the URL to the imported file

app.get('/api/ping', (req, res) => res.json({ ok: true, time: new Date() }));

const PORT = process.env.PORT || 5000;
mongoose
  .connect(process.env.MONGO_URI ?? 'mongodb://127.0.0.1:27017/sih_test')
  .then(() => {
    console.log('MongoDB connected');
    app.listen(PORT, () => console.log('Server running on', PORT));
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err);
  });

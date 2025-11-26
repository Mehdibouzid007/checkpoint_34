// Simple Express + MongoDB (Mongoose) backend prepared for MongoDB Atlas and Azure Web App.

require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection (Atlas-friendly)
const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/mern_app';

mongoose
  .connect(mongoUri, {
    // options kept minimal; Mongoose 8+ uses sane defaults
  })
  .then(() => {
    console.log('MongoDB connected');
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err.message);
  });

// Simple example schema/model
const ItemSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    createdAt: { type: Date, default: Date.now }
  },
  { collection: 'items' }
);

const Item = mongoose.model('Item', ItemSchema);

// API routes
app.get('/api/items', async (req, res) => {
  try {
    const items = await Item.find().sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

app.post('/api/items', async (req, res) => {
  try {
    const { title } = req.body;
    if (!title) {
      return res.status(400).json({ message: 'Title is required' });
    }
    const item = await Item.create({ title });
    res.status(201).json(item);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Serve static React build (will be populated later)
const publicDir = path.join(__dirname, 'public');
app.use(express.static(publicDir));

// Fallback to index.html for SPA routes
app.get('*', (req, res) => {
  res.sendFile(path.join(publicDir, 'index.html'), (err) => {
    if (err) {
      res.status(404).send('Not Found');
    }
  });
});

// Port for Azure Web App / local dev
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});



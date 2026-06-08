// server.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const taskRoutes = require('./routes/taskRoutes');
require('dotenv').config(); // Loads our secret variables

const authRoutes = require('./routes/authRoutes'); // Brings in your new auth routes

const app = express();

// Middleware
app.use(cors());
app.use(express.json()); // Allows us to read JSON data

// Mount Routes
app.use('/api/v1/auth', authRoutes); // Connects the auth routes to the /api/v1/auth URL
app.use('/api/v1/tasks', taskRoutes); // Connects the task routes to the /api/v1/tasks URL

// Basic Health Check Route (Just to test if the server is alive)
app.get('/api/health', (req, res) => {
    res.status(200).json({ status: 'success', message: 'API is running smooth!' });
});

// Database Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('✅ Connected to MongoDB successfully'))
    .catch((err) => console.error('❌ MongoDB connection error:', err));

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server is running on port ${PORT}`);
});
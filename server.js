// server.js – Simplified for serving static files only (AI moved to client-side with Puter.js)
require('dotenv').config(); // Load environment variables from .env file
const express = require('express');
const path = require('path');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
// Serve static files from the 'public' folder (if you have one; otherwise adjust)
app.use(express.static(path.join(__dirname, 'public')));
// Add this line after your existing static middleware
app.use('/assets', express.static(path.join(__dirname, 'assets')));

// Health check endpoint for monitoring
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    api: 'client-side'
  });
});

// Start server with better logging
app.listen(port, () => {
  console.log(`🌟 Your Best Friend Bot is ALIVE! 🌟`);
  console.log(`📍 Server running on http://localhost:${port}`);
  console.log(`🧠 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🔗 AI: Powered by Puter.js (client-side, no key)`);
});
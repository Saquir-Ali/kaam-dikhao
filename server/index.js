const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');
const cookieParser = require('cookie-parser');
const { isAuthenticated } = require('./middlewares/auth.middleware');
const axios = require('axios'); // add axios here

// Import the cleanup job
require('./jobs/cleanupJob');

dotenv.config();
const app = express();

// Connect DB
connectDB();

// Middlewares
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(cors({
  origin: ["https://nextlyaerin-frontend.onrender.com" , "http://localhost:5173"],
  credentials: true
}));
app.use(express.json());

// Sample route
app.get('/', isAuthenticated, (req, res) => {
  res.status(200).json({
    message: 'Welcome to KAAMDIKHAO API 🚀',
    status: 'Running',
    version: '1.0.0',
    time: new Date().toISOString()
  });
});

// Routes
app.use('/api/auth', require('./routes/auth.routes'));
app.use('/api/consent' , require('./routes/user.consent.route'))
app.use('/api/admin', require('./routes/admin.routes'));
app.use('/api/templates', require('./routes/template.routes'));
app.use('/api/profile', require('./routes/profile.routes'));
app.use('/api/payment', require('./routes/payment.routes'));
app.use('/api/webhook', require('./routes/webhook.routes'));
app.use('/api/user', require('./routes/user.routes'))
app.use('/api/feedback', require('./routes/feedback.routes'))
app.use('/api/stats', require('./routes/stats.routes'));
app.use('/api', require('./routes/upload.routes'));
app.use('/api', require('./routes/contact.routes'));
// Keep the app awake by pinging itself every 5 minutes
const urlToPing = process.env.RENDER_SERVICE_URL || 'https://nextlyaerin-backend.onrender.com'; // Put your actual render url here
const pingInterval = 5 * 60 * 1000; // 5 minutes in milliseconds

function pingSelf() {
  axios.get(urlToPing)
    .then(() => {
      console.log(`Pinged ${urlToPing} successfully at ${new Date().toISOString()}`);
    })
    .catch((error) => {
      console.error(`Error pinging ${urlToPing}:`, error.message);
    });
}

setInterval(pingSelf, pingInterval);

// Port
const PORT = process.env.PORT || 5000;
app.listen(PORT, '0.0.0.0', () => console.log(`Server running on port ${PORT}`));

const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');
const cookieParser = require('cookie-parser');
const { isAuthenticated } = require('./middlewares/auth.middleware');

// Import the cleanup job
require('./jobs/cleanupJob'); // This will automatically start the cron job when the server starts

dotenv.config();
const app = express();

// Connect DB
connectDB();

// Middlewares
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(cors({
  // origin: ['http://localhost:5173', '*'],
  origin: 'https://3901-106-77-141-15.ngrok-free.app',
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
app.use('/api/admin', require('./routes/admin.routes'));
app.use('/api/templates', require('./routes/template.routes'));
app.use('/api/profile', require('./routes/profile.routes'));
app.use('/api/payment', require('./routes/payment.routes'));
app.use('/api/webhook', require('./routes/webhook.routes'));
app.use('/api/user', require('./routes/user.routes'))
app.use('/api/feedback', require('./routes/feedback.routes'))
app.use('/api/stats', require('./routes/stats.routes'));
app.use('/api', require('./routes/upload.routes'));

// Port
const PORT = process.env.PORT || 5000;
app.listen(PORT, '0.0.0.0', () => console.log(`Server running on port ${PORT}`));

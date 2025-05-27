const express = require('express');
const router = express.Router();
const { isAuthenticated } = require('../middlewares/auth.middleware');
const { submitFeedback } = require('../controllers/feedback.controllers');

// 📝 Submit Feedback
router.post('/', isAuthenticated, submitFeedback);

module.exports = router;

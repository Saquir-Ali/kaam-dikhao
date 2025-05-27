const express = require('express');
const router = express.Router();
const { getSiteStats } = require('../controllers/stats.controllers');

// 🌐 Public route to get stats
router.get('/', getSiteStats);

module.exports = router;

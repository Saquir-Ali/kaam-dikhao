const express = require('express');
const { submitConsent, getUserConsent } = require('../controllers/user.consent.controllers');
const { isAuthenticated } = require('../middlewares/auth.middleware');

const router = express.Router();

router.post('/submit', isAuthenticated , submitConsent);

module.exports = router;

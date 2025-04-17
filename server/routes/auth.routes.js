const express = require('express');
const { signup, login, logout } = require('../controllers/auth.controllers');
const { isAuthenticated } = require('../middlewares/auth.middleware');
const router = express.Router();

router.post('/signup', signup);
router.post('/login', login);
router.get('/logout', logout);

// Protected route example
router.get('/profile', isAuthenticated, (req, res) => {
  res.json({ user: req.user });
});

module.exports = router;

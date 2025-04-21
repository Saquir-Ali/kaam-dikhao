const express = require('express');
const { signup, login, logout, checkLogin } = require('../controllers/auth.controllers');
const { isAuthenticated } = require('../middlewares/auth.middleware');
const router = express.Router();

router.post('/signup', signup);
router.post('/login', login);
router.get('/me',isAuthenticated,checkLogin);
router.get('/logout', isAuthenticated , logout);

// Protected route example
router.get('/profile', isAuthenticated, (req, res) => {
  res.json({ user: req.user });
});

module.exports = router;

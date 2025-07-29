const express = require('express');
const { signup, login, logout, checkLogin, forgotPassword, resetPassword, verifyEmailCode } = require('../controllers/auth.controllers');
const { isAuthenticated } = require('../middlewares/auth.middleware');
const router = express.Router();

router.post('/signup', signup);
router.post('/verify-code', verifyEmailCode);
router.post('/login', login);
router.get('/me',isAuthenticated,checkLogin);
router.get('/logout', isAuthenticated , logout);

// const rateLimit = require('express-rate-limit');
// const forgotPasswordLimiter = rateLimit({
//   windowMs: 15 * 60 * 1000, // 15 minutes
//   max: 5, // limit each IP to 5 requests per windowMs
//   message: 'Too many password reset attempts. Please try again later.'
// });

router.post('/forgot-password', forgotPassword);
router.post('/reset-password/:token', resetPassword);

// Protected route example
router.get('/profile', isAuthenticated, (req, res) => {
  res.json({ user: req.user });
});

module.exports = router;

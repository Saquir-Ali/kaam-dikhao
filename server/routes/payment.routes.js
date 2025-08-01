const express = require('express');
// const Razorpay = require('razorpay');
const router = express.Router();
const { createOrder, verifyPayment } = require('../controllers/payment.controllers');
const { isAuthenticated } = require('../middlewares/auth.middleware');

// const razorpay = new Razorpay({
//   key_id: process.env.RAZORPAY_KEY_ID,
//   key_secret: process.env.RAZORPAY_KEY_SECRET
// });

// 📦 Create Razorpay Order
router.post('/create-order', isAuthenticated, createOrder);

router.post("/verify-payment", isAuthenticated ,verifyPayment);
  

module.exports = router;

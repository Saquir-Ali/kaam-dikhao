const express = require('express');
const Razorpay = require('razorpay');
const router = express.Router();
const crypto = require('crypto');
const requireAuth = require('../middlewares/auth');
const Template = require('../models/Template');
const UserTemplateAccess = require('../models/UserTemplateAccess');

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET
});

// 📦 Create Razorpay Order
router.post('/create-order', requireAuth, async (req, res) => {
  try {
    const { templateId } = req.body;
    const template = await Template.findById(templateId);
    if (!template) return res.status(404).json({ error: 'Template not found' });

    const order = await razorpay.orders.create({
      amount: template.price * 100, // price in paise
      currency: 'INR',
      receipt: `receipt_${templateId}_${Date.now()}`,
      notes: {
        userId: req.user.userId,
        templateId
      }
    });

    res.json({ orderId: order.id, razorpayKeyId: process.env.RAZORPAY_KEY_ID });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Payment order creation failed' });
  }
});

router.post("/verify-payment", requireAuth, async (req, res) => {
    try {
      const { razorpay_order_id, razorpay_payment_id, razorpay_signature, templateId } = req.body;
  
      const generated_signature = crypto
        .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
        .update(razorpay_order_id + "|" + razorpay_payment_id)
        .digest("hex");
  
      if (generated_signature !== razorpay_signature) {
        return res.status(400).json({ success: false, message: "Invalid signature!" });
      }
  
      // ✅ Store access now
      await UserTemplateAccess.create({
        userId: req.user.userId,
        templateId,
        paymentId: razorpay_payment_id
      });
  
      res.status(200).json({ success: true, message: "Payment verified & access granted!" });
    } catch (err) {
      console.error(err);
      res.status(500).json({ success: false, message: "Server error verifying payment" });
    }
  });
  

module.exports = router;

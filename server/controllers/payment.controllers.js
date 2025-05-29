// controllers/paymentController.js
const Razorpay = require('razorpay');
const crypto = require('crypto');
const Purchase = require('../models/Purchase');
const Template = require('../models/Template');
const User = require('../models/Users');

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET
});

exports.createOrder = async (req, res) => {
  const { templateId } = req.body;
  const template = await Template.findOne({ templateId: templateId });

  const options = {
    amount: template.price + 1 * 100,
    currency: 'INR',
    receipt: `rcpt_${Math.random()}`
  };

  const order = await razorpay.orders.create(options);
  res.json(order);
};

exports.verifyPayment = async (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature, templateId, planDuration } = req.body;
  const userId = req.user._id;

  // Validate planDuration
  const validDurations = [1, 3, 6];
  if (!validDurations.includes(Number(planDuration))) {
    return res.status(400).json({ success: false, message: 'Invalid plan duration' });
  }

  const generatedSignature = crypto.createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
    .update(`${razorpay_order_id}|${razorpay_payment_id}`)
    .digest('hex');

  if (generatedSignature !== razorpay_signature) {
    return res.status(400).json({ success: false, message: 'Invalid signature' });
  }
  const now = new Date();
  const subscriptionEnd = new Date(now.setMonth(now.getMonth() + Number(planDuration)));
  const purchase = new Purchase({
    user: userId,
    template: templateId,
    planDuration: Number(planDuration),
    subscriptionEnd,
    razorpayOrderId: razorpay_order_id,
    razorpayPaymentId: razorpay_payment_id,
    razorpaySignature: razorpay_signature
  });

  await purchase.save();

  // Push purchased template to user document
  await User.findByIdAndUpdate(userId, {
    $addToSet: { purchasedTemplates: templateId }
  });

  res.json({ success: true, message: 'Payment verified' });
};

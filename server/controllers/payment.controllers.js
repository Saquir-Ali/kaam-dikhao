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
  const template = await Template.findById(templateId);

  const options = {
    amount: template.price * 100,
    currency: 'INR',
    receipt: `rcpt_${Math.random()}`
  };

  const order = await razorpay.orders.create(options);
  res.json(order);
};

exports.verifyPayment = async (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature, templateId } = req.body;
  const userId = req.user._id;
//   console.log(userId);

  const generatedSignature = crypto.createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
    .update(`${razorpay_order_id}|${razorpay_payment_id}`)
    .digest('hex');

  if (generatedSignature !== razorpay_signature) {
    return res.status(400).json({ success: false, message: 'Invalid signature' });
  }

  const purchase = new Purchase({
    user: userId,
    template: templateId,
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
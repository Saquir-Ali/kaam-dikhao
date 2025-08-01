// controllers/paymentController.js
const Razorpay = require('razorpay');
const crypto = require('crypto');
const Purchase = require('../models/Purchase');
const Template = require('../models/Template');
const User = require('../models/Users');

// const isLive = process.env.RAZORPAY_MODE === 'live';
const isLive = true;

const razorpay = new Razorpay({
  key_id: isLive ? process.env.RAZORPAY_KEY_ID_LIVE : process.env.RAZORPAY_KEY_ID,
  key_secret: isLive ? process.env.RAZORPAY_KEY_SECRET_LIVE : process.env.RAZORPAY_KEY_SECRET
});

console.log("RAZORPAY_MODE:", process.env.RAZORPAY_MODE);
console.log("Using key_id:", isLive ? process.env.RAZORPAY_KEY_ID_LIVE : process.env.RAZORPAY_KEY_ID);

exports.createOrder = async (req, res) => {
  try {
    const { templateId, planDuration, amount } = req.body;
    console.log("amount", amount, "templateId", templateId, "planDuration", planDuration)

    // Validate input
    if (!templateId || !planDuration || !amount) {
      return res.status(400).json({ success: false, message: 'Missing required fields' });
    }

    const validDurations = [1, 3, 6];
    const duration = Number(planDuration);

    if (!validDurations.includes(duration)) {
      return res.status(400).json({ success: false, message: 'Invalid plan duration' });
    }

    // Fetch template from DB
    const template = await Template.findOne({ templateId });
    if (!template) {
      return res.status(404).json({ success: false, message: 'Template not found' });
    }

    const basePrice = template.price;
    let totalPrice = basePrice * duration;

    // Apply discount
    let discount = 0;
    if (duration === 3) discount = 0.05; // 5%
    else if (duration === 6) discount = 0.10; // 10%

    const discountedPrice = +(totalPrice * (1 - discount)).toFixed(2); // Round to 2 decimals

    // Compare with client-sent amount
    if (Math.abs(amount - discountedPrice) > 1) {
      // Allow small float tolerance (₹1 max)
      return res.status(400).json({
        success: false,
        message: `Invalid amount. Expected ₹${discountedPrice}, got ₹${amount}`
      });
    }
    // Create Razorpay order
    const options = {
      amount: Math.round(discountedPrice * 100), // convert to paise
      currency: 'INR',
      receipt: `rcpt_${Date.now()}`
    };

    const order = await razorpay.orders.create(options);
    res.json(order);
  } catch (error) {
    console.error('Error in createOrder:', error);
    res.status(500).json({ success: false, message: 'Failed to create order' });
  }
};


exports.verifyPayment = async (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature, templateId, planDuration, free } = req.body;
  const userId = req.user._id;

  // Validate planDuration
  const validDurations = [1, 3, 6];
  if (!validDurations.includes(Number(planDuration))) {
    return res.status(400).json({ success: false, message: 'Invalid plan duration' });
  }

  const now = new Date();
  const subscriptionEnd = new Date(now.setMonth(now.getMonth() + Number(planDuration)));

  if (free) {
    // ✅ Skip signature check and Razorpay fields
    const purchase = new Purchase({
      user: userId,
      template: templateId,
      planDuration: Number(planDuration),
      subscriptionEnd,
      razorpayOrderId: null,
      razorpayPaymentId: null,
      razorpaySignature: null
    });

    await purchase.save();

    await User.findByIdAndUpdate(userId, {
      $addToSet: { purchasedTemplates: templateId }
    });

    return res.json({ success: true, message: 'Free template activated.' });
  }

  // 🔁 Continue with payment verification for paid templates
  const generatedSignature = crypto.createHmac('sha256', process.env.RAZORPAY_KEY_SECRET_LIVE)
    .update(`${razorpay_order_id}|${razorpay_payment_id}`)
    .digest('hex');

  if (generatedSignature !== razorpay_signature) {
    return res.status(400).json({ success: false, message: 'Invalid signature' });
  }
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

  await User.findByIdAndUpdate(userId, {
    $addToSet: { purchasedTemplates: templateId }
  });

  res.json({ success: true, message: 'Payment verified' });
};

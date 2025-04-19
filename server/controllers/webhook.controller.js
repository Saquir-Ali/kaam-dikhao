const crypto = require('crypto');
const Purchase = require('../models/Purchase');
const User = require('../models/Users');

exports.razorpayWebhook = async (req, res) => {
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET;

  const receivedSignature = req.headers['x-razorpay-signature'];
  const generatedSignature = crypto
    .createHmac('sha256', secret)
    .update(JSON.stringify(req.body))
    .digest('hex');

  if (receivedSignature !== generatedSignature) {
    return res.status(400).json({ message: 'Invalid signature' });
  }

  const event = req.body.event;

  if (event === 'payment.captured') {
    const payment = req.body.payload.payment.entity;

    // Optional: You can fetch order_id from payment.notes or metadata
    const { order_id, id: paymentId } = payment;

    // If you saved the Razorpay orderId with the user/template reference,
    // you can fetch them here. For now, just logging:
    console.log('Payment captured via webhook:', payment);

    // You can lookup the purchase in DB using razorpayOrderId
    const purchase = await Purchase.findOne({ razorpayOrderId: order_id });
    if (purchase && !purchase.razorpayPaymentId) {
      purchase.razorpayPaymentId = paymentId;
      purchase.isValid = true;
      await purchase.save();

      await User.findByIdAndUpdate(purchase.user, {
        $addToSet: { purchasedTemplates: purchase.template }
      });

      console.log('Purchase verified via webhook');
    }
  }

  res.json({ status: 'ok' });
};

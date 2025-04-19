const mongoose = require('mongoose');

const purchaseSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    template: { type: mongoose.Schema.Types.ObjectId, ref: 'Template' },
    razorpayOrderId: String,
    razorpayPaymentId: String,
    razorpaySignature: String,
    purchasedAt: { type: Date, default: Date.now },
    isValid: { type: Boolean, default: true }
  });
  
  module.exports = mongoose.model('Purchase', purchaseSchema);
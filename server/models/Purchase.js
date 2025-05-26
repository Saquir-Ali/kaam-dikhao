const mongoose = require('mongoose');

const purchaseSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    template: { type: String , required:true},
    planDuration: { type: Number, enum: [1, 3, 6], required: true }, // duration in months
    razorpayOrderId: String,
    razorpayPaymentId: String,
    razorpaySignature: String,
    purchasedAt: { type: Date, default: Date.now },
    subscriptionEnd: { type: Date },
    isValid: { type: Boolean, default: true },
  });
  
  module.exports = mongoose.model('Purchase', purchaseSchema);
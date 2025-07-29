const mongoose = require('mongoose');

const userConsentSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  version: { type: String, required: true },
  accepted: { type: Boolean, required: true },
  acceptedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('UserConsent', userConsentSchema);

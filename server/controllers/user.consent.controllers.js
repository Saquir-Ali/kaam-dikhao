const UserConsent = require('../models/UserConsent');
const Users = require('../models/Users');

exports.submitConsent = async (req, res) => {
  try {
    const userId = req.user._id;
    const { version, accepted } = req.body;

    if (!userId || !version || typeof accepted !== 'boolean') {
      return res.status(400).json({ error: 'userId, version, and accepted are required.' });
    }

    // Check if consent already exists
    const existingConsent = await UserConsent.findOne({ userId });

    if (existingConsent) {
      return res.status(200).json({
        message: 'Consent already recorded.',
        consent: existingConsent
      });
    }

    // Create new consent
    const newConsent = await UserConsent.create({
      userId,
      version,
      accepted,
      acceptedAt: new Date()
    });

    await Users.findByIdAndUpdate(userId, { consent: newConsent._id });
    return res.status(201).json({
      message: 'Consent submitted successfully.',
      consent: newConsent
    });
  } catch (err) {
    return res.status(500).json({ error: 'Failed to process consent.' });
  }
};


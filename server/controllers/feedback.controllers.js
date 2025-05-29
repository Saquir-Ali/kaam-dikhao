// controllers/feedbackController.js
const Feedback = require("../models/Feedback");
const { recalculateSiteStats } = require("../utils/updateSiteStats");

exports.submitFeedback = async (req, res) => {
  try {
    const { rating, isSatisfied, comment } = req.body;
    const userId = req.user._id;

    const existing = await Feedback.findOne({ user: userId });
    if (existing) {
      return res.status(400).json({ message: "You already submitted feedback." });
    }

    await Feedback.create({ user: userId, rating, isSatisfied, comment });

    await recalculateSiteStats();

    return res.status(201).json({ message: "Thanks for your feedback!" });
  } catch (err) {
    return res.status(500).json({ message: "Failed to submit feedback", error: err.message });
  }
};

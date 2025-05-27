const SiteStats = require("../models/SiteStats");

exports.getSiteStats = async (req, res) => {
  try {
    const stats = await SiteStats.findOne();
    if (!stats) {
      return res.status(404).json({ message: "Stats not found" });
    }

    return res.status(200).json(stats);
  } catch (err) {
    return res.status(500).json({ message: "Failed to fetch stats", error: err.message });
  }
};

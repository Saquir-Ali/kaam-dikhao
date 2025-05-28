const mongoose = require('mongoose');

const siteStatsSchema = new mongoose.Schema({
  totalUsers: { type: Number, default: 0 },
  averageRating: { type: Number, default: 0 },
  satisfactionRate: { type: Number, default: 0 }, // % of users satisfied
  feedbackCount: { type: Number, default: 0 },
  portfolioCreated :{ type : Number  , default :0},
}, { timestamps: true });

const SiteStats = mongoose.model('SiteStats', siteStatsSchema);

module.exports = SiteStats;

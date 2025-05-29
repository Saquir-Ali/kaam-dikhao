// utils/updateSiteStats.js
const SiteStats= require('../models/SiteStats.js')
const Feedback= require('../models/Feedback.js')

const recalculateSiteStats = async () => {
  const feedbacks = await Feedback.find();

  const testimonialCount = feedbacks.length;
  const totalRating = feedbacks.reduce((sum, f) => sum + f.rating, 0);
  const satisfiedCount = feedbacks.filter(f => f.isSatisfied).length;

  const averageRating = testimonialCount > 0 ? (totalRating / testimonialCount).toFixed(1) : 0;
  const satisfactionRate = testimonialCount > 0 ? Math.round((satisfiedCount / testimonialCount) * 100) : 0;

  let stats = await SiteStats.findOne();
  if (!stats) stats = new SiteStats();

  stats.averageRating = averageRating;
  stats.satisfactionRate = satisfactionRate;
  stats.feedbackCount = testimonialCount;

  await stats.save();
};

module.exports ={recalculateSiteStats}
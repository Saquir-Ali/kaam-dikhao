// /jobs/cleanupJob.js
const cron = require('node-cron');
const TemplateSubmission = require('../models/TemplateSubmission');
const User = require('../models/Users');
const Purchase = require('../models/Purchase');
const log = require('../utils/logger');  // Import logger

cron.schedule('0 0 * * *', async () => {
  try {
    log('Running daily cleanup task');

    const expiredSubmissions = await TemplateSubmission.find({
      subscriptionEnd: { $lt: new Date() }
    }).populate('templateId');

    for (const submission of expiredSubmissions) {
      const user = await User.findById(submission.userId);

      if (user) {
        user.purchasedTemplates = user.purchasedTemplates.filter(
          (tid) => tid !== submission.templateId
        );
        user.templateSubmissions = user.templateSubmissions.filter(
          (subId) => subId.toString() !== submission._id.toString()
        );

        await user.save();
        await Purchase.updateMany(
          { user: submission.userId, template: submission.templateId },
          { isValid: false }
        );
      }

      await TemplateSubmission.findByIdAndDelete(submission._id);
    }

    log('Daily cleanup completed');
  } catch (error) {
    log(`Error during cleanup task: ${error.message}`);
  }
});

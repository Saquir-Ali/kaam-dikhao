const cron = require('node-cron');
const TemplateSubmission = require('../models/TemplateSubmission');
const ExpiredTemplateSubmission = require('../models/ExpiredTemplateSubmission');
const User = require('../models/Users');
const Purchase = require('../models/Purchase');
const log = require('../utils/logger');

cron.schedule('0 0 * * *', async () => {
  try {
    log('Running daily cleanup task');

    const now = new Date();
    const expiredSubmissions = await TemplateSubmission.find({
      subscriptionEnd: { $lt: now }
    });

    for (const submission of expiredSubmissions) {
      // Move to expired model
      await ExpiredTemplateSubmission.create({
        originalSubmissionId: submission._id,
        userId: submission.userId,
        templateId: submission.templateId,
        fieldValues: submission.fieldValues,
        customURI: submission.customURI,
        submissionDate: submission.submissionDate,
        subscriptionEnd: submission.subscriptionEnd,
        expiredAt: now // <-- triggers TTL countdown
      });

      // Remove references from User
      const user = await User.findById(submission.userId);
      if (user) {
        user.purchasedTemplates = user.purchasedTemplates.filter(
          (tid) => tid !== submission.templateId
        );
        user.templateSubmissions = user.templateSubmissions.filter(
          (subId) => subId.toString() !== submission._id.toString()
        );
        await user.save();
      }
      // Invalidate purchases
      await Purchase.updateMany(
        { user: submission.userId, template: submission.templateId },
        { isValid: false }
      );
      // Delete from active submissions
      await submission.deleteOne();
    }

    log('Daily cleanup completed');
  } catch (error) {
    log(`Error during cleanup task: ${error.message}`);
  }
});

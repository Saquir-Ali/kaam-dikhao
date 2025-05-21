const mongoose = require('mongoose');

const expiredTemplateSubmissionSchema = new mongoose.Schema({
  originalSubmissionId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'TemplateSubmission',
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  templateId: {
    type: String,
  },
  fieldValues: mongoose.Schema.Types.Mixed,
  customURI: {
    type: String,
  },
  submissionDate: {
    type: Date,
  },
  subscriptionEnd: {
    type: Date,
  },
  expiredAt: {
    type: Date,
    default: Date.now,
    index: { expires: '14d' }, // TTL: delete after 14 days
  }
}, { timestamps: true });

module.exports = mongoose.model('ExpiredTemplateSubmission', expiredTemplateSubmissionSchema);


const mongoose = require('mongoose');

const templateSubmissionSchema = new mongoose.Schema({
  userId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User',
    required: true
  },
  templateId: { 
    type: String, 
  },
  fieldValues: mongoose.Schema.Types.Mixed, // flexible!
  customURI: { 
    type: String, 
    unique: true 
  },
  submissionDate: {
    type: Date, 
    default: Date.now 
  },
  subscriptionEnd: {
    type: Date 
  }
}, { timestamps: true });

module.exports = mongoose.model('TemplateSubmission', templateSubmissionSchema);

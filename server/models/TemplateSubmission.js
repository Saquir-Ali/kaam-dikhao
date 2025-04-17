const mongoose = require('mongoose');

const templateSubmissionSchema = new mongoose.Schema({
  userId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User',
    required: true
  },
  templateId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Template' 
  },
  fieldValues: mongoose.Schema.Types.Mixed // flexible!
}, { timestamps: true });

module.exports = mongoose.model('TemplateSubmission', templateSubmissionSchema);

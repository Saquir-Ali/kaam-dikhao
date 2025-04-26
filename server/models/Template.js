const mongoose = require('mongoose');

const fieldSchema = new mongoose.Schema({
  name: { type: String, required: true },
  type: { type: String, enum: ['text', 'textarea', 'image', 'imageList', 'url'], required: true },
  label: { type: String, required: true },
  required: { type: Boolean, default: false },
  max: Number // for lists/images
}, { _id: false });

const templateSchema = new mongoose.Schema({
  templateId: {
    type: String,
    required: true,
    unique: true,
  },
  name: String,
  description: String,
  category: String,
  price: Number,
  previewUrl: String,
  fields: [fieldSchema]
}, { timestamps: true });

module.exports = mongoose.model('Template', templateSchema);

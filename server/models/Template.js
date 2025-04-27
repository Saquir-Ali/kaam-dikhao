const mongoose = require('mongoose');

const imageSchema = new mongoose.Schema({
  secure_url: String, // URL of the uploaded image
  public_id: String,  // Cloudinary public ID for the image
  width: Number,      // Image width
  height: Number,     // Image height
}, { _id: false });

const fieldSchema = new mongoose.Schema({
  name: { type: String, required: true },
  type: { type: String, enum: ['text', 'textarea', 'image', 'imageList', 'url'], required: true },
  label: { type: String, required: true },
  required: { type: Boolean, default: false },
  max: Number, // For lists or image limits
  // For `image` type fields, store Cloudinary data
  image: imageSchema, // Single image field for `image` type
  images: [imageSchema], // Array of images for `imageList` type
}, { _id: false });

const previewImageSchema = new mongoose.Schema({
  secure_url: String,
  public_id: String,
  width: Number,
  height: Number,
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
  previewUrl: previewImageSchema,
  fields: [fieldSchema]
}, { timestamps: true });

module.exports = mongoose.model('Template', templateSchema);

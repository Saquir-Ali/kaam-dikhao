const mongoose = require('mongoose');

// Image Schema for file uploads
const imageSchema = new mongoose.Schema({
  secure_url: String, // URL of the uploaded image
  public_id: String,  // Cloudinary public ID for the image
  width: Number,      // Image width
  height: Number,     // Image height
}, { _id: false });

// Project Schema to store projects
const projectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  github: {
    type: String, // GitHub URL
    required: false
  },
  liveUri: {
    type: String, // Live URL
    required: false
  },
  image: imageSchema, // Image for the project
}, { _id: false });

// Social Links Schema
const socialSchema = new mongoose.Schema({
  github: {
    type: String,
    required: false,
    default: ''
  },
  linkedin: {
    type: String,
    required: false,
    default: ''
  },
  email: {
    type: String,
    required: false,
    default: ''
  },
  // Add other social fields here as needed
}, { _id: false });

// Field Schema for dynamic form fields
const fieldSchema = new mongoose.Schema({
  name: { type: String, required: true },
  type: { type: String, enum: ['text', 'textarea', 'image', 'imageList', 'url', 'projects', 'social'], required: true },
  label: { type: String, required: true },
  required: { type: Boolean, default: false },
  max: Number, // For lists or image limits
  // For `image` type fields, store Cloudinary data
  image: imageSchema, // Single image field for `image` type
  projects: [projectSchema], // Array of projects for `projects` type
  social: socialSchema, // Social links for `social` type
  images: [imageSchema], // Array of images for `imageList` type
}, { _id: false });

// Preview Image Schema for templates
const previewImageSchema = new mongoose.Schema({
  secure_url: String,
  public_id: String,
  width: Number,
  height: Number,
}, { _id: false });

// Template Schema for the entire template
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
  fields: [fieldSchema] // Array of fields for the template
}, { timestamps: true });

module.exports = mongoose.model('Template', templateSchema);

const mongoose = require('mongoose');


// Education Schema
const educationSchema = new mongoose.Schema({
  institution: { type: String, required: true },
  degree: { type: String, required: true },
  period: { type: String, required: true },
  highlights: { type: [String], default: [] },
}, { _id: false });

const myJourneySchema = new mongoose.Schema({
  title :{type : String, required :true },
  description :{type : String, required :false },
  year :{type : String, required :true }
},{ _id: false })


const statSchema = new mongoose.Schema({
  label: { type: String, required: true },  // e.g., "Projects Completed"
  icon: { type: String, required: false },   // e.g., emoji or icon class
  value: { type: String, required: true },  // e.g., "28+"
}, { _id: false });

// Interests Schema
const interestSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  icon: { type: String }, // Emoji or icon string
}, { _id: false });

const expertise = new mongoose.Schema({
  name: { type: String, required: true },
  description: {
    type: String,
    required: false,
  }
},{_id:false});
// Image Schema
const imageSchema = new mongoose.Schema({
  secure_url: String,
  public_id: String,
  width: Number,
  height: Number,
}, { _id: false });

//About schema 
const aboutSchema = new mongoose.Schema({
  line: { type: String, required: true }
}, { _id: false });

// Experience Schema
const experienceSchema = new mongoose.Schema({
  role: { type: String, required: true },
  company: { type: String, required: true },
  time: { type: String, required: true },
  achievements: { type: [String], required: true },
}, { _id: false });

// Project Schema
const projectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  github: String,
  liveURI: String,
  tags: [String],
  image: imageSchema,
}, { _id: false });

// Skill Schema
const skillSchema = new mongoose.Schema({
  name: { type: String, required: true },
  level: {
    type: Number,
    required: true,
    min: 0,
    max: 100,
  },
  description: {
    type: String,
    required: false,
  }
}, { _id: false });

// Social Schema
const socialSchema = new mongoose.Schema({
  platform: { type: String, required: true },
  url: { type: String, required: true },
}, { _id: false });

// Preview Image Schema
const previewImageSchema = new mongoose.Schema({
  secure_url: String,
  public_id: String,
  width: Number,
  height: Number,
}, { _id: false });


const fileSchema = new mongoose.Schema({
  secure_url: String,
  public_id: String, // if using a cloud provider like Cloudinary
  filename: String,
  size: Number,
  mimetype: String,
}, { _id: false });

// 🔑 Unified Field Schema
const fieldSchema = new mongoose.Schema({
  name: { type: String, required: true },
  type: {
    type: String,
    enum: [
      'text',
      'textarea',
      'image',
      'imageList',
      'url',
      'projects',
      'social',
      'skills',
      'experience',
      'file',
      'education',   // ✅ New
      'interests',
      'expertise',
      'about',
      'stats',
      'myJourney'
    ],
    required: true,
  },
  label: { type: String, required: true },
  required: { type: Boolean, default: false },
  max: Number,

  // 🔧 Dynamic content
  value: mongoose.Schema.Types.Mixed,

  config: {
    type: mongoose.Schema.Types.Mixed, // Optional, type-specific config
    default: {},
  }
}, { _id: false });

// 📦 Template Schema
const templateSchema = new mongoose.Schema({
  templateId: { type: String, required: true, unique: true },
  name: String,
  description: String,
  category: String,
  price: Number,
  previewUrl: previewImageSchema,
  fields: [fieldSchema],
}, { timestamps: true });

module.exports = mongoose.model('Template', templateSchema);

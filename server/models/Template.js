const mongoose = require('mongoose');

// Image Schema for file uploads
const imageSchema = new mongoose.Schema({
  secure_url: String, // URL of the uploaded image
  public_id: String,  // Cloudinary public ID for the image
  width: Number,      // Image width
  height: Number,     // Image height
}, { _id: false });

const experianceSchema = new mongoose.Schema({
  role :{
    type : String ,
    require : true , 
  },
  company :{
    type : String ,
    require : true ,
  },
  time:{
    type : String ,
    require : true ,
  },
  achievements :{
    type : Array,
    require : true
  }
}, {_id : false});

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
  liveURI: {
    type: String, // Live URL
    required: false
  },
  tags :{
    type : Array,
    require:false
  },
  image: imageSchema, // Image for the project
}, { _id: false });

//Skill Schema to store Schema 
const skillSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  level: {
    type: Number,
    required: true,
    min: 0,
    max: 100,
  },
}, { _id: false }); // prevent Mongoose from adding an `_id` to each skill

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
  type: { type: String, enum: ['text', 'textarea', 'image', 'imageList', 'url', 'projects', 'social','skills', 'experiance'], required: true },
  label: { type: String, required: true },
  required: { type: Boolean, default: false },
  max: Number, 

  image: imageSchema, 
  projects: [projectSchema],
  social: socialSchema, 
  images: [imageSchema], 

  skills: {
    type: [skillSchema], 
    default: [],
  },
  show_skills_level : {
    type : Boolean,
    default : true
  } , 

  experiance :{
    type : [experianceSchema],
    default :[]
  },
  show_experiance_achievements : {
    type : Boolean,
    default : true
  }, 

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

const mongoose = require('mongoose')
const profileSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  fullName: String,
  title: String,
  bio: String,
  skills: [String],
  socials: {
    github: String,
    linkedin: String,
    twitter: String,
    website: String,
  },
  avatar: String,
  experience: String,
  education: String,
});

module.exports=mongoose.model('Profile',profileSchema)
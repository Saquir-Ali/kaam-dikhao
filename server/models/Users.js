const crypto = require('crypto');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  username: {
    type: String,
    required: true,
  },
  role :{
    type: String,
    required:true,
    default:'user'
  },
  isVerified: {
  type: Boolean,
  default: false,
  },
  consent: {
  type: mongoose.Schema.Types.ObjectId,
  ref: 'UserConsent',
  },
  verificationCode: {
  type: String,
  },
  verificationCodeExpires: {
  type: Date,
  },
  purchasedTemplates: [
    {
      type: String,
    }
  ],
  templateSubmissions: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'TemplateSubmission',
    }
  ],
  profile: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Profile',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },

  resetPasswordToken: String,
  resetPasswordExpires: Date,
});

userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};


userSchema.methods.generateResetPasswordToken = function () {
  const resetToken = crypto.randomBytes(32).toString('hex');
  
  this.resetPasswordToken = crypto
  .createHash('sha256')
    .update(resetToken)
    .digest('hex');
    
  this.resetPasswordExpires = Date.now() + 60 * 60 * 1000; // 1 hour

  return resetToken;
};
module.exports = mongoose.model('User', userSchema);
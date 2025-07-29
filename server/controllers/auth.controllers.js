const SiteStats = require('../models/SiteStats');
const User = require('../models/Users');
const generateToken = require('../utils/generateToken');
const sendEmail = require('../utils/sendEmail');
const crypto = require('crypto');
const validatePassword = require('../utils/validatePassword');
const { console } = require('inspector');

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Explicitly select password (since select: false)
    const user = await User.findOne({ email }).select('+password');

    if (!user) {
      return res.status(400).json({
        success: false,
        message: 'User does not exist'
      });
    }
    if(!(user?.isVerified)){
      return res.status(400).json({
        success: false,
        message: 'User is not verified '
      });
    }

    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: 'Incorrect password'
      });
    }

    // Generate JWT token from method on model
    const token = generateToken(user._id);
    // Cookie options
    const options = {
      httpOnly: true,
      secure: true,
      sameSite: 'None',
      maxAge: 90 * 24 * 60 * 60 * 1000 // 90 days
    };
    // Remove password from response
    const userResponse = user.toObject();
    delete userResponse.password;
    res.status(200)
      .cookie('token', token, options)
      .json({
        success: true,
        message: 'Login successful',
        user: userResponse,
        token
      });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
exports.signup = async (req, res) => {
  const { username, email, password } = req.body;

  const passwordError = validatePassword(password);
  if (passwordError) return res.status(400).json({ message: passwordError });
  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: 'User already exists' });

    const verificationCode = Math.floor(100000 + Math.random() * 900000).toString(); 

    const verificationCodeExpires = Date.now() + 10 * 60 * 1000;

    const tempUser = new User({
      username,
      email,
      password,
      verificationCode,
      verificationCodeExpires,
      isVerified: false
    });

    await tempUser.save();

    const message = `Your verification code is: ${verificationCode}`;

    await sendEmail({
      to: email,
      subject: 'Email Verification Code',
      text: message
    });

    res.status(200).json({
      success: true,
      message: 'Verification code sent to email'
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.verifyEmailCode = async (req, res) => {
  const { email, code } = req.body;
  try {
    const user = await User.findOne({ email });

    if (!user) return res.status(404).json({ message: 'User not found' });
    if (user.isVerified) return res.status(400).json({ message: 'User already verified' });

    if (
      user.verificationCode !== code ||
      user.verificationCodeExpires < Date.now()
    ) {
      return res.status(400).json({ message: 'Invalid or expired verification code' });
    }

    user.isVerified = true;
    user.verificationCode = undefined;
    user.verificationCodeExpires = undefined;

    await user.save();

    const token = generateToken(user._id);

    const options = {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'Strict',
      maxAge: 90 * 24 * 60 * 60 * 1000
    };

    const userResponse = user.toObject();
    delete userResponse.password;

    res.status(200)
      .cookie('token', token, options)
      .json({
        success: true,
        message: 'Email verified and Login successful  ',
        user: userResponse,
        token
      });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


exports.logout = (req, res) => {
  res.cookie('token', '', {
    httpOnly: true,
    expires: new Date(0),
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'Strict'
  }).json({
    success: true,
    message: 'Logged out successfully'
  });
};

exports.checkLogin = (req, res) => {
  res.json({ user: req.user });
}
exports.forgotPassword = async (req, res) => {
  const { email } = req.body;

  const user = await User.findOne({ email });
  if (!user) return res.status(404).json({ message: 'User not found' });

  const resetToken = await user.generateResetPasswordToken();
  await user.save();
  const resetUrl = `https://nextlyaerin-frontend.onrender.com/reset-password/${resetToken}`;
  const message = `Reset your password by clicking the link: \n\n ${resetUrl}`;

  try {
    await sendEmail({
      to: user.email,
      subject: 'Password Reset',
      text: message,
    });

    res.status(200).json({ message: 'Reset link sent to email' });
  } catch (err) {
    user.resetPasswordToken = undefined;
    user.resetPasswordExpires = undefined;
    await user.save();
    res.status(500).json({ message: 'Email could not be sent' });
  }
};


// POST /api/auth/reset-password/:token
exports.resetPassword = async (req, res) => {

  const passwordError = validatePassword(req.body.password);
  if (passwordError) return res.status(400).json({ message: passwordError });

  const hashedToken = crypto.createHash('sha256').update(req.params.token).digest('hex');

  const user = await User.findOne({
    resetPasswordToken: hashedToken,
    resetPasswordExpires: { $gt: Date.now() },
  });

  if (!user) return res.status(400).json({ message: 'Token invalid or expired' });

  user.password = req.body.password;
  user.resetPasswordToken = undefined;
  user.resetPasswordExpires = undefined;

  await user.save();

  res.status(200).json({ message: 'Password reset successfully' });
};

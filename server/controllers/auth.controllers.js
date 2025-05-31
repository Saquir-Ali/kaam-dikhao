const SiteStats = require('../models/SiteStats');
const User = require('../models/Users');
const generateToken = require('../utils/generateToken');
const sendEmail = require('../utils/sendEmail');
const crypto = require('crypto');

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
      sameSite: process.env.NODE_ENV === 'production' ? 'None' : 'Lax',
      secure: process.env.NODE_ENV === 'production',
      maxAge: 90 * 24 * 60 * 60 * 1000,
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
  try {
    const userExists = await User.findOne({ email });
    if (userExists) return res.status(400).json({ message: 'User already exists' });

    const user = await User.create({ username, email, password, role: 'user' });
    const token = generateToken(user._id);

    // Update SiteStats totalUsers count
    let stats = await SiteStats.findOne();
    if (!stats) {
      stats = new SiteStats();
    }
    stats.totalUsers = (stats.totalUsers || 0) + 1;
    await stats.save();

    const options = {
      httpOnly: true,
      expires: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000),
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'Strict'
    };

    const userResponse = user.toObject();
    delete userResponse.password;

    res.status(201)
      .cookie('token', token, options)
      .json({
        success: true,
        message: 'Signup successful',
        user: userResponse,
        token
      });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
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
  const resetUrl = `http://localhost:5173/api/auth/reset-password/${resetToken}`;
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

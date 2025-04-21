const User = require('../models/Users');
const generateToken = require('../utils/generateToken');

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
      expires: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000), // 90 days
      secure: false,
      secure: process.env.NODE_ENV === 'production',
      sameSite: process.env.NODE_ENV === 'production' ? 'None' : 'Lax',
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

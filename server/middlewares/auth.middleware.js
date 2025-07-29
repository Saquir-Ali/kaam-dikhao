const jwt = require('jsonwebtoken');
const User = require('../models/Users');

exports.isAuthenticated = async (req, res, next) => {
  try {
    const token  = req.cookies.token;

    if (!token) {
      return res.status(401).json({ message: "Please log in first" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded._id)
    .select("-password")
    .populate("consent", "accepted");
    
    if (!req.user) {
      return res.status(401).json({ message: "User not found" });
    }

    next();
  } catch (err) {
    res.status(401).json({ message: "Not authorized", error: err.message });
  }
};

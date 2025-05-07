const Users = require("../models/Users");

exports.getCurrentUser = async (req, res) => {
  try {
    const user = await Users.findById(req.user._id)
      .populate('templateSubmissions');
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ error: 'Error getting current user' });
  }
};

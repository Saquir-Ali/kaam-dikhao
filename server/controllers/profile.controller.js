const Profile = require('../models/Profile');

// @desc Create or Update Profile
exports.createOrUpdateProfile = async (req, res) => {
  try {
    const userId = req.user._id;
    console.log(userId)
    const profileData = req.body;

    let profile = await Profile.findOne({ user: userId });

    if (profile) {
      // Update existing profile
      profile = await Profile.findOneAndUpdate(
        { user: userId },
        { $set: profileData },
        { new: true }
      );
      return res.json({ success: true, profile });
    } else {
      // Create new profile
      profile = new Profile({ ...profileData, user: userId });
      await profile.save();
      return res.status(201).json({ success: true, profile });
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// @desc Get Own Profile
exports.getMyProfile = async (req, res) => {
  try {
    const profile = await Profile.findOne({ user: req.user._id });

    if (!profile) return res.status(404).json({ message: "Profile not found" });

    res.json({ success: true, profile });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// @desc (Optional) Public Profile by User ID or username
exports.getPublicProfile = async (req, res) => {
  try {
    const profile = await Profile.findOne({ user: req.params.userId }).populate('user', 'username');

    if (!profile) return res.status(404).json({ message: "Profile not found" });

    res.json({ success: true, profile });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

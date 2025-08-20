const User = require("../models/User");

exports.getCurrentUser = async (req, res) => {
  const user = await User.findById(req.userId).select("-password");
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json(user);
};

exports.getPublicProfile = async (req, res) => {
  // const user = await User.findOne({ username: req.params.customUsername });
  const user = await User.findOne({ username: req.params.username }).select("-password -email -_id");
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json(user);
};

exports.updateProfile = async (req, res) => {
  try {
    const userId = req.userId; 
    const { username, bio, avatarUrl, links } = req.body;

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    if (username !== undefined) user.username = username;
    if (bio !== undefined) user.bio = bio;
    if (avatarUrl !== undefined) user.avatarUrl = avatarUrl;
    if (Array.isArray(links)) user.links = links;

    await user.save();

    res.status(200).json({ message: "Profile updated successfully" });
  } catch (error) {
    console.error("Error in updateProfile:", error); 
    res.status(500).json({ message: "Internal server error" });
  }
};


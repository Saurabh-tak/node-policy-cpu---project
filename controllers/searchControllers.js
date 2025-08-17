const mongoose = require("mongoose");
const userModel = require("./../models/User");
const PolicyInfo = require("./../models/PolicyInfo");

// GET /policies/search?username=john
const userSearchByName = async (req, res) => {
  try {
    const { firstName } = req.query;
    console.log(firstName);
    if (!firstName) {
      return res
        .status(400)
        .json({ error: "firstName query param is required" });
    }

    // Find user by firstName OR email
    const user = await userModel.findOne({ firstName: firstName });

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    // Find policies linked to this user
    const PolicyDetails = await PolicyInfo.find({ userId: user._id });
    console.log(PolicyDetails);
    res.json({ user, PolicyDetails });
  } catch (err) {
    console.error("Search API Error:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

module.exports = { userSearchByName };

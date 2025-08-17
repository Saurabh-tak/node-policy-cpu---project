const mongoose = require("mongoose");
const { type } = require("os");
//const bcrypt = require("bcrypt");

const policyCategory = new mongoose.Schema({
  categoryName: {
    type: String,
    required: true,
  },
});

const PolicyCat = mongoose.model("PolicyCat", policyCategory);

module.exports = PolicyCat;

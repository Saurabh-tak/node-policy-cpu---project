const mongoose = require("mongoose");
const { type } = require("os");
//const bcrypt = require("bcrypt");

const userSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: true,
  },

  dob: {
    type: Number,
    required: true,
  },

  address: {
    type: String,
    //required: true,
  },

  phoneNumber: {
    type: String,
    required: true,
  },

  state: {
    type: String,
    //required: true,
  },

  zipCode: {
    type: String,
    //required: true,
  },

  email: {
    type: String,
  },

  gender: {
    type: String,
  },

  userType: {
    type: String,
  },
});

const User = mongoose.model("User", userSchema);

module.exports = User;

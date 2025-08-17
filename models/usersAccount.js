const mongoose = require("mongoose");
const { type } = require("os");
//const bcrypt = require("bcrypt");

const usersAccount = new mongoose.Schema({
  accountName: {
    type: String,
    required: true,
  },
});

const Account = mongoose.model("Account", usersAccount);

module.exports = Account;

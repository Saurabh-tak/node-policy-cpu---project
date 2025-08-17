const mongoose = require("mongoose");
const { type } = require("os");
//const bcrypt = require("bcrypt");

const policyCarrier = new mongoose.Schema({
  companyName: {
    type: String,
    required: true,
  },
});

const PolicyCarr = mongoose.model("PolicyCarr", policyCarrier);

module.exports = PolicyCarr;

const mongoose = require("mongoose");
const { type } = require("os");
//const bcrypt = require("bcrypt");

const policyInfo = new mongoose.Schema({
  policyNumber: {
    type: String,
    required: true,
  },

  policyStartDate: {
    type: String,
    required: true,
  },

  policyEndDate: {
    type: Number,
    required: true,
  },

  policyCategoryCollectionId: {
    type: String,
    required: true,
  },

  companyCollectionId: {
    type: String,
    required: true,
  },

  userId: {
    type: String,
    required: true,
  },
});

const policyInformation = mongoose.model("policyInformation", policyInfo);

module.exports = policyInformation;

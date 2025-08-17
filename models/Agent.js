const mongoose = require("mongoose");
const { type } = require("os");
//const bcrypt = require("bcrypt");

const agentSchema = new mongoose.Schema({
  agentName: {
    type: String,
    required: true,
  },
});

const agent = mongoose.model("agent", agentSchema);

module.exports = agent;

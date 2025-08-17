const mongoose = require("mongoose");

const messageSchema = new mongoose.Schema({
  message: String,
  day: String, // e.g., "2025-08-18"
  time: String, // e.g., "14:30"
  executed: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Message", messageSchema);

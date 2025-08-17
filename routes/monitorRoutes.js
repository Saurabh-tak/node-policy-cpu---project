const express = require("express");
const router = express.Router();
const { scheduleMessage } = require("./../controllers/monitorController");

// Route to schedule messages
router.post("/schedule", scheduleMessage);

module.exports = router;

const Message = require("./../models/messageModel");

// POST /monitor/schedule
exports.scheduleMessage = async (req, res) => {
  try {
    const { message, day, time } = req.body;

    if (!message || !day || !time) {
      return res
        .status(400)
        .json({ error: "Message, day, and time are required" });
    }

    const newMessage = new Message({ message, day, time });
    await newMessage.save();

    res.status(201).json({ success: true, data: newMessage });
  } catch (error) {
    res.status(500).json({ error: "Something went wrong" });
  }
};

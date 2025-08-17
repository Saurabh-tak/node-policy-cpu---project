const cron = require("node-cron");
const Message = require("../models/messageModel");

cron.schedule("* * * * *", async () => {
  const now = new Date();

  // Format current date & time
  const currentDay = now.toISOString().slice(0, 10);
  const currentTime = now.toTimeString().slice(0, 5);

  try {
    const messages = await Message.find({
      day: currentDay,
      time: currentTime,
      executed: false,
    });

    if (messages.length > 0) {
      for (const msg of messages) {
        console.log(
          `Executing message: "${msg.message}" at ${currentDay} ${currentTime}`
        );

        msg.executed = true;
        await msg.save();
      }
    }
  } catch (err) {
    console.error("Error executing cron:", err);
  }
});

console.log("Cron job started");

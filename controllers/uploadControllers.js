const multer = require("multer");
const { Worker } = require("worker_threads");
const { v4: uuidv4 } = require("uuid");

// Multer config
const upload = multer({ dest: "uploads/" });

// In-memory store
const tasks = {};

// Controller function
const uploadFile = (req, res) => {
  if (!req.file) return res.status(400).json({ error: "No file uploaded" });

  const taskId = uuidv4();
  tasks[taskId] = { status: "processing" };

  const worker = new Worker("./worker.js", {
    workerData: {
      filePath: req.file.path,
      taskId,
    },
  });

  worker.on("message", (msg) => {
    if (msg.status) {
      tasks[msg.taskId].status = msg.status;
    }
  });

  worker.on("error", (err) => {
    console.error(err);
    tasks[taskId].status = "error";
  });

  worker.on("exit", (code) => {
    if (code !== 0) {
      tasks[taskId].status = "error";
    } else {
      tasks[taskId].status = "completed";
    }
  });

  res.json({ taskId });
};

// Export both multer middleware & controller
module.exports = {
  upload,
  uploadFile,
  tasks,
};

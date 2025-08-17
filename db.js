const mongoose = require("mongoose");

const mongoURL = "mongodb://localhost:27017/policydb";

mongoose.connect(mongoURL, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const db = mongoose.connection;

db.on("connected", () => {
  console.log("connected to mongodb server");
});

db.on("error", (err) => {
  console.log("mongodb connection error", err);
});

db.on("disconnected", (err) => {
  console.log("mongodb disconnected", err);
});

module.exports = db;

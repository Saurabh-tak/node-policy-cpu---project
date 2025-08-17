const express = require("express");
const db = require("./db");
const bodyParser = require("body-parser");

const app = express();

app.use(bodyParser.json());

// Import routes
const uploadRoutes = require("./routes/uploadRoutes");

const searchByUserRoutes = require("./routes/userSearchRoutes");

const aggregatePolicyRoutes = require("./routes/aggregatePolicy");

const monitorRoutes = require("./routes/monitorRoutes");
require("./services/cpuMonitor"); // Start CPU monitor in background

// Use routes
app.use("/", uploadRoutes);

app.use("/", searchByUserRoutes);

app.use("/", aggregatePolicyRoutes);

app.use("/monitor", monitorRoutes);

app.listen(3000, () => console.log("Server running on port 3000"));

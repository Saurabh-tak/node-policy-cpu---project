const os = require("os");
const { exec } = require("child_process");

function getCPUUsage() {
  const cpus = os.cpus();
  let idleMs = 0;
  let totalMs = 0;

  cpus.forEach((core) => {
    for (const type in core.times) {
      totalMs += core.times[type];
    }
    idleMs += core.times.idle;
  });

  return {
    idle: idleMs / cpus.length,
    total: totalMs / cpus.length,
  };
}

let startMeasure = getCPUUsage();

setInterval(() => {
  const endMeasure = getCPUUsage();
  const idleDifference = endMeasure.idle - startMeasure.idle;
  const totalDifference = endMeasure.total - startMeasure.total;

  const percentageCPU =
    100 - Math.floor((100 * idleDifference) / totalDifference);

  console.log(`CPU Usage: ${percentageCPU}%`);

  if (percentageCPU > 70) {
    console.log("CPU usage exceeded 70%, restarting server...");
    exec("pm2 restart my-node-server", (err, stdout, stderr) => {
      if (err) {
        console.error("Failed to restart server:", err);
        return;
      }
      console.log("Server restarted:", stdout);
    });
  }

  startMeasure = endMeasure;
}, 5000); // every 5 seconds

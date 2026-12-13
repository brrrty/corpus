// Trace runs only: a CPU profile of each Node worker, written every minute.
const inspector = require("node:inspector");
const fs = require("node:fs");
const session = new inspector.Session();
session.connect();
session.post("Profiler.enable");
session.post("Profiler.setSamplingInterval", { interval: 2000 });
session.post("Profiler.start");
const t0 = Date.now();
let n = 0;
const iv = setInterval(() => {
  if (Date.now() - t0 < 60000 * (n + 1)) return;
  n++;
  session.post("Profiler.stop", (err, { profile }) => {
    if (!err) fs.writeFileSync(process.env.PROF_DIR + "/prof-" + process.pid + "-" + n + ".cpuprofile", JSON.stringify(profile));
    session.post("Profiler.start");
  });
}, 1000);
iv.unref();

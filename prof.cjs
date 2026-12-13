// Trace runs only: a CPU profile of the Node worker's main thread, taken from a
// helper thread so it works while the main thread is stuck in one long call.
const { Worker, isMainThread } = require("node:worker_threads");
if (isMainThread) {
  const w = new Worker(__filename);
  w.unref();
} else {
  const inspector = require("node:inspector");
  const fs = require("node:fs");
  const session = new inspector.Session();
  session.connectToMainThread();
  let n = 0;
  const post = (m, p) => new Promise((res, rej) => session.post(m, p, (e, r) => (e ? rej(e) : res(r))));
  (async () => {
    await post("Profiler.enable");
    await post("Profiler.setSamplingInterval", { interval: 5000 });
    await post("Profiler.start");
    for (;;) {
      await new Promise((r) => setTimeout(r, 50000));
      const { profile } = await post("Profiler.stop");
      n++;
      fs.writeFileSync(process.env.PROF_DIR + "/prof-" + process.ppid + "-" + n + ".cpuprofile", JSON.stringify(profile));
      await post("Profiler.start");
    }
  })().catch((e) => fs.writeFileSync(process.env.PROF_DIR + "/prof-error.txt", String(e)));
}

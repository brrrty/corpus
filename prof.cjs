// Trace runs only: a CPU profile of the Node worker's main thread, taken from a
// helper thread so it works while the main thread is stuck in one long call.
// The main thread's replies are sometimes never delivered (seen on Node 24:
// `Profiler.start` never answers), so nothing here waits on a start; a stop that
// doesn't answer in 5 s is given up and the profiler is started again.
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
  let tries = 0;
  const send = (m, p) => session.post(m, p, () => {});
  const stop = () =>
    new Promise((res) => {
      const t = setTimeout(() => res(null), 5000);
      session.post("Profiler.stop", {}, (e, r) => {
        clearTimeout(t);
        res(e ? null : r.profile);
      });
    });
  send("Profiler.enable");
  send("Profiler.setSamplingInterval", { interval: 1000 });
  send("Profiler.start");
  (async () => {
    for (;;) {
      // Short windows first, so a build of a few seconds leaves profiles too.
      await new Promise((r) => setTimeout(r, tries++ < 10 ? 1000 : 10000));
      const profile = await stop();
      if (profile) {
        n++;
        fs.writeFileSync(process.env.PROF_DIR + "/prof-" + process.pid + "-" + n + ".cpuprofile", JSON.stringify(profile));
      }
      send("Profiler.start");
    }
  })().catch((e) => fs.writeFileSync(process.env.PROF_DIR + "/prof-error-" + process.pid + ".txt", String(e)));
}

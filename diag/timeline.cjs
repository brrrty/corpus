// Diagnostic runs only: every 2 s, how busy a Node process's main thread was, its CPU use, its
// garbage collection, and how many images eleventy-img has said it processes. One file per process.
const { isMainThread } = require("node:worker_threads");
if (isMainThread && process.env.TL_DIR) {
  const fs = require("node:fs");
  const { performance, PerformanceObserver } = require("node:perf_hooks");
  const file = `${process.env.TL_DIR}/tl-${process.pid}.log`;
  const append = fs.appendFileSync.bind(fs);
  append(file, `# ${process.env.BRRRTY_ROLE || "main"} ${process.argv.slice(1).join(" ").slice(0, 200)}\n`);
  let images = 0;
  for (const s of [process.stdout, process.stderr]) {
    const real = s.write;
    s.write = function (chunk, ...rest) {
      if (typeof chunk === "string" && chunk.includes("eleventy-img] Processing")) images++;
      return real.call(this, chunk, ...rest);
    };
  }
  let gc = 0;
  new PerformanceObserver((l) => { for (const e of l.getEntries()) gc += e.duration; }).observe({ entryTypes: ["gc"] });
  let elu = performance.eventLoopUtilization();
  let cpu = process.cpuUsage();
  let at = Date.now();
  setInterval(() => {
    const now = Date.now();
    const d = performance.eventLoopUtilization(elu);
    const c = process.cpuUsage(cpu);
    append(file, `${(now / 1000).toFixed(1)} wall=${now - at} busy=${d.active.toFixed(0)} cpu=${((c.user + c.system) / 1000).toFixed(0)} gc=${gc.toFixed(0)} images=${images} rss=${(process.memoryUsage.rss() / 1e6).toFixed(0)}\n`);
    elu = performance.eventLoopUtilization();
    cpu = process.cpuUsage();
    at = now;
    gc = 0;
  }, 2000).unref();
}

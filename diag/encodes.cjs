// Notes when sharp's addon starts and ends each picture, and once a second the CPU used and how busy
// the main thread was, in $ENC_LOG.<pid>.
const fs = require("node:fs");
const { performance } = require("node:perf_hooks");
const { isMainThread } = require("node:worker_threads");
if (isMainThread && process.env.ENC_LOG) {
  const append = fs.appendFileSync;
  const at = () => Date.now();
  const say = (o) => append(`${process.env.ENC_LOG}.${process.pid}`, JSON.stringify({ t: at(), ...o }) + "\n");
  let last = performance.eventLoopUtilization();
  setInterval(() => {
    const now = performance.eventLoopUtilization();
    const c = process.cpuUsage();
    const u = performance.eventLoopUtilization(now, last);
    last = now;
    say({ cpu: (c.user + c.system) / 1e6, busy: +u.utilization.toFixed(3), rss: process.memoryUsage.rss() >> 20 });
  }, 1000).unref();
  const dlopen = process.dlopen;
  let n = 0;
  process.dlopen = function (module, ...rest) {
    const out = dlopen.call(this, module, ...rest);
    const own = module.exports?.pipeline;
    if (typeof own === "function") {
      module.exports.pipeline = function (options, done, ...more) {
        const id = n++;
        say({ start: id, out: options.fileOut || null, w: options.width, in: options.input?.file || options.input?.buffer?.length });
        return own.call(this, options, function (...got) {
          say({ end: id });
          return done.apply(this, got);
        }, ...more);
      };
    }
    return out;
  };
}

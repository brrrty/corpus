// Cases with `import()`, and with the wrapper installed by a plugin.
// How often does 11ty call a `write` wrapper that was installed late (from a `setImmediate`)?
// The outer build runs 11ty itself many times per case and prints a tally.
const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");

const cmd = process.argv[1];
const read = () => fs.promises.readFile(__filename, "utf8");
// Per case: the data files, and what the config does besides wrapping.
const imp = () => import("./a.mjs");
const CASES = {
  importConfig: { wait: imp },
  importPlugin: { config: (c) => c.addPlugin(async () => { await imp(); }) },
  importEvent: { config: (c) => c.on("eleventy.config", async () => { await imp(); }) },
  readThenWrap: { late: true, config: (c) => { c.addPlugin(async () => { await read(); }); c.addPlugin(() => { setImmediate(wrap); }); } },
  wrapThenRead: { late: true, config: (c) => { c.addPlugin(() => { setImmediate(wrap); }); c.addPlugin(async () => { await read(); }); } },
  immediate: { config: (c) => c.addPlugin(async () => { await new Promise((r) => setImmediate(r)); }) },
  timer: { config: (c) => c.addPlugin(async () => { await new Promise((r) => setTimeout(r, 5)); }) },
  nested: { config: (c) => c.addPlugin((c) => c.addPlugin(async () => { await read(); })) },
};

const wrap = () => {
  const found = require(require.resolve("@11ty/eleventy", { paths: [path.dirname(cmd)] }));
  const Eleventy = found.default || found;
  const original = Eleventy.prototype.write;
  Eleventy.prototype.write = async function () {
    console.log("WRAPPER RAN");
    return original.apply(this, arguments);
  };
};

module.exports = (config) => {
  const name = process.env.PROBE_CASE;
  if (!name) {
    const runs = 20;
    for (const [key, c] of Object.entries(CASES)) {
      const input = `cases/${key}`;
      fs.mkdirSync(`${input}/_data`, { recursive: true });
      fs.writeFileSync(`${input}/index.md`, "# hi\n");
      for (const [file, text] of Object.entries(c.files || {})) fs.writeFileSync(`${input}/_data/${file}`, text);
      let ran = 0;
      let failed = 0;
      for (let i = 0; i < runs; i++) {
        const r = spawnSync(process.execPath, [cmd], { env: { ...process.env, PROBE_CASE: key }, encoding: "utf8" });
        if (r.status !== 0) failed++;
        if (r.stdout.includes("WRAPPER RAN")) ran++;
      }
      console.log(`tally ${key}: ran ${ran}/${runs}, failed ${failed}`);
    }
    return { dir: { input: "src" } };
  }
  const c = CASES[name];
  if (!c.late) setImmediate(wrap);
  if (c.config) c.config(config);
  const ret = { dir: { input: `cases/${name}`, output: `cases-out/${name}` }, ...(c.ret || {}) };
  return c.wait ? c.wait().then(() => ret) : ret;
};

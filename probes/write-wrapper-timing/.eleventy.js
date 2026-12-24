// How often does 11ty call a `write` wrapper that was installed late (from a `setImmediate`)?
// The outer build runs 11ty itself many times per case and prints a tally.
const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");

const cmd = process.argv[1];
const read = () => fs.promises.readFile(__filename, "utf8");
// Per case: the data files, and what the config does besides wrapping.
const CASES = {
  plain: {},
  json: { files: { "x.json": '{"a":1}' } },
  engine: { files: { "x.json": '{"a":1}' }, ret: { dataTemplateEngine: "njk" } },
  engineNoData: { ret: { dataTemplateEngine: "njk" } },
  extension: { files: { "x.foo": "a" }, config: (c) => c.addDataExtension("foo", (s) => ({ s })) },
  jsStatic: { files: { "x.js": "module.exports = { a: 1 };" } },
  jsAsync: { files: { "x.js": 'module.exports = async () => { await require("fs").promises.readFile(__filename); return {}; };' } },
  globalRead: { config: (c) => c.addGlobalData("g", async () => (await read()).length) },
  globalNoWait: { config: (c) => c.addGlobalData("g", async () => 1) },
  eventRead: { config: (c) => c.on("eleventy.config", async () => { await read(); }) },
  pluginRead: { config: (c) => c.addPlugin(async () => { await read(); }) },
  pluginNoWait: { config: (c) => c.addPlugin(async () => {}) },
  configRead: { wait: read },
  configNoWait: { wait: async () => {} },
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
    const runs = 40;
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
  setImmediate(wrap);
  if (c.config) c.config(config);
  const ret = { dir: { input: `cases/${name}`, output: `cases-out/${name}` }, ...(c.ret || {}) };
  return c.wait ? c.wait().then(() => ret) : ret;
};

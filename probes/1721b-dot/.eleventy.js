const fs = require("fs");
const cp = require("child_process");
module.exports = (c) => {
  const cli = process.env.PROBE_CLI;
  c.addFilter("jsond", (o) => JSON.stringify(o));
  c.addFilter("keynames", (o) => Object.keys(o).join(","));
  c.addCollection("moved", (api) => {
    for (const i of api.getFilteredByTag("m")) i.outputPath = (cli ? "_site/cli/" : "_site/") + "moved.html";
    for (const i of api.getFilteredByTag("d")) i.outputPath = (cli ? "./_site/cli/" : "./_site/") + "dotted.html";
    return [];
  });
  c.addTransform("t", function (x, o) { return x + "[T " + o + "]"; });
  let i18n;
  try { i18n = require(require("path").join(require("path").dirname(process.argv[1]), "src/Plugins/I18nPlugin.js")); i18n = i18n.default || i18n; } catch (e) { console.log("no i18n", e.message); }
  if (i18n) c.addPlugin(i18n, { defaultLanguage: "en", errorMode: "never" });
  c.on("eleventy.after", (e) => {
    const out = cli ? "_site/cli" : "_site";
    if (e && e.results) fs.writeFileSync(out + "/after.json", JSON.stringify(e.results.map((r) => [r.inputPath, r.outputPath, r.url]).sort(), null, 1));
    if (!cli) console.log(cp.spawnSync(process.execPath, [process.argv[1], "--output=./_site/cli"], { env: { ...process.env, PROBE_CLI: "1" }, encoding: "utf8" }).stdout);
  });
  return { dir: { input: "src", output: "./_site" } };
};

const fs = require("fs");
module.exports = (c) => {
  c.addFilter("jsond", (o) => JSON.stringify(o));
  c.addCollection("moved", (api) => { const l = api.getFilteredByTag("m"); for (const i of l) i.outputPath = "./_site/moved.html"; return l; });
  c.addTransform("t", function (x, o) { return x + "[T " + o + "]"; });
  c.on("eleventy.after", (e) => { if (e && e.results) fs.writeFileSync("_site/after.json", JSON.stringify(e.results.map((r) => [r.inputPath, r.outputPath, r.url]).sort(), null, 1)); });
  return { dir: { input: "src", output: "./_site/" } };
};

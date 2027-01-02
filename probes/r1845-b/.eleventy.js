const fs = require("fs");
module.exports = (c) => {
  c.on("eleventy.after", () => { fs.cpSync("out/_site", "_site", { recursive: true }); });
  c.setFrontMatterParsingOptions({ excerpt: true });
  c.addFilter("knames", (o) => Object.keys(o).join(","));
  c.addFilter("jsond", (o) => JSON.stringify(o));
  c.addCollection("moved", (api) => { const l = api.getFilteredByTag("m"); for (const i of l) i.outputPath = "./out/_site/moved/" + i.fileSlug + ".html"; return l; });
  c.addCollection("reads", async (api) => { const out = []; for (const i of api.getFilteredByTag("a")) { const r = await i.template.read(); out.push({ n: i.inputPath, op: i.outputPath, has: "rawInput" in i, t: typeof i.rawInput, c: r.content }); } return out; });
  c.addShortcode("pg", function () { return Object.keys(this.page).join(",") + "|" + this.page.outputPath + "|" + this.page.rawInput; });
  c.addTransform("t", function (x, o) { return x + "[T " + o + " " + this.outputPath + " " + (this.page && this.page.outputPath) + "]"; });
  c.addLinter("l", function (x, i, o) { fs.appendFileSync("lint.log", i + " " + o + "\n"); });
  c.on("eleventy.after", ({ dir, results }) => {
    fs.writeFileSync("out/_site/after.json", JSON.stringify({ dir, results: results.map((r) => [r.inputPath, r.outputPath, r.url]).sort() }, null, 1));
  });
  return { dir: { input: ".", output: "./out/_site" } };
};

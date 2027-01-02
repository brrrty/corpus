const fs = require("node:fs");
module.exports = (c) => {
  c.on("eleventy.before", async () => { fs.mkdirSync(".cache", { recursive: true }); fs.writeFileSync(".cache/made.json", '["a","b"]'); console.log("before ran"); });
  c.addGlobalData("made", () => { console.log("global called"); return JSON.parse(fs.readFileSync(".cache/made.json", "utf8")); });
  return { dir: { input: "src" } };
};

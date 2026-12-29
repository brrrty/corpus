const fs = require("fs");
module.exports = (c) => {
  const log = [];
  const note = (u, at) => { log.push((at || "") + u); return "x"; };
  c.addFilter("note", note);
  c.addCollection("k", (a) => a.getFilteredByGlob("src/b*")); c.addCollection("m", (a) => a.getFilteredByGlob("src/c*"));
  c.on("eleventy.after", () => fs.writeFileSync("_site/log.txt", log.join("|")));
  return { dir: { input: "src" } };
};

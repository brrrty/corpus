const fs = require("fs");
module.exports = (c) => {
  const log = [];
  const note = (u, at) => { log.push((at || "") + u); return "x"; };
  c.addFilter("note", note);
  c.addCollection("k", (a) => { log.push("k"); return a.getAll().filter((p) => p.url !== "/b/"); }); c.addCollection("j", (a) => { log.push("j"); return a.getFilteredByTag("post"); });
  c.on("eleventy.after", () => fs.writeFileSync("_site/log.txt", log.join("|")));
  return { dir: { input: "src" } };
};

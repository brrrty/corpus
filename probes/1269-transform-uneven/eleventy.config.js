const fs = require("fs");
module.exports = (c) => {
  const log = [];
  const note = (u, at) => { log.push((at || "") + u); return "x"; };
  c.addFilter("note", note);
  c.addTransform("t", function (h) { log.push(this.page.url); return h; });
  c.on("eleventy.after", () => fs.writeFileSync("_site/log.txt", log.join("|")));
  return { dir: { input: "src" } };
};

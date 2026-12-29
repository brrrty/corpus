const fs = require("fs");
module.exports = (c) => {
  const log = [];
  const note = (u, at) => { log.push((at || "") + u); return "x"; };
  c.addFilter("note", note);
  c.addGlobalData("eleventyComputed.up", () => (d) => { log.push("u" + d.page.url); return "u"; });
  c.on("eleventy.after", () => fs.writeFileSync("_site/log.txt", log.join("|")));
  return { dir: { input: "src" } };
};

const fs = require("fs");
module.exports = (c) => {
  const log = [];
  const note = (u, at) => { log.push((at || "") + u); return "x"; };
  c.addFilter("note", note);
  c.addAsyncFilter("slow", async (u) => { await null; log.push(u); return "x"; });
  c.on("eleventy.after", () => fs.writeFileSync("_site/log.txt", log.join("|")));
  return { dir: { input: "src" } };
};

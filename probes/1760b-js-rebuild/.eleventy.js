let calls = 0; const fs = require('fs');
module.exports = function (c) {
  c.on("eleventy.before", () => { calls += 10; }); fs.appendFileSync("seen.txt", "x\n");
  c.addShortcode("calls", () => String(calls));
  c.addFilter("byOrder", (items) => [...items].sort((a, b) => a.data.order - b.data.order));
  c.addFilter("featured", (items) => items.filter((i) => !i.data.featured).length);
  c.addGlobalData("seen", () => fs.readFileSync("seen.txt", "utf8").length);
};

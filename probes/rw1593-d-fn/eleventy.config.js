const d = require("./lib/d.js");
module.exports = function (c) {
  c.addFilter("push9", (l) => { l.push(9); return ""; });
  c.addFilter("setYear", (d) => { d.setUTCFullYear(1999); return ""; });
  c.addFilter("shown", () => d.getUTCFullYear());
  return { dir: { input: "src" } };
};

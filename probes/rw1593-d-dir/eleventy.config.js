const sub = require("./src/sub/sub.11tydata.js");
module.exports = function (c) {
  c.addFilter("push9", (l) => { l.push(9); return ""; });
  c.addFilter("setYear", (d) => { d.setUTCFullYear(1999); return ""; });
  c.addFilter("shown", () => sub.d.getUTCFullYear());
  return { dir: { input: "src" } };
};

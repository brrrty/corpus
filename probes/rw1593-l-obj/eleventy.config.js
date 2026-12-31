const nums = require("./src/_data/nums.js");
module.exports = function (c) {
  c.addFilter("push9", (l) => { l.push(9); return ""; });
  c.addFilter("setYear", (d) => { d.setUTCFullYear(1999); return ""; });
  c.addFilter("setk", (o) => { o.k = 9; return ""; });
  c.addFilter("shown", () => String(nums.l[0].k));
  return { dir: { input: "src" } };
};

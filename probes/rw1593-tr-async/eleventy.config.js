const nums = require("./src/_data/nums.js");
module.exports = function (c) {
  c.addFilter("push9", (l) => { l.push(9); return ""; });
  c.addFilter("setYear", (d) => { d.setUTCFullYear(1999); return ""; });
  c.addTransform("t", async (s) => { await 1; return s + nums.list.join(); });
  return { dir: { input: "src" } };
};

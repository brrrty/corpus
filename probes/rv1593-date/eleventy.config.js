const nums = require("./src/_data/nums.js");
module.exports = function (c) {
  c.addFilter("push9", (l) => { l.push(9); return ""; });
  c.addFilter("shown", () => nums.list.join());
  c.addFilter("sy", (d) => { d.setUTCFullYear(1999); return ""; });
  c.addFilter("y", () => nums.d.getUTCFullYear());
  return { dir: { input: "src" } };
};

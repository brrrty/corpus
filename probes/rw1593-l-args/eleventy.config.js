const nums = require("./src/_data/nums.js");
module.exports = function (c) {
  c.addFilter("push9", (l) => { l.push(9); return ""; });
  c.addFilter("setYear", (d) => { d.setUTCFullYear(1999); return ""; });
  c.addShortcode("two", (x, l) => { l.push(9); return ""; });
  c.addFilter("shown", () => nums.list.join());
  return { dir: { input: "src" } };
};

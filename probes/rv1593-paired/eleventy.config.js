const nums = require("./src/_data/nums.js");
module.exports = function (c) {
  c.addFilter("push9", (l) => { l.push(9); return ""; });
  c.addFilter("shown", () => nums.list.join());
  c.addPairedShortcode("show", (t) => t + nums.list.join());
  return { dir: { input: "src" } };
};

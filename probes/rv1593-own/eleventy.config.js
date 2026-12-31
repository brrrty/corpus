const nums = require("./src/_data/nums.js");
module.exports = function (c) {
  c.addFilter("push9", (l) => { l.push(9); return ""; });
  c.addFilter("shown", () => nums.list.join());
  c.addFilter("mut", () => { nums.list.push(9); return ""; });
  return { dir: { input: "src" } };
};

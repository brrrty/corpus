const nums = require("./src/_data/nums.js");
module.exports = function (c) {
  c.addFilter("push9", (l) => { l.push(9); return ""; });
  c.addTransform("t", (s) => s + nums.list.join());
  return { dir: { input: "src" } };
};

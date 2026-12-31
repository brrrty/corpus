const nums = require("./lib/nums.js");
module.exports = function (c) {
  c.addFilter("push9", (l) => { l.push(9); return ""; });
  c.addFilter("shown", () => nums.list.join());
  c.addGlobalData("nums", () => nums);
  return { dir: { input: "src" } };
};

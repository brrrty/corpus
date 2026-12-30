const nums = require("./src/_data/nums.json");
module.exports = (c) => {
  let kept = [];
  c.addFilter("push9", (l) => { l.push(9); return ""; });
  c.addFilter("shown", () => nums.list.join());
  return { dir: { input: "src" } };
};

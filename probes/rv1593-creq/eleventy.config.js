const load = require("node:module").createRequire(__filename);
const nums = load("./src/_data/nums.js");
module.exports = function (c) {
  c.addFilter("push9", (l) => { l.push(9); return ""; });
  c.addFilter("shown", () => nums.list.join());
  
  return { dir: { input: "src" } };
};

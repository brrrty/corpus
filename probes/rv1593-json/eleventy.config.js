const x = require("./src/_data/x.json");
module.exports = function (c) {
  c.addFilter("push9", (l) => { l.push(9); return ""; });
  c.addFilter("shown", () => x.join());
  
  return { dir: { input: "src" } };
};

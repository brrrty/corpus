const d = require("./src/src.11tydata.js");
module.exports = function (c) {
  c.addFilter("push9", (l) => { l.push(9); return ""; });
  c.addFilter("shown", () => d.mine.join());
  
  return { dir: { input: "src" } };
};

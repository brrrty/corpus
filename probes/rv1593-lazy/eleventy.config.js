
module.exports = function (c) {
  c.addFilter("push9", (l) => { l.push(9); return ""; });
  c.addFilter("shown", () => require("./lib/late.js").join());
  
  return { dir: { input: "src" } };
};

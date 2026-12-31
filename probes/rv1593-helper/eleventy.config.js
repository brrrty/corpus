
module.exports = function (c) {
  c.addFilter("push9", (l) => { l.push(9); return ""; });
  c.addFilter("shown", () => [1].join());
  
  return { dir: { input: "src" } };
};

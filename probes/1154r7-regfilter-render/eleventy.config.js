module.exports = function (c) {
  c.addLiquidTag("hi", (l) => ({ render() { l.registerFilter("upcase", () => "MINE"); return "HI"; } }));
  return { dir: { input: "src" } };
};

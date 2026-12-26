module.exports = function (c) {
  c.addLiquidTag("hi", (l) => { l.registerFilter("upcase", () => "MINE"); return { render: () => "HI" }; });
  return { dir: { input: "src" } };
};

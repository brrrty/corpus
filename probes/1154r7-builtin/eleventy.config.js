module.exports = function (c) {
  c.addLiquidTag("assign", () => ({ render: () => "OWN" }));
  return { dir: { input: "src" } };
};

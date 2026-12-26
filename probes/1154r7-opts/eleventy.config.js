module.exports = function (c) {
  c.addLiquidTag("hi", (l) => { l.options.jsTruthy = true; return { render: () => "HI" }; });
  return { dir: { input: "src" } };
};

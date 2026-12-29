module.exports = (c) => {
  c.addFilter("same", (v) => v);
  c.addLiquidTag("hi", () => ({ render: () => "hi" }));
};

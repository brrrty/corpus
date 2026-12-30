module.exports = (c) => {
  c.on("eleventy.config", () => {
    c.addLiquidTag("zz", () => ({ render: () => "late tag" }));
  });
};

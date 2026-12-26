module.exports = function (c) {
  c.addLiquidTag("hi", (l) => { l.registerTag("bye", { render: () => "BYE" }); return { render: () => "HI" }; });
  return { dir: { input: "src" } };
};

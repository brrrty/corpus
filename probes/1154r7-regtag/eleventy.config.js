module.exports = function (c) {
  c.addLiquidTag("hi", (l) => { l.registerTag("assign", { parse(){}, render: () => "ASSIGN" }); return { render: () => "HI" }; });
  return { dir: { input: "src" } };
};

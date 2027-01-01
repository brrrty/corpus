module.exports = function (c) {
  c.addGlobalData("store", () => ({ u: new Set(["x"]), list: [new (class S {})()] }));
  c.addShortcode("card", (i) => `<${i.title}>`); c.addFilter("cards", (l) => l.map(i => ({ ...i.data })));
  return { dir: { input: "src" } };
};

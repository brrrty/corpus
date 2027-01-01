module.exports = function (c) {
  c.addGlobalData("store", () => new (class L extends Array {})());
  c.addShortcode("card", (i) => `<${i.title}>`); c.addFilter("cards", (l) => l.map(i => ({ ...i.data })));
  return { dir: { input: "src" } };
};

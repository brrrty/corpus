module.exports = function (c) {
  c.addGlobalData("store", () => new (class L extends Array {})());
  c.addFilter("cards", (l) => l.map(i => ({ ...i.data, url: i.url })));
  return { dir: { input: "src" } };
};

module.exports = function (c) {
  c.addGlobalData("store", () => new Map([["a", new Set([1])]]));
  c.addShortcode("card", (i) => `<${i.title}>`); c.addFilter("cards", (l) => l.map(i => ({ ...i.data })));
  return { dir: { input: "src" } };
};

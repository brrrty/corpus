module.exports = function (c) {
  c.addGlobalData("store", () => new Map([["a", new Set([1])]]));
  c.addFilter("cards", (l) => l.map(i => ({ ...i.data, url: i.url }))); c.addFilter("titles", (l) => l.map((i) => i.title).join("+"));
  return { dir: { input: "src" } };
};

module.exports = function (c) {
  c.addGlobalData("store", new Set(["x"]));
  c.addFilter("cards", (l) => l.map(i => ({ ...i.data, url: i.url })));
  return { dir: { input: "src" } };
};

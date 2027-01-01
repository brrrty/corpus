module.exports = function (c) {
  c.addGlobalData("store", () => new (class L extends Array {})());
  c.addCollection("m", (api) => api.getFilteredByTag("post").map(i => ({ ...i.data, url: i.url })));
  return { dir: { input: "src" } };
};

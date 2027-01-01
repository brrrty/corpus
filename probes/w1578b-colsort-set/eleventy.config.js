module.exports = function (c) {
  c.addGlobalData("store", new Set(["x"]));
  c.addCollection("m", (api) => api.getFilteredByTag("post").map(i => ({ ...i.data })).sort((a, b) => a.title < b.title ? 1 : -1));
  return { dir: { input: "src" } };
};

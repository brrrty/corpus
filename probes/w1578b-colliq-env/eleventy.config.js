module.exports = function (c) {
  c.addGlobalData("store", process.env);
  c.addCollection("m", (api) => api.getFilteredByTag("post").map(i => ({ ...i.data, url: i.url })));
  return { dir: { input: "src" } };
};

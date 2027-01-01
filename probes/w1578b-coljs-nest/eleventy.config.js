module.exports = function (c) {
  c.addGlobalData("store", () => ({ u: new Set(["x"]), list: [new (class S {})()] }));
  c.addCollection("m", (api) => api.getFilteredByTag("post").map(i => ({ ...i.data, url: i.url })));
  return { dir: { input: "src" } };
};

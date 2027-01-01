module.exports = function (c) {
  c.addGlobalData("store", () => new (class L extends Array {})());
  c.addCollection("m", (api) => new Map(api.getFilteredByTag("post").map(i => [i.data.title, { ...i.data }])));
  return { dir: { input: "src" } };
};

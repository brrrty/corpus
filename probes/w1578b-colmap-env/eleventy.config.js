module.exports = function (c) {
  c.addGlobalData("store", process.env);
  c.addCollection("m", (api) => new Map(api.getFilteredByTag("post").map(i => [i.data.title, { ...i.data }])));
  return { dir: { input: "src" } };
};

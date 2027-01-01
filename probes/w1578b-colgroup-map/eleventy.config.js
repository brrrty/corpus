module.exports = function (c) {
  c.addGlobalData("store", () => new Map([["a", new Set([1])]]));
  c.addCollection("m", (api) => { const g = {}; for (const i of api.getFilteredByTag("post")) (g[i.data.title] ??= []).push({ ...i.data }); return g; });
  return { dir: { input: "src" } };
};

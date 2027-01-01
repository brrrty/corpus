module.exports = function (c) {
  c.addGlobalData("store", () => ({ u: new Set(["x"]), list: [new (class S {})()] }));
  c.addCollection("m", (api) => { const g = {}; for (const i of api.getFilteredByTag("post")) (g[i.data.title] ??= []).push({ ...i.data }); return g; });
  return { dir: { input: "src" } };
};

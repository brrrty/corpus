module.exports = (c) => {
  c.addCollection("a", (api) => { const l = api.getFilteredByTag("post"); for (const p of l) { p.data = { ...p.data, meta: { ...p.data.meta, n: 9 } }; } return l; });
  return { dir: { input: "src" } };
};

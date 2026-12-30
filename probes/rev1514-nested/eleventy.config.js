module.exports = (c) => {
  c.addCollection("a", (api) => { const l = api.getFilteredByTag("post"); for (const p of l) { p.data.meta.n = 9; p.data = { ...p.data }; } return l; });
  return { dir: { input: "src" } };
};

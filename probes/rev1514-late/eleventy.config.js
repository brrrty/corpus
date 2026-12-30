module.exports = (c) => {
  c.addCollection("a", (api) => { const l = api.getFilteredByTag("post"); for (const p of l) { const d = { ...p.data }; p.data = d; d.dk = 1; } return l; });
  return { dir: { input: "src" } };
};

module.exports = (c) => {
  c.addCollection("a", (api) => { const l = api.getFilteredByTag("post"); for (const p of l) { p.data = null; } return l; });
  return { dir: { input: "src" } };
};

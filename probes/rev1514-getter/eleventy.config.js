module.exports = (c) => {
  c.addCollection("a", (api) => { const l = api.getFilteredByTag("post"); for (const p of l) { const o = p.data; p.data = { ...o, get dk() { return 1; } }; } return l; });
  return { dir: { input: "src" } };
};

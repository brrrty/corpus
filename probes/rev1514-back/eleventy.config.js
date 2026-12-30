module.exports = (c) => {
  c.addCollection("a", (api) => { const l = api.getFilteredByTag("post"); for (const p of l) { const o = p.data; p.data = { ...o, dk: 1 }; p.data = o; } return l; });
  return { dir: { input: "src" } };
};

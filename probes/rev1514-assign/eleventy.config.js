module.exports = (c) => {
  c.addCollection("a", (api) => { const l = api.getFilteredByTag("post"); for (const p of l) { Object.assign(p, { data: { ...p.data, dk: 1 } }); } return l; });
  return { dir: { input: "src" } };
};

module.exports = (c) => {
  c.addCollection("a", (api) => { const l = api.getFilteredByTag("post"); for (const p of l) { p.data = Object.assign({}, p.data, { title: "new" }); } return l; });
  return { dir: { input: "src" } };
};

module.exports = (c) => {
  c.addCollection("a", (api) => { const l = api.getFilteredByTag("post"); for (const p of l) { p.data = Object.create(p.data, { dk: { value: 1, enumerable: true } }); } return l; });
  return { dir: { input: "src" } };
};

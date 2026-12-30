module.exports = (c) => {
  c.addCollection("a", (api) => { const l = api.getFilteredByTag("post"); const t = l[0].data; l[0].data = l[1].data; l[1].data = t; return l; });
  return { dir: { input: "src" } };
};

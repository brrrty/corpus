module.exports = (c) => {
  c.addCollection("a", (api) => { const l = api.getFilteredByTag("post"); for (const p of l) { p.data = Object.assign(Object.create({ dk: 1 }), p.data); } return l; });
  c.addCollection("b", (api) => api.getFilteredByTag("neu").map((p) => p.fileSlug));
  return { dir: { input: "src" } };
};

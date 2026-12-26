module.exports = (c) => {
  c.addCollection("one", (api) => api.getFilteredByTag("post").map((p) => { p.year = 1; return p; }));
  return { dir: { input: "src" } };
};

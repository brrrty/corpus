module.exports = function (c) {
  c.addCollection("bySlug", (api) => api.getFilteredByTag("t").sort((a, b) => (a.fileSlug < b.fileSlug ? -1 : 1)));
  return { dir: { input: "src" } };
};

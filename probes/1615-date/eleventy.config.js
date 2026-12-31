module.exports = (c) => {
  c.addCollection("a", (api) => { const p = api.getFilteredByTag("post")[0]; p.page.date.setUTCFullYear(1999); p.fn = () => 1; return []; });
  c.addFilter("year", (d) => d.getUTCFullYear());
  return { dir: { input: "src" } };
};

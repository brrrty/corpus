module.exports = (c) => {
  c.addFilter("keys", (o) => Object.keys(o).join());

  c.addCollection("a", (api) => {
    const l = api.getFilteredByTag("post").sort((x, y) => x.date - y.date); const p = l[0];
    p.data.origin.data.settings.iso.number = 3;
    p.fn = () => 1;
    return l;
  });
  c.addCollection("b", (api) => { const l = api.getFilteredByTag("post").sort((x, y) => x.date - y.date); return l; });
  c.addCollection("c", (api) => { const l = api.getFilteredByTag("post").sort((x, y) => x.date - y.date); return l.map((p) => p.data.origin.data.settings.iso); });
  return { dir: { input: "src" }, markdownTemplateEngine: false };
};

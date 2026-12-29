module.exports = (c) => {
  c.addFilter("keys", (o) => Object.keys(o).join());

  c.addCollection("a", (api) => {
    const l = api.getFilteredByTag("post").sort((x, y) => x.date - y.date); const p = l[0];
    try { p.nosuch.x; } catch {} p.data.origin.data.settings.iso.number = 3;
    p.fn = () => 1;
    return l;
  });
  return { dir: { input: "src" }, markdownTemplateEngine: false };
};

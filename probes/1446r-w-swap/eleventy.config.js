module.exports = (c) => {
  c.addFilter("keys", (o) => Object.keys(o).join());

  c.addCollection("a", (api) => {
    const l = api.getFilteredByTag("post").sort((x, y) => x.date - y.date); const p = l[0];
    const t = l[1].data.origin; t.data.settings.iso.number = 4; p.data.origin.data.settings.iso.number = 3; p.data.origin.data.other = t;
    p.fn = () => 1;
    return l;
  });
  return { dir: { input: "src" }, markdownTemplateEngine: false };
};

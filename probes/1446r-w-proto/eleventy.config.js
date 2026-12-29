module.exports = (c) => {
  c.addFilter("keys", (o) => Object.keys(o).join());

  c.addCollection("a", (api) => {
    const l = api.getFilteredByTag("post").sort((x, y) => x.date - y.date); const p = l[0];
    p.data.origin.data.settings.iso.content = 'c'; p.data.origin.data.settings.iso.template = 't';
    p.fn = () => 1;
    return l;
  });
  return { dir: { input: "src" }, markdownTemplateEngine: false };
};

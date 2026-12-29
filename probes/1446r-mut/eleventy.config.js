module.exports = (c) => {
  c.addFilter("setnum", (o) => { o.data.settings.iso.number = 9; return ""; });
  c.addFilter("own", (o) => { o.t = 1; return o.t; });
  c.addCollection("a", (api) => {
    const l = api.getFilteredByTag("post").sort((x, y) => x.date - y.date); const p = l[0];
    p.data.origin.data.settings.iso.number = 3; p.data.site.meta.extra = 7;
    p.fn = () => 1;
    return l;
  });
  return { dir: { input: "src" }, markdownTemplateEngine: false };
};

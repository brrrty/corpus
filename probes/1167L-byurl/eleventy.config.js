module.exports = function (c) {
  c.addFilter("titles", (l) => l.map((p) => p.data.title).join());
  c.addTemplateFormats("tt");
  const titles = (l) => l.map((p) => p.data.title).join();
  const rank = (a, b) => b.data.rank - a.data.rank;
  const byUrl = {};
  const does = {
    sorts: (d) => { const t = (byUrl[d.page.url] ??= titles(d.collections.post)); d.collections.post.sort(rank); return t; },
  };
  c.addExtension("tt", { compile: (s) => does[s.trim()] });
  return { dir: { input: "src" } };
};

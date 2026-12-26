const titles = (l) => l.map((p) => p.data.title).join();
module.exports = (c) => {
  c.addTemplateFormats("tt");
  c.addFilter("titles", titles);
  c.addFilter("ranked", (l) => l.sort((a, b) => a.data.rank - b.data.rank));
  
  const does = {
    f: (d) => d.menu.items.sort((a, b) => a.w - b.w).map((x) => x.n).join(),
    s: (d) => d.menu.items.map((x) => x.n).join(),
  };
  c.addExtension("tt", { compile: (s) => does[s.trim()] });
  
  return { dir: { input: "src" } };
};

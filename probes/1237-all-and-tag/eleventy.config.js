const titles = (l) => l.map((p) => p.data.title).join();
module.exports = (c) => {
  c.addTemplateFormats("tt");
  c.addFilter("titles", titles);
  c.addFilter("ranked", (l) => l.sort((a, b) => a.data.rank - b.data.rank));
  
  const does = {
    f: (d) => titles(d.collections.all.filter((p) => p.data.title).reverse()),
    g: (d) => titles(d.collections.all.reverse().filter((p) => p.data.title)),
    shows: (d) => titles(d.collections.all.filter((p) => p.data.title)),
  };
  c.addExtension("tt", { compile: (s) => does[s.trim()] });
  
  return { dir: { input: "src" } };
};

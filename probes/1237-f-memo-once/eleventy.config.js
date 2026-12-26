const titles = (l) => l.map((p) => p.data.title).join();
module.exports = (c) => {
  c.addTemplateFormats("tt");
  c.addFilter("titles", titles);
  c.addFilter("ranked", (l) => l.sort((a, b) => a.data.rank - b.data.rank));
  let t; c.addFilter("memo", (l) => t ??= titles(l));
  const does = {
    rev: (d) => titles(d.collections.post.reverse()),
    shows: (d) => titles(d.collections.post),
  };
  c.addExtension("tt", { compile: (s) => does[s.trim()] });
  
  return { dir: { input: "src" } };
};

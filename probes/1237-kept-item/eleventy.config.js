const titles = (l) => l.map((p) => p.data.title).join();
module.exports = (c) => {
  c.addTemplateFormats("tt");
  c.addFilter("titles", titles);
  c.addFilter("ranked", (l) => l.sort((a, b) => a.data.rank - b.data.rank));
  let g;
  const does = {
    rev: (d) => titles(d.collections.post.reverse()),
    k: (d) => { g = d.collections.post[0]; return g.data.title; },
    u: () => g.data.title + titles(g.data.collections.post),
  };
  c.addExtension("tt", { compile: (s) => does[s.trim()] });
  
  return { dir: { input: "src" } };
};

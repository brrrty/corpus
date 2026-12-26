const titles = (l) => l.map((p) => p.data.title).join();
module.exports = (c) => {
  c.addTemplateFormats("tt");
  c.addFilter("titles", titles);
  c.addFilter("ranked", (l) => l.sort((a, b) => a.data.rank - b.data.rank));
  
  const does = {
    f: (d) => titles(d.collections.post.toReversed()) + titles(d.collections.post.slice().reverse()),
    s: (d) => { const l = d.collections.post; l.reverse().sort((a, b) => a.data.rank - b.data.rank); l.reverse(); return titles(l) + (l === d.collections.post) + l.indexOf(d.collections.post[0]); },
    shows: (d) => titles(d.collections.post),
  };
  c.addExtension("tt", { compile: (s) => does[s.trim()] });
  
  return { dir: { input: "src" } };
};

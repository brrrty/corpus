const titles = (l) => l.map((p) => p.data.title).join();
module.exports = (c) => {
  c.addTemplateFormats("tt");
  c.addFilter("titles", titles);
  c.addFilter("ranked", (l) => l.sort((a, b) => a.data.rank - b.data.rank));
  
  const does = {
    f: (d) => { try { d.collections.post.sort(() => { throw new Error("x"); }); } catch {} return titles(d.collections.post); },
    shows: (d) => titles(d.collections.post),
  };
  c.addExtension("tt", { compile: (s) => does[s.trim()] });
  
  return { dir: { input: "src" } };
};

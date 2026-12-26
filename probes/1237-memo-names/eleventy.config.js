const titles = (l) => l.map((p) => p.data.title).join();
module.exports = (c) => {
  c.addTemplateFormats("tt");
  c.addFilter("titles", titles);
  c.addFilter("ranked", (l) => l.sort((a, b) => a.data.rank - b.data.rank));
  let t;
  const does = {
    rev: (d) => titles(d.collections.post.reverse()),
    memo: (d) => { t ??= d.collections.post.map((p) => p.data.title); return t.join(); },
  };
  c.addExtension("tt", { compile: (s) => does[s.trim()] });
  
  return { dir: { input: "src" } };
};

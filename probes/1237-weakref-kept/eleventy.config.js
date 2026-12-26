const titles = (l) => l.map((p) => p.data.title).join();
module.exports = (c) => {
  c.addTemplateFormats("tt");
  c.addFilter("titles", titles);
  c.addFilter("ranked", (l) => l.sort((a, b) => a.data.rank - b.data.rank));
  let k; const m = new Map();
  const does = {
    rev: (d) => titles(d.collections.post.reverse()),
    f: (d) => { const o = d.collections; if (!m.has(o)) m.set(o, titles(o.post)); return m.get(o) + m.size; },
  };
  c.addExtension("tt", { compile: (s) => does[s.trim()] });
  
  return { dir: { input: "src" } };
};

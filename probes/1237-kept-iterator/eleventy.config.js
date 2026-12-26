const titles = (l) => l.map((p) => p.data.title).join();
module.exports = (c) => {
  c.addTemplateFormats("tt");
  c.addFilter("titles", titles);
  c.addFilter("ranked", (l) => l.sort((a, b) => a.data.rank - b.data.rank));
  let it;
  const does = {
    rev: (d) => titles(d.collections.post.reverse()),
    k: (d) => { it = d.collections.post[Symbol.iterator](); return "k"; },
    u: () => { let s = ""; for (const p of it) s += p.data.title; return s; },
  };
  c.addExtension("tt", { compile: (s) => does[s.trim()] });
  
  return { dir: { input: "src" } };
};

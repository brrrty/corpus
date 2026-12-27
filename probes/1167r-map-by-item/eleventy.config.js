module.exports = function (c) {
  const by = (list) => list.sort((a, b) => b.data.rank - a.data.rank);
  c.addFilter("byRank", by);
  c.addFilter("titles", (l) => l.map((p) => p.data.title).join());
  c.addTemplateFormats("tt");
  const titles = (l) => l.map((p) => p.data.title).join();
  const m=new Map();
  const does = {
    rev: (d) => titles(d.collections.post.reverse()),
    i: (d)=>{const k=d.collections.post[0];if(!m.has(k))m.set(k,d.page.url);return m.get(k)+titles(d.collections.post)},
  };
  c.addExtension("tt", { compile: (s) => does[s.trim()] });
  return { dir: { input: "src" } };
};

module.exports = function (c) {
  const by = (list) => list.sort((a, b) => b.data.rank - a.data.rank);
  c.addFilter("byRank", by);
  c.addFilter("titles", (l) => l.map((p) => p.data.title).join());
  c.addTemplateFormats("tt");
  const titles = (l) => l.map((p) => p.data.title).join();
  
  const does = {
    x: (d)=>String(d.collections.post===d.collections.post[0].data.collections.post)+String(d.collections===d.collections.post[0].data.collections),
  };
  c.addExtension("tt", { compile: (s) => does[s.trim()] });
  return { dir: { input: "src" } };
};

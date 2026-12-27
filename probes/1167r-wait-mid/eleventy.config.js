module.exports = function (c) {
  const by = (list) => list.sort((a, b) => b.data.rank - a.data.rank);
  c.addFilter("byRank", by);
  c.addFilter("titles", (l) => l.map((p) => p.data.title).join());
  c.addTemplateFormats("tt");
  const titles = (l) => l.map((p) => p.data.title).join();
  
  const does = {
    t: async(d)=>{const l=d.collections.post;const x=titles(l);await new Promise(r=>setTimeout(r,20));l.reverse();return x+"/"+titles(l)},
    shows: (d) => titles(d.collections.post),
  };
  c.addExtension("tt", { compile: (s) => does[s.trim()] });
  return { dir: { input: "src" } };
};

const fs = require("fs");
module.exports = (c) => {
  const titles = (l) => l.map((p) => p.data.title).join();
  const rank = (a, b) => b.data.rank - a.data.rank;
  c.addFilter("titles", titles);
  c.addFilter("sorted", (l) => l.sort(rank));
  c.addTemplateFormats("tt");
  const seen = new Set();
  const does = {
    sorts: (d) => titles(d.collections.post.sort(rank)),
    shows: (d) => titles(d.collections.post),
    al: (d) => { const l = d.collections.all.filter; const x = d.collections.all; seen.add(x[0].url); x.sort((a, b) => (a.url < b.url ? 1 : -1)); return x.map((p) => p.url).join(); }, z: () => String(seen.size),
  };
  c.addExtension("tt", { compile: (s) => does[s.trim()] });
  
  return { dir: { input: "src" } };
};

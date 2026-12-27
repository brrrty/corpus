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
    al: (d) => { const x = d.collections.mine; seen.add(titles(x)); x.sort(rank); return titles(x); }, z: () => String(seen.size),
  };
  c.addExtension("tt", { compile: (s) => does[s.trim()] });
  c.addCollection("mine", (a) => a.getFilteredByTag("post"));
  return { dir: { input: "src" } };
};

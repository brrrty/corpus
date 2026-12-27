const fs = require("fs");
module.exports = (c) => {
  const titles = (l) => l.map((p) => p.data.title).join();
  const rank = (a, b) => b.data.rank - a.data.rank;
  c.addFilter("titles", titles);
  c.addFilter("sorted", (l) => l.sort(rank));
  c.addTemplateFormats("tt");
  let n = 0;
  const does = {
    sorts: (d) => titles(d.collections.post.sort(rank)),
    shows: (d) => titles(d.collections.post),
    cnt: (d) => { d.collections.post.sort((a, b) => { n++; return rank(a, b); }); return titles(d.collections.post); }, n: () => String(n),
  };
  c.addExtension("tt", { compile: (s) => does[s.trim()] });
  
  return { dir: { input: "src" } };
};

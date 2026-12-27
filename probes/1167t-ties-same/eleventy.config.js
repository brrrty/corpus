const fs = require("fs");
module.exports = (c) => {
  const titles = (l) => l.map((p) => p.data.title).join();
  const rank = (a, b) => b.data.rank - a.data.rank;
  c.addFilter("titles", titles);
  c.addFilter("sorted", (l) => l.sort(rank));
  c.addTemplateFormats("tt");
  
  const does = {
    sorts: (d) => titles(d.collections.post.sort(rank)),
    shows: (d) => titles(d.collections.post),
    byr: (d) => titles(d.collections.post.sort((a, b) => (a.data.rank > 1 ? 0 : 1) - (b.data.rank > 1 ? 0 : 1))),
  };
  c.addExtension("tt", { compile: (s) => does[s.trim()] });
  
  return { dir: { input: "src" } };
};

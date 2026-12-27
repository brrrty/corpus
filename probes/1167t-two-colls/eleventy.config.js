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
    m: (d) => titles(d.collections.mine.sort(rank)) + titles(d.collections.post),
  };
  c.addExtension("tt", { compile: (s) => does[s.trim()] });
  c.addCollection("mine", (a) => a.getFilteredByTag("post"));
  return { dir: { input: "src" } };
};

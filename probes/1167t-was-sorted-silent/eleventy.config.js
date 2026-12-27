const fs = require("fs");
module.exports = (c) => {
  const titles = (l) => l.map((p) => p.data.title).join();
  const rank = (a, b) => b.data.rank - a.data.rank;
  c.addFilter("titles", titles);
  c.addFilter("sorted", (l) => l.sort(rank));
  c.addTemplateFormats("tt");
  const moved = [];
  const does = {
    sorts: (d) => titles(d.collections.post.sort(rank)),
    shows: (d) => titles(d.collections.post),
    w: (d) => { const l = d.collections.post, was = titles(l); l.sort(rank); if (was !== titles(l)) moved.push(d.page.url); return titles(l); }, m: () => moved.join(),
  };
  c.addExtension("tt", { compile: (s) => does[s.trim()] });
  
  return { dir: { input: "src" } };
};

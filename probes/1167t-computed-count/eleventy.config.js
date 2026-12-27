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
    note: (d) => { const l = d.collections.post; seen.add(titles(l)); l.sort(rank); return titles(l); }, z: () => String(seen.size),
  };
  c.addExtension("tt", { compile: (s) => does[s.trim()] });
  c.addGlobalData("eleventyComputed", { q: () => (d) => (d.collections.post || []).length + ":" + seen.size });
  return { dir: { input: "src" } };
};

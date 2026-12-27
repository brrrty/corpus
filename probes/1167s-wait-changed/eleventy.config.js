module.exports = (c) => {
  const titles = (l) => l.map((p) => p.data.title).join();
  const rank = (a, b) => b.data.rank - a.data.rank;
  c.addFilter("titles", titles);
  c.addFilter("sorted", (l) => l.sort(rank));
  c.addTemplateFormats("tt");
  let prev;
  const does = {
    sorts: (d) => titles(d.collections.post.sort(rank)),
    shows: (d) => titles(d.collections.post),
    wc: async (d) => { const l = d.collections.post; const now = titles(l); await new Promise((r) => setTimeout(r, 5)); const n = prev && prev !== now ? "changed:" : "same:"; prev = now; l.sort(rank); return n + titles(l); },
  };
  c.addExtension("tt", { compile: (s) => does[s.trim()] });
  
  return { dir: { input: "src" } };
};

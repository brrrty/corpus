const titles = (l) => l.map((p) => p.data.title).join();
module.exports = (c) => {
  c.addTemplateFormats("tt");
  c.addFilter("titles", titles);
  c.addFilter("ranked", (l) => l.sort((a, b) => a.data.rank - b.data.rank));
  c.addCollection("x", (a) => a.getFilteredByTag("post")); let l; c.addCollection("y", (a) => (l = a.getFilteredByTag("post"))); c.addCollection("z", () => l);
  const does = {
    f: (d) => titles(d.collections.y.reverse()),
    s: (d) => [d.collections.x, d.collections.y, d.collections.z, d.collections.post].map(titles).join(" "),
  };
  c.addExtension("tt", { compile: (s) => does[s.trim()] });
  
  return { dir: { input: "src" } };
};

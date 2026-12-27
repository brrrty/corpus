module.exports = function (c) {
  const by = (list) => list.sort((a, b) => b.data.rank - a.data.rank);
  c.addFilter("byRank", by);
  c.addFilter("titles", (l) => l.map((p) => p.data.title).join());
  c.addTemplateFormats("tt");
  const titles = (l) => l.map((p) => p.data.title).join();
  
  const does = {
    rev: (d) => titles(d.collections.post.reverse()),
    n: (d)=>{const l=d.collections.post;return String(c.getFilter("getNextCollectionItem")(l,l[0].page??{})?.url)+titles(l)},
  };
  c.addExtension("tt", { compile: (s) => does[s.trim()] });
  return { dir: { input: "src" } };
};

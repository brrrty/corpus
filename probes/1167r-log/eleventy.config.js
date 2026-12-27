module.exports = function (c) {
  const by = (list) => list.sort((a, b) => b.data.rank - a.data.rank);
  c.addFilter("byRank", by);
  c.addFilter("titles", (l) => l.map((p) => p.data.title).join());
  c.addTemplateFormats("tt");
  const titles = (l) => l.map((p) => p.data.title).join();
  const log=[];
  const does = {
    rev: (d)=>{log.push(d.page.url);return titles(d.collections.post.reverse())},
    log: (d)=>{log.push(titles(d.collections.post));return log.join("|")},
  };
  c.addExtension("tt", { compile: (s) => does[s.trim()] });
  return { dir: { input: "src" } };
};

module.exports = function (c) {
  c.addFilter("titles", (l) => l.map((p) => p.data.title).join());
  c.addTemplateFormats("tt");
  const titles = (l) => l.map((p) => p.data.title).join();
  const rank = (a, b) => b.data.rank - a.data.rank;
  
  c.addFilter('byRank', (l) => l.sort((a, b) => b.data.rank - a.data.rank));
  const log = [];
  c.addFilter('note', (u) => { log.push(u); return 'n'; });
  c.addFilter('log', () => log.join('|'));
  const does = {
    note: (d) => { log.push(d.page.url); return 'n' + d.content; },
    log: (d) => { return log.join('|'); },
    sorts: (d) => titles(d.collections.post.sort(rank)),
  };
  c.addExtension("tt", { compile: (s) => does[s.trim()] });
  return { dir: { input: "src" } };
};

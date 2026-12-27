module.exports = function (c) {
  c.addFilter("titles", (l) => l.map((p) => p.data.title).join());
  c.addTemplateFormats("tt");
  const titles = (l) => l.map((p) => p.data.title).join();
  const rank = (a, b) => b.data.rank - a.data.rank;
  const log = [];
  const does = {
    turn: (d) => { log.push(d.page.url); titles(d.collections.post.reverse()); return log.join("|"); },
  };
  c.addExtension("tt", { compile: (s) => does[s.trim()] });
  return { dir: { input: "src" } };
};

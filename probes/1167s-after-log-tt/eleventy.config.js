module.exports = (c) => {
  const titles = (l) => l.map((p) => p.data.title).join();
  const rank = (a, b) => b.data.rank - a.data.rank;
  c.addFilter("titles", titles);
  c.addFilter("sorted", (l) => l.sort(rank));
  c.addTemplateFormats("tt");
  const log = [];
  const does = {
    sorts: (d) => titles(d.collections.post.sort(rank)),
    shows: (d) => titles(d.collections.post),
    nt: (d) => { log.push(d.page.url); return titles(d.collections.post.sort(rank)); },
  };
  c.addExtension("tt", { compile: (s) => does[s.trim()] });
  c.on("eleventy.after", ({ dir }) => { require("fs").writeFileSync(dir.output + "/log.txt", log.sort().join("|")); });
  return { dir: { input: "src" } };
};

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
    
  };
  c.addExtension("tt", { compile: (s) => does[s.trim()] });
  c.addFilter("note", (u) => { log.push(u); return "n"; }); c.on("eleventy.after", ({ dir }) => { require("fs").writeFileSync(dir.output + "/log.txt", log.join("|")); });
  return { dir: { input: "src" } };
};

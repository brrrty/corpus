const fs = require("fs");
module.exports = (c) => {
  const titles = (l) => l.map((p) => p.data.title).join();
  const rank = (a, b) => b.data.rank - a.data.rank;
  c.addFilter("titles", titles);
  c.addFilter("sorted", (l) => l.sort(rank));
  c.addTemplateFormats("tt");
  let n = 0;
  const does = {
    sorts: (d) => titles(d.collections.post.sort(rank)),
    shows: (d) => titles(d.collections.post),
    note: (d) => { n++; return titles(d.collections.post); },
  };
  c.addExtension("tt", { compile: (s) => does[s.trim()] });
  c.on("eleventy.after", () => fs.writeFileSync("_site/n.txt", String(n)));
  return { dir: { input: "src" } };
};

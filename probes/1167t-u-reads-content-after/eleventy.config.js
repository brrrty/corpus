const fs = require("fs");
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
    u: (d) => { log.push(d.page.url); return d.collections.post.map((p) => p.templateContent.length).join(); },
  };
  c.addExtension("tt", { compile: (s) => does[s.trim()] });
  c.on("eleventy.after", () => fs.writeFileSync("_site/log.txt", log.join("|")));
  return { dir: { input: "src" } };
};

const fs = require("fs");
module.exports = (c) => {
  const titles = (l) => l.map((p) => p.data.title).join();
  const rank = (a, b) => b.data.rank - a.data.rank;
  c.addFilter("titles", titles);
  c.addFilter("sorted", (l) => l.sort(rank));
  c.addTemplateFormats("tt");
  
  const does = {
    sorts: (d) => titles(d.collections.post.sort(rank)),
    shows: (d) => titles(d.collections.post),
    jf: (d) => { const l = d.collections.post; const f = "cnt.json"; const o = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, "utf8")) : {}; o[titles(l)] = 1; fs.writeFileSync(f, JSON.stringify(o)); l.sort(rank); return titles(l) + Object.keys(o).length; },
  };
  c.addExtension("tt", { compile: (s) => does[s.trim()] });
  
  return { dir: { input: "src" } };
};

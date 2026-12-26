let list, stats;
const photos = (c) => (list ??= c.getFilteredByGlob("src/photos/*.md"));
const count = (c) => {
  if (stats) return stats;
  const found = {}, n = {};
  for (const p of photos(c)) {
    const l = p.data.origin.data.set.lens;
    found[l.name] ??= l;
    n[l.name] = (n[l.name] || 0) + 1;
  }
  return (stats = Object.entries(n).map(([k, v]) => { found[k].number = v; return found[k]; }));
};
module.exports = (c) => {
  c.addFilter("live", (slug) => require("./lib/info.js")(slug).data.set.lens.number);
  c.addCollection("lenses", (col) => count(col));
  c.addCollection("photos", (col) => photos(col));
  c.addCollection("again", (col) => { photos(col)[1].data.origin.data.set.lens.number += 10; return photos(col).filter((p) => p.data.origin.data.set.lens.number > 5); });
  return { dir: { input: "src" } };
};

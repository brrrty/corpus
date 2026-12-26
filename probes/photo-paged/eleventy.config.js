let list, uniq, stats; const G = ["travels/one", "b/one", "b/two", "b/three"].map((x) => `src/pages/galleries/${x}.md`);
const inG = (c) => (list ??= c.getFilteredByGlob(G));
const unique = (c) => { if (uniq) return uniq; const s = []; return (uniq = inG(c).sort((a) => a.page.filePathStem.match("/travels/") ? -1 : 1).filter((i) => !s.includes(i.page.fileSlug) && s.push(i.page.fileSlug))); };
const st = (c) => { if (stats) return stats; stats = {}; const o = {}, v = {};
  for (const k of ["aperture", "iso"]) { o[k] = {}; v[k] = {}; }
  for (const i of unique(c)) for (const k of ["aperture", "iso"]) { const s = i.data.origin.data.settings[k]; v[k][s.readable] ??= s; o[k][s.readable] = (o[k][s.readable] || 0) + 1; }
  for (const k in o) stats[k] = Object.entries(o[k]).map(([r, n]) => { const x = v[k][r]; x.number = n; return x; }).sort((a, b) => a.computed - b.computed);
  return stats; };
export default (c) => {
  c.addFilter("by_date", (l) => l.sort((a, b) => a.data.origin.data.date - b.data.origin.data.date));
  c.addCollection("brands", (x) => unique(x).map((p) => ({ n: p.data.origin.data.title })));
  c.addCollection("apertures", (x) => st(x).aperture); c.addCollection("isos", (x) => st(x).iso);
  c.addCollection("photos_in_galleries", (x) => inG(x)); c.addCollection("unique_photos", (x) => unique(x));
  return { markdownTemplateEngine: "njk", dir: { input: "src" } }; };

const by = (l) => l.sort((a, b) => a.inputPath < b.inputPath ? -1 : 1);
module.exports = (c) => {
  c.addCollection("c", (api) => { const g = {}; for (const p of api.getAll()) (g[p.fileSlug] ??= []).push(p); return g; });
  c.addCollection("a", (api) => { const l = by(api.getFilteredByTag("post")); l[0].data.meta.n = 3; l[0].fn = () => 1;  return l; });

  return { dir: { input: "src" } };
};

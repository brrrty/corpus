const by = (l) => l.sort((a, b) => a.inputPath < b.inputPath ? -1 : 1);
module.exports = (c) => {
  c.addCollection("w", (api) => { const l = by(api.getFilteredByTag("post")); for (const p of l) p.data.ex = { n: 0 }; return l; });
  c.addCollection("c", (api) => by(api.getFilteredByTag("post")).map((p) => p.data.ex));
  c.addCollection("a", (api) => { const l = by(api.getFilteredByTag("post")); l[0].data.ex.n = 3; l[0].fn = () => 1;  return l; });

  return { dir: { input: "src" } };
};

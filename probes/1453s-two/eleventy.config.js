const by = (l) => l.sort((a, b) => a.inputPath < b.inputPath ? -1 : 1);
module.exports = (c) => {
  c.addCollection("c", (api) => by(api.getFilteredByTag("post")).map((p) => p.data.meta));
  c.addCollection("a", (api) => { const l = by(api.getFilteredByTag("post")); l[0].data.meta.n = 3; l[0].fn = () => 1;  return l; });
  c.addCollection("e", (api) => by(api.getFilteredByTag("post")).map((p) => p.data.meta.n));

  return { dir: { input: "src" } };
};

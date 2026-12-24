// Edges of a shared list changed in place: the later callback returns nothing, is async, rotates
// the list, or the list sits in a getter or nested lists.
const t = (l) => (l === undefined ? "UNDEF" : l.map((p) => p.data.title).join(""));
module.exports = function (c) {
  const desc = (l) => l.sort((x, y) => (x.data.title < y.data.title ? 1 : -1));
  const glob = (col) => col.getFilteredByGlob("src/p/*.md");
  let u, r, s, g, n;
  c.addCollection("a1", (col) => (u = glob(col)));
  c.addCollection("a2", () => { desc(u); });
  c.addCollection("b1", (col) => (r = glob(col)));
  c.addCollection("b2", () => { r.push(r.shift()); return r.slice(0, 1); });
  c.addCollection("c1", (col) => (s = glob(col)));
  c.addCollection("c2", async () => { await 0; desc(s); return s.slice(0, 1); });
  c.addCollection("d1", (col) => { g = glob(col); return { get l() { return g; } }; });
  c.addCollection("d2", () => { desc(g); return g.slice(0, 1); });
  c.addCollection("e1", (col) => { n = glob(col); return [[n], { k: n }]; });
  c.addCollection("e2", () => { desc(n); return []; });
  c.addFilter("t", t);
  return { dir: { input: "src" } };
};

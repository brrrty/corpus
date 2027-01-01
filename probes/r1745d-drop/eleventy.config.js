module.exports = (c) => {
  c.addFilter("n", function (s) { (this.page.notes ||= []).push(s); return "[" + this.page.notes.length + "]"; });
  c.addFilter("list", function () { return (this.page.notes || []).join(); });
  c.addFilter("w", (l) => l.map((p) => (p.words = 3, p.words)).join());
  return { dir: { input: "src" } };
};

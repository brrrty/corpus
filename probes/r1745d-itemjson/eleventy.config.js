module.exports = (c) => {
  c.addFilter("js", (l) => l.map((p) => JSON.stringify({ u: p.url, f: p.page.fileSlug })).join());
  c.addFilter("n", function (s) { (this.page.notes ||= []).push(s); return "[" + this.page.notes.length + "]"; });
  c.addFilter("list", function () { return (this.page.notes || []).join(); });
  return { dir: { input: "src" } };
};

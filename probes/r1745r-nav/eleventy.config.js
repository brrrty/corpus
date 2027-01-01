module.exports = (c) => {
  c.addPairedShortcode("fn", function (s) { (this.page.notes ||= []).push(s); return "[" + this.page.notes.length + "]"; });
  c.addShortcode("notes", function () { return "<" + (this.page.notes || []).join() + ">"; });
  c.addFilter("count", function (s) { this.page.n = (this.page.n || 0) + 1; return s + this.page.n; });
  c.addFilter("has", function () { return String((this.page.notes || []).length); });
  c.addFilter("act", function (l) { return l.map((i) => (i.url === this.page.url ? "*" : "") + i.page.url + (i.page.url === this.page.url) + i.page.fileSlug).join(); });
  c.addFilter("prev", function (l) { const i = l.findIndex((x) => x.inputPath === this.page.inputPath); return String(l[i - 1]?.page.url); });
  return { dir: { input: "src" } };
};

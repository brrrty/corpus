module.exports = (c) => {
  c.addPairedShortcode("fn", function (s) { (this.page.notes ||= []).push(s); return "[" + this.page.notes.length + "]"; });
  c.addShortcode("notes", function () { return "<" + (this.page.notes || []).join() + ">"; });
  c.addFilter("count", function (s) { this.page.n = (this.page.n || 0) + 1; return s + this.page.n; });
  c.addFilter("has", function () { return String((this.page.notes || []).length); });
  c.addFilter("keep", function () { this.page.ref = this.ctx ? 1 : 2; this.page.l = [this.page.url]; return ""; });
  c.addFilter("got", function () { this.page.l.push("z"); const r = this.page.l.join(); delete this.page.l; return r + String(this.page.l); });
  return { dir: { input: "src" } };
};

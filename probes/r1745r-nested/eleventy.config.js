module.exports = (c) => {
  c.addPairedShortcode("fn", function (s) { (this.page.notes ||= []).push(s); return "[" + this.page.notes.length + "]"; });
  c.addShortcode("notes", function () { return "<" + (this.page.notes || []).join() + ">"; });
  c.addFilter("count", function (s) { this.page.n = (this.page.n || 0) + 1; return s + this.page.n; });
  c.addFilter("has", function () { return String((this.page.notes || []).length); });
  c.addFilter("put", function (s) { this.page.fx ??= { m: new Map(), s: new Set(), d: { l: [] } }; this.page.fx.m.set(s, 1); this.page.fx.s.add(s); this.page.fx.d.l.unshift({ s }); return ""; });
  c.addFilter("show", function () { const x = this.page.fx; return [...x.m.keys()].join() + x.s.size + JSON.stringify(x.d); });
  return { dir: { input: "src" } };
};

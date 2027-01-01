module.exports = (c) => {
  c.addFilter("n", function (s) { (this.page.notes ||= []).push(s); return "[" + this.page.notes.length + "]"; });
  c.addFilter("list", function () { return (this.page.notes || []).join(); });
  c.addFilter("all", (l) => l.map((i) => String((i.page.notes || []).length)).join());
  return { dir: { input: "src" } };
};

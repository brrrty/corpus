module.exports = (c) => {
  c.addFilter("n", function (s) { (this.page.notes ||= []).push(s); return "[" + this.page.notes.length + "]"; });
  c.addFilter("list", function () { return (this.page.notes || []).join(); });
  c.addTransform("t", function (s) { return s + (this.page.notes || []).join(); });
  return { dir: { input: "src" } };
};

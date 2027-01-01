module.exports = (c) => {
  c.addFilter("n", function (s) { (this.page.notes ||= []).push(s); return "[" + this.page.notes.length + "]"; });
  c.addFilter("list", function () { return (this.page.notes || []).join(); });
  c.addFilter("ks", (l) => l.map((i) => Object.keys(i.page).filter((k) => k === "notes").join()).join());
  return { dir: { input: "src" } };
};

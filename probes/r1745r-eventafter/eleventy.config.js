module.exports = (c) => {
  c.addPairedShortcode("fn", function (s) { (this.page.notes ||= []).push(s); return "[" + this.page.notes.length + "]"; });
  c.addShortcode("notes", function () { return "<" + (this.page.notes || []).join() + ">"; });
  c.addFilter("count", function (s) { this.page.n = (this.page.n || 0) + 1; return s + this.page.n; });
  c.addFilter("has", function () { return String((this.page.notes || []).length); });
  c.on("eleventy.after", ({ results }) => { require("fs").writeFileSync("_site/r.txt", results.map((r) => r.url).sort().join()); });
  return { dir: { input: "src" } };
};

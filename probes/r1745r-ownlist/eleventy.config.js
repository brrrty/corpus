module.exports = (c) => {
  c.addPairedShortcode("fn", function (s) { (this.page.notes ||= []).push(s); return "[" + this.page.notes.length + "]"; });
  c.addShortcode("notes", function () { return "<" + (this.page.notes || []).join() + ">"; });
  c.addFilter("count", function (s) { this.page.n = (this.page.n || 0) + 1; return s + this.page.n; });
  c.addFilter("has", function () { return String((this.page.notes || []).length); });
  c.addFilter("ks", function () { return Object.keys(this.page).includes("n") + "," + ("n" in this.page) + "," + ({ ...this.page }).n; });
  c.addFilter("js", function () { return JSON.parse(JSON.stringify(this.page)).n; });
  return { dir: { input: "src" } };
};

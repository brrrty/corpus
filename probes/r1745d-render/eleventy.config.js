module.exports = (c) => {
  c.addFilter("n", function (s) { (this.page.notes ||= []).push(s); return "[" + this.page.notes.length + "]"; });
  c.addFilter("list", function () { return (this.page.notes || []).join(); });
  c.addPlugin(require("@11ty/eleventy").RenderPlugin);
  return { dir: { input: "src" } };
};

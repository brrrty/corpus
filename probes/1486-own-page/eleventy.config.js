const who = (t) => (t.page ? [t.page.fileSlug, t.page.inputPath, t.page.url].join(" ") : "no page");
module.exports = (c) => {
  c.addShortcode("plain", function () { return who(this); });
  c.addPairedShortcode("pair", function (body) { return body + who(this); });
  c.addAsyncShortcode("later", async function () { await null; return who(this); });
  c.addFilter("filt", function (v) { return v + who(this); });
  c.addShortcode("slug", function () { return this.page ? this.page.fileSlug : "nopage"; });
  c.addFilter("slugf", function (v) { return v + (this.page ? this.page.fileSlug : "nopage"); });
  return { dir: { input: "src" }, markdownTemplateEngine: "njk" };
};

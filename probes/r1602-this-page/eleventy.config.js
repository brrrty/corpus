module.exports = (c) => {
  c.addShortcode("ok", () => "k");
  c.addShortcode("echo", (...a) => JSON.stringify(a));
  c.addPairedShortcode("wrap", (body, ...a) => "(" + body + "|" + JSON.stringify(a) + ")");
  c.addShortcode("pg", function () { return this.page.inputPath + " " + this.page.fileSlug; });
  c.addShortcode("url2", function () { return String(this.page.url) + " " + typeof this.eleventy; });
  return { dir: { input: "src" }, markdownTemplateEngine: "njk" };
};

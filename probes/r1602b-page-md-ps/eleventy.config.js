module.exports = (c) => {
  c.addShortcode("ok", () => "k");
  c.addShortcode("echo", (...a) => JSON.stringify(a));
  c.addPairedShortcode("wrap", (body, ...a) => "(" + body + "|" + JSON.stringify(a) + ")");
  const f = function () { return this.page ? this.page.fileSlug + "," + this.page.url + "," + this.page.inputPath : "nopage"; };
  c.addShortcode("sc", f); c.addPairedShortcode("ps", f); c.addAsyncShortcode("asc", async function () { return f.call(this); }); c.addFilter("fi", f);

  return { dir: { input: "src" }, markdownTemplateEngine: "njk" };
};

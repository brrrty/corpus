const who = (t) => (t.page ? [t.page.fileSlug, t.page.inputPath, t.page.url, t.page.outputPath].join(" ") : "no page");
module.exports = (c) => {
  c.addShortcode("plain", function () { return who(this); });
  c.addShortcode("slug", function () { return this.page ? this.page.fileSlug : "nopage"; });
  c.addShortcode("keys", function () { return this.page ? Object.keys(this.page).join(",") : "nopage"; });
  c.addShortcode("json", function () { return this.page ? JSON.stringify(this.page) : "nopage"; });
  c.addShortcode("year", function () { return this.page ? String(this.page.date.getUTCFullYear()) : "nopage"; });
  c.addShortcode("stem", function () { return this.page ? this.page.filePathStem : "nopage"; });
  c.addShortcode("mark", function () { if (this.page) this.page.extra = "E"; return "m"; });
  c.addFilter("slugf", function (v) { return v + (this.page ? this.page.fileSlug : "nopage"); });
  c.addFilter("isme", function (l) { return l.map((i) => (this.page && i.url === this.page.url ? "[" + i.url + "]" : i.url)).join(" "); });
  c.addFilter("same", function (l) { return l.map((i) => (i.page === this.page) + ":" + (i.data.page === this.page)).join(" "); });
  c.addFilter("ctxt", function (v) { return v + (this.ctx ? this.ctx.title : "noctx"); });
  const { HtmlBasePlugin } = require("@11ty/eleventy"); c.addPlugin(HtmlBasePlugin, { baseHref: "https://e.org/" });
  return { dir: { input: "src" }, markdownTemplateEngine: "njk" };
};

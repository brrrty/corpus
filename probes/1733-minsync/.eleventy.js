const { minify } = require("html-minifier");
module.exports = function (c) {
  c.addPassthroughCopy("admin0");
  c.addPassthroughCopy("admin1");
  c.addPassthroughCopy("admin2");
  c.addPassthroughCopy("admin3");
  c.addTransform("htmlmin", function (content) {
    if ((this.page.outputPath || "").endsWith(".html")) return minify(content, { collapseWhitespace: true });
    return content;
  });
}

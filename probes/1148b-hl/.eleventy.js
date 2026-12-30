module.exports = (c) => {
  c.on("eleventy.config", () => {
    c.addMarkdownHighlighter && c.addMarkdownHighlighter((s) => "<pre>mine</pre>");
  });
};

module.exports = (c) => {
  c.addTransform("page", function (content) {
    return content + `<!--${this.page.url} ${this.page.inputPath}-->`;
  });
  c.addTransform("context", async function (content, outputPath) {
    return content.replace("<p>", "<p class=\"t\">") + `<!--${this.url} ${this.inputPath} ${this.outputPath} ${outputPath} ${typeof this.baseHref} ${this.baseHref}-->`;
  });
  return { dir: { input: "src" } };
};

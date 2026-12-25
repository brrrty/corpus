// Url transforms with the bundled plugins, computed data and permalinks of every kind.
module.exports = async (c) => {
  const { HtmlBasePlugin, InputPathToUrlTransformPlugin } = await import("@11ty/eleventy");
  c.addPlugin(HtmlBasePlugin);
  c.addPlugin(InputPathToUrlTransformPlugin);
  c.addUrlTransform(({ url }) => {
    if (url.endsWith(".html")) return url.slice(0, -5);
    if (url === "/ext/") return "https://example.org/ext/";
  });
  c.addTransform("mark", function (content) { return content + "<!-- " + this.page.url + " " + this.page.outputPath + " -->\n"; });
  c.addCollection('byUrl', (api) => api.getAll().sort((a, b) => (a.url < b.url ? 1 : -1)));
  c.addFilter('own', function (x) { return x + ' ' + this.page.url; });
  c.on('eleventy.after', ({ results }) => { require('node:fs').writeFileSync('_site/results.txt', results.map((r) => r.inputPath + ' ' + r.url + ' ' + r.outputPath).sort().join('\n') + '\n'); });
  return { dir: { input: "src" }, pathPrefix: "/pre/", htmlTemplateEngine: "njk" };
};

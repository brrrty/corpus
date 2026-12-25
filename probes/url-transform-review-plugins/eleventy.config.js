// Url transforms with the bundled plugins, computed data and permalinks of every kind.
module.exports = async (c) => {
  const { I18nPlugin, HtmlBasePlugin, InputPathToUrlTransformPlugin } = await import("@11ty/eleventy");
  c.addPlugin(I18nPlugin, { defaultLanguage: "en", errorMode: "never" });
  c.addPlugin(HtmlBasePlugin);
  c.addPlugin(InputPathToUrlTransformPlugin);
  c.addUrlTransform(({ url }) => {
    if (url.endsWith(".html")) return url.slice(0, -5);
    if (url === "/ext/") return "https://example.org/ext/";
  });
  c.addTransform("mark", function (content) { return content + "<!-- " + this.page.url + " " + this.page.outputPath + " -->\n"; });
  return { dir: { input: "src" }, pathPrefix: "/pre/", htmlTemplateEngine: "njk" };
};

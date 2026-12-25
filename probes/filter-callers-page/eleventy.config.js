// Which page 11ty's `this.page` filters see from computed data, a permalink function, a JavaScript
// layout, and a shortcode that calls what `getFilter()` gave it.
module.exports = async (c) => {
  const { I18nPlugin, HtmlBasePlugin } = await import("@11ty/eleventy");
  c.addPlugin(I18nPlugin, { defaultLanguage: "en" });
  c.addPlugin(HtmlBasePlugin);
  c.addPlugin((c) => {
    const names = ["locale_url", "htmlBaseUrl", "locale_page", "inputPathToUrl"];
    c.addGlobalData("found", names.map((n) => `${n}=${typeof c.getFilter(n)}`).join(" "));
    c.addShortcode("viaThis", function () {
      return c.getFilter("locale_url").call(this, "/about/") + " " + c.getFilter("htmlBaseUrl").call(this, "x", "https://x.org/");
    });
    c.addShortcode("viaObject", () => c.getFilter("locale_url").call({}, "/about/") + " " + c.getFilter("htmlBaseUrl").call({}, "x", "https://x.org/"));
  });
  return { dir: { input: "src" } };
};

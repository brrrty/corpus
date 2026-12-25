// What `this` is for a filter or shortcode a WebC expression calls: called by name, detached
// (passed to `map`), as `webc.helpers.<name>`, and on an object of the expression's own.
module.exports = async (c) => {
  const { I18nPlugin } = await import("@11ty/eleventy");
  const webc = (await import("@11ty/eleventy-plugin-webc")).default;
  c.addPlugin(I18nPlugin, { defaultLanguage: "en" });
  const tell = function (label) {
    return [label, this.page?.url, typeof this.eleventy, this.title, this.mark, typeof this.scopedOther].join("|");
  };
  c.addFilter("tell", tell);
  c.addFilter("scopedTell", tell);
  c.addFilter("scopedOther", (s) => s);
  c.addShortcode("tellCode", tell);
  c.addPlugin(webc, { components: "src/_components/**/*.webc", scopedHelpers: ["scopedTell", "scopedOther"] });
  return { dir: { input: "src" } };
};

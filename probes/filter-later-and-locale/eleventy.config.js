// In templates: a later plugin's filter of the name of an HTML base plugin's, and the i18n
// plugin's locale-aware `getPreviousCollectionItem` on a JavaScript template's `this`.
module.exports = async (c) => {
  const { I18nPlugin, HtmlBasePlugin } = await import("@11ty/eleventy");
  c.addPlugin(I18nPlugin, { defaultLanguage: "en" });
  c.addPlugin(HtmlBasePlugin);
  c.addPlugin((c) => c.addFilter("htmlBaseUrl", (s) => `later:${s}`));
  c.addCollection("enPosts", (api) => api.getFilteredByGlob("src/en/p*.md").sort((a, b) => (a.inputPath < b.inputPath ? -1 : 1)));
  return { dir: { input: "src" } };
};

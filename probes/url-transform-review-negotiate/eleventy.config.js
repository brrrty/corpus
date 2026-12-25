// Two languages whose pages end up with the same URL, as in 11ty's docs for content negotiation.
module.exports = async (c) => {
  const { I18nPlugin } = await import("@11ty/eleventy");
  c.addPlugin(I18nPlugin, { defaultLanguage: "en", errorMode: "never" });
  c.setPugOptions({}); c.setEjsOptions({});
  c.addUrlTransform(({ url }) => { if (url.match(/\.[a-z]{2}\.html$/)) return url.slice(0, -8) || "/"; });
  return { dir: { input: "src" } };
};

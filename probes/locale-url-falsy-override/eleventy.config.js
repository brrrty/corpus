// `locale_url` passed to `Array.map`, whose index is then the language override: 0 is falsy.
module.exports = async (c) => {
  const { I18nPlugin } = await import("@11ty/eleventy");
  c.addPlugin(I18nPlugin, { defaultLanguage: "en" });
  return { dir: { input: "src" } };
};

// Every falsy (and some truthy) argument of the i18n filters: 0, -0, NaN, "", false, null, "0", 1.
module.exports = async (c) => {
  const { I18nPlugin } = await import("@11ty/eleventy");
  c.addPlugin(I18nPlugin, { defaultLanguage: "en" });
  return { dir: { input: "src" } };
};

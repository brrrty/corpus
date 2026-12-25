// Which page 11ty's own `this.page` filters see when a WebC expression calls them: by name, as
// `webc.helpers.<name>` (a scoped helper), in a component, and in a component that has a `page` attribute.
module.exports = async (c) => {
  const { I18nPlugin, HtmlBasePlugin } = await import("@11ty/eleventy");
  const webc = (await import("@11ty/eleventy-plugin-webc")).default;
  c.addPlugin(I18nPlugin, { defaultLanguage: "en" });
  c.addPlugin(HtmlBasePlugin);
  c.addPlugin(webc, { components: "src/_components/**/*.webc", scopedHelpers: ["htmlBaseUrl"] });
  return { dir: { input: "src" } };
};

const { I18nPlugin } = require("@11ty/eleventy");
module.exports = async (c) => {
  c.addPlugin(I18nPlugin, { defaultLanguage: "en" });
  c.addGlobalData("eleventyComputed.page.section", () => (data) => (data.page.url || "").split("/")[2]);
  c.addTemplateFormats("vto");
  c.addExtension("vto", {
    compile: (src) => async (data) =>
      src.replace("PAGE", JSON.stringify([data.page.lang, data.page.section])).replace("CONTENT", data.content || ""),
    compileOptions: { permalink: (p) => p },
  });
  return { dir: { input: "src" } };
};

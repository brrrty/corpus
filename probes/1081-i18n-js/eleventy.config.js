const { I18nPlugin } = require("@11ty/eleventy");
module.exports = (c) => {
  c.addPlugin(I18nPlugin, { defaultLanguage: "en" });
  c.addFilter("pick", (a) => a.filter((i) => /\/en\/(p1|q)\./.test(i.inputPath)).sort((x, y) => (x.inputPath < y.inputPath ? -1 : 1)));
  c.addFilter("prevOf", function (list) { return c.getFilter("getPreviousCollectionItem").call(this, list)?.url; });
  return { dir: { input: "src" } };
};

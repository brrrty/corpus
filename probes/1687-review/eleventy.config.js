const { I18nPlugin } = require("@11ty/eleventy");
const early = {};
module.exports = (c) => {
  early.f = c.getFilter("getNextCollectionItem");
  c.addPlugin(I18nPlugin, { defaultLanguage: "en" });
  /*STANDIN*/
  const byPath = (a) => a.sort((x, y) => (x.inputPath < y.inputPath ? -1 : x.inputPath > y.inputPath ? 1 : 0));
  c.addCollection("enPosts", (api) => byPath(api.getAll().filter((i) => /\/en\/p\d/.test(i.inputPath) || /plain/.test(i.inputPath))));
  c.addFilter("nextOf", function (list, page, lang) { return String(c.getFilter("getNextCollectionItem").call(this, list, page, lang)?.url); });
  c.addFilter("earlyNext", function (list) { return String(early.f.call(this, list)?.url); });
  c.addFilter("indexOf", function (list) { return String(c.getFilter("getCollectionItemIndex").call(this, list)); });
  c.addShortcode("nextCode", function (list) { return String(c.getFilter("getNextCollectionItem").call(this, list)?.url); });
  return { dir: { input: "src" } };
};

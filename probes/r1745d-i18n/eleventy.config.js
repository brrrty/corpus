module.exports = (c) => {
  c.addFilter("n", function (s) { (this.page.notes ||= []).push(s); return "[" + this.page.notes.length + "]"; });
  c.addFilter("list", function () { return (this.page.notes || []).join(); });
  const { I18nPlugin } = require("@11ty/eleventy");
  c.addPlugin(I18nPlugin, { defaultLanguage: "en", errorMode: "never" });
  return { dir: { input: "src" } };
};

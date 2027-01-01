const hl = require("@11ty/eleventy-plugin-syntaxhighlight");
module.exports = (c) => {
  c.addPlugin(hl, { lineSeparator: "|", alwaysWrapLineHighlights: true, preAttributes: { tabindex: 0 }, codeAttributes: { id: "c" }, trim: false, errorOnInvalidLanguage: true, languages: ["yaml"] });
  return { dir: { input: "src" } };
};

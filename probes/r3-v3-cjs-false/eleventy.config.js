const TemplateContent = require("../../tool/node_modules/@11ty/eleventy/src/TemplateContent.js").default;
module.exports = (c) => {
  TemplateContent.prototype._renderFunction = async function (fn, ...a) { return false; };
  c.addTemplateFormats("foo");
  c.addExtension("foo", { outputFileExtension: "css", compileOptions: { permalink: () => "/u.css" }, compile: (text) => () => text });
  return { dir: { input: "src" } };
};

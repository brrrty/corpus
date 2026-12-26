const TemplateContent = require("../../tool/node_modules/@11ty/eleventy/src/TemplateContent.js");
const Template = require("../../tool/node_modules/@11ty/eleventy/src/Template.js");
module.exports = (c) => {
  c.addTemplateFormats("foo");
  c.addExtension("foo", { outputFileExtension: "css", compileOptions: { permalink: () => "/u.css" }, compile: (text) => () => text });
  return { dir: { input: "src" } };
};

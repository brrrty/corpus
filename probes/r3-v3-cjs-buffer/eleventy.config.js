const TemplateContent = require("../../tool/node_modules/@11ty/eleventy/src/TemplateContent.js").default;
module.exports = (c) => {
  TemplateContent.prototype._renderFunction = async function (fn, ...a) { return Buffer.from(await fn(...a)); };
  c.addTemplateFormats("foo");
  c.addExtension("foo", { outputFileExtension: "css", compileOptions: { permalink: () => "/buf.css" }, compile: (text) => () => text });
  return { dir: { input: "src" } };
};

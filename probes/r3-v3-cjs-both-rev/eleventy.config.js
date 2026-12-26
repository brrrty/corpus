const Template = require("../../tool/node_modules/@11ty/eleventy/src/Template.js").default;
const TemplateContent = require("../../tool/node_modules/@11ty/eleventy/src/TemplateContent.js").default;
module.exports = (c) => {
  const b = Template.prototype._renderFunction;
  Template.prototype._renderFunction = async function (fn, ...args) {
    const r = await b.call(this, fn, ...args);
    return typeof r === "string" ? r.replace(".css", "-t.css") : r;
  };
  const a = TemplateContent.prototype._renderFunction;
  TemplateContent.prototype._renderFunction = async function (fn, ...args) {
    const r = await a.call(this, fn, ...args);
    return typeof r === "string" ? r.replace(".css", "-tc.css") : r;
  };
  c.addTemplateFormats("foo");
  c.addExtension("foo", { outputFileExtension: "css", compileOptions: { permalink: () => "/u.css" }, compile: (text) => () => text });
  return { dir: { input: "src" } };
};
